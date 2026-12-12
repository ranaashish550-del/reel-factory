#!/usr/bin/env bash
# make_long.sh NAME  ->  out/long-NAME.mp4 (1920x1080) and out/long-NAME-thumb.jpg
set -euo pipefail
cd "$(dirname "$0")/.."
N=$1; L=longs/$N; W=work/long-$N
rm -rf "$W"; mkdir -p "$W" out
python3 longs/tts_long.py "$L/script.txt" "$W"
python3 longs/build_long.py "$L" "$W" 2 &
P1=$!
wait $P1
python3 tools/music.py "$W"
T=$(python3 -c "import json;print(json.load(open('$W/shots.json'))['T'])")
cd "$W"
ffmpeg -y -loglevel error -i vf.wav -i raw.wav -filter_complex "[0]aresample=48000,volume=-1dB,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,apad,atrim=0:$T,asplit[v1][v2];[1]loudnorm=I=-30:TP=-6,aresample=48000[m];[m][v1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=400[d];[v2]pan=stereo|c0=c0|c1=c0[vs];[vs][d]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]" -map "[o]" -t "$T" mix.wav
ffmpeg -y -loglevel error -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "../../out/long-$N.mp4"
ffmpeg -y -loglevel error -i "../../out/long-$N.mp4" -frames:v 1 -q:v 2 "../../out/long-$N-thumb.jpg"
echo "done out/long-$N.mp4 ($T s)"
