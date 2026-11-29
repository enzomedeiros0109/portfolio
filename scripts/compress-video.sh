#!/usr/bin/env bash
# Comprime uma gravação de tela em um loop curto e leve para a web.
# Uso: scripts/compress-video.sh <entrada> <saida-sem-extensao> [inicio=0] [duracao=12] [velocidade=1]
# Gera <saida>.webm (AV1), <saida>.mp4 (H.264, fallback) e <saida>-poster.png (primeiro frame).
set -euo pipefail

in="$1"
out="$2"
start="${3:-0}"
dur="${4:-12}"
speed="${5:-1}"

# 24fps, 1280px de largura, sem áudio. setpts acelera trechos parados da gravação.
vf="setpts=PTS/${speed},fps=24,scale=1280:-2:flags=lanczos"

ffmpeg -v error -y -ss "$start" -t "$dur" -i "$in" -an -vf "$vf" \
  -c:v libsvtav1 -crf 38 -preset 6 -pix_fmt yuv420p -svtav1-params tune=0 \
  "$out.webm"

ffmpeg -v error -y -ss "$start" -t "$dur" -i "$in" -an -vf "$vf" \
  -c:v libx264 -crf 28 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart \
  "$out.mp4"

ffmpeg -v error -y -i "$out.mp4" -frames:v 1 "$out-poster.png"

ls -la "$out.webm" "$out.mp4" "$out-poster.png"
