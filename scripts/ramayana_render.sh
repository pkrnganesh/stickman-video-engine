#!/bin/bash
# usage: scripts/ramayana_render.sh <n> <kanda_folder> <FileName>   (run from stickman/)
# Renders ram<n>-te, re-encodes it at CRF 26 into the series folder, then deletes the intermediate.
set -e
n=$(printf "%02d" $1); dest="/c/Users/potha/Desktop/Claude-Instagram/Ramayana_Telugu/$2/Ep${n}_$3.mp4"
tmp="out/ram${n}_te/render_tmp.mp4"
npx remotion render src/painting/index.ts ram${n}-te "$tmp" --crf=18 --log=error > out/ram${n}_te/render.log 2>&1
ffmpeg -loglevel error -y -i "$tmp" -c:v libx264 -preset slow -crf 26 -tune film -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$dest"
rm -f "$tmp"
ls -la "$dest"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$dest"
