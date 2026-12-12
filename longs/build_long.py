# build_long.py LONGDIR WORKDIR [workers] [--stills]
# Renders a 1920x1080 long video with longs/engine_long.js into WORKDIR/v.mp4 (no audio).
import sys, os, json, base64, subprocess
from multiprocessing import Process
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L, D = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
NW = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 2
STILLS = '--stills' in sys.argv
FPS = 30
ep = open(f'{L}/ep.json', encoding='utf-8').read()
paras = [p.strip().replace('\n', ' ') for p in open(f'{L}/script.txt', encoding='utf-8').read().split('\n\n') if p.strip()]
tm = open(f'{D}/times.json').read() if os.path.exists(f'{D}/times.json') else 'null'
html = ('<!doctype html><meta charset=utf-8><canvas id=c width=1920 height=1080></canvas><script>'
        f'window.EP={ep};window.PARAS={json.dumps(paras, ensure_ascii=False)};window.TIMES={tm};\n'
        + open(f'{ROOT}/longs/engine_long.js', encoding='utf-8').read() + '</script>')
open(f'{D}/long.html', 'w', encoding='utf-8').write(html)
FONTS = "Promise.all([document.fonts.load('40px Anton'),document.fonts.load('800 40px \"DM Sans\"'),document.fonts.load('700 40px \"DM Sans\"'),document.fonts.load('600 40px \"DM Sans\"'),document.fonts.load('700 40px Gelasio')])"

def page(p):
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'file://{D}/long.html')
    pg.evaluate(FONTS)
    if errs:
        sys.exit('Page error: ' + errs[0])
    return b, pg

def grab(pg, t):
    return base64.b64decode(pg.evaluate("t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.9)}", t).split(',')[1])

def work(w, ranges):
    with sync_playwright() as p:
        b, pg = page(p)
        for (i, f0, f1) in ranges:
            o, t = f'{D}/part{i:03d}.mp4', f'{D}/tmp{i:03d}.mp4'
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-crf', '21',
                                   '-preset', 'veryfast', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                                   '-video_track_timescale', '30000', t], stdin=subprocess.PIPE)
            for f in range(f0, f1):
                ff.stdin.write(grab(pg, f / FPS + 1e-5))
            ff.stdin.close()
            if ff.wait() != 0:
                sys.exit(f'encode failed {i}')
            os.rename(t, o)
            print(f'worker {w} part {i} done', flush=True)
        b.close()

if __name__ == '__main__':
    with sync_playwright() as p:
        b, pg = page(p)
        T = pg.evaluate('TOTAL')
        shots = pg.evaluate('SHOTS')
        json.dump({'T': T, 'shots': [s for s in shots if s['n'].startswith(('cover', 'chapter', 'cta'))]}, open(f'{D}/shots.json', 'w'))
        if STILLS:
            for s in shots:
                open(f'{D}/k_{s["n"]}.jpg', 'wb').write(grab(pg, s['s'] + s['d'] * .7))
            open(f'{D}/k_000.jpg', 'wb').write(grab(pg, 0))
        b.close()
    print('TOTAL', round(T, 1), 'scenes', len(shots), flush=True)
    if STILLS:
        sys.exit(0)
    N = round(T * FPS); step = FPS * 20
    parts = [(i, f, min(N, f + step)) for i, f in enumerate(range(0, N, step))]
    ps = [Process(target=work, args=(w, parts[w::NW])) for w in range(NW)]
    [x.start() for x in ps]; [x.join() for x in ps]
    if any(x.exitcode for x in ps):
        sys.exit('a worker failed')
    open(f'{D}/parts.txt', 'w').write(''.join(f'file part{i:03d}.mp4\n' for i, _, _ in parts))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-i', f'{D}/parts.txt', '-c', 'copy', f'{D}/v.mp4'], check=True)
    print('video done', flush=True)
