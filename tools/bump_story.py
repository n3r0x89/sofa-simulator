#!/usr/bin/env python3
"""Neue Version für den Story-Test (story/).

  python3 tools/bump_story.py          -> Versionsnummer +1 (Spiel, Ladeprogramm, Banner, Offline-Speicher)
  python3 tools/bump_story.py --check  -> nur Syntax prüfen, nichts hochzählen

Das Spiel liegt in story/js/*.js. index.html lädt die Dateien in der Reihenfolge der Liste F
und startet sie zusammen als ein Programm. Neue Datei = in die Liste F in index.html eintragen.
"""
import os, re, sys, subprocess, tempfile

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = f'{R}/story'

def files(html):
    m = re.search(r"F=\[([^\]]*)\]", html)
    return re.findall(r"'([^']+\.js)'", m.group(1))

def syntax(d):
    html = open(f'{d}/index.html', encoding='utf-8').read()
    src = '{\n' + '\n'.join(open(f'{d}/js/{f}', encoding='utf-8').read() for f in files(html)) + '\n}\n'
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write(src)
    r = subprocess.run(['node', '--check', t.name], capture_output=True, text=True)
    os.unlink(t.name)
    if r.returncode:
        sys.exit('SYNTAXFEHLER:\n' + r.stderr[-1500:])

def write_sw(d, prefix, ver, html):
    sw = open(f'{d}/sw.js', encoding='utf-8').read()
    sw = re.sub(r"const C='[a-z0-9-]+';", f"const C='{prefix}{ver}';", sw)
    sw = re.sub(r"startsWith\('[^']*'\)", f"startsWith('{prefix}')", sw)
    code = [f"'./style.css?v={ver}'"] + [f"'./js/{f}?v={ver}'" for f in files(html)]
    sw = re.sub(r"const CODE=\[[^\]]*\];\n?", '', sw)
    sw = sw.replace("const CORE=", "const CODE=[" + ','.join(code) + "];\nconst CORE=", 1)
    sw = sw.replace("c.addAll(CORE)", "c.addAll(CORE.concat(CODE))")
    open(f'{d}/sw.js', 'w', encoding='utf-8').write(sw)

if __name__ == '__main__':
    syntax(D)
    if '--check' in sys.argv:
        print('Syntax OK'); sys.exit(0)
    html = open(f'{D}/index.html', encoding='utf-8').read()
    old = int(re.search(r'const V=(\d+)', html).group(1)); v = old + 1
    html = html.replace(f'const V={old},', f'const V={v},').replace(f'style.css?v={old}', f'style.css?v={v}').replace(f'STORY-TEST {old}', f'STORY-TEST {v}')
    open(f'{D}/index.html', 'w', encoding='utf-8').write(html)
    k = f'{D}/js/01-kern.js'; s = open(k, encoding='utf-8').read()
    s = re.sub(r'const APPVER=\d+;', f'const APPVER={v};', s, count=1); open(k, 'w', encoding='utf-8').write(s)
    write_sw(D, 'sofa-story-', v, html)
    print('Story-Test Version', v)
