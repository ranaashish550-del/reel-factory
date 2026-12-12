# tts_long.py SCRIPT_TXT WORKDIR
# Long scripts: voice in chunks of ~5 paragraphs using tools/tts.py (one request per chunk),
# then joins them into WORKDIR/vf.wav and WORKDIR/times.json for all paragraphs.
import sys, os, json, subprocess, time
import numpy as np
from scipy.io import wavfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = sys.argv[1], sys.argv[2]
paras = [p.strip() for p in open(SRC, encoding='utf-8').read().split('\n\n') if p.strip()]
CH = 5
chunks = [paras[i:i + CH] for i in range(0, len(paras), CH)]
audio, times, off, SR = [], [], 0.0, 24000
for k, ch in enumerate(chunks):
    d = f'{OUT}/c{k:02d}'
    os.makedirs(d, exist_ok=True)
    open(f'{d}/s.txt', 'w', encoding='utf-8').write('\n\n'.join(ch))
    for attempt in range(3):
        r = subprocess.run([sys.executable, f'{ROOT}/tools/tts.py', f'{d}/s.txt', d])
        if r.returncode == 0:
            break
        time.sleep(30)
    else:
        sys.exit(f'voice failed on chunk {k}')
    sr, x = wavfile.read(f'{d}/vf.wav')
    assert sr == SR
    t = json.load(open(f'{d}/times.json'))
    times += [[a + off, b + off] for a, b in t]
    audio.append(x)
    off += len(x) / SR
    print(f'chunk {k + 1}/{len(chunks)} ok, total {off:.1f}s', flush=True)
    time.sleep(8)
wavfile.write(f'{OUT}/vf.wav', SR, np.concatenate(audio))
json.dump(times, open(f'{OUT}/times.json', 'w'))
print('voice done', round(off, 1), 's', flush=True)
