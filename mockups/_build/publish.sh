#!/bin/sh
# Rebuild the mockups, then regenerate every Next.js site from them.
set -e
cd "$(dirname "$0")/.."
python3 _build/build.py
for d in 0*/; do s=$(basename "$d"); python3 ../sites/_shared/tools/convert.py . "../sites/$s" "$s"; done
