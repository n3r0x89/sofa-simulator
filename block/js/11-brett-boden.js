/* ===== 3D-Brett: Feldbeschriftung, Wiese, Pflaster, Straße ===== */
const pfad=(g,P)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo']((p[0]+(W+.1)/2)*PX,(p[1]+(HO+.1)/2)*PX));g.closePath()},hell=(c,t)=>'#'+new T.Color(c).lerp(new T.Color('#f6e7c6'),t).getHexString();
/* Bodenbilder als Kachelmuster, gespiegelt aneinandergesetzt, damit keine Kanten zu sehen sind */
const MU={};function muster(g,n,s,ersatz){const im=lade(n);if(!im.complete||!im.width)return ersatz;const k=n+s;if(!MU[k]){const c=document.createElement('canvas'),w=Math.round(im.width*s),h=Math.round(im.height*s);c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.imageSmoothingQuality='high';for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){x.save();x.translate(a?w*2:0,b?h*2:0);x.scale(a?-1:1,b?-1:1);x.drawImage(im,0,0,w,h);x.restore()}MU[k]=c}return g.createPattern(MU[k],'repeat')}
/* Pflaster: kleine Platten im Verband, jede aus einer zufälligen Stelle des Steinbildes. So wiederholt sich nichts sichtbar */
let PFL=null;function pflaster(g,ersatz){const im=lade('b_pflaster');if(!im.complete||!im.width)return ersatz;if(!PFL){const B=19,H=13,c=document.createElement('canvas');c.width=B*36;c.height=H*40;const x=c.getContext('2d');let z=11;const r=()=>(z=(z*16807)%2147483647)/2147483647;x.fillStyle='#5d5140';x.fillRect(0,0,c.width,c.height);
 for(let y=0;y<40;y++)for(let i=-1;i<37;i++){const X=i*B+(y%2?B/2:0),q=r(),k=(i+36)%36;if(q<.025){x.fillStyle='#5f7034';x.fillRect(X+3,y*H+3,B-6,H-6);continue}/* heile Steinflächen im Bild: */const[a,b]=[[90,140],[90,310],[300,60],[80,480]][(k*7+y*3)%4];x.drawImage(im,a+((k*37+y*11)%90),b+((k*13+y*29)%70),40,28,X,y*H,B-1.6,H-1.6);const t=((k*53+y*31)%17)/17;x.fillStyle=t<.5?`rgba(40,28,15,${(.5-t)*.42})`:`rgba(255,240,210,${(t-.5)*.26})`;x.fillRect(X,y*H,B-1.6,H-1.6)}
 PFL=c}return g.createPattern(PFL,'repeat')}
