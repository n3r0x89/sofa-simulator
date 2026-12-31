import sys,base64,os,math
from playwright.sync_api import sync_playwright as P
VOR=len(sys.argv)>1
U='http://localhost:8200/'
SET='''()=>{SIM=false;spiel=async()=>{};M.ton=0;M.mak=0;M.tut=0;M.geg=3;M.wahl='guenther';neu(['guenther','chantale','ruediger','kevin'].map((id,i)=>({id,bot:i>0,du:!i})),'bot');G.r=18;scr='brett';
 const o=['guenther','chantale','ruediger','kevin'];G.bes={};const g=k=>gruppe(k);const set=(k,w,l)=>g(k).forEach((i,n)=>G.bes[i]={o:o[w],l:Array.isArray(l)?l[n]:l});
 set(0,0,[4,5]);g(1).forEach((i,n)=>G.bes[i]={o:n===1?'guenther':'ruediger',l:0});set(2,3,[3,3,2]);set(3,0,0);set(4,1,[4,4,5]);set(5,2,[2,2,2]);set(6,3,[5,4,4]);set(7,1,[5,6]);G.gv=22;G.sp[0].geld=12;G.sp[1].geld=1480;G.sp[2].geld=610;G.sp[3].geld=890;
 G.sp[0].pos=g(7)[1];G.sp[1].pos=g(6)[0];G.sp[2].pos=g(3)[1];G.sp[3].pos=5;pan={bild:'',titel:'',text:'',o:[]};zeig();return[g(7)[0],g(7)[1],g(0)[1],g(1)[1]]}'''
KAM='''()=>{const r0=R.render.bind(R);R.render=()=>{};R.setPixelRatio(1);sz.fog=new T.Fog('#1b0c07',15,27);window.FMITT=F.map(f=>f.m);
 window.BILD=(px,py,pz,tx,ty,tz,fov)=>{if(cv.width!==1080||cv.height!==1920)R.setSize(1080,1920,false);cam.fov=fov;cam.aspect=1080/1920;cam.updateProjectionMatrix();cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);const g=Math.atan2(px-tx,pz-tz);for(const k in FI)FI[k].w.rotation.set(-.12,g,0,"YXZ");for(const k in HG){const h=HG[k].g;for(const a of h.userData.auf||[])a.rotation.set(a.userData.ng*.4,g-h.rotation.y,0,"YXZ")}r0(sz,cam);return cv.toDataURL('image/jpeg',.93)};
 window.WURF=t=>{const w=[6,5];WU.forEach((k,i)=>{const e=lage(w[i],i?.35:-.3),ax=new T.Vector3(i?.4:-.3,.3,i?-.2:.45).normalize(),a0=0,x1=i?.75:-.6,z1=i?-.2:.25,x0=i?3.4:2.2,z0=7,s=wei(Math.min(1,t*1.08));k.position.set(x0+(x1-x0)*s,.32+Math.abs(Math.cos(t*Math.PI*2.5))*(1-t)*2.4,z0+(z1-z0)*s);k.quaternion.copy(new T.Quaternion().setFromAxisAngle(ax,(1-s)*13)).multiply(e)})}}'''
def ein(a):return a*a*(3-2*a)
with P() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':480,'height':853});pg.on('pageerror',lambda e:print('ERR',e));pg.goto(U);pg.wait_for_timeout(1500)
    I=pg.evaluate(SET);pg.wait_for_timeout(5000);pg.evaluate("()=>{stand()}");pg.wait_for_timeout(1500);pg.evaluate(KAM);m=pg.evaluate("FMITT");print(I)
    def bild(n,*a):
        d=pg.evaluate("a=>BILD(...a)",list(a));open(n+'.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    def nah(i,ab,ho,sei,zy,fov=32):
        x,z=m[i];d=math.hypot(x,z);ux,uz=x/d,z/d;return(x+ux*ab-uz*sei,ho,z+uz*ab+ux*sei,x-ux*.7,zy,z-uz*.7,fov)
    def orb(w,d,h,fov=32,ty=0):return(math.sin(w)*d,h,math.cos(w)*d,0,ty,0,fov)
    S={ # name:(Anzahl, Funktion t->Kamera)
     'a':(60,lambda t:nah(I[1],5.6-1.3*ein(t),2.7-.5*t,1.6-1.0*t,1.0,34)),
     'b':(60,lambda t:orb(-1.5+1.6*ein(t),13+3*t,9+5.5*t,36)),
     'c':(48,lambda t:orb(.15,11.5,9.5,34)),
     'd':(54,lambda t:nah(I[2],6.4-1.2*t,3.0,-1.8+2.6*t,1.0,34)),
     'e':(48,lambda t:nah(I[0],7.0-1.6*ein(t),3.4,1.2-1.0*t,.8,34)),
     'f':(48,lambda t:nah(I[3],7.0-1.6*ein(t),3.4,-1.2+1.0*t,.8,34))}
    for k,(n,f) in S.items():
        if k=='e':pg.evaluate("i=>{G.rat={[i]:99};ratten3()}",I[0]);pg.wait_for_timeout(700)
        if k=='f':pg.evaluate("i=>{G.rat={};G.bes[i].h=20;G.bes[i].l=0;stand()}",I[3]);pg.wait_for_timeout(2500);pg.evaluate("()=>{ratten3()}");pg.wait_for_timeout(600)
        for i in ([n//2] if VOR else range(n)):
            t=i/(n-1)
            if k=='c':pg.evaluate("t=>WURF(t)",min(1,t*1.35))
            bild(f'{k}{i:03d}' if not VOR else 'v_'+k,*f(t))
        print(k,flush=True)
    b.close()
