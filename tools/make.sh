#!/usr/bin/env bash
# make.sh NN  ->  out/episode-NN.mp4
# Voice: episodes/NN/voice.wav + times.json if present, otherwise Gemini TTS from script.txt.
set -euo pipefail
cd "$(dirname "$0")/.."
E=$1; D=episodes/$E; W=work/$E
rm -rf "$W"; mkdir -p "$W" out
cp "$D/ep.js" "$W/"
if [ -f "$D/voice.wav" ]; then
  ffmpeg -y -loglevel error -i "$D/voice.wav" -ar 24000 -ac 1 "$W/vf.wav"; cp "$D/times.json" "$W/"
else
  python3 tools/tts.py "$D/script.txt" "$W"
fi
python3 tools/build.py "$W" stills
python3 tools/build.py "$W" clips 0 & P1=$!
python3 tools/build.py "$W" clips 1 & P2=$!
python3 tools/music.py "$W" & P3=$!
wait $P1; wait $P2; wait $P3
N=$(python3 -c "import json;print(len(json.load(open('$W/shots.json'))['shots']))")
[ "$(ls "$W"/w*.mp4 | wc -l)" -eq "$N" ] || { echo "missing shots"; exit 1; }
T=$(python3 -c "import json;print(json.load(open('$W/shots.json'))['T'])")
cd "$W"
ffmpeg -y -loglevel error -i vf.wav -i raw.wav -filter_complex "[0]aresample=48000,volume=-1dB,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,apad,atrim=0:$T,asplit[v1][v2];[1]loudnorm=I=-24:TP=-3,aresample=48000[m];[m][v1]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v2]pan=stereo|c0=c0|c1=c0[vs];[vs][d]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]" -map "[o]" -t "$T" mix.wav
for f in w*.mp4; do echo "file $f"; done > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -c copy cat.mp4
ffmpeg -y -loglevel error -i cat.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "../../out/episode-$E.mp4"
ffmpeg -y -loglevel error -i "../../out/episode-$E.mp4" -vf "fps=1/2,scale=170:-1,tile=12x2" -frames:v 1 "../../out/episode-$E-sheet.jpg"
echo "done out/episode-$E.mp4 ($T s)"
