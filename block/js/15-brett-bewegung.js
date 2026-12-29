/* ===== 3D-Brett: Kamera, Bewegung, Bedienung ===== */
/* ---- Bewegung ---- */
const AN=[],zeit=()=>performance.now();
const lauf3=(ms,f)=>new Promise(r=>{AN.push({s:zeit(),ms:Math.max(1,ms),f,r});neu3()}),wei=t=>t*t*(3-2*t);
const NEIG=1.16;let weitD=22;
function passe(){const w=cv.clientWidth||390,h=cv.clientHeight||440;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();let lo=8,hi=60;const v=new T.Vector3();for(let i=0;i<22;i++){const d=(lo+hi)/2;stell(new T.Vector3(0,0,.1),d,0);let ok=true;for(const e of E){for(const y of[-.3,.6]){v.set(e[0]*1.02,y,e[1]*1.02).project(cam);if(Math.abs(v.x)>.985||v.y<-.97||v.y>.95)ok=false}}ok?hi=d:lo=d}weitD=hi;ist=null;neu3()}
function stell(p,d,g){cam.position.set(p.x+Math.sin(g)*Math.cos(NEIG)*d,p.y+Math.sin(NEIG)*d,p.z+Math.cos(g)*Math.cos(NEIG)*d);cam.lookAt(p);cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert()}
function takt(){requestAnimationFrame(takt);if(!cv.isConnected||document.hidden)return;const n=zeit();
 for(let i=AN.length-1;i>=0;i--){const x=AN[i],t=Math.min(1,(n-x.s)/x.ms);x.f(t);dreck=2;if(t>=1){AN.splice(i,1);x.r()}}
 const zp=nah?new T.Vector3(nah.x*.72,.3,nah.z*.78):new T.Vector3(0,0,.1),zd=nah?weitD*.47:weitD,zg=dreh;if(!ist)ist={p:zp.clone(),d:zd,g:zg};const e=ist.p.distanceTo(zp)+Math.abs(ist.d-zd)+Math.abs(ist.g-zg);if(e>.01){ist.p.lerp(zp,.09);ist.d+=(zd-ist.d)*.09;ist.g+=(zg-ist.g)*.2;dreck=2}
 if(lichter.length){const o=.35+.3*Math.sin(n/170);lichter.forEach(l=>l.material.opacity=o);dreck=2}
 if(MK.length){const s=Math.sin(n/190);MK.forEach(m=>{m.fl.material.opacity=.3+.2*s;const a=1.12+.17*s;m.p.position.set(m.x-m.ux*a,.6,m.z-m.uz*a)});dreck=2}
 if(dreck<=0)return;dreck--;stell(ist.p,ist.d,ist.g);for(const k in FI)FI[k].w.rotation.set(-.55,ist.g,0,"YXZ");for(const k in HG){const g=HG[k].g;for(const a of g.userData.auf||[])a.rotation.set(a.userData.ng,ist.g-g.rotation.y,0,"YXZ")};R.render(sz,cam)}
/* ---- Schnittstelle ---- */
let ro=null;
function an(el){if(cv.parentNode!==el){el.appendChild(cv);if(ro)ro.disconnect();ro=new ResizeObserver(passe);ro.observe(el);passe()}if(!WU){wuerfelBau();stapelBau()}stand()}
function stand(){const k=JSON.stringify([G.bes,mal()]);if(k!==alt){alt=k;male();FELDER.forEach((_,i)=>haus(i));neu3()}
 lichter.forEach(l=>{sz.remove(l);l.geometry.dispose();l.material.dispose()});lichter=(G.zl||[]).map(i=>{const l=new T.Mesh(new T.ShapeGeometry(form(F[i].poly)),new T.MeshBasicMaterial({color:'#fff2a0',transparent:true,opacity:.5,depthWrite:false}));l.rotation.x=-Math.PI/2;l.position.y=.02;sz.add(l);return l});
 marken3();ratten3();figuren3(0);neu3()}
