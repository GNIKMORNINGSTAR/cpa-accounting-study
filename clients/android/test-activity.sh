#!/bin/bash
# Input is a local copy of Robolectric with its transitive dependencies, no remote resolution.
set -euo pipefail
base=${ROBOLECTRIC_HOME:?Provide a local Robolectric 4.14.1 dependency directory}
platform=${ANDROID_PLATFORM_JAR:-${ANDROID_HOME:-}/platforms/android-35/android.jar}
p=$(cd "$(dirname "$0")" && pwd)/src
work=$(mktemp -d)
trap 'find "$work" -depth -delete' EXIT
for file in "$base"/lib/*.aar; do unzip -p "$file" classes.jar >"$work/$(basename "$file" .aar).jar"; done
cp="$(printf "%s:" "$base"/lib/*.jar "$work"/*.jar)$base/android-all-instrumented-15-robolectric-12650502-i7.jar"
java -m jdk.compiler/com.sun.tools.javac.Main -proc:none -encoding UTF-8 -cp "$platform:$cp" -d "$work" "$p"/main/java/io/github/gnikmorningstar/study/*.java "$p"/test/ActivitySmokeTest.java
java -cp "$work:$cp" -Drobolectric.offline=true -Drobolectric.dependency.dir="$base" org.junit.runner.JUnitCore io.github.gnikmorningstar.study.ActivitySmokeTest