function male(){const g=bx,X=p=>(p+(W+.1)/2)*PX,Y=p=>(p+(HO+.1)/2)*PX;g.fillStyle='#efdcb4';g.fillRect(0,0,TW,TH);
 /* Mitte: Viertel mit Straße, Wiese, Platz */
 pfad(g,INNEN);g.fillStyle=muster(g,'b_wiese',.24,'#8d9a4e');g.fill();g.save();g.clip();if(!(BI.b_wiese&&BI.b_wiese.complete)){let z=7;const r=()=>(z=(z*16807)%2147483647)/2147483647;
 /* große weiche Flecken, damit man die Wiederholung im Gras nicht sieht */
 for(let i=0;i<70;i++){const x=r()*TW,y=r()*TH,R=90+r()*190,v=g.createRadialGradient(x,y,0,x,y,R),c=['60,80,20','120,95,40','30,45,12','165,160,80'][i%4];v.addColorStop(0,`rgba(${c},.3)`);v.addColorStop(1,`rgba(${c},0)`);g.fillStyle=v;g.fillRect(x-R,y-R,R*2,R*2)}
 for(let i=0;i<900;i++){g.fillStyle=r()<.5?'#7f8c43':'#9aa65a';g.fillRect(r()*TW,r()*TH,9,5)}}
 const ring=(k,c,w,d)=>{pfad(g,INNEN.map(p=>[p[0]*k,p[1]*k]));g.lineWidth=w*PX;g.strokeStyle=c;g.lineJoin='round';g.setLineDash(d||[]);g.stroke();g.setLineDash([])};ring(.585,pflaster(g,'#a59a86'),.66);ring(.585,muster(g,'b_asphalt',.12,'#4b4a4d'),.46);ring(.585,'#e9d9a8',.035,[34,30]);
 pfad(g,INNEN.map(p=>[p[0]*.5,p[1]*.5]));g.fillStyle=pflaster(g,'#b9ab90');g.fill();g.restore();
 g.save();g.translate(X(0),Y(0));g.rotate(-.12);g.textAlign='center';g.textBaseline='middle';g.font=`${.62*PX}px 'Assi Schild Kaputt',sans-serif`;g.lineWidth=22;g.lineJoin='round';g.strokeStyle='#2a120b';g.fillStyle='#ffc02e';for(const[t,y]of[['ASSI-',-1.75],['BLOCK',-1.15]]){g.strokeText(t,0,y*PX);g.fillText(t,0,y*PX)}g.restore();
 for(const gang of[0,1])FELDER.forEach((f,i)=>{const q=F[i],bu=f.t==='b',bs=G&&G.bes[i],o=bs&&G.sp.find(p=>p.id===bs.o);if(!gang){pfad(g,q.poly);g.fillStyle=bu?hell(VIERTEL[f.g].c,.34):q.ecke?'#5b2a1c':f.t==='kl'?'#f3cf6d':f.t==='br'?'#bcd3e2':f.t==='wp'||f.t==='gz'?'#e79a86':f.t==='dx'?'#b9d6c0':f.t==='sl'?'#e2b48c':'#e9e0c8';g.fill();
  if(o){g.save();g.clip();g.lineWidth=.3*PX;g.strokeStyle=o.c;pfad(g,q.poly);g.stroke();g.restore()}const pa=muster(g,'b_pappe',.55,null);if(pa){g.save();g.globalCompositeOperation='multiply';g.translate((i*97)%281,(i*53)%281);g.fillStyle=pa;g.beginPath();q.poly.forEach((p,k)=>g[k?'lineTo':'moveTo'](X(p[0])-(i*97)%281,Y(p[1])-(i*53)%281));g.closePath();g.fill();g.restore()}g.lineWidth=.045*PX;g.strokeStyle='#2a120b';pfad(g,q.poly);g.stroke();return}
  const ev=q.ecke?.17:0;g.save();g.translate(X(q.m[0]-q.n[0]*ev),Y(q.m[1]-q.n[1]*ev));let w=Math.atan2(-q.n[0],q.n[1])+Math.PI;/* oben = innen */
  w=Math.atan2(Math.sin(w),Math.cos(w));if(q.ecke||Math.abs(Math.abs(w)-Math.PI/2)<.1)w=0;else if(Math.abs(w)>Math.PI/2)w+=Math.PI;g.rotate(w);
  const br=q.ecke?.84*PX:(w===0&&!q.ecke&&Math.abs(q.n[0])>.9?TI:q.b)*PX*.86;g.textAlign='center';g.textBaseline='middle';const txt=(t,y,s,c,ff="'Assi Schild'")=>{g.font=`800 ${s*PX}px ${ff},sans-serif`;const m=g.measureText(t).width;if(m>br)g.font=`800 ${s*PX*br/m}px ${ff},sans-serif`;g.fillStyle=c;g.fillText(t,0,y*PX)};
  const bild=(n,y,h)=>{const im=lade(n);if(!im.complete||!im.width)return;let sh=im.height,sw=im.width;if(/^g_/.test(n))sh=im.height*.52;const hh=h*PX,ww=hh*sw/sh,s=Math.min(1,br/ww);g.drawImage(im,0,0,sw,sh,-ww*s/2,y*PX-hh*s/2,ww*s,hh*s)};
  const q0=w===0&&!q.ecke&&Math.abs(q.n[0])>.9;/* quer liegende Felder an den Längsseiten sind niedriger */
  if(bu){if(q0){txt(f.n,-.2,.25,'#2a120b');txt(o?(besitz(i).h?0:miete(i))+' €':f.p+' €',.17,.34,o?'#8c1d10':'#2a120b')}else{txt(f.n,-.42,.25,'#2a120b');if(o)txt('Miete',-.06,.2,'#2a120b','Nunito');txt(o?(besitz(i).h?0:miete(i))+' €':f.p+' €',.27,.34,o?'#8c1d10':'#2a120b')}}
  else if(f.t==='br'||f.t==='bu'){g.save();g.translate(0,-.14*PX);if(f.t==='br'){bild('i_br',-.02,.72)}else{bild('i_bus',0,.62)}g.restore();txt(f.n,f.t==='br'?.4:f.t==='bu'?.33:.32,.21,'#2a120b')}
  else if(f.t==='kl'){bild('i_kl',-.14,.72);txt('Es klingelt',.4,.21,'#2a120b')}
  else if(!q.ecke){bild(f.i,-.14,.7);txt(f.n,.4,.21,'#2a120b')}
  else{bild(f.i,-.12,.6);txt(f.n,.26,.21,'#ffe3a0')}g.restore()});
 bt.needsUpdate=true}
