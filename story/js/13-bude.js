// ================= BUDE: Tapeten, Poster, Dartscheibe, Haustiere =================
const WALLBOX=[4,4,937,847];
const WALLS={0:'Originaltapete „Senfgelb 1983“',1:'70er-Kreise „Orangen-Rausch“',2:'Eiche rustikal „Jagdhütte“',3:'Schimmel-Deluxe',4:'Leopard mit Glitzer'};
const WALL_P={1:18,2:22,3:8,4:25};
const POSTERS={1:'Pin-up „Autohaus Bremser 1987“',2:'Feuerwehr-Kalender „Hinterdupfing – Mai“',3:'Schlagerstar „Dieter Diamant“',4:'„FC Bierbauch 09“'};
const PETS={cat:{n:'Fettsack',a:'die Katze',p:25,k:'pet_cat',box:[760,870,925,995],d:'Fette, faule Katze. Kotzt Haarballen, hasst dich.'},
 ham:{n:'Rambo',a:'der Hamster',p:12,k:'pet_hamc',box:[22,606,238,718],d:'Kampfhamster im Käfig. Beißt. Rennt nachts im Rad.'},
 bird:{n:'Hansi',a:'der Wellensittich',p:18,k:'pet_birdc',box:[706,92,812,236],d:'Plappert Beleidigungen nach. Laut.'}};
function B(){if(!S.bude)S.bude={wall:0,walls:[],poster:0,posters:[],dart:0,shisha:null};return S.bude}
function mmR(b){const p=L.mm(b[0],b[1]),q=L.mm(b[2],b[3]);return{x:p.x,y:p.y,w:q.x-p.x,h:q.y-p.y}}
// Tapete (gleich nach dem Grundbild) + Wanddeko
function drawWallpaper(R0){const b=B();if(S.pets&&S.pets.ham&&SP.shelf_empty&&SP.shelf_empty.naturalWidth)cx.drawImage(SP.shelf_empty,R0.ox+10*R0.s,R0.oy+600*R0.s,242*R0.s,128*R0.s);if(b.wall){const im=SP['wl_'+b.wall];if(im&&im.naturalWidth)cx.drawImage(im,R0.ox+WALLBOX[0]*R0.s,R0.oy+WALLBOX[1]*R0.s,(WALLBOX[2]-WALLBOX[0])*R0.s,(WALLBOX[3]-WALLBOX[1])*R0.s)}
 if(b.poster){spr('poster_'+b.poster,mmR([280,112,420,322]))}
 if(b.dart){const r=mmR([566,256,706,410]);spr('dart_0',r);if(b.dartEx){const rc=sprRect('dart_0',r);if(rc)drawExPhoto(cx,rc.x+rc.w*.5,rc.y+rc.h*.5,rc.w*.36)}hit('dartb',r)}}
// Haustiere + Wasserpfeife (nach den Möbeln)
function petPose(k){const P=S.pets[k],n=isNight();if(P.poseT>S.tot)return P.pose;
 if(k==='cat')return n||S.hour%5===2?1:0;if(k==='ham')return n||Math.floor(S.tot/40)%3===0?0:1;if(k==='bird')return n||P.cover?2:0;return 0}
function drawPets(){if(!S.pets||!L.roomMode)return;for(const k in PETS){if(!S.pets[k])continue;const r=mmR(PETS[k].box);spr(PETS[k].k+'_'+petPose(k),r);hit('pet_'+k,r)}}
function drawShisha(){return;const s=B().shisha;if(!s||!L.roomMode)return;const k=s.down?'shisha_2':(s.lit>S.tot?'shisha_1':'shisha_0');const r=s.down?mmR([540,930,690,1015]):mmR([560,800,662,1014]);spr(k,r);hit('shisha',r)}
{const _ds2=drawStash;drawStash=function(){const r=_ds2.apply(this,arguments);try{drawPets();if(!(S.furn.gold&&!xTreeUp()))drawShisha()}catch(e){}return r}}
{const _pb=poopBlocked;poopBlocked=function(x,y){if(_pb(x,y))return true;const Bx=[];if(S.pets&&S.pets.cat)Bx.push(PETS.cat.box);return Bx.some(b=>x>b[0]-15&&x<b[2]+15&&y>b[1]-10&&y<b[3]+10)}}
// Antippen
const _tapB=tap;tap=function(id,p){if(id==='dartb')return dartGame();if(id==='shisha')return shishaTap();if(id&&id.startsWith('pet_'))return petTap(id.slice(4));return _tapB(id,p)};

