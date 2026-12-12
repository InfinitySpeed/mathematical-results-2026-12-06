#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
c++ -O3 -std=c++17 ../frontier-110/axes_typed.cpp -o "$w/axes"
"$w/axes" >"$w/table"
cmp "$w/table" ../frontier-110/axes_typed.txt
test "$(node ../replay-k4.js)" = "{ zeroes: 415, squares: 247, windows: 16021, passing: 0 }"
node transport_templates.js >"$w/matching.json"
cmp "$w/matching.json" matching.json
node verify_interval.js
node ../bound-118/verify_geo.js 119
node odd_slope.js
export PYTHONDONTWRITEBYTECODE=1
for case_id in 0 1 2; do python3 cert_cases.py 118 162 "$case_id"; done
