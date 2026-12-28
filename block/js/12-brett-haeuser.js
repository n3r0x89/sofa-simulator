/* ===== 3D-Brett: Häuser und Läden ===== */
/* ---- Häuser ---- */
const li=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({roughness:.8,...o,color:li(c),...(o.emissive?{emissive:li(o.emissive)}:{})}),MC={},m=c=>MC[c]||(MC[c]=mat(c)),kiste=(g,w,h,d,c,x=0,y=0,z=0)=>{const k=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?m(c):c);k.position.set(x,y+h/2,z);k.castShadow=k.receiveShadow=true;g.add(k);return k},rohr=(g,r1,r2,h,c,x=0,y=0,z=0,s=14)=>{const k=new T.Mesh(new T.CylinderGeometry(r1,r2,h,s),typeof c==='string'?m(c):c);k.position.set(x,y+h/2,z);k.castShadow=true;g.add(k);return k};
const schild=(g,t,c,w,h,y,z)=>{const M=mat('#fff',{map:tex(256,80,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.fillStyle='#fff6df';x.font="800 52px 'Assi Schild',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText(t,W/2,H/2+3,W*.92)}),emissive:'#442200'});for(const s of[1,-1]){const k=new T.Mesh(new T.PlaneGeometry(w,h),M);k.position.set(0,y,z*s);if(s<0)k.rotation.y=Math.PI;g.add(k)}};
/* Aufsteller: Bild steht auf (x,y,z) und dreht sich beim Zeichnen immer zur Kamera (siehe takt) */
const ASP={luefter:1.027,muell:.973,kamin:1.167,schuessel:1.167,licht:1.23,holz:.997},AM={};
function aufst(g,n,w,x,y,z,ng=-.6){const M=AM[n]||(AM[n]=(()=>{const t=new T.TextureLoader().load('img/o_'+n+'.webp',()=>neu3());t.encoding=T.sRGBEncoding;t.anisotropy=8;const x=new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,side:T.DoubleSide,color:li('#f4ece0')});x.userData.d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.4});return x})()),h=w*ASP[n],ge=new T.PlaneGeometry(w,h);ge.translate(0,h/2,0);const k=new T.Mesh(ge,M);k.customDepthMaterial=M.userData.d;k.castShadow=true;k.position.set(x,y,z);k.userData.ng=ng;(g.userData.auf=g.userData.auf||[]).push(k);g.add(k);return k}
const schuessel=(g,x,y,z)=>aufst(g,'schuessel',.27,x,y,z);
const muell=(g,n)=>aufst(g,'muell',.2+.05*n,-.36,0,.44);
/* Echte Bilder für Fassaden und Dächer. u/v = Ausschnitt des Bildes, über 1 wird gekachelt */
const BT={},bildtex=n=>BT[n]||(BT[n]=(()=>{const t=new T.TextureLoader().load('img/'+n+'.webp',()=>neu3());t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})()),BM={};
const bmat=(n,c='#ffffff',st=1.25)=>BM[n+c+st]||(BM[n+c+st]=(()=>{const x=new T.MeshStandardMaterial({roughness:.85,map:bildtex(n),color:li(c)});x.color.multiplyScalar(st);if(n[0]==='t'||n[0]==='c'){x.emissiveMap=x.map;x.emissive=li(c).multiply(li('#d6e2ff')).multiplyScalar(n==='t_kneipe'?.6:.42)}return x})());
['t_bruch','t_miet','t_platte','t_kneipe','d_blech','d_ziegel','d_teer','c_spaeti','c_polizei','c_amt','c_pfand','c_fuggi','c_schrott'].forEach(bildtex);
bildtex('d_ziegel').repeat.set(6,6);bildtex('d_blech').repeat.set(4,2.6);bildtex('d_teer').repeat.set(2.3,1.5);bildtex('d_ziegel').center.set(.5,.5);bildtex('d_ziegel').rotation=Math.PI/2;
function fassade(g,w,h,d,n,{c='#ffffff',v0=0,v1=1,u0=0,u1=1,oben='d_teer',oc='#ffffff',y=0,z=0}={}){const f=bmat(n,c),o=bmat(oben,oc),ge=new T.BoxGeometry(w,h,d),uv=ge.attributes.uv;for(let i=0;i<24;i++){const k=i>>2;if(k===2||k===3){uv.setXY(i,uv.getX(i)*w,uv.getY(i)*d);continue}const q=k<2?d/w:1;uv.setXY(i,u0+(u1-u0)*uv.getX(i)*q,v0+(v1-v0)*uv.getY(i))}
 const k=new T.Mesh(ge,[f,f,o,o,f,f]);k.position.set(0,y+h/2,z);k.castShadow=k.receiveShadow=true;g.add(k);return k}