// ---- Einrichten-Menü ----
function budeMenu(back){const b=B();const row=(t,s,btn)=>`<div class="row"><div class="t"><b>${t}</b><span>${s}</span></div>${btn}</div>`;
 const wallRows=Object.keys(WALLS).map(Number).map(i=>{const own=i===0||b.walls.includes(i),cur=b.wall===i;return row(esc(WALLS[i]),cur?'hängt gerade':own?'gekauft':'Kostet '+eur(WALL_P[i]),cur?'<button class="btn" disabled>✔</button>':own?`<button class="btn" data-w="${i}">Tapezieren</button>`:`<button class="btn pri" data-wb="${i}" ${S.money<WALL_P[i]?'disabled':''}>${eur(WALL_P[i])}</button>`)}).join('');
 const posRows=Object.keys(POSTERS).map(Number).map(i=>{const own=b.posters.includes(i),cur=b.poster===i;return row(esc(POSTERS[i]),cur?'hängt gerade':own?'gekauft':'Kostet 4,00 €',cur?'<button class="btn" data-p="0">Abhängen</button>':own?`<button class="btn" data-p="${i}">Aufhängen</button>`:`<button class="btn pri" data-pb="${i}" ${S.money<4?'disabled':''}>4,00 €</button>`)}).join('');
 const petRows=Object.keys(PETS).map(k=>{const P=PETS[k],own=S.pets&&S.pets[k];return row(esc(P.n)+' ('+P.a.split(' ')[1]+')',own?'wohnt hier · Futter: '+(S.petfood||0)+' Portionen':esc(P.d),own?'<button class="btn" disabled>✔</button>':`<button class="btn pri" data-pet="${k}" ${S.money<P.p?'disabled':''}>${eur(P.p)}</button>`)}).join('');
 openModal(`<h2>🏠 Bude einrichten</h2><p>Kasse: <b>${eur(S.money)}</b></p>
  <h4 style="text-align:left;margin:10px 0 4px">🖌️ Tapete</h4><div class="list">${wallRows}</div>
  <h4 style="text-align:left;margin:10px 0 4px">🖼️ Poster (eins hängt an der Wand)</h4><div class="list">${posRows}</div>
  <h4 style="text-align:left;margin:10px 0 4px">🎯 Spaß</h4><div class="list">${row('Dartscheibe','Hängt an der Wand. Antippen: Werfen'+(b.dart?' · Ex-Foto: '+(b.dartEx?'dran':'ab'):''),b.dart?`<button class="btn" data-ex>${b.dartEx?'Ex-Foto ab':'Ex-Foto dran'}</button>`:`<button class="btn pri" data-dart ${S.money<10?'disabled':''}>10,00 €</button>`)}</div>
  <h4 style="text-align:left;margin:10px 0 4px">🐾 Haustiere</h4><div class="list">${petRows}</div>
  <div class="list"><button class="btn" data-bk>Zurück</button></div>`,()=>bindAll({
  '[data-w]':el=>{b.wall=+el.dataset.w;snd('wipe');toast('Neu tapeziert. '+pick(['Riecht nach Kleister und Bier.','Die Schimmelflecken sieht man kaum noch. Also fast.','Herr Brandt hat das Klopfen gehört und klopft zurück.']));budeMenu(back)},
  '[data-wb]':el=>{const i=+el.dataset.wb;if(S.money<WALL_P[i])return;S.money-=WALL_P[i];b.walls.push(i);b.wall=i;snd('cash');stat('tapete');toast('Tapete „'+WALLS[i]+'“ hängt. Krumm, aber hängt.','',3500);budeMenu(back)},
  '[data-p]':el=>{b.poster=+el.dataset.p;snd('pop');budeMenu(back)},
  '[data-pb]':el=>{if(S.money<4)return;S.money-=4;const i=+el.dataset.pb;b.posters.push(i);b.poster=i;snd('cash');toast('Poster mit Tesafilm an die Wand geklebt.');budeMenu(back)},
  '[data-dart]':()=>{if(S.money<10)return;S.money-=10;b.dart=1;b.dartEx=1;snd('cash');toast('Dartscheibe hängt. Mit dem Foto von '+(isW()?'Ronny':'Jessica')+' drauf. Natürlich.');budeMenu(back)},
  '[data-ex]':()=>{b.dartEx=b.dartEx?0:1;snd('pop');budeMenu(back)},
  '[data-sh]':()=>{if(S.money<20)return;S.money-=20;b.shisha={tab:5,lit:0,down:false};snd('cash');toast('Wasserpfeife steht auf dem Tisch. Ein Kopf Tabak ist dabei.');budeMenu(back)},
  '[data-pet]':el=>{const k=el.dataset.pet,P=PETS[k];if(S.money<P.p)return;S.money-=P.p;if(!S.pets)S.pets={};S.pets[k]={fed:S.day,pose:0,poseT:0};S.petfood=(S.petfood||0)+5;snd('cash');stat('pet-'+k);toast(P.n+' zieht ein. 5 Portionen Futter sind dabei.','Futter gibt’s im Späti-Shop',4000);budeMenu(back)},
  '[data-bk]':()=>back?back():closeModal()}))}
