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
SFX_FILE="$EPISODE_DIR/sfx.wav"
OUTPUT_DIR="$EPISODE_DIR/output"
TEMP_VIDEO="$OUTPUT_DIR/temp_render.mp4"
FINAL_VIDEO="$OUTPUT_DIR/final.mp4"
FPS="${FPS:-30}"

mkdir -p "$OUTPUT_DIR"

# 1. Sinkronkan engine inti, timeline terbaru, SFX lokal, dan metadata upload
node "$ROOT_DIR/scripts/generate-timeline.js" "$EPISODE"
node "$ROOT_DIR/scripts/generate-sfx.js" "$EPISODE"
node "$ROOT_DIR/scripts/generate-metadata.js" "$EPISODE"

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

# 3. Gabungkan video dengan voiceover.mp3 dan/atau sfx.wav (two-pass loudnorm -14 LUFS)
if [[ -f "$AUDIO_FILE" && -f "$SFX_FILE" ]]; then
  if ! command -v ffmpeg >/dev/null 2>&1; then
    echo "[render] Error: ffmpeg tidak ditemukan di PATH." >&2
    exit 1
  fi
  MIXED_AUDIO="$OUTPUT_DIR/mixed_audio.wav"
  ffmpeg -y -i "$AUDIO_FILE" -i "$SFX_FILE" \
    -filter_complex "[0:a]volume=1.0[vo];[1:a]volume=0.85[sfx];[vo][sfx]amix=inputs=2:duration=first:dropout_transition=0[aout]" \
    -map "[aout]" "$MIXED_AUDIO"
  AUDIO_SOURCE="$MIXED_AUDIO"
elif [[ -f "$AUDIO_FILE" ]]; then
  AUDIO_SOURCE="$AUDIO_FILE"
elif [[ -f "$SFX_FILE" ]]; then
  AUDIO_SOURCE="$SFX_FILE"
else
  AUDIO_SOURCE=""
fi

if [[ -n "$AUDIO_SOURCE" ]]; then
  if ! command -v ffmpeg >/dev/null 2>&1; then
    echo "[render] Error: ffmpeg tidak ditemukan di PATH, tidak dapat menggabungkan audio." >&2
    exit 1
  fi

  echo "[render] Mengukur loudness audio (pass 1) -> target -14 LUFS..."
  LOUDNORM_JSON="$(ffmpeg -hide_banner -i "$AUDIO_SOURCE" -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | awk '/\{/,/\}/')"
  MEASURED_I="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_i)")"
  MEASURED_TP="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_tp)")"
  MEASURED_LRA="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_lra)")"
  MEASURED_THRESH="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.input_thresh)")"
  OFFSET="$(printf '%s' "$LOUDNORM_JSON" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.target_offset)")"

  echo "[render] Menggabungkan video dengan $AUDIO_SOURCE (two-pass loudnorm -14 LUFS) -> $FINAL_VIDEO..."
  ffmpeg -y \
    -i "$TEMP_VIDEO" \
    -i "$AUDIO_SOURCE" \
    -map 0:v:0 \
    -map 1:a:0 \
    -c:v copy \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${MEASURED_I}:measured_TP=${MEASURED_TP}:measured_LRA=${MEASURED_LRA}:measured_thresh=${MEASURED_THRESH}:offset=${OFFSET}:linear=true" \
    -c:a aac \
    -b:a 192k \
    -shortest \
    -movflags +faststart \
    "$FINAL_VIDEO"

  rm -f "$TEMP_VIDEO" "$OUTPUT_DIR/mixed_audio.wav"
  bash "$ROOT_DIR/scripts/generate-thumbnail.sh" "$EPISODE"
  echo "[render] Selesai! Video dengan audio tersimpan di: $FINAL_VIDEO"
  echo "[render] Thumbnail tersimpan di: $OUTPUT_DIR/thumbnail.png"
  echo "[render] Metadata upload (judul & deskripsi) tersimpan di: $OUTPUT_DIR/metadata.md"
else
  mv -f "$TEMP_VIDEO" "$FINAL_VIDEO"
  bash "$ROOT_DIR/scripts/generate-thumbnail.sh" "$EPISODE"
  echo "[render] Catatan: $AUDIO_FILE dan $SFX_FILE tidak ditemukan, video disimpan tanpa audio."
  echo "[render] Selesai! Video tersimpan di: $FINAL_VIDEO"
  echo "[render] Thumbnail tersimpan di: $OUTPUT_DIR/thumbnail.png"
  echo "[render] Metadata upload (judul & deskripsi) tersimpan di: $OUTPUT_DIR/metadata.md"
fi
