# tts.py SCRIPT_TXT WORKDIR
# Makes the voice with Gemini TTS, one call per paragraph, and writes
# WORKDIR/vf.wav (24 kHz mono) and WORKDIR/times.json ([[start,end],...] per paragraph).
# The key is read from the GEMINI_API_KEY environment variable (a GitHub secret). It is never printed.
import base64, json, os, sys, time, urllib.request, urllib.error
import numpy as np
from scipy.io import wavfile

SRC, OUT = sys.argv[1], sys.argv[2]
KEY = os.environ.get('GEMINI_API_KEY', '').strip()
if not KEY:
    sys.exit('GEMINI_API_KEY is not set. Add it in GitHub: Settings > Secrets and variables > Actions.')
if not KEY.isascii() or ' ' in KEY or len(KEY) < 30:
    sys.exit('GEMINI_API_KEY looks wrong (it has dots, spaces or is too short). It may be the hidden ••• version. '
             'In Google AI Studio open the key, use its Copy button, and paste the full key into the GitHub secret again.')
MODELS = [m for m in os.environ.get('TTS_MODELS', 'gemini-3.8-flash-tts,gemini-2.5-flash-preview-tts').split(',') if m]
VOICE = os.environ.get('TTS_VOICE', 'Charon')
STYLE = ('Confident young Indian male storyteller. Natural Indian accent, fluent Hinglish, like a smart friend '
         'sharing a secret. Fast and conversational. Build suspense before each reveal. Serious on warnings, '
         'warm at the end. Never sound like a teacher, newsreader or robot.')
SR, GAP, LEAD = 24000, 0.42, 0.10

paras = [p.strip().replace('\n', ' ') for p in open(SRC, encoding='utf-8').read().split('\n\n') if p.strip()]

def call(model, text, first):
    style = STYLE + (' Say the first line with a strong hook.' if first else '')
    body = {'contents': [{'parts': [{'text': f'{style}\n\nRead this aloud exactly, in Roman-script Hinglish:\n{text}'}]}],
            'generationConfig': {'responseModalities': ['AUDIO'],
                                 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOICE}}}}}
    req = urllib.request.Request(
        f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
        data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
    with urllib.request.urlopen(req, timeout=180) as r:
        j = json.load(r)
    part = j['candidates'][0]['content']['parts'][0]['inlineData']
    return np.frombuffer(base64.b64decode(part['data']), dtype='<i2').astype(np.float32) / 32768

def speak(text, first):
    err = None
    for model in MODELS:
        for attempt in range(4):
            try:
                return call(model, text, first)
            except urllib.error.HTTPError as e:
                err = f'{model}: HTTP {e.code} {e.read()[:300]!r}'
                if e.code in (400, 404):
                    break  # wrong model name, try the next one
                time.sleep(8 * (attempt + 1))
            except Exception as e:  # network hiccup or empty answer
                err = f'{model}: {e}'
                time.sleep(8 * (attempt + 1))
    sys.exit('Voice failed: ' + str(err))

def trim(x, th=0.012):
    i = np.where(np.abs(x) > th)[0]
    if not len(i):
        return x
    return x[max(0, i[0] - int(.03 * SR)):i[-1] + int(.06 * SR)]

audio, times, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
for n, p in enumerate(paras):
    x = trim(speak(p, n == 0))
    times.append([round(t, 2), round(t + len(x) / SR, 2)])
    audio += [x, np.zeros(int(GAP * SR), np.float32)]
    t += len(x) / SR + GAP
    print(f'paragraph {n + 1}/{len(paras)}: {len(x) / SR:.1f}s', flush=True)
y = np.concatenate(audio)
y = y / max(1e-6, np.abs(y).max()) * 0.89
os.makedirs(OUT, exist_ok=True)
wavfile.write(f'{OUT}/vf.wav', SR, (y * 32767).astype(np.int16))
json.dump(times, open(f'{OUT}/times.json', 'w'))
print('voice done', round(t, 1), 's')