// Knopf im Möbel-Katalog
{const _oc=openCatalog;openCatalog=function(){_oc();try{const h=M.querySelector('h2');if(h&&!M.querySelector('[data-bude]')){const d=document.createElement('div');d.className='list';d.style.margin='6px 0 10px';d.innerHTML='<button class="btn pri" data-bude style="background:#6b4a2a;color:#fff">🏠 Bude einrichten: Tapete, Poster, Tiere, Dart</button>';(h.nextElementSibling||h).after(d);d.querySelector('button').onclick=()=>{initAudio();snd('pop');budeMenu(openCatalog)}}}catch(e){}}}
SHOP.push({n:'Tierfutter-Sack (10 Portionen)',p:3,d:'Für Katze, Hamster und Vogel. Schmeckt nach Pappe',c:()=>!!(S.pets&&Object.values(S.pets).some(Boolean)),f:()=>{S.petfood=(S.petfood||0)+10;return'10 Portionen Futter. Die Viecher sind dir trotzdem nicht dankbar.'}},
 {n:'Shisha-Tabak „Doppelapfel-Diesel“',p:3,d:'5 Köpfe für die Wasserpfeife',c:()=>false,f:()=>{B().shisha.tab+=5;return'5 Köpfe Tabak. Riecht nach Tankstelle und Kaugummi.'}});

