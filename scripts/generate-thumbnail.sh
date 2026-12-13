#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

EPISODE="${1:-episode23}"
EPISODE_DIR="$ROOT_DIR/episodes/$EPISODE"

if [[ ! -d "$EPISODE_DIR" ]]; then
  echo "[thumbnail] Error: Folder episode tidak ditemukan: episodes/$EPISODE" >&2
  exit 1
fi

OUTPUT_DIR="$EPISODE_DIR/output"
FINAL_VIDEO="$OUTPUT_DIR/final.mp4"
THUMB_OUT="$OUTPUT_DIR/thumbnail.png"
META_JSON="$EPISODE_DIR/meta.json"

mkdir -p "$OUTPUT_DIR"

# Ambil timestamp hook terbaik (default 0.5s, atau dari meta.json thumbnailTime / THUMB_TIME)
THUMB_TIME="${THUMB_TIME:-}"
if [[ -z "$THUMB_TIME" && -f "$META_JSON" ]]; then
  THUMB_TIME="$(node -e "const m=JSON.parse(require('fs').readFileSync('$META_JSON','utf8')); if(typeof m.thumbnailTime==='number') console.log(m.thumbnailTime);" 2>/dev/null || true)"
fi
THUMB_TIME="${THUMB_TIME:-0.5}"

if [[ -f "$FINAL_VIDEO" ]] && command -v ffmpeg >/dev/null 2>&1; then
  echo "[thumbnail] Mengekstrak thumbnail dari $FINAL_VIDEO pada t=${THUMB_TIME}s..."
  ffmpeg -y -hide_banner -loglevel error \
    -ss "$THUMB_TIME" \
    -i "$FINAL_VIDEO" \
    -frames:v 1 \
    -q:v 2 \
    "$THUMB_OUT"
  echo "[thumbnail] Tersimpan di: $THUMB_OUT"
  exit 0
fi

# Fallback jika final.mp4 belum ada: capture langsung via HyperFrames snapshot
node "$ROOT_DIR/scripts/sync-engine.js" "$EPISODE" >/dev/null
if [[ ! -f "$EPISODE_DIR/timeline-data.js" ]]; then
  node "$ROOT_DIR/scripts/generate-timeline.js" "$EPISODE" >/dev/null
fi

if [[ -x "$ROOT_DIR/node_modules/.bin/hyperframes" ]]; then
  HYPERFRAMES_CMD=("$ROOT_DIR/node_modules/.bin/hyperframes")
else
  HYPERFRAMES_CMD=(npx hyperframes)
fi

TMP_SNAP_DIR="$OUTPUT_DIR/.thumb-tmp"
rm -rf "$TMP_SNAP_DIR"
echo "[thumbnail] Mengambil snapshot komposisi episodes/$EPISODE pada t=${THUMB_TIME}s..."
"${HYPERFRAMES_CMD[@]}" snapshot "episodes/$EPISODE" --at "$THUMB_TIME" --output "$TMP_SNAP_DIR" >/dev/null

CAPTURED_FRAME="$(find "$TMP_SNAP_DIR" -maxdepth 1 -name 'frame-00-*.png' | head -n 1 || true)"
if [[ -z "$CAPTURED_FRAME" || ! -f "$CAPTURED_FRAME" ]]; then
  echo "[thumbnail] Error: Gagal mengekstrak frame thumbnail." >&2
  rm -rf "$TMP_SNAP_DIR"
  exit 1
fi

cp -f "$CAPTURED_FRAME" "$THUMB_OUT"
rm -rf "$TMP_SNAP_DIR"
echo "[thumbnail] Tersimpan di: $THUMB_OUT"
