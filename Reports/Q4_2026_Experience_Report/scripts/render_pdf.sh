#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PORT:-4180}"
OUTPUT_DIR="$ROOT/output"
DEVELOPER_OUTPUT="$OUTPUT_DIR/CodeBeyond_Developer_Experience_Q4_2026_Final.pdf"
PM_OUTPUT="$OUTPUT_DIR/CodeBeyond_PM_Experience_Q4_2026_Final.pdf"

if command -v google-chrome >/dev/null 2>&1; then
  CHROME="$(command -v google-chrome)"
elif command -v chromium >/dev/null 2>&1; then
  CHROME="$(command -v chromium)"
elif [[ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]]; then
  CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
elif [[ -x "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" ]]; then
  CHROME="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
else
  echo "Chrome, Chromium, or Microsoft Edge is required to render the PDF." >&2
  exit 1
fi

mkdir -p "$OUTPUT_DIR"
python3 -m http.server "$PORT" --directory "$ROOT/site" >/tmp/codebeyond-report-server.log 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" >/dev/null 2>&1 || true' EXIT
sleep 1

"$CHROME" \
  --headless \
  --disable-gpu \
  --hide-scrollbars \
  --run-all-compositor-stages-before-draw \
  --virtual-time-budget=3000 \
  --print-to-pdf="$DEVELOPER_OUTPUT" \
  --no-pdf-header-footer \
  "http://127.0.0.1:$PORT/developer.html?print=1"

"$CHROME" \
  --headless \
  --disable-gpu \
  --hide-scrollbars \
  --run-all-compositor-stages-before-draw \
  --virtual-time-budget=3000 \
  --print-to-pdf="$PM_OUTPUT" \
  --no-pdf-header-footer \
  "http://127.0.0.1:$PORT/pm.html?print=1"

echo "Wrote $DEVELOPER_OUTPUT"
echo "Wrote $PM_OUTPUT"
