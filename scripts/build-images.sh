#!/usr/bin/env bash
# Turns the SVG drawings in art/<category>/ into small WebP images in images/<category>/.
# Needs: brew install librsvg webp
# Run from the repo root: scripts/build-images.sh
set -euo pipefail
for svg in art/*/*.svg; do
  category=$(basename "$(dirname "$svg")")
  name=$(basename "$svg" .svg)
  mkdir -p "images/$category"
  tmp=$(mktemp -t "$name").png
  rsvg-convert -w 512 -h 512 "$svg" -o "$tmp"          # transparent background
  cwebp -quiet -q 85 -alpha_q 100 "$tmp" -o "images/$category/$name.webp"
  rm -f "$tmp"
  echo "images/$category/$name.webp"
done