// ---- Haustiere ----
const BIRD_SAY=['DU LAPPEN!','Bier her! Bier her!','Hansi ist schön! Du nicht!','SCHLAMPE! SCHLAMPE!','Halt die Fresse, Brandt!','Jessica ruft an! HAHAHA!','Prost, du Penner!','Pfandflasche! Pfandflasche!','Sofakartoffel! Sofakartoffel!','Wichser! Krrrrr!','WAT DA FUQ?!','Was guckst du?! KRAAAH!'];
function petTap(k){const P=S.pets&&S.pets[k];if(!P)return;const D=PETS[k];const hungry=S.day-P.fed>=1;
 const acts=[];
 if(k==='cat'){acts.push({t:'🤚 Streicheln',f:()=>{if(Math.random()<.4){P.pose=2;P.poseT=S.tot+4;snd('hiss');vib(60);return{t:'Fettsack faucht und zieht dir die Krallen über den Arm. Liebe sieht anders aus.',fx:{bo:-5}}}snd('meow');P.pose=1;P.poseT=S.tot+20;return{t:'Fettsack lässt sich streicheln, dreht sich auf den Rücken und furzt. Ein Vertrauensbeweis.',fx:{bo:-15,xp:1}}}})}
 if(k==='ham'){acts.push({t:'🖐️ Rausholen',f:()=>{P.pose=2;P.poseT=S.tot+5;snd('bad');vib([40,30,80]);return{t:pick(['Rambo beißt dir in den Finger und lässt nicht los. Du schreist wie ein Mädchen.','Rambo pinkelt dir auf die Hand und beißt dann zu. Doppelangriff.']),fx:{bo:-8}}}})}
 if(k==='bird'){acts.push({t:'🗣️ Was sagt Hansi?',f:()=>{P.pose=1;P.poseT=S.tot+4;snd(Math.random()<.35?'birdwtf':'bird');return{t:'Hansi kreischt: „'+pick(BIRD_SAY)+'“',fx:{bo:-8}}}});acts.push({t:P.cover?'🧺 Tuch runter':'🧺 Tuch drüber',f:()=>{P.cover=!P.cover;if(!P.cover)snd('bird');return{t:P.cover?'Tuch drüber. Endlich Ruhe. Für fünf Minuten.':'Tuch runter. Hansi guckt dich beleidigt an.'}}})}
 acts.push({t:'🥣 Füttern'+(S.petfood>0?' ('+S.petfood+' da)':' (kein Futter)'),f:()=>{if(!(S.petfood>0))return{t:'Kein Futter mehr. '+D.n+' guckt dich an, als würde '+(k==='cat'?'er':'er')+' gleich dich fressen. Futter gibt’s im Späti-Shop.'};S.petfood--;P.fed=S.day;if(k==='cat')snd('meow');if(k==='bird')snd('bird');if(k==='ham'){P.pose=1;P.poseT=S.tot+30}return{t:D.n+' frisst alles in drei Sekunden und will mehr. Wie du.',fx:{xp:1}}}});
 openModal(`<div style="text-align:center">${SP[D.k+'_0']&&SP[D.k+'_0'].naturalWidth?`<img src="sprites/${D.k}_${petPose(k)}.webp" alt="" style="height:130px">`:''}<h2 style="margin:4px 0">${esc(D.n)}</h2><p style="color:var(--dim);font-size:13px">${hungry?'Hat seit '+(S.day-P.fed)+' Tag'+(S.day-P.fed>1?'en':'')+' nix gekriegt. Guckt böse.':'Satt und trotzdem schlecht gelaunt.'}</p></div><div class="list">${acts.map((a,i)=>`<button class="btn${i===0?' pri':''}" data-pa="${i}">${esc(a.t)}</button>`).join('')}<button class="btn" data-x>Zurück</button></div>`,
  ()=>bindAll({'[data-pa]':el=>{const r=acts[+el.dataset.pa].f();closeModal();toast(r.t,r.fx?fx(r.fx):'',4000)},'[data-x]':closeModal}))}
// Hunger, Abhauen und kleine Sauereien
setInterval(()=>{try{if(!S.started||!S.pets||busyUI)return;for(const k in PETS){const P=S.pets[k];if(!P)continue;const d=S.day-P.fed;
  if(d>=4){S.pets[k]=null;toast(PETS[k].n+' ist abgehauen. Zu Frau Kowalski. Die füttert wenigstens.','Du warst zu faul zum Füttern',5000);continue}
  if(d>=2&&P.warn!==S.day){P.warn=S.day;if(k==='cat')snd('meow');if(k==='bird')snd('bird');toast(PETS[k].n+' hat Hunger! Noch '+(4-d)+' Tag'+(4-d>1?'e':'')+', dann haut '+(k==='bird'?'er':'er')+' ab.','Antippen → Füttern',4500)}}
 const c=S.pets.cat;if(c&&Math.random()<.004&&!isNight()){snd('hiss');S.dirt=Math.min(100,(S.dirt||0)+6);if(typeof addKpoop==='function'&&Math.random()<.5){try{addKpoop(1)}catch(e){}}toast(pick(['Fettsack hat einen Haarball auf den Teppich gekotzt. Direkt neben deinen Fuß.','Fettsack hat in die Ecke gepinkelt. Aus Protest.','Fettsack hat deine Socke gefressen und wieder ausgekotzt.']),'Dreck +6',4000)}
 const b=S.pets.bird;if(b&&!b.cover&&!isNight()&&Math.random()<.006){b.pose=1;b.poseT=S.tot+4;snd(Math.random()<.3?'birdwtf':'bird');toast('Hansi: „'+pick(BIRD_SAY)+'“','',3000)}
 const h=S.pets.ham;if(h&&isNight()&&Math.random()<.004){toast('Rambo rennt im Rad. Quietsch. Quietsch. QUIETSCH. Du kriegst kein Auge zu.','Langeweile +5',3500);S.bo=Math.min(100,S.bo+5)}}catch(e){}},2500);

