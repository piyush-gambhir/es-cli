#!/usr/bin/env bash
# Regenerates es/references/commands.md from the CLI's own --help output.
set -euo pipefail
cd "$(dirname "$0")/.."
out="../es/references/commands.md"
tmp="$(mktemp)"; trap 'rm -f "$tmp"' EXIT
go run ./tools/gencommands > "$tmp"
mv "$tmp" "$out"
echo "wrote $out ($(wc -l < "$out") lines)"
