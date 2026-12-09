# build.py WORKDIR stills|clips [start_index] [indices...]
# Draws the episode (WORKDIR/ep.js) in headless Chromium and encodes one MP4 per shot.
import sys, os, json, base64, subprocess
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D, mode = os.path.abspath(sys.argv[1]), sys.argv[2]
tm = open(f'{D}/times.json').read() if os.path.exists(f'{D}/times.json') else 'null'
src = ''.join(open(p, encoding='utf-8').read() + '\n' for p in
              (f'{ROOT}/engine/lib.js', f'{ROOT}/engine/gl.js', f'{ROOT}/engine/kit.js', f'{D}/ep.js', f'{ROOT}/engine/engine4.js'))
open(f'{D}/ep.html', 'w', encoding='utf-8').write(
    '<!doctype html><meta charset=utf-8><canvas id=c width=1080 height=1920></canvas><script>window.TIMES=' + tm + ';\n' + src + '</script>')
FONTS = "Promise.all([...[600,700,800,900].map(w=>document.fonts.load(w+' 40px Montserrat')),document.fonts.load('40px Anton'),document.fonts.load('900 40px Bitter'),document.fonts.load('700 40px Gelasio'),document.fonts.load('italic 700 40px Gelasio'),document.fonts.load('40px Archivo Black'),document.fonts.load('800 40px DM Sans'),document.fonts.load('600 40px DM Sans')])"
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'file://{D}/ep.html')
    pg.evaluate(FONTS)
    if errs:
        sys.exit('Page error: ' + errs[0])
    sh = pg.evaluate('SHOTS')
    grab = lambda t: base64.b64decode(pg.evaluate("t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.93)}", t).split(',')[1])
    if mode == 'stills':
        json.dump({'shots': sh, 'T': pg.evaluate('TOTAL'), 'VE': pg.evaluate('VE')}, open(f'{D}/shots.json', 'w'))
        print(pg.evaluate('TOTAL'), [(s['n'], round(s['d'], 1)) for s in sh])
        for i, s in enumerate(sh):
            open(f'{D}/k{i:02d}.jpg', 'wb').write(grab(s['s'] + s['d'] * .85))
    else:
        idx = list(map(int, sys.argv[4:])) if len(sys.argv) > 4 else range(int(sys.argv[3]), len(sh), 2)
        for i in idx:
            s = sh[i]; o = f'{D}/w{i:02d}.mp4'; t = f'{D}/t{i:02d}.mp4'
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                                   '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-crf', '20',
                                   '-maxrate', '9M', '-bufsize', '18M', '-preset', 'veryfast', '-colorspace', 'bt709', '-color_primaries', 'bt709',
                                   '-color_trc', 'bt709', '-video_track_timescale', '30000', t], stdin=subprocess.PIPE)
            for f in range(round(s['s'] * 30), round((s['s'] + s['d']) * 30)):
                ff.stdin.write(grab(f / 30 + 1e-5))
            ff.stdin.close()
            if ff.wait() == 0:
                os.rename(t, o)
            else:
                sys.exit(f'encode failed for shot {i}')
            print('shot', i, 'done', flush=True)
    b.close()
