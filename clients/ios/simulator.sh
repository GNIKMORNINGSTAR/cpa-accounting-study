#!/bin/bash
# Build for the simulator, optionally install/launch using a caller-specified simulator UDID.
set -euo pipefail
cd "$(dirname "$0")/../.."
node scripts/build-clients.cjs
build="$(sed -n 's/.*name="study-build" content="v\([0-9]*\)".*/\1/p' clients/dist/index.html)"
[[ "$build" =~ ^[0-9]+$ ]]
dir="$PWD/clients/ios/build"
xcodebuild -project clients/ios/Study.xcodeproj -scheme Study -configuration Debug \
  -sdk iphonesimulator -destination "generic/platform=iOS Simulator" \
  -derivedDataPath "$dir" CODE_SIGNING_ALLOWED=NO CURRENT_PROJECT_VERSION="$build" build
app="$dir/Build/Products/Debug-iphonesimulator/Study.app"
cmp "$app/dist/index.html" clients/dist/index.html
if [[ $# -gt 0 ]]; then
  xcrun simctl bootstatus "$1" -b
  xcrun simctl install "$1" "$app"
  xcrun simctl launch "$1" com.gnikmorningstar.study
fi
