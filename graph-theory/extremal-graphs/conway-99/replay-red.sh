#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
c++ -O3 -std=c++17 axis_public.cpp -o "$w/axis"
c++ -O3 -std=c++17 rare_red.cpp -o "$w/rare"
"$w/axis" >"$w/table"
cmp "$w/table" axis-public.txt
"$w/rare" 21 <"$w/table" >"$w/out" 2>"$w/stats"
test ! -s "$w/out"
cmp "$w/stats" red21.stats
cat "$w/stats"
