#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

EPISODE="${1:-episode23}"
EPISODE_DIR="$ROOT_DIR/episodes/$EPISODE"

if [[ ! -d "$EPISODE_DIR" ]]; then
  echo "[render] Error: Folder episode tidak ditemukan: episodes/$EPISODE" >&2
  echo "[render] Buat dulu dengan: npm run new:episode $EPISODE" >&2
  exit 1
fi

TIMELINE_FILE="$EPISODE_DIR/timeline.json"
AUDIO_FILE="$EPISODE_DIR/voiceover.mp3"
OUTPUT_DIR="$EPISODE_DIR/output"
TEMP_VIDEO="$OUTPUT_DIR/temp_render.mp4"
FINAL_VIDEO="$OUTPUT_DIR/final.mp4"
FPS="${FPS:-30}"

mkdir -p "$OUTPUT_DIR"

# 1. Sinkronkan engine inti & pastikan timeline terbaru sudah ter-generate
node "$ROOT_DIR/scripts/generate-timeline.js" "$EPISODE"

if [[ ! -f "$TIMELINE_FILE" ]]; then
  echo "[render] Error: $TIMELINE_FILE tidak ditemukan." >&2
  exit 1
fi

# 2. Pilih binary HyperFrames lokal jika ada, fallback ke npx
if [[ -x "$ROOT_DIR/node_modules/.bin/hyperframes" ]]; then
  HYPERFRAMES_CMD=("$ROOT_DIR/node_modules/.bin/hyperframes")
else
  HYPERFRAMES_CMD=(npx hyperframes)
fi

echo "[render] Merender episodes/$EPISODE (${FPS}fps, 1080x1920) dengan HyperFrames..."
"${HYPERFRAMES_CMD[@]}" render \
  --fps "$FPS" \
  --output "$TEMP_VIDEO" \
  "$EPISODE_DIR"

if [[ ! -f "$TEMP_VIDEO" ]]; then
  echo "[render] Error: File sementara $TEMP_VIDEO tidak ditemukan setelah proses render." >&2
  exit 1
fi

# 3. Gabungkan dengan voiceover.mp3 menggunakan ffmpeg two-pass loudnorm (-14 LUFS) jika tersedia
if [[ -f "$AUDIO_FILE" ]]; then
  if ! command -v ffmpeg >/dev/null 2>&1; then
    echo "[render] Error: ffmpeg tidak ditemukan di PATH, tidak dapat menggabungkan audio." >&2
    exit 1
  fi

  echo "[render] Mengukur loudness audio (pass 1) -> target -14 LUFS..."
  LOUDNORM_JSON="$(ffmpeg -hide_banner -i "$AUDIO_FILE" -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | awk '/\{/,/\}/')"
  MEASURED_I="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_i)")"
  MEASURED_TP="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_tp)")"
  MEASURED_LRA="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_lra)")"
  MEASURED_THRESH="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_thresh)")"
  OFFSET="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.target_offset)")"

  echo "[render] Menggabungkan video dengan $AUDIO_FILE (two-pass loudnorm -14 LUFS) -> $FINAL_VIDEO..."
  ffmpeg -y \
    -i "$TEMP_VIDEO" \
    -i "$AUDIO_FILE" \
    -map 0:v:0 \
    -map 1:a:0 \
    -c:v copy \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${MEASURED_I}:measured_TP=${MEASURED_TP}:measured_LRA=${MEASURED_LRA}:measured_thresh=${MEASURED_THRESH}:offset=${OFFSET}:linear=true" \
    -c:a aac \
    -b:a 192k \
    -shortest \
    -movflags +faststart \
    "$FINAL_VIDEO"

  rm -f "$TEMP_VIDEO"
  echo "[render] Selesai! Video dengan audio tersimpan di: $FINAL_VIDEO"
else
  mv -f "$TEMP_VIDEO" "$FINAL_VIDEO"
  echo "[render] Catatan: $AUDIO_FILE tidak ditemukan, video disimpan tanpa audio."
  echo "[render] Selesai! Video tersimpan di: $FINAL_VIDEO"
fi