const satteldach=(g,w,h,d,y,c,giebel)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const k=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),[m(giebel),bmat('d_ziegel',c,1.35)]);k.position.set(0,y,-d/2);k.castShadow=k.receiveShadow=true;g.add(k)};
/* Eckhaus: Ladenbild vorn und hinten, einfache Wand an den Seiten, Dachplatte */
function eck(g,n,w,h,d,seite,dach='d_teer',wand=0,dc='#ffffff'){const k=fassade(g,w,h,d,n),s=bmat(wand||'t_miet',seite),u=k.geometry.attributes.uv;for(let i=0;i<8;i++)u.setX(i,u.getX(i)*.96+.02);const M=k.material.slice();M[0]=M[1]=s;k.material=M;/* Front schräg wie bei einem Pultaufsteller, damit man das Ladenbild von oben sieht */const po=k.geometry.attributes.position;for(let i=0;i<po.count;i++)if(po.getY(i)>0)po.setZ(i,po.getZ(i)*.36);k.geometry.computeVertexNormals();d*=.36;fassade(g,w+.07,.045,d+.1,dach,{y:h,oben:dach,c:dc,oc:dc})}
/* Markise in Viertelfarbe, schräg vor der Wand */
let MT=null;function markise(g,c,w,y,z){MT=MT||(()=>{const t=new T.TextureLoader().load('img/o_markise.webp',()=>neu3());t.encoding=T.sRGBEncoding;t.anisotropy=8;return t})();const x=mat(c,{map:MT,alphaTest:.4,side:T.DoubleSide,emissive:c,emissiveMap:MT,emissiveIntensity:.35});x.color.multiplyScalar(1.5);for(const s of[1,-1]){const ge=new T.PlaneGeometry(w,w*.573);ge.translate(0,-w*.573/2,0);const k=new T.Mesh(ge,x);k.position.set(0,y,z*s);k.rotation.set(-.75,s<0?Math.PI:0,0,'YXZ');k.castShadow=true;g.add(k)}}
const GRAF=['SUFF','KEVIN','PROST','FURZ','UWE','BIER','ASSI','MONI','PFAND'];
const HAUS3={
 /* 0: Bruchbude aus Brettern und Wellblech, frei = grau mit Verkaufsschild */
 bruch(g,an,c,i){fassade(g,.76,.52,.6,'t_bruch',{c:an?'#ffffff':'#a8a49c',v1:.87});const d=fassade(g,.92,.04,.78,'d_blech',{y:.53,oben:'d_blech',c:an?hell(c,.55):'#b5b0a6',oc:an?hell(c,.55):'#b5b0a6'});d.rotation.z=.09*(i%2?1:-1);aufst(g,'kamin',.18,.24,.52,.2);muell(g,2);if(!an){aufst(g,'holz',.5,-.12,.5,.12)}return[.62]},
 /* 1–4: Mietwohnung, wächst mit jeder Stufe um eine Etage */
 miet(g,an,c,i,s=1){const h=.36+.26*s,z=s+1;fassade(g,.92,h,.62,'t_miet',{c:['#d8cdbd','#e6dccb','#f3ebdc','#ffffff'][s-1],v1:z/3});satteldach(g,1.04,.3,.74,h,'#ffffff','#b3a184');aufst(g,'kamin',.24,.22,h+.16,.17);if(s>1)schuessel(g,-.24,h+.12,-.2);if(s>2)markise(g,c,.52,.36,.315);muell(g,4-s);return[h+.3]},
 /* 5: Plattenbau mit Balkonen */
 platte(g,an,c,i,col,h=1.5,leer=0){if(typeof col!=='string')col='#ffffff';fassade(g,1.04,h,.64,'t_platte',{v1:Math.round(h/.3)/4,c:col});kiste(g,1.08,.05,.03,c,0,h-.01,.33);kiste(g,1.08,.05,.03,c,0,h-.01,-.33);if(!leer){aufst(g,'luefter',.34,.24,h-.01,-.08);schuessel(g,-.1,h-.01,-.12);schuessel(g,-.34,h-.01,-.16)}if(!leer)muell(g,3);return[h+.06]},
 /* 6: Plattenbau mit Kneipe im Erdgeschoss */
 kneipeB(g,an,c,i){HAUS3.platte(g,an,c,i,'#ffffff',1.5,1);fassade(g,1.18,.62,.88,'t_kneipe',{v1:.66,z:.07});kiste(g,1.22,.04,.93,c,0,.62,.07);schild(g,'KNEIPE','#2a120b',1.02,.22,.76,.5);const k=krug3();k.scale.setScalar(.56);k.position.set(.1,1.5,-.04);k.rotation.y=-.25;g.add(k);return[1.56]},
 platteA(g){eck(g,'c_pfand',1.04,1,.9,'#7fa08a');aufst(g,'muell',.3,.56,0,.36);return[1.06]},
 platteB(g){eck(g,'c_fuggi',1.04,1.04,.9,'#e59aa6');aufst(g,'luefter',.28,.22,1.05,-.08);return[1.1]},
 platteC(g){eck(g,'c_schrott',1.12,.98,.9,'#b9b2a4','d_blech','d_blech');aufst(g,'muell',.32,-.62,0,.36);return[1.04]},
 kneipe(g){fassade(g,1.1,.96,.7,'t_kneipe');satteldach(g,1.24,.36,.82,.96,'#d8b8a8','#6b4a34');schild(g,'Zum feuchten Furz','#2a120b',1,.2,.6,.365);return[1.3]},
 spaeti(g){eck(g,'c_spaeti',1.04,.98,.9,'#d8c0ac','d_blech',0,'#f07a66');aufst(g,'schuessel',.27,-.26,.99,-.1);return[1.04]},
 amt(g){eck(g,'c_amt',1.08,1,.9,'#cfc6b6');aufst(g,'luefter',.34,.2,1.01,-.08);aufst(g,'schuessel',.26,-.26,1.01,-.1);return[1.06]},
 wache(g){eck(g,'c_polizei',1.08,1,.9,'#cfd3da');aufst(g,'licht',.26,0,1.02,.06);return[1.06]}};
