# tts.py SCRIPT_TXT WORKDIR
# Makes the voice with Gemini TTS (one call for the whole script, split at the paragraph pauses; per-paragraph calls only as a fallback), and writes
# WORKDIR/vf.wav (24 kHz mono) and WORKDIR/times.json ([[start,end],...] per paragraph).
# The key is read from the GEMINI_API_KEY environment variable (a GitHub secret). It is never printed.
# Each paragraph is length-checked: if the model read the directions aloud (audio far too long),
# the next, simpler prompt style is tried.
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
STYLE = ('Confident young Indian male storyteller with a natural Indian accent, speaking fluent Hinglish like a '
         'smart friend sharing a secret. Fast and conversational, suspense before reveals, serious on warnings, warm at the end.')
# Optional per-episode override (e.g. Kids Mania): episodes/<id>/voice.json {"voice": "...", "style": "..."}
MAXW = 0.55
_vj = os.path.join(os.path.dirname(SRC), 'voice.json')
if os.path.exists(_vj):
    _v = json.load(open(_vj, encoding='utf-8'))
    VOICE = _v.get('voice', VOICE); STYLE = _v.get('style', STYLE)
    MAXW = float(_v.get('max_per_word', 0.55))
SR, GAP, LEAD = 24000, 0.42, 0.10

paras = [p.strip().replace('\n', ' ') for p in open(SRC, encoding='utf-8').read().split('\n\n') if p.strip()]

def ask(model, text, how):
    gen = {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOICE}}}}
    if how == 'system':
        body = {'systemInstruction': {'parts': [{'text': STYLE}]}, 'contents': [{'parts': [{'text': text}]}], 'generationConfig': gen}
    elif how == 'prefix':
        body = {'contents': [{'parts': [{'text': 'Say confidently, fast and conversational, in a natural Indian Hinglish accent: ' + text}]}], 'generationConfig': gen}
    else:
        body = {'contents': [{'parts': [{'text': text}]}], 'generationConfig': gen}
    req = urllib.request.Request(
        f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
        data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
    with urllib.request.urlopen(req, timeout=180) as r:
        j = json.load(r)
    part = j['candidates'][0]['content']['parts'][0]['inlineData']
    return np.frombuffer(base64.b64decode(part['data']), dtype='<i2').astype(np.float32) / 32768

def trim(x, th=0.012):
    i = np.where(np.abs(x) > th)[0]
    if not len(i):
        return x
    return x[max(0, i[0] - int(.03 * SR)):i[-1] + int(.06 * SR)]

def ok_len(x, text):
    words = len(text.split())
    d = len(x) / SR
    return words * 0.17 <= d <= words * MAXW + 2.0, d

def speak(text):
    err = None
    for model in MODELS:
        for how in ('plain',):  # script text only: any direction text gets read aloud
            for attempt in range(6):
                try:
                    x = trim(ask(model, text, how))
                    good, d = ok_len(x, text)
                    if good:
                        return x, f'{model}/{how}'
                    err = f'{model}/{how}: length {d:.1f}s does not fit {len(text.split())} words'
                    print('  retry:', err, flush=True)
                    break  # try the next prompt style
                except urllib.error.HTTPError as e:
                    err = f'{model}/{how}: HTTP {e.code} {e.read()[:1200]!r}'
                    print('  retry:', err, flush=True)
                    if e.code in (400, 404) or 'PerDay' in err or 'per_day' in err:
                        break
                    time.sleep(30 * (attempt + 1) if '429' in str(err) else 12 * (attempt + 1))
                except Exception as e:
                    err = f'{model}/{how}: {e}'
                    print('  retry:', err, flush=True)
                    time.sleep(30 * (attempt + 1) if '429' in str(err) else 12 * (attempt + 1))
    sys.exit('Voice failed: ' + str(err))

def split_whole(x, n):
    """Split one long take into n paragraph clips at the n-1 longest pauses (paragraph breaks pause longest)."""
    w = int(.02 * SR); fr = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same'))[::w]
    quiet = fr < 0.01; runs = []; i = 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            if j - i >= 9 and i > 0 and j < len(quiet): runs.append((j - i, i, j))
            i = j
        else: i += 1
    if len(runs) < n - 1: return None
    cut = sorted(sorted(runs, reverse=True)[:n - 1], key=lambda r: r[1])
    pts = [0] + [((a + b) // 2) * w for _, a, b in cut] + [len(x)]
    return [trim(x[pts[k]:pts[k + 1]]) for k in range(n)]


def split_aligned(x, paras):
    """Split one take at pauses closest to where each paragraph should end (by word count).
    Short paragraphs have sentence pauses as long as paragraph pauses, so 'longest pauses' alone can misplace cuts."""
    n = len(paras); w = int(.02 * SR)
    fr = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same'))[::w]
    quiet = fr < 0.012; runs = []; i = 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            if j - i >= 5 and i > 0 and j < len(quiet): runs.append(((i + j) / 2, j - i))
            i = j
        else: i += 1
    loud = np.where(~quiet)[0]
    if len(loud) == 0 or len(runs) < n - 1: return None
    s0, s1 = loud[0], loud[-1]
    words = [len(p.split()) for p in paras]; tot = sum(words); cum = 0; cuts = []; last = s0
    for k in range(n - 1):
        cum += words[k]; exp = s0 + (s1 - s0) * cum / tot; win = (s1 - s0) * 0.12
        cand = [r for r in runs if r[0] > last + 10 and abs(r[0] - exp) <= win]
        if not cand: cand = [r for r in runs if r[0] > last + 10]
        if not cand: return None
        best = max(cand, key=lambda r: r[1] - abs(r[0] - exp) / max(win, 1) * 6) if cand else None
        cuts.append(best[0]); last = best[0]
    pts = [0] + [int(c) * w for c in cuts] + [len(x)]
    return [trim(x[pts[k]:pts[k + 1]]) for k in range(n)]

def ok_loose(x, text):
    words = len(text.split()); d = len(x) / SR
    return words * 0.12 <= d <= words * 0.7 + 2.0

clips, used = None, ''
if os.environ.get('TTS_MODE', 'whole') == 'whole' and len(paras) > 1:
    try:
        whole, used = speak('\n\n'.join(paras))
        c = split_whole(whole, len(paras))
        if c and all(ok_len(cl, p)[0] for cl, p in zip(c, paras)):
            clips = c; print(f'voice: one request for {len(paras)} paragraphs via {used}', flush=True)
        elif (c2 := split_aligned(whole, paras)) and all(ok_loose(cl, p) for cl, p in zip(c2, paras)):
            clips = c2; print(f'voice: one request, split by word position, via {used}', flush=True)
        else:
            print('voice: could not split the single take cleanly, falling back to one request per paragraph', flush=True)
    except SystemExit as e:
        print('voice: single take failed:', e, flush=True)
if clips is None:
    clips = []
    for n, p in enumerate(paras):
        if n: time.sleep(15)  # gentle pace: stay under the voice quota
        x, used = speak(p); clips.append(x)
audio, times, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
for n, x in enumerate(clips):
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
