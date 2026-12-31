
from playwright.sync_api import sync_playwright as P
import re
SET=re.search(r"SET=\'\'\'(.*?)\'\'\'",open('kap.py').read(),re.S)[1]
with P() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    def neu():
        c=b.new_context(viewport={'width':480,'height':853},device_scale_factor=2.25);pg=c.new_page();pg.on('pageerror',lambda e:str(e)!='ende' and print('ERR',e));return pg
    pg=neu();pg.goto('http://localhost:8200/');pg.wait_for_timeout(1200);I=pg.evaluate(SET);pg.wait_for_timeout(3500)
    pg.evaluate("i=>{B3.nah('guenther');bude(G.sp[0],i,FELDER[i])}",I[1]);pg.wait_for_timeout(9000);pg.screenshot(path='u1.png')
    pg.evaluate("i=>{lauf++;warten=null;B3.nah(null);sag(G.sp[0],HAUS,'Neue Straße','Gehört jetzt dir. Riecht auch schon so.',{karte:'st',feld:i,neu:1})}",I[3]);pg.wait_for_timeout(9000);pg.screenshot(path='u2.png')
    a=neu();a.goto('http://localhost:8200/');a.wait_for_timeout(900);a.evaluate("()=>{M.ton=0}");a.click('text=Online mit Freunden');a.fill('#onn','Rolf');a.click('text=Raum aufmachen');a.wait_for_selector('.onr b');c=a.inner_text('.onr b')
    for n,f in(('Schantall','chantale'),('Kevin','kevin'),('Ruedi','ruediger')):
        g=neu();g.goto('http://localhost:8200/?raum='+c);g.wait_for_timeout(700);g.fill('#onn',n);g.click(f'.wa [data-i={f}]');g.click('text=Beitreten');g.wait_for_timeout(500)
    a.wait_for_timeout(2500);a.screenshot(path='u3.png');b.close()
