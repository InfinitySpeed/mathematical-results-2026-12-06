#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
c++ -O3 -std=c++17 axis_public.cpp -o "$w/axis"
c++ -O3 -std=c++17 rare_all.cpp -o "$w/rare"
"$w/axis" >"$w/table"
cmp "$w/table" axis-public.txt
"$w/rare" 18 <"$w/table" >"$w/profiles" 2>"$w/stats"
cmp "$w/profiles" survivors-public18.txt
cmp "$w/stats" public18.stats
cat "$w/stats" "$w/profiles"
