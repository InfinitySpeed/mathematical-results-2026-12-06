#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
sha256sum -c SHA256SUMS
c++ -O3 -std=c++17 axes_typed.cpp -o "$w/axes"
"$w/axes" >"$w/axes.txt"
cmp "$w/axes.txt" axes_typed.txt
node check-cyclic.js
node ../replay-k4.js
export PYTHONDONTWRITEBYTECODE=1
python3 verify_witnesses.py
python3 comm_cert.py 117 30
python3 comm_cert.py 118 55
python3 comm_cert.py 119 80
