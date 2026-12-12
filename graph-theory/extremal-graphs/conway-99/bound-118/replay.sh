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
node verify_geo.js
PYTHONDONTWRITEBYTECODE=1 python3 geo_cert.py 119 108
PYTHONDONTWRITEBYTECODE=1 python3 geo_cert.py 118 83
