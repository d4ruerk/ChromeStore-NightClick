#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
# Crea NightClick-<versione>.zip (Chrome Web Store e Firefox AMO) nella cartella padre.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
version=$(sed -n 's/^[[:space:]]*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' manifest.json)
[ -n "$version" ] || { echo "Versione non trovata in manifest.json" >&2; exit 1; }
out="$(cd .. && pwd)/NightClick-$version.zip"
rm -f "$out"
zip -qr "$out" manifest.json background.js compat.js popup.html popup.css popup.js _locales icons src LICENSE
echo "$out"
