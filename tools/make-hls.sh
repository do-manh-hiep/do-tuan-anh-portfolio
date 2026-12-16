#!/bin/bash
# usage: hls.sh input.mp4 outdir posterTime
set -e
IN="$1"; OUT="$2"; PT="$3"
mkdir -p "$OUT"
openssl rand 16 > "$OUT/k.bin"
IV=$(openssl rand -hex 16)
printf "k.bin\n%s\n%s\n" "$OUT/k.bin" "$IV" > "$OUT/../.keyinfo.txt"
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
WM="drawtext=fontfile=$FONT:text='ĐỖ TUẤN ANH · PORTFOLIO':fontsize=22:fontcolor=white@0.55:shadowcolor=black@0.35:shadowx=1:shadowy=1:x=w-tw-28:y=36"
ffmpeg -v error -y -i "$IN" -vf "scale=720:1280,$WM" -c:v libx264 -preset slow -crf 23 -profile:v main -pix_fmt yuv420p -g 48 -keyint_min 48 -sc_threshold 0 \
  -c:a aac -b:a 128k -ac 2 \
  -hls_time 3 -hls_playlist_type vod -hls_key_info_file "$OUT/../.keyinfo.txt" -hls_segment_filename "$OUT/s%02d.ts" "$OUT/index.m3u8"
ffmpeg -v error -y -ss "$PT" -i "$IN" -frames:v 1 -vf "scale=540:960,$WM" -q:v 4 "$OUT/poster.jpg"
