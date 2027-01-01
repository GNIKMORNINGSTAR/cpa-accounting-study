#!/usr/bin/env bash
# Dependency-free Android SDK build. No device, network access or production key required.
set -euo pipefail
umask 077
project=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$project/../.." && pwd)
sdk=${ANDROID_SDK_ROOT:-${ANDROID_HOME:-}}
tools=${ANDROID_BUILD_TOOLS:-$sdk/build-tools/35.0.0}
platform=${ANDROID_PLATFORM_JAR:-$sdk/platforms/android-35/android.jar}
output=${1:-"$project/build/Study-Android-preview.apk"}
mkdir -p "$(dirname "$output")"
output=$(cd "$(dirname "$output")" && pwd)/$(basename "$output")
[[ "$output" == *.apk ]] || { echo "Expected an .apk output path" >&2; exit 2; }
[[ -r "$platform" && -x "$tools/aapt2" ]] || { echo "Set ANDROID_HOME to a local Android SDK containing platform 35 and Build Tools 35.0.0" >&2; exit 2; }
stage=$(mktemp -d)
trap 'find "$stage" -depth -delete' EXIT
assets=$root/clients/dist
node "$root/scripts/build-clients.cjs"
build=$(sed -n 's/.*name="study-build" content="v\([0-9]*\)".*/\1/p' "$assets/index.html")
[[ "$build" =~ ^[0-9]+$ ]]
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d "$stage/tests" \
  "$project/src/main/java/io/github/gnikmorningstar/study/Policy.java" "$project/src/test/PolicyTest.java"
java -ea -cp "$stage/tests" io.github.gnikmorningstar.study.PolicyTest
mkdir -p "$stage/classes"  "$stage/dex" "$stage/res/drawable-nodpi"
cp -R "$project/src/main/res/." "$stage/res/"
cp "$assets/icon-192.png" "$stage/res/drawable-nodpi/crown.png"
"$tools/aapt2" compile --dir "$stage/res" -o "$stage/res.zip"
"$tools/aapt2" link -o "$stage/package.apk" --manifest "$project/src/main/AndroidManifest.xml" \
  -I "$platform" -A "$assets" --version-code "$build" --version-name "v$build-preview" \
  "$stage/res.zip"
mapfile -t sources < <(find "$project/src/main/java" -name '*.java' | sort)
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -source 8 -target 8 \
  -bootclasspath "$tools/core-lambda-stubs.jar:$platform" -d "$stage/classes" "${sources[@]}"
mapfile -t classes < <(find "$stage/classes" -name '*.class' | sort)
"$tools/d8" --min-api 26 --lib "$platform" --output "$stage/dex" "${classes[@]}"
(cd "$stage/dex"; zip -q -0 "$stage/package.apk" classes.dex)
"$tools/zipalign" -f -p 4 "$stage/package.apk" "$stage/aligned.apk"
if [[ -n "${STUDY_PREVIEW_KEYSTORE:-}" ]]; then
  : "${STUDY_PREVIEW_PASSWORD:?Set the matching test-key password outside this repository}"
  [[ -f "$STUDY_PREVIEW_KEYSTORE" ]] || { echo "Preview key missing" >&2; exit 2; }
else
  STUDY_PREVIEW_PASSWORD=$(openssl rand -hex 24)
  export STUDY_PREVIEW_PASSWORD
  STUDY_PREVIEW_KEYSTORE="$stage/preview.p12"
  keytool -genkeypair -noprompt -keystore "$STUDY_PREVIEW_KEYSTORE" -storetype PKCS12 \
    -alias studypreview -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Study Preview" \
    -storepass:env STUDY_PREVIEW_PASSWORD
  echo 'Temporary test signature. To support upgrades, supply your existing preview key.'
fi
"$tools/apksigner" sign --ks "$STUDY_PREVIEW_KEYSTORE" --ks-key-alias studypreview \
  --ks-pass env:STUDY_PREVIEW_PASSWORD --v4-signing-enabled false --out "$stage/checked.apk" "$stage/aligned.apk"
"$tools/apksigner" verify --verbose "$stage/checked.apk"
"$tools/zipalign" -c -p 4 "$stage/checked.apk"
"$tools/aapt" dump badging "$stage/checked.apk" | grep -E '^(package:|sdkVersion:|targetSdkVersion:|uses-permission:|launchable-activity:)'
STUDY_APK="$stage/checked.apk" node "$root/test/android.test.cjs"
cp "$stage/checked.apk" "$output"
sha256sum "$output"
