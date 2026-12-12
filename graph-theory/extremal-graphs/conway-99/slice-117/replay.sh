#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
node ../bound-117/transport_templates.js >"$w/matching.json"
cmp "$w/matching.json" ../bound-117/matching.json
node verify_slice.js
export PYTHONDONTWRITEBYTECODE=1
python3 cert_cases.py 117 149 0
python3 cert_cases.py 117 149 1
