/* ===== 3D-Brett: Licht, Achteck, Tisch, Rand ===== */
const T=THREE,W=12.4,HO=12.4,CUT=W/(2+Math.SQRT2),TI=1.5,EK=.622,JE=[4,4,4,4,4,4,4,4];
const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block';
/* Ohne WebGL bleibt B3.ok false, dann übernimmt das flache Brett (27) */
let R=null,B3={ok:false};try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){}
if(R){R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(Math.min(devicePixelRatio||1,window.PRMAX||2));}
/* Neu zeichnen nur bei Bedarf: dreck = wie viele Bilder noch */
let dreck=3,alt='',lichter=[],nah=null,dreh=0,ziel={p:new T.Vector3(),d:20},ist=null;const neu3=()=>{dreck=3};
const sz=new T.Scene();sz.background=new T.Color('#1b0c07');const cam=new T.PerspectiveCamera(32,1,.1,100);
sz.add(new T.HemisphereLight('#ffe6c4','#5a3018',.62));const so=new T.DirectionalLight('#ffe2b0',.95);so.position.set(-5,12,5);so.castShadow=true;so.shadow.mapSize.set(1024,1024);Object.assign(so.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});so.shadow.bias=-.0012;sz.add(so);
/* ---- Form: Ecken im Uhrzeigersinn ab unten links ---- */
const a=W/2-CUT,b=HO/2-CUT,E=[[-a,HO/2],[-W/2,b],[-W/2,-b],[-a,-HO/2],[a,-HO/2],[W/2,-b],[W/2,b],[a,HO/2]];
const ri=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return[(q[0]-p[0])/d,(q[1]-p[1])/d,d]},nach=(p,r,l)=>[p[0]+r[0]*l,p[1]+r[1]*l],nor=r=>[-r[1],r[0]].map(v=>v);
const F=[];/* je Feld: poly, m = Mitte, n = Richtung nach innen */
for(let k=0;k<8;k++){const v=E[k],nx=E[(k+1)%8],vo=E[(k+7)%8],r1=ri(v,nx),r0=ri(v,vo);let n1=nor(r1);if(n1[0]*-v[0]+n1[1]*-v[1]<0)n1=n1.map(x=>-x);let n0=nor(r0);if(n0[0]*-v[0]+n0[1]*-v[1]<0)n0=n0.map(x=>-x);
 const A=nach(v,r1,EK),Z=nach(v,r0,EK),q=TI*Math.tan(Math.PI/8),wi=Math.acos(-(r1[0]*r0[0]+r1[1]*r0[1])),t=TI*Math.tan(wi/2),I=nach(nach(v,r1,t),n1,TI),bi=[n0[0]+n1[0],n0[1]+n1[1]],bl=Math.hypot(...bi);
 F.push({ecke:1,poly:[v,A,nach(A,n1,TI),I,nach(Z,n0,TI),Z],m:nach(v,[bi[0]/bl,bi[1]/bl],TI*.56),n:[bi[0]/bl,bi[1]/bl],b:1.5});
 const bw=(r1[2]-2*EK)/JE[k];for(let j=0;j<JE[k];j++){const p=nach(v,r1,EK+bw*j),s=nach(v,r1,EK+bw*(j+1));F.push({poly:[p,s,nach(s,n1,TI),nach(p,n1,TI)],m:nach(nach(v,r1,EK+bw*(j+.5)),n1,TI/2),n:n1,b:bw})}}
const INNEN=F.filter(f=>f.ecke).map(f=>f.poly[3]);
/* ---- Bilder und Oberflächen ---- */
let nl=0;const BI={},lade=n=>BI[n]||(BI[n]=(()=>{const i=new Image();i.onload=()=>{clearTimeout(nl);nl=setTimeout(()=>{alt='';if(cv.isConnected&&G)stand()},60)};i.src='img/'+n+'.webp';return i})());
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const holz=new T.TextureLoader().load('img/tisch.webp',()=>neu3());holz.encoding=T.sRGBEncoding;holz.wrapS=holz.wrapT=T.MirroredRepeatWrapping;holz.repeat.set(4.4,4.4);holz.offset.set(.3,.2);holz.anisotropy=8;
const tisch=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({map:holz,roughness:.55}));tisch.rotation.x=-Math.PI/2;tisch.position.y=-.36;tisch.receiveShadow=true;sz.add(tisch);
const PX=168,TW=Math.round((W+.1)*PX),TH=Math.round((HO+.1)*PX),bc=document.createElement('canvas');bc.width=TW;bc.height=TH;const bx=bc.getContext('2d'),bt=new T.CanvasTexture(bc);bt.encoding=T.sRGBEncoding;bt.anisotropy=8;
const form=P=>{const s=new T.Shape();P.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));s.closePath();return s};
const gr=E.map(p=>[p[0]*1.036,p[1]*1.036]);const pl=new T.Mesh(new T.ExtrudeGeometry(form(gr),{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),new T.MeshStandardMaterial({map:(()=>{const t=new T.TextureLoader().load('img/b_rand.webp',()=>neu3());t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.repeat.set(.3,.3);t.anisotropy=8;return t})(),roughness:.5}));pl.rotation.x=-Math.PI/2;pl.position.y=-.36;pl.castShadow=pl.receiveShadow=true;sz.add(pl);
const og=new T.ShapeGeometry(form(E)),uv=og.attributes.uv,po=og.attributes.position;for(let i=0;i<po.count;i++)uv.setXY(i,(po.getX(i)+(W+.1)/2)/(W+.1),(po.getY(i)+(HO+.1)/2)/(HO+.1));
const ob=new T.Mesh(og,new T.MeshStandardMaterial({map:bt,roughness:.8}));ob.rotation.x=-Math.PI/2;ob.position.y=.004;ob.receiveShadow=true;sz.add(ob);
