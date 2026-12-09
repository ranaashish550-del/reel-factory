# aitest.py episodes/ttaNN  ->  runs every prompt in test.json through Gemini, saves the exact answers in result.json
import json, os, sys, time, urllib.request
D = sys.argv[1]; T = json.load(open(f'{D}/test.json', encoding='utf-8'))
key = os.environ['GEMINI_API_KEY'].strip()
models = [T['model']] if T.get('model') else ['gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3-flash', 'gemini-2.5-flash']
import urllib.error
def ask(m, prompt):
    body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': prompt}]}]}).encode()
    rq = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', body, {'Content-Type': 'application/json', 'x-goog-api-key': key})
    r = json.load(urllib.request.urlopen(rq, timeout=120))
    return ''.join(x.get('text', '') for x in r['candidates'][0]['content']['parts'])
model = None
for m in models:
    try:
        ask(m, 'Say OK.'); model = m; break
    except urllib.error.HTTPError as e:
        print('model', m, 'not usable:', e.code)
if not model: sys.exit('no Gemini text model available')
print('using', model)
out = {'model': model, 'ran_at': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), 'runs': []}
for p in T['prompts']:
    txt = ask(model, p['prompt'])
    out['runs'].append({'id': p['id'], 'prompt': p['prompt'], 'answer': txt})
    print('==', p['id'], '\n', txt, '\n')
json.dump(out, open(f'{D}/result.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
