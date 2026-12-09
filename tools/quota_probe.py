# Sends one tiny voice request per model and prints Google's full reply (no key is printed).
import json, os, urllib.request, urllib.error
key = os.environ['GEMINI_API_KEY'].strip()
for m in ('gemini-3.8-flash-tts', 'gemini-2.5-flash-preview-tts'):
    body = json.dumps({'contents': [{'parts': [{'text': 'Namaste.'}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': 'Charon'}}}}}).encode()
    rq = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', body, {'Content-Type': 'application/json', 'x-goog-api-key': key})
    try:
        urllib.request.urlopen(rq, timeout=60); print(m, 'OK')
    except urllib.error.HTTPError as e:
        print(m, e.code); print(e.read().decode()[:3000])