// ---- Wasserpfeife ----
function shishaTap(){const s=B().shisha;if(!s)return;if(s.down){s.down=false;S.dirt=Math.max(0,(S.dirt||0)-2);snd('wipe');toast('Wasserpfeife wieder aufgestellt. Der Teppich hat jetzt ein Brandloch mehr.');return}
 if(S.right==='cig'){toast('Erst die Kippe aus, du Doppelraucher.');return}
 if(!(s.tab>0)&&!(s.lit>S.tot)){toast('Kein Tabak mehr. Gibt’s im Späti-Shop, du Qualmkopf.');snd('bad');return}
 if(!(s.lit>S.tot)){s.tab--;s.lit=S.tot+25;snd('lighter');toast('Neuer Kopf. Kohle drauf. Blubb.')}else{s.lit=Math.max(s.lit,S.tot+12)}
 snd('puff');smokeLevel=Math.min(2,smokeLevel+.45);S.bo=Math.max(0,S.bo-7);S.lastCig=S.tot;addXP(.5);S.st.shisha=(S.st.shisha||0)+1;
 if(Math.random()<.25)setTimeout(()=>{snd('cough');toast(pick(['Hust. Doppelapfel-Diesel, wie die Werbung versprochen hat.','Du bläst Ringe. Also eher Eier. Rauch-Eier.','Blubb. Du fühlst dich wie ein Scheich. Ein Scheich im Plattenbau.']))},700);
 if(S.prom>=1.3&&Math.random()<.18){s.down=true;s.lit=0;S.dirt=Math.min(100,(S.dirt||0)+8);snd('smash');vib([80,40,120]);setTimeout(()=>toast('Besoffen die Wasserpfeife umgerissen. Wasser auf dem Tisch, Kohle auf dem Teppich. Antippen zum Aufstellen.','Dreck +8',4500),300)}
 clampAll()}