/* Markierte Straßen beim Handeln: Feld leuchtet, Pfeil wippt darüber */
let MK=[];
/* Sabotierte Straßen: Schild mit Ratte steht im Vorgarten */
const RA=[];let rattM=null;function ratten3(){for(const s of RA.splice(0))sz.remove(s);if(!G.rat)return;if(!rattM){const t=tex(160,160,g=>{g.fillStyle='#2a120b';g.beginPath();g.arc(80,80,78,0,7);g.fill();g.fillStyle='#e8402c';g.beginPath();g.arc(80,80,70,0,7);g.fill();g.fillStyle=g.strokeStyle='#fff3d6';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(44,104);g.bezierCurveTo(14,104,20,66,40,58);g.stroke();g.beginPath();g.ellipse(78,92,38,25,0,0,7);g.fill();g.beginPath();g.moveTo(96,70);g.quadraticCurveTo(128,70,142,102);g.quadraticCurveTo(120,116,96,112);g.fill();g.beginPath();g.arc(100,66,13,0,7);g.fill();g.fillStyle='#2a120b';g.beginPath();g.arc(118,88,5,0,7);g.arc(140,102,5,0,7);g.fill();g.fillStyle='#fff3d6';g.fillRect(60,110,10,12);g.fillRect(90,110,10,12)});rattM=new T.SpriteMaterial({map:t,depthTest:false})}
 for(const i in G.rat)if(ratten(i)){const[x,z]=F[i].m,s=new T.Sprite(rattM);s.scale.set(1,1,1);s.position.set(x*.9,1.1,z*.9);s.renderOrder=60;sz.add(s);RA.push(s)}}
function marken3(){for(const m of MK)for(const o of[m.f,m.p]){sz.remove(o);o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material)x.material.dispose()})}
 MK=(pan.mk||[]).map(m=>{const c=li(m.c),P=F[m.i].poly,[x,z]=F[m.i].m,kl=k=>P.map(q=>[x+(q[0]-x)*k,z+(q[1]-z)*k]),mat=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false}),f=new T.Group(),leg=(s,m,y,n)=>{const e=new T.Mesh(new T.ShapeGeometry(s),m);e.rotation.x=-Math.PI/2;e.position.y=y;e.renderOrder=n;return e};
  const r=form(kl(1.04));r.holes.push(form(kl(.8)));const fl=leg(form(kl(.8)),mat(c,.3),.03,48);fl.material.depthTest=true;f.add(leg(r,mat(c,1),.03,49),fl);f.position.y=.02;sz.add(f);
  /* Pfeil liegt innen auf der Wiese, Spitze zeigt auf das Feld */
  const d=Math.hypot(x,z),ux=x/d,uz=z/d,pf=(k)=>form([[0,-.0],[.62,.72],[.27,.72],[.27,1.5],[-.27,1.5],[-.27,.72],[-.62,.72]].map(q=>[q[0]*k,(q[1]-.75)*k+.75])),p=new T.Group();p.add(leg(pf(1.24),mat(li('#2a120b'),1),0,50),leg(pf(1),mat(c,1),.01,51));p.rotation.y=Math.atan2(-ux,-uz);sz.add(p);return{f,p,fl,ux,uz,x,z}});if(MK.length){nah=null;dreh=0}}
function figuren3(ms){const auf={},da3=[...G.sp.filter(p=>!p.raus).map(p=>({id:p.id,c:p.c,pos:p.pos})),{id:'gv',c:'#23408f',pos:G.gv}];da3.forEach(p=>(auf[p.pos]=auf[p.pos]||[]).push(p));
 for(const k in FI)FI[k].g.visible=da3.some(p=>p.id===k);
 for(const p of da3){const f=figur(p.id,p.c,p.id==='gv'),l=auf[p.pos],[x,z]=platz(p.pos,l.indexOf(p),l.length);if(!f.ini||!ms){if(!f.ini||Math.hypot(f.x-x,f.z-z)>.01&&!f.geht){f.g.position.set(x,.01,z);f.x=x;f.z=z}f.ini=1;f.g.children[1].material.color.copy(li(p.c)).multiplyScalar(1.5);f.g.children[1].material.emissive.copy(li(p.c));continue}
  if(Math.hypot(f.x-x,f.z-z)<.01)continue;const x0=f.g.position.x,z0=f.g.position.z;f.x=x;f.z=z;f.geht=1;lauf3(ms,t=>{f.g.position.set(x0+(x-x0)*t,.01+Math.sin(t*Math.PI)*.55,z0+(z-z0)*t)}).then(()=>f.geht=0)}}
