# aitest.py episodes/ttaNN  ->  runs every prompt in test.json through Gemini, saves the exact answers in result.json
import json, os, sys, time, urllib.request
D = sys.argv[1]; T = json.load(open(f'{D}/test.json', encoding='utf-8'))
key = os.environ['GEMINI_API_KEY'].strip()
model = T.get('model', 'gemini-2.5-flash')
out = {'model': model, 'ran_at': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), 'runs': []}
for p in T['prompts']:
    body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': p['prompt']}]}]}).encode()
    rq = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent', body,
                                {'Content-Type': 'application/json', 'x-goog-api-key': key})
    r = json.load(urllib.request.urlopen(rq, timeout=120))
    txt = ''.join(x.get('text', '') for x in r['candidates'][0]['content']['parts'])
    out['runs'].append({'id': p['id'], 'prompt': p['prompt'], 'answer': txt})
    print('==', p['id'], '\n', txt, '\n')
json.dump(out, open(f'{D}/result.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