// ---- Dart (mit Ex-Foto) ----
const DART_SEC=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
function dartGame(onEnd,vsTxt){if(busyUI&&!onEnd)return;busyUI=true;const b=B(),ex=!onEnd&&!!b.dartEx,exN=isW()?'Ronny':'Jessica';let darts=3,score=0,exHits=0,t0=performance.now(),raf=0,hits=[];
 openModal(`<h2>🎯 Dart${vsTxt?' '+esc(vsTxt):ex?' auf '+exN:''}</h2><p style="font-size:13px;color:var(--dim)">Tippen zum Werfen. Je besoffener, desto mehr wackelt’s. 3 Pfeile.</p><canvas id="dc" width="320" height="340" style="display:block;margin:0 auto;touch-action:none;max-width:100%"></canvas><p id="dres" style="text-align:center;font-weight:800;min-height:22px">Punkte: 0</p><div class="list" id="dl"></div>`,()=>{
  const c=document.getElementById('dc'),x=c.getContext('2d');const im=SP.dart_0,ar=SP.dart_arrow;const bw=300,bh=im&&im.naturalWidth?bw*im.naturalHeight/im.naturalWidth:330,bx=10,by=(340-bh)/2;
  const cxp=bx+bw*.5,cyp=by+bh*.532,R=bw*.49*.72;const pw=bw*.36,hole={x:cxp-pw/2,y:cyp-pw*.62,w:pw,h:pw*1.1};
  const sway=8+S.prom*28,spd=1+S.prom*.6;let aim={x:cxp,y:cyp};
  const draw=now=>{const t=(now-t0)/1000;aim={x:cxp+Math.sin(t*1.9*spd)*sway+Math.sin(t*4.3)*sway*.35,y:cyp+Math.cos(t*1.5*spd)*sway*.9+Math.sin(t*3.1)*sway*.3};
   x.clearRect(0,0,320,340);if(im&&im.naturalWidth)x.drawImage(im,bx,by,bw,bh);else{x.fillStyle='#222';x.beginPath();x.arc(cxp,cyp,R*1.3,0,7);x.fill()}
   if(ex)drawExPhoto(x,cxp,cyp,pw);
   for(const h of hits){if(ar&&ar.naturalWidth){x.save();x.translate(h.x,h.y);x.rotate(-2.4);x.drawImage(ar,-46,-7,46,13);x.restore()}else{x.fillStyle='#d22';x.beginPath();x.arc(h.x,h.y,4,0,7);x.fill()}}
   if(darts>0){x.strokeStyle='#ff2';x.lineWidth=2;x.beginPath();x.arc(aim.x,aim.y,9,0,7);x.moveTo(aim.x-14,aim.y);x.lineTo(aim.x+14,aim.y);x.moveTo(aim.x,aim.y-14);x.lineTo(aim.x,aim.y+14);x.stroke()}
   if(!document.getElementById('dc'))return;raf=requestAnimationFrame(draw)};raf=requestAnimationFrame(draw);
  const throwD=()=>{if(darts<=0)return;darts--;const h={x:aim.x+R2(),y:aim.y+R2()};hits.push(h);snd('whoosh');setTimeout(()=>snd('pop'),180);
   const dx=h.x-cxp,dy=h.y-cyp,d=Math.hypot(dx,dy)/R;let pts=0,lbl='';const ang=(Math.atan2(dx,-dy)*180/Math.PI+360+9)%360,sec=DART_SEC[Math.floor(ang/18)];
   if(d<=.045){pts=50;lbl='BULLSEYE!'}else if(d<=.1){pts=25;lbl='Bull'}else if(d<=1){pts=sec;if(d>=.58&&d<=.65){pts*=3;lbl='Triple '+sec}else if(d>=.94){pts*=2;lbl='Doppel '+sec}else lbl=String(sec)}else lbl='Daneben. In die Tapete.';
   const inFace=ex&&h.x>hole.x&&h.x<hole.x+hole.w&&h.y>hole.y&&h.y<hole.y+hole.h;if(inFace){exHits++;lbl+=' · Mitten in '+exN+'s Fresse!'}
   score+=pts;document.getElementById('dres').textContent=lbl+' · Punkte: '+score;
   if(darts===0)setTimeout(()=>{cancelAnimationFrame(raf);S.best.dart=Math.max(S.best.dart||0,score);S.st.dartRounds=(S.st.dartRounds||0)+1;
    const msg=score>=100?'Respekt. Fast wie ein Profi. Nur fetter.':score>=50?'Geht so. Für einen Besoffenen ordentlich.':score>0?'Schwach. Selbst Klaus aus der Kneipe trifft besser.':'Nichts getroffen. Nur die Tapete. Und fast die Katze.';
    document.getElementById('dres').innerHTML=esc(msg)+'<br>'+score+' Punkte'+(exHits?' · '+exHits+'× '+exN+' getroffen 😈':'');
    if(onEnd){setTimeout(()=>{closeModal();onEnd(score)},1300);return}const dl=document.getElementById('dl');dl.innerHTML='<button class="btn pri" data-ag>Nochmal</button><button class="btn" data-x>Fertig</button>';
    bindAll({'[data-ag]':()=>{closeModal();busyUI=false;dartGame()},'[data-x]':()=>{closeModal();toast('Dart: '+score+' Punkte',fx({bo:-12-exHits*6,xp:Math.round(score/20)+exHits}))}})},700)};
  const R2=()=>(Math.random()-.5)*(4+S.prom*6);c.onpointerdown=e=>{e.preventDefault();throwD()}})}

