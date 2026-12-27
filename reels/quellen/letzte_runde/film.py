import subprocess,sys
from playwright.sync_api import sync_playwright
D=18.4;F=30
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/reel/reel.html');pg.wait_for_timeout(1200);pg.evaluate("document.fonts.ready")
    if len(sys.argv)>1:
        for i,t in enumerate([.6,2.5,3.3,4.1,4.9,7.3,9.1,10.7,12.8,14.4,17]):
            pg.evaluate(f"R({t})");pg.screenshot(path=f'p{i}.jpg',type='jpeg',quality=80)
    else:
        f=subprocess.Popen('ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf format=yuv420p -c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p stumm.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(int(D*F)):
            pg.evaluate(f"R({i/F})");f.stdin.write(pg.screenshot(type='jpeg',quality=92))
        f.stdin.close();sys.exit(f.wait())
    b.close()
