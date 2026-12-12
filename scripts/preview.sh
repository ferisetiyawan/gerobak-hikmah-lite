#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

EPISODE="${1:-episode23}"
EPISODE_DIR="$ROOT_DIR/episodes/$EPISODE"

if [[ ! -d "$EPISODE_DIR" ]]; then
  echo "[preview] Error: Folder episode tidak ditemukan: episodes/$EPISODE" >&2
  echo "[preview] Buat dulu dengan: npm run new:episode $EPISODE" >&2
  exit 1
fi

# Sinkronkan engine inti & pastikan timeline-data.js selalu fresh
node "$ROOT_DIR/scripts/sync-engine.js" "$EPISODE"
if [[ ! -f "$EPISODE_DIR/timeline-data.js" ]]; then
  node "$ROOT_DIR/scripts/generate-timeline.js" "$EPISODE"
fi

if [[ -x "$ROOT_DIR/node_modules/.bin/hyperframes" ]]; then
  HYPERFRAMES_CMD=("$ROOT_DIR/node_modules/.bin/hyperframes")
else
  HYPERFRAMES_CMD=(npx hyperframes)
fi

shift || true
echo "[preview] Membuka HyperFrames Studio untuk episodes/$EPISODE..."
exec "${HYPERFRAMES_CMD[@]}" preview "episodes/$EPISODE" "$@"
