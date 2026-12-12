#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
c++ -O3 -std=c++17 axis_public.cpp -o "$w/axes"
"$w/axes" >"$w/axis.txt"
cmp "$w/axis.txt" axis-public.txt
test "$(node replay-k4.js)" = "{ zeroes: 415, squares: 247, windows: 16021, passing: 0 }"
PYTHONDONTWRITEBYTECODE=1 python3 branch42.py
