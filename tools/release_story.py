#!/usr/bin/env python3
"""Bringt den Story-Test (story/) ins Live-Spiel (v2/).

  python3 tools/release_story.py          -> schreibt v2/index.html, kopiert Story-Bilder, erhöht sw.js
  python3 tools/release_story.py --check  -> nur prüfen, nichts schreiben

Danach: git add -A && git commit && git push (die Seite baut sich dann selbst).
"""
import os, re, shutil, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
check = '--check' in sys.argv

s = open(f'{R}/story/index.html', encoding='utf-8').read()
s = re.sub(r'<body><div style="position:fixed;left:50%;top:0;[^"]*">STORY-TEST \d+</div>', '<body>', s, count=1)
s = s.replace('<title>Assi Simulator STORY</title><meta name="robots" content="noindex,nofollow">', '<title>Assi Simulator</title>')
s = s.replace('sofastory', 'sofasim')
s = s.replace('assisim-rangliste-n3r0x89-story', 'assisim-rangliste-n3r0x89-v2')
s = s.replace("'sofa-story-'", "'sofa-v2-'")
s = s.replace("'TEST-Version '+APPVER", "'Version '+APPVER")

bad = [x for x in ('sofastory', 'STORY-TEST', 'noindex', 'n3r0x89-story', "'sofa-story-'") if x in s]
ver = re.search(r'const APPVER=(\d+)', s).group(1)
if bad:
    sys.exit('FEHLER, noch Test-Reste drin: ' + ', '.join(bad))
print('Live-Build aus Story-Test, Version', ver)
if check:
    sys.exit(0)

open(f'{R}/v2/index.html', 'w', encoding='utf-8').write(s)
n = 0
for sub in ('sprites', 'sounds'):
    d = f'{R}/story/{sub}'
    if not os.path.isdir(d):
        continue
    for f in os.listdir(d):
        src, dst = f'{d}/{f}', f'{R}/v2/{sub}/{f}'
        if not os.path.exists(dst) or open(src, 'rb').read() != open(dst, 'rb').read():
            shutil.copy(src, dst); n += 1
sw = open(f'{R}/v2/sw.js').read()
sw = re.sub(r"const C='sofa-v2-\d+';", f"const C='sofa-v2-{ver}';", sw)
open(f'{R}/v2/sw.js', 'w').write(sw)
print(f'LIVE: Version {ver} nach v2/ geschrieben, {n} Bild-/Tondateien neu')