async function wurf(w,ms){nah=null;await Promise.all(WU.map((k,i)=>{const e=lage(w[i],(Math.random()-.5)*.9),a0=new T.Quaternion().setFromEuler(new T.Euler(Math.random()*6,Math.random()*6,Math.random()*6)),ax=new T.Vector3(Math.random()-.5,.3,Math.random()-.5).normalize(),x1=(i?.55:-.55)+(Math.random()-.5)*.25,z1=-.1+(Math.random()-.5)*.5,x0=i?3.4:2.2,z0=7,q=new T.Quaternion();
 return lauf3(ms*(i?1:.9),t=>{const s=wei(Math.min(1,t*1.08));k.position.set(x0+(x1-x0)*s,.32+Math.abs(Math.cos(t*Math.PI*2.5))*(1-t)*2.4,z0+(z1-z0)*s);q.setFromAxisAngle(ax,(1-s)*13);k.quaternion.copy(q).multiply(e)})}))}
/* Handys werfen die Grafik im Hintergrund manchmal raus: danach alles neu zeichnen */cv.addEventListener('webglcontextrestored',()=>setTimeout(()=>{alt='';if(cv.isConnected&&G)stand();neu3()},50));
let ta=null;cv.addEventListener('pointerdown',e=>{ta={x:e.clientX,y:e.clientY,g:dreh,w:0};cv.setPointerCapture?.(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!ta)return;const d=e.clientX-ta.x;if(Math.abs(d)>8||Math.abs(e.clientY-ta.y)>8)ta.w=1;if(ta.w){dreh=ta.g-d*.008;neu3()}});
cv.addEventListener('pointerup',e=>{const t=ta;ta=null;if(!t||t.w){dreh=((dreh+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;if(Math.abs(dreh)<.25)dreh=0;if(ist&&Math.abs(ist.g-dreh)>Math.PI)ist.g+=ist.g>dreh?-2*Math.PI:2*Math.PI;return}const r=cv.getBoundingClientRect(),s=new T.Raycaster();s.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);const p=new T.Vector3();if(!s.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p))return;
 const i=F.findIndex(f=>{let d=false;const P=f.poly;for(let a=0,b=P.length-1;a<P.length;b=a++)if((P[a][1]>p.z)!==(P[b][1]>p.z)&&p.x<(P[b][0]-P[a][0])*(p.z-P[a][1])/(P[b][1]-P[a][1])+P[a][0])d=!d;return d});if(i>=0&&B3.tipp)B3.tipp(i)});
document.fonts&&Promise.all(["40px 'Assi Schild'","40px 'Assi Schild Kaputt'"].map(f=>document.fonts.load(f))).then(()=>{if(ST.length){ST.splice(0).forEach(k=>sz.remove(k));stapelBau()}for(const k in HG){sz.remove(HG[k].g);delete HG[k]}alt='';if(cv.isConnected)stand()});
/* Schnittstelle zum Spiel */
if(R){takt();B3={ok:true,an,stand,geh:ms=>figuren3(ms),wurf,nah:id=>{nah=id&&FI[id]?{get x(){return FI[id].g.position.x},get z(){return FI[id].g.position.z}}:null;neu3()},weg:()=>{for(const k in FI){FI[k].ini=0}alt=''},cv,reset:()=>{for(const k in FI){sz.remove(FI[k].g);delete FI[k]}for(const k in HG){sz.remove(HG[k].g);delete HG[k]}alt='';nah=null;dreh=0},feldBild:i=>{const v=new T.Vector3(F[i].m[0],0,F[i].m[1]).project(cam);return[(v.x+1)/2*cv.clientWidth,(1-v.y)/2*cv.clientHeight]}}}
