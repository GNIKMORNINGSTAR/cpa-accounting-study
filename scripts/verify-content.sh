#!/bin/bash
set -eu
if [[ -z "${CHROMIUM_PATH:-}" && -x /usr/bin/chromium ]]; then export CHROMIUM_PATH=/usr/bin/chromium; fi
cd "$(dirname "$0")/.."
for f in src/{worker,html,merge}.js docs/*.js scripts/*.cjs; do node --check "$f"; done
node scripts/content.cjs "$@"
count=0
for f in test/*.cjs test/*.mjs; do
 echo "Running $f"
 node "$f"
 count=$((count+1))
done
echo "PASS $count suites"
