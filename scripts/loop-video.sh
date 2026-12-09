#!/bin/bash
# Prepare a silent looping clip for a grinder feature card.
# Usage: scripts/loop-video.sh clip.mov [clip2.mov ...]
# Writes clip-loop.mp4 beside each file: 4:5, 960 x 1200, H.264, no audio, fast start.
# Needs ffmpeg: brew install ffmpeg

set -euo pipefail

if ! command -v ffmpeg >/dev/null; then
  echo "ffmpeg is not installed. Run: brew install ffmpeg" >&2
  exit 1
fi

for input in "$@"; do
  output="${input%.*}-loop.mp4"
  # Scale to cover 960 x 1200, then crop the middle. Cap at 10 seconds and 25 fps.
  ffmpeg -y -loglevel error -i "$input" -t 10 -an -r 25 \
    -vf "scale=960:1200:force_original_aspect_ratio=increase,crop=960:1200" \
    -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow \
    -crf 26 -maxrate 2500k -bufsize 5000k -movflags +faststart \
    "$output"

  bytes=$(stat -f%z "$output")
  echo "$output  $(awk "BEGIN { printf \"%.1f\", $bytes / 1048576 }") MB"
  if [ "$bytes" -gt 3145728 ]; then
    echo "  Over 3 MB. Trim a second or raise -crf to 28 in this script." >&2
  fi
done
