from playwright.sync_api import sync_playwright
O='/home/claude/reel/'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':480,'height':853},device_scale_factor=2.25);ev=pg.evaluate;pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8099/stammtisch/');pg.wait_for_timeout(500);pg.click('[data-a="tutx"]')
    ev("()=>{S.m.ton=0;S.m.tipp={boss:1,kipp:1,zink:1,haus:1};S.m.gelernt=1;abend();Object.assign(S.e,{k:1,t:0,p:6,geld:14,g:[{id:'uwe',n:0},{id:'kevin',n:0},{id:'klaus',n:4},{id:'jessica',n:0}]});tisch();S.e.say='Was guckst du? Würfel oder Fresse, such’s dir aus.';S.e.ph='wahl';zeig()}")
    pg.add_style_tag(content='.say{display:none!important}.st h1{visibility:hidden}.puls{animation:none!important}')
    def st(n,js):ev(js);pg.wait_for_timeout(60);pg.screenshot(path=O+n+'.png')
    # Bier
    st('bier0',"()=>{S.e.ph='vor';S.e.bi=1;S.e.p=6;S.e.tr=0;zeig()}");st('bier1',"()=>{S.e.tr=1;S.e.bi=2;S.e.p=9;zeig()}")
    ev("()=>{S.e.ph='wahl'}")
    import random;random.seed(4)
    for i in range(6):st(f'r{i}',"()=>{S.e.na=2;S.e.d=%s;S.e.h=[0,0,0,0,0];zeig();document.querySelectorAll('.die').forEach((x,i)=>x.style.transform=`rotate(${%d*(i%%2?1:-1)}deg) translateY(${%d}px)`)}"%([random.randint(1,6) for _ in range(5)],random.randint(8,24),random.randint(-14,6)))
    for n,d,na in(('a',[4,4,2,6,1],2),('b',[4,4,4,3,1],1),('c',[4,4,4,4,4],0)):st(n,"()=>{S.e.d=%s;S.e.na=%d;S.e.h=vorschlag(S.e.d);zeig()}"%(d,na))
    # Abrechnung
    n=ev("()=>{S.e.ph='wahl';S.e.d=[4,4,4,4,4];S.e.na=0;S.e.du=2;S.e.h=[1,1,1,1,1];S.e.g=[{id:'uwe',n:0},{id:'kevin',n:0},{id:'klaus',n:4},{id:'jessica',n:0}];zeig();window.R=rechne(S.e.d);return[R.st.length,R.sum]}");print(n)
    for i in range(n[0]):st(f's{i}',"()=>{zeig();const s=R.st[%d];$('#b').textContent=fmt(s.b);$('#m').textContent=mu(s.m);if(s.src){$('#cb').textContent=(GAESTE[s.src]?GAESTE[s.src].n+': ':'')+s.t;const g=$('#g-'+s.src);if(g)g.style.cssText='transform:translateY(-10px) scale(1.15) rotate(-4deg);z-index:3;overflow:visible'}}"%i)
    st('sieg',"()=>{zeig();S.e.pose=1;$('#gi').src='img/g_dennis_1.webp';$('#say').textContent='Das war doch gezinkt, du Sau!';$('#sc').textContent=fmt(R.sum);$('#pb').style.width='100%';$('#pb').style.transition='none'}")
    ev("()=>{S.scr='haus';S.m.fl=[0,1,2,3,4,5];S.m.bons=94;zeig()}");pg.wait_for_timeout(300);pg.screenshot(path=O+'haus.png')
    b.close()