// Ex-Foto: kleines schiefes Polaroid mit dem Gesicht der Ex, Reißzwecke und „EX“
const EXHEAD={jessica_0:[.17,0,.66,.205],ronny_0:[.09,0,.6,.215]};
function drawExPhoto(c,mx,my,w){const k=sprKey('jessica_0'),f=SP[k],cr=EXHEAD[k]||[.15,0,.7,.2];const h=w*1.18;c.save();c.translate(mx,my-w*.08);c.rotate(-.13);
 c.fillStyle='#f3ecd8';c.shadowColor='#0008';c.shadowBlur=w*.08;c.shadowOffsetY=w*.03;c.fillRect(-w/2,-h/2,w,h);c.shadowColor='transparent';
 const ix=-w/2+w*.08,iy=-h/2+w*.08,iw=w*.84,ih=w*.84;c.fillStyle='#6b5a4a';c.fillRect(ix,iy,iw,ih);
 if(f&&f.naturalWidth){const sx=f.naturalWidth*cr[0],sy=f.naturalHeight*cr[1],sw=f.naturalWidth*cr[2],sh=f.naturalHeight*cr[3];const sc=Math.max(iw/sw,ih/sh);c.save();c.beginPath();c.rect(ix,iy,iw,ih);c.clip();c.drawImage(f,sx,sy,sw,sh,ix+(iw-sw*sc)/2,iy,sw*sc,sh*sc);c.restore()}
 c.fillStyle='#111';c.font='900 '+Math.round(w*.2)+'px Nunito,sans-serif';c.textAlign='center';c.fillText('EX',0,h/2-w*.06);c.strokeStyle='#111';c.lineWidth=Math.max(1,w*.025);c.beginPath();c.moveTo(-w*.22,h/2-w*.04);c.lineTo(w*.22,h/2-w*.02);c.stroke();
 c.strokeStyle='#c11';c.lineWidth=Math.max(1,w*.03);c.beginPath();c.moveTo(ix+iw*.15,iy+ih*.15);c.lineTo(ix+iw*.85,iy+ih*.85);c.moveTo(ix+iw*.85,iy+ih*.15);c.lineTo(ix+iw*.15,iy+ih*.85);c.globalAlpha=.55;c.stroke();c.globalAlpha=1;
 c.fillStyle='#d22';c.beginPath();c.arc(0,-h/2+w*.04,w*.055,0,7);c.fill();c.fillStyle='#fff8';c.beginPath();c.arc(-w*.015,-h/2+w*.025,w*.018,0,7);c.fill();c.restore()}

// Katze: an Weihnachten neben dem Kasten, sonst vorne links am Tisch. Pfützen/Kotze nie unter oder über ihr.
Object.defineProperty(PETS.cat,'box',{get:()=>(typeof xTreeUp==='function'&&xTreeUp())?[760,870,925,995]:(S.furn&&S.furn.fridge?[348,862,492,985]:[278,860,443,985])});
function petClear(){if(!S.pets||!S.pets.cat||!L.roomMode)return;const b=PETS.cat.box,pad=35;
 const out=(x,lo,hi,mn,mx)=>{const r=hi+pad+Math.random()*60;return r<=mx?r:Math.max(mn,lo-pad-Math.random()*60)};
 if(Array.isArray(S.wet))for(const p of S.wet){if(p.z==='f'&&p.x>b[0]-pad&&p.x<b[2]+pad&&p.y>b[1]&&p.y<b[3]+pad)p.x=out(p.x,b[0],b[2],60,880)}
 const r=mmR(b);for(const p of S.puddles||[]){if(p.x>r.x-30&&p.x<r.x+r.w+30&&p.y>r.y&&p.y<r.y+r.h+20){const z=L.puddleZone;p.x=out(p.x,r.x,r.x+r.w,z?z.x:20,z?z.x+z.w:W-20)}}}
{const _dp=drawPets;drawPets=function(){try{petClear()}catch(e){}return _dp.apply(this,arguments)}}

{const _dr=drawRoom;drawRoom=function(){const r=_dr.apply(this,arguments);try{if(S.furn.gold&&!xTreeUp()&&L.roomMode)drawShisha()}catch(e){}return r}}