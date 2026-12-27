#!/usr/bin/env python3
"""Bringt den Story-Test (story/) ins Live-Spiel (v2/).

  python3 tools/release_story.py          -> schreibt v2/index.html, v2/style.css, v2/js/*, kopiert Bilder, erneuert sw.js
  python3 tools/release_story.py --check  -> nur prüfen, nichts schreiben

Danach: git add -A && git commit && git push (die Seite baut sich dann selbst).
"""
import os, re, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bump_story import files, syntax, write_sw

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S, V = f'{R}/story', f'{R}/v2'
check = '--check' in sys.argv

def live(s):
    s = re.sub(r'<body><div style="position:fixed;left:50%;top:0;[^"]*">STORY-TEST \d+</div>', '<body>', s, count=1)
    s = s.replace('<title>Assi Simulator STORY</title><meta name="robots" content="noindex,nofollow">', '<title>Assi Simulator</title>')
    s = s.replace('sofastory', 'sofasim')
    s = s.replace('assisim-rangliste-n3r0x89-story', 'assisim-rangliste-n3r0x89-v2')
    s = s.replace("'sofa-story-'", "'sofa-v2-'")
    s = s.replace("'TEST-Version '+APPVER", "'Version '+APPVER")
    return s

syntax(S)
html = open(f'{S}/index.html', encoding='utf-8').read()
out = {'index.html': live(html), 'style.css': live(open(f'{S}/style.css', encoding='utf-8').read())}
for f in files(html):
    out[f'js/{f}'] = live(open(f'{S}/js/{f}', encoding='utf-8').read())

bad = sorted({f'{x} ({k})' for k, s in out.items() for x in ('sofastory', 'STORY-TEST', 'noindex', 'n3r0x89-story', "'sofa-story-'") if x in s})
ver = re.search(r'const APPVER=(\d+)', out['js/01-kern.js']).group(1)
if bad:
    sys.exit('FEHLER, noch Test-Reste drin: ' + ', '.join(bad))
print('Live-Build aus Story-Test, Version', ver, '-', len(out) - 2, 'Programmdateien')
if check:
    sys.exit(0)

if os.path.isdir(f'{V}/js'):
    shutil.rmtree(f'{V}/js')
os.makedirs(f'{V}/js')
for k, s in out.items():
    open(f'{V}/{k}', 'w', encoding='utf-8').write(s)
n = 0
for sub in ('sprites', 'sounds'):
    d = f'{S}/{sub}'
    if not os.path.isdir(d):
        continue
    for f in os.listdir(d):
        src, dst = f'{d}/{f}', f'{V}/{sub}/{f}'
        if not os.path.exists(dst) or open(src, 'rb').read() != open(dst, 'rb').read():
            shutil.copy(src, dst); n += 1
shutil.copy(f'{S}/sw.js', f'{V}/sw.js')
write_sw(V, 'sofa-v2-', ver, out['index.html'])
syntax(V)
print(f'LIVE: Version {ver} nach v2/ geschrieben, {n} Bild-/Tondateien neu')
