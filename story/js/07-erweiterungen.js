// ================= ERWEITERUNGEN =================
// ---------- Eigene Sprüche (Selbstgespräche) ----------
const SELF={
  horny:['Mir ist so langweilig… der Busen-Express guckt mich schon so an.','Gisela ruft. Seite 34. Ich hör sie bis hierher.','Langeweile. Hose. Heft. Du weißt Bescheid.','Wenn jetzt keiner klingelt, gönn ich mir das Heft.'],
  noBeer:['Ich brauch’n Bier. Jetzt. Sonst fress ich die Tapete.','Wo ist mein Bier? Wer hat mein Bier geklaut? Ach, ich war’s.','Trocken wie Omas Muschi hier drin.','Mein Hals ist so trocken, da könnt man Kakteen züchten.','Ein Königreich für ’ne Flasche. Ach, ich hab ja kein Königreich.'],
  noCig:['Boah, ich brauch ’ne Kippe, sonst werd ich zum Mörder.','Meine Lunge ist zu sauber. Das macht mir Angst.','Ohne Kippe zittern mir die Wichsgriffel.','Ich rauch gleich den Teppich, wenn ich nix kriege.'],
  afterPuke:['Boah… das war Döner. Glaub ich.','Der Boden hat’s verdient.','Ich hab jetzt Platz für mehr Bier.','Die Brocken da… waren die von heute?','Wenigstens nicht in die Fernbedienung.'],
  idle:['Mein Leben ist wie mein Sofa: durchgesessen und voller Krümel.','Wenn ich mal reich bin, kauf ich mir ’n zweites Sofa. Für die Füße.','Ich müsste mal duschen. Mal sehen, nächste Woche.','Arbeit? Hab ich mal probiert. 2009. War scheiße.','Ich riech mich selber. Das ist kein gutes Zeichen.','Heute mach ich was aus meinem Leben. Nach der nächsten Folge.','Ich glaub, da wohnt was in meiner Unterhose.','Kevin schuldet mir noch zwanzig Euro. Oder ich ihm. Egal.'],
  dirty:['Ich stinke wie ein Iltis, der in Gülle gebadet hat.','Meine Achseln haben ein Eigenleben.','Wenn ich die Socken ausziehe, schreien die Kakerlaken.'],
  shake:['Meine Hände zittern wie Omas Gebiss.','Ich krieg den Flattermann…','Oh Gott, ich muss was trinken, sonst seh ich gleich weiße Mäuse.','Nicht gut. Gar nicht gut. Bier. Kippe. Irgendwas.']
};
const selfEl=document.createElement('div');selfEl.id='self';document.getElementById('stage').appendChild(selfEl);
let selfT=0,selfNext=R(40,80),lastSelf='';
function say(kind,force){if(!force&&(VISIT||CARD||busyUI||PUKE))return;let l=pick(SELF[kind]);if(l===lastSelf)l=pick(SELF[kind]);lastSelf=l;
  selfEl.innerHTML='<b>Du:</b> '+esc(slur(l));selfEl.classList.add('on');clearTimeout(selfT);selfT=setTimeout(()=>selfEl.classList.remove('on'),5200)}
// ---------- Entzug ----------
function withdrawal(){const b=S.tot-(S.lastBeer||0),c=S.tot-(S.lastCig||0);const wb=clamp((b-200)/120,0,1),wc=clamp((c-150)/100,0,1);return{b:wb,c:wc,v:Math.max(wb,wc)}}
let whineT=0;
function moreTick(dt){
  // Dreck
  // Entzug
  const w=withdrawal();
  if(w.v>0){S.bo+=dt*.25*w.v;whineT-=dt;if(whineT<=0){whineT=S.flavor?R(16,26):R(90,150);const k=w.b>=w.c?'noBeer':'noCig';say(w.v>.6&&Math.random()<.4?'shake':k);vib([20,30,20,30,20])}}
  stereoTick(dt);
  // Selbstgespräche
  selfNext-=dt;if(selfNext<=0){selfNext=S.flavor?R(55,110):R(200,320);if(S.mag&&S.bo>65&&S.tot>=S.magCd&&Math.random()<.6)say('horny');else if(S.dirt>75&&Math.random()<.5)say('dirty');else if(w.v<=0&&S.flavor)say('idle')}
  // Aschenbecher voll stinkt
  if(S.ash>20)S.chaos=Math.min(100,S.chaos+dt*.02)}
// ---------- Aschenbecher ----------
function emptyAsh(){if(!S.ash){toast('Der Ascher ist leer. Ein Wunder, du Teerlunge.');return}const n=S.ash;S.ash=0;snd('pop');toast(pick(['Aschenbecher ausgekippt. Direkt in den Mülleimer und halb daneben.','Ascher leer. Die Kippen leben jetzt im Mülleimer weiter.','Ausgeleert. Riecht trotzdem wie ’ne Raucherkneipe von 1987.']),fx({chaos:-Math.min(4,1+n*.2),xp:1}))}
// ---------- Körperpflege ----------
const WASH=[{k:'katz',n:'Katzenwäsche',d:'Achseln, Sack, fertig. Eine halbe Stunde.',h:.5,dirt:-25,bo:-3},{k:'dusch',n:'Duschen',d:'Mit Wasser UND Seife. Eine Stunde.',h:1,dirt:-60,bo:5},{k:'grund',n:'Gründlich schrubben',d:'Mit Wurzelbürste, auch hinter den Ohren. Zwei Stunden.',h:2,dirt:-100,bo:12}];
function washMenu(){openModal(`<h2>Körperpflege</h2><p>Gestank: <b>${Math.round(S.dirt)}</b> / 100 ${S.dirt>75?'– die Fliegen halten dich für ein Buffet.':S.dirt>45?'– man riecht dich durch die Tür.':'– geht noch.'}</p><div class="list">${WASH.map((w,i)=>`<div class="row"><div class="t"><b>${w.n}</b><span>${w.d}</span></div><button class="btn pri" data-w="${i}">Los</button></div>`).join('')}</div>${closeBtn}`,()=>bindAll({'[data-w]':el=>{const w=WASH[+el.dataset.w];closeModal();for(let i=0;i<w.h*10;i++)advance(1);
  S.dirt=clamp(S.dirt+w.dirt,0,100);const lines={katz:['Katzenwäsche. Die Katze würde sich schämen.','Waschlappen einmal durchs Gesicht, einmal durch die Arschritze. In der Reihenfolge, hoffentlich.'],dusch:['Geduscht. Das Wasser im Abfluss ist braun wie dein Bier.','Frisch geduscht. Der Duschvorhang hat jetzt Schimmel und Trauma.'],grund:['Gründlich geschrubbt. Unter der Kruste war tatsächlich ein Mensch.','Alles sauber. Sogar die Zehenzwischenräume. Die Pilze sind obdachlos.']};
  snd('pop');toast(pick(lines[w.k]),fx({bo:w.bo,xp:w.k==='grund'?4:2})+' · Gestank '+Math.round(S.dirt));showDay()},'[data-x]':closeModal}))}
// ---------- Versteck ----------
const STASH_MAX=90,STASH_DAY=30;
function stashMenu(){if(!S.furn.stash)return;if(S.stashDay!==S.day){S.stashDay=S.day;S.stashIn=0}
  const room=Math.max(0,Math.min(STASH_MAX-S.stash,STASH_DAY-S.stashIn));
  openModal(`<h2>Das hohle Buch</h2><p>„Kapital“ von Karl Marx, innen ausgehöhlt. Gerichtsvollzieher, Bullen und Kevin finden hier nix.</p>${(k=>SP[k]&&SP[k].naturalWidth?`<img src="${SP[k].src}" style="display:block;width:62%;margin:4px auto 8px">`:'')(S.stash<=0?'stash_book_open':S.stash<STASH_MAX*.5?'stash_low':'stash_full')}<p>Im Versteck: <b>${eur(S.stash)}</b> · im Geldbeutel: <b>${eur(S.money)}</b></p><p style="font-size:12px;color:var(--dim)">Höchstens ${eur(STASH_MAX)} passen rein, und pro Tag kannst du nur ${eur(STASH_DAY)} verstecken. Heute noch: ${eur(room)}</p>
  <div class="grid"><button class="btn pri" data-in="1" ${room<1||S.money<1?'disabled':''}>1 € rein</button><button class="btn pri" data-in="5" ${room<5||S.money<5?'disabled':''}>5 € rein</button><button class="btn" data-out="5" ${S.stash<5?'disabled':''}>5 € raus</button><button class="btn" data-out="all" ${S.stash<=0?'disabled':''}>Alles raus</button></div>${closeBtn}`,()=>bindAll({
   '[data-in]':el=>{const v=+el.dataset.in;S.money-=v;S.stash+=v;S.stashIn+=v;snd('cash');stashMenu()},
   '[data-out]':el=>{const v=el.dataset.out==='all'?S.stash:5;S.stash-=v;S.money+=v;snd('cash');stashMenu()},'[data-x]':closeModal}))}
function drawStash(){if(!S.furn.stash||!L.stash)return;const b=L.stash;if(SP.stash_shelf&&SP.stash_shelf.naturalWidth){const im=SP.stash_shelf,h=b.h,w=h*im.naturalWidth/im.naturalHeight;cx.save();cx.filter='brightness(.72) saturate(.85)';cx.drawImage(im,b.x+b.w/2-w/2,b.y,w,h);cx.restore();hit('stash',{x:b.x-b.w*.6,y:b.y-b.h*.1,w:b.w*2.2,h:b.h*1.2});return}cx.save();cx.translate(b.x+b.w*.55,b.y+b.h);cx.rotate(-.12);rr(-b.w*.18,-b.h*.95,b.w*.36,b.h*.95,3,'#7a1d14');cx.fillStyle='#d9b24a';cx.fillRect(-b.w*.18,-b.h*.8,b.w*.36,b.h*.06);cx.fillRect(-b.w*.18,-b.h*.25,b.w*.36,b.h*.06);cx.font='800 '+Math.round(b.w*.2)+'px Nunito,sans-serif';cx.textAlign='center';cx.fillText('€',0,-b.h*.42);cx.restore();hit('stash',b)}
// ---------- Schmuddelheft ----------
function magTap(){if(S.right==='ctrl'||S.right==='remote')S.right='empty';if(S.right!=='empty'){toast(T('busy'));return}if(S.tot<S.magCd){toast(pick(['Schon wieder? Dein Schwanz hat Urlaub beantragt.','Gib ihm ’ne Pause, der ist wund gescheuert.','Noch nicht. Selbst Kaninchen machen mal Pause.','Der Kleine liegt noch im Koma. Lass ihn schlafen.'])+' (noch '+Math.ceil((S.magCd-S.tot)/10)+' Std.)');return}
  busyUI=true;S.magCd=S.tot+60;S.magUses=(S.magUses||0)+1;MAGA={t:0,page:0,pow:0};snd('plop');const cv=document.getElementById('cv'),T0=[];const at=(ms,f)=>T0.push(setTimeout(f,ms));
  const sx=l=>{selfEl.innerHTML='<b>Du:</b> '+esc(l);selfEl.classList.add('on');clearTimeout(selfT);selfT=setTimeout(()=>selfEl.classList.remove('on'),4200)};
  sx(pick(['Mal gucken, was der Busen-Express diesen Monat so bringt…','So. Hose auf, Hirn aus.','Kurz Druck ablassen. Medizinisch notwendig.']));
  at(1200,()=>{MAGA.page=1;snd('plop');sx(pick(['Seite 34… Gisela, 71, aus Castrop-Rauxel. Ohhh Gisela…','Uiii, die Doppelseite. Mit Ausklapper.','Die Lesebrille… wo ist die Lesebrille… egal, Fantasie reicht.']))});
  at(2000,()=>{cv.classList.add('jig');if(isW())snd('vibe');MAGA.pow=1;vib([30,60,30,60,30])});
  at(3200,()=>{MAGA.page=2;cv.classList.remove('jig');cv.classList.add('jig2');MAGA.pow=2;sx(pick(['Hnnngh… nicht klingeln jetzt… bitte nicht klingeln…','Ja… ja… JAAA… nein, Krampf in der Wade!','Schneller, Gerhard, schneller!']));vib([20,30,20,30,20,30,20,30])});
  const interrupt=Math.random()<.22;
  if(interrupt){at(4300,()=>{cv.classList.remove('jig2');MAGA=null;snd('bell');setTimeout(()=>snd('fail'),900);vib(200);busyUI=false;S.magCd=S.tot+15;
      toast(pick(['DING DONG. Ausgerechnet jetzt. Der Paketbote. Stimmung im Eimer.','Es klingelt. Hose hoch, Heft unters Kissen, Puls auf 180. Fehlalarm, Kinderstreich.','Kowalski klopft: „Ich hör doch, dass du da bist, Schätzchen!“ Alles erschlafft.']),fx({bo:-10}));
      say('idle',true)});return}
  at(4600,()=>{cv.classList.remove('jig2');MAGA.pop=0.001;snd('plop');snd('groan');vib([250]);
      const fl=document.createElement('div');fl.className='flash';document.getElementById('stage').appendChild(fl);setTimeout(()=>fl.remove(),700);
      sx(pick(['UUUAAAHHH!','Hach… Gisela…','HALLELUJA!']))});
  at(6200,()=>{MAGA=null;const f=document.createElement('div');f.className='fade';f.innerHTML='<div>Eine Viertelstunde später …</div>';document.getElementById('stage').appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));
  setTimeout(()=>{advance(2.5);if(isW())addWet(RI(2,3));else addTissues(RI(2,4));f.classList.remove('on');setTimeout(()=>f.remove(),600);busyUI=false;
    toast(pick(['Fertig. Die Taschentücher kleben am Tisch fest.','Erledigt. Das war das Produktivste heute.','Kowalski klopft an die Wand: „Gesundheit!“','Gekommen, gesehen, Taschentuch verbraucht.','Der Fernseher hat weggeguckt. Die Kakerlaken nicht.','Seite 34 klebt jetzt an Seite 35. Für immer.']),fx({bo:-60,xp:4}));S.dirt=clamp(S.dirt+6,0,100);
    if((S.magUses||0)>=4){setTimeout(()=>{S.mag=false;S.magUses=0;snd('plop');toast(pick(['Das Heft ist durch. Die Seiten kleben zu einem Ziegelstein zusammen. Ab in den Müll.','Busen-Express Nr. 47 hat fertig. Würdevoll im Mülleimer bestattet.','Die Gisela erkennt man nicht mehr. Heft weggeworfen, neues gibt’s am Kiosk.']),'Neues Heft im Shop kaufen',4500)},4200)}setTimeout(()=>{selfEl.innerHTML='<b>Du:</b> '+esc(pick(['Jetzt ’ne Kippe. Das gehört sich so.','Ich bin so müde, ich könnt im Stehen pennen. Gut, dass ich sitz.','Wenn das die Gisela wüsste…']));selfEl.classList.add('on');setTimeout(()=>selfEl.classList.remove('on'),5000)},900)},2600)})}
let MAGA=null;
function drawMagAnim(t){if(!MAGA)return;MAGA.t+=1/60;const pw=MAGA.pow||0,sp=pw===2?44:28,am=pw===2?.022:pw?.012:0,k=Math.min(1,MAGA.t/.4),w=W*.62,h=w*1.3,x=W/2,y=H*1.15-(H*.55)*k+Math.sin(t*sp)*H*am;
  cx.save();cx.translate(x,y);cx.rotate(-.05+Math.sin(t*sp)*am*1.6);const ak=isW()?(MAGA.page===0?toyKey():'toy_on'):MAGA.page===0?magKey():'mag_open';if(SP[ak]&&SP[ak].naturalWidth){const im=SP[ak],ww=isW()?w*.55:MAGA.page===0?w:W*.94,hh=ww*im.naturalHeight/im.naturalWidth;cx.drawImage(im,-ww/2,-hh/2,ww,hh);if(MAGA.page){cx.fillStyle='#ffe14d';cx.strokeStyle='#000';cx.lineWidth=5;cx.textAlign='center';cx.font='900 '+Math.round(W*.07)+'px "Assi Schild",sans-serif';const tx=isW()?(MAGA.page===1?'STUFE 5':'STUFE ZEHN!'):MAGA.page===1?'SEITE 34 · GISELA (71)':'DOPPELSEITE!';cx.strokeText(tx,0,-hh/2-W*.03);cx.fillText(tx,0,-hh/2-W*.03)}cx.restore()}else{rr(-w/2,-h/2,w,h,8,MAGA.page===0?'#e8417a':MAGA.page===1?'#c2185b':'#ad1457');cx.fillStyle='#ffe14d';cx.textAlign='center';
  if(MAGA.page===0){cx.font='900 '+Math.round(w*.13)+'px "Assi Schild",sans-serif';cx.fillText('BUSEN',0,-h*.33);cx.fillText('EXPRESS',0,-h*.2);cx.fillStyle='#111';cx.fillRect(-w*.42,-h*.08,w*.84,h*.2);cx.fillStyle='#fff';cx.font='900 '+Math.round(w*.09)+'px Nunito,sans-serif';cx.fillText('ZENSIERT',0,h*.05);cx.fillStyle='#ffe14d';cx.font='800 '+Math.round(w*.055)+'px Nunito,sans-serif';cx.fillText('Heiße Omas aus deiner Nähe',0,h*.3);cx.fillText('Nr. 47 · 2,99 €',0,h*.4)}
  else{cx.font='900 '+Math.round(w*.08)+'px "Assi Schild",sans-serif';cx.fillText(MAGA.page===1?'SEITE 34':'DOPPELSEITE!',0,-h*.38);cx.fillStyle='#111';cx.fillRect(-w*.4,-h*.28,w*.8,h*.5);cx.fillStyle='#fff';cx.font='900 '+Math.round(w*.1)+'px Nunito,sans-serif';cx.fillText('ZENSIERT',0,0);cx.fillStyle='#ffe14d';cx.font='800 '+Math.round(w*.055)+'px Nunito,sans-serif';cx.fillText(MAGA.page===1?'Gisela (71), Castrop-Rauxel':'„Ich mag Männer mit Bauch“',0,h*.33)}
  cx.restore()}
  if(MAGA.pop){MAGA.pop+=1/60;const p=MAGA.pop;if(p<1.2){cx.save();cx.translate(W/2,H*.32);const s=1+Math.min(1,p*4)*.25;cx.scale(s,s);cx.fillStyle='#ffe14d';cx.beginPath();for(let i=0;i<20;i++){const a=i/20*Math.PI*2,r=i%2?W*.13:W*.27;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.fill();cx.fillStyle='#d22';cx.font='900 '+Math.round(W*.11)+'px "Assi Schild",sans-serif';cx.textAlign='center';cx.fillText(isW()?'BRZZZ!':'PLÖPP!',0,W*.035);cx.restore();
    for(let i=0;i<14;i++){const a=i*2.4,r=p*W*.5;cx.fillStyle=['#ffe14d','#e8417a','#7fd3ff','#9be36b'][i%4];cx.fillRect(W/2+Math.cos(a)*r,H*.32+Math.sin(a)*r+p*p*H*.2,8,14)}}}}
function magKey(){const n=S.magUses||0;return n>=3&&SP.mag_sticky?'mag_sticky':n>=2&&SP.mag_worn?'mag_worn':'mag'}
function drawMag(){if(!L.roomMode)return;const m=L.mm;if(S.mag){const p=m(782,1132),w=L.bottleH*.85,h=w*1.25;cx.save();cx.translate(p.x,p.y);cx.rotate(.18);const mk=isW()?toyKey():magKey();if(SP[mk]&&SP[mk].naturalWidth){spr(mk,{x:-w*.65,y:-h*1.05,w:w*1.3,h:h*1.05});cx.restore()}else if(isW()){cx.translate(0,-h*.5);drawToyFallback(w,h);cx.restore()}else{rr(-w/2,-h,w,h,3,'#e8417a');cx.fillStyle='#ffe14d';cx.font='900 '+Math.round(w*.2)+'px Nunito,sans-serif';cx.textAlign='center';cx.fillText('BUSEN',0,-h*.78);cx.fillText('EXPRESS',0,-h*.6);cx.fillStyle='#111';cx.fillRect(-w*.32,-h*.45,w*.64,h*.12);cx.fillStyle='#fff';cx.font='800 '+Math.round(w*.11)+'px Nunito,sans-serif';cx.fillText('ZENSIERT',0,-h*.36);cx.restore()}L.magR={x:p.x-w*.6,y:p.y-h,w:w*1.2,h:h};hit('mag',L.magR)}else L.magR=null;try{drawSekt()}catch(e){}
  syncTissues();for(let i=0;i<S.tissuePos.length;i++){const tp=S.tissuePos[i],p=m(tp.x,tp.y),sc=tp.z==='b'?.75:tp.z==='f'?1.15:1,r=L.bottleH*.16*sc;
    if(SP.tissue_used&&SP.tissue_used.naturalWidth){cx.save();cx.translate(p.x,p.y);cx.rotate(tp.a||0);if(tp.z==='b')cx.filter='brightness(.8)';spr('tissue_used',{x:-r*1.5,y:-r*1.2,w:r*3,h:r*2.3});cx.restore()}
    else{cx.fillStyle='#f4f1ea';cx.beginPath();cx.ellipse(p.x,p.y,r*1.2,r*.8,0,0,7);cx.fill()}
    HITS.push({id:'tissue',x:p.x-r*1.7,y:p.y-r*1.5,w:r*3.4,h:r*3,ti:i})}}
const TZ={t:[[190,1062,370,1115],[490,1062,760,1115]],b:[[340,945,640,990]],f:[[300,1290,385,1335],[640,1290,705,1335]]};
function tissueSpot(){const r=Math.random(),z=r<.45?'t':r<.7?'b':'f',zs=TZ[z],b=zs[Math.floor(Math.random()*zs.length)];return{x:R(b[0],b[2]),y:R(b[1],b[3]),z,a:R(-.6,.6)}}
function syncTissues(){if(!Array.isArray(S.tissuePos))S.tissuePos=[];const n=S.tissues||0;while(S.tissuePos.length<n)S.tissuePos.push(tissueSpot());if(S.tissuePos.length>n)S.tissuePos.length=n}
function addTissues(n){syncTissues();for(let i=0;i<n&&S.tissuePos.length<12;i++)S.tissuePos.push(tissueSpot());S.tissues=S.tissuePos.length}
function tissueTap(idx){syncTissues();if(!S.tissuePos.length)return;const k=(idx!=null&&S.tissuePos[idx])?idx:S.tissuePos.length-1;S.tissuePos.splice(k,1);S.tissues=S.tissuePos.length;snd('pop');cleanDone(['Alle Wichstücher entsorgt. Mit spitzen Fingern.','Die letzten Taschentücher sind im Müll. Endlich wieder Platz zum Sündigen.'],{chaos:-1})}
// Meldung beim Putzen nur, wenn alles sauber ist
function cleanDone(msgs,fo){const sub=fx(fo);const left=(S.stains||[]).length+(S.splats||[]).length+(S.puddles||[]).length+(S.tissues||0)+((S.poop||[]).length);if(!left)toast('Alles sauber! '+pick(msgs),sub,3500)}
// ---------- Faustschlag ----------
const PUNCHABLE={landlord:1,bailiff:1,police:1,salesman:1,pizza:1};
let FIST=null;
const PUNCH_FX={
 landlord:()=>({say:'AUA! Meine Nase! Das gibt eine fristlose Kündigung, Sie Tier!',fx:fx({police:2,inkasso:1,lf:-3,bo:-35,xp:5})}),
 bailiff:()=>(snd('fail'),{say:'Sie… Sie haben einen Beamten geschlagen! Das kommt in die Akte, mit Foto!',fx:fx({police:3,bo:-35,xp:5})}),
 police:()=>{S.h.caught++;setTimeout(()=>snd('fail'),700);const f=Math.min(S.money,60);return{say:'Widerstand gegen die Staatsgewalt! Das kostet, Freundchen!',fx:fx({money:-f,police:5,bo:-30,xp:6})}},
 salesman:()=>({say:'Mein Staubsauger! Meine Zähne! Ich komm nie wieder!',fx:fx({police:1,bo:-40,xp:5})}),
 pizza:()=>{S.h.pizza++;return{say:'Spinnst du?! Hier, nimm die Scheißpizza, ich hau ab!',fx:fx({police:2,hu:-50,bo:-35,xp:5})}}};
function punchOpt(who){return{t:'Auf die Fresse hauen',f:()=>{FIST={t:0,who};snd('slap');setTimeout(()=>{snd('knock');vib([80,40,160])},230);S.punches=(S.punches||0)+1;const r=PUNCH_FX[who]();r.pose='hurt';return r}}}
function drawFist(){if(!FIST||!VISIT)return;FIST.t+=1/60;const k=Math.min(1,FIST.t/.25),b=L.visitor,vx=b.x+VISIT.x+b.w*.5,vy=b.y+b.h*.13;
  const sx=W*.9,sy=H*1.05,x=sx+(vx+20-sx)*k,y=sy+(vy-sy)*k,sz=W*(.42-.2*k);
  if(FIST.t<.6){cx.save();cx.translate(x,y);cx.rotate(-.5+k*.3);cx.scale(-1,1);cx.font=Math.round(sz)+'px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('👊',0,0);cx.restore()}
  if(FIST.t>.22&&FIST.t<.5){cx.save();cx.translate(vx,vy);cx.fillStyle='#ffe14d';cx.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=i%2?W*.05:W*.12;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.fill();cx.fillStyle='#d22';cx.font='900 '+Math.round(W*.06)+'px "Assi Schild",sans-serif';cx.textAlign='center';cx.fillText('BAM!',0,W*.02);cx.restore()}
  if(FIST.t>1)FIST=null}
function drawHurt(rect){// blaues Auge + blutige Nase auf das Besucherbild malen
  const fx0=rect.x+rect.w*.5,fy=rect.y+rect.h*.12,s=rect.w*.08;cx.save();cx.globalAlpha=.75;ell(fx0-s*.9,fy-s*.2,s*.75,s*.55,'#3b2a6b');ell(fx0-s*.9,fy-s*.2,s*.45,s*.3,'#1e1440');cx.globalAlpha=1;cx.fillStyle='#b3121b';cx.beginPath();cx.ellipse(fx0+s*.15,fy+s*.8,s*.18,s*.5,0,0,7);cx.fill();cx.fillRect(fx0+s*.05,fy+s*.8,s*.2,s*1.2);cx.restore()}
// ---------- Besucher-Rotation ----------
const EV_WHO={landlord:'landlord',lfriend:'landlord',kowkrach:'kowalski',kowflirt:'kowalski',kowbeer:'kowalski',kowgift:'kowalski',uwe:'uwe',kevin:'kevin',pizza:'pizza',brandt:'brandt',brandtstreit:'brandt',parcel:'parcel',salesman:'salesman',bailiff:'bailiff',police:'police',jobcenter:'jobcenter',jessica:'jessica'};
let EVH=[],WHOH=[];
function pickEvent(ok){const free=ok.filter(e=>!EVH.slice(-5).includes(e.id)&&!(EV_WHO[e.id]&&WHOH.slice(-4).includes(EV_WHO[e.id])));const pool=free.length?free:ok.filter(e=>!EVH.slice(-1).includes(e.id));
  const lastWasVisit=EVH.length&&EV_WHO[EVH[EVH.length-1]];const wts=pool.map(e=>{let w=1;if(EV_WHO[e.id]){const n=WHOH.filter(x=>x===EV_WHO[e.id]).length;w=1.4/(1+n*.7);if(lastWasVisit)w*=.6}if(e.id==='call')w=.9;return w});
  let r=Math.random()*wts.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){r-=wts[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function noteEvent(e){EVH.push(e.id);if(EVH.length>12)EVH.shift();if(EV_WHO[e.id]){WHOH.push(EV_WHO[e.id]);if(WHOH.length>10)WHOH.shift()}}
// ---------- Klatsch-Werkzeug ----------
function drawSwatToolOld(kind,x,y,since){const slap=since<.16?(1-since/.16):0;const ang=-.9*slap;mc.save();mc.translate(x,y);mc.rotate(ang);const big=Math.min(mcv.width,mcv.height);
  if(kind==='roach'){const L2=big*.36,R2=big*.05;mc.rotate(-.6);const g=mc.createLinearGradient(0,-R2,0,R2);g.addColorStop(0,'#eee8da');g.addColorStop(.5,'#d8d0bd');g.addColorStop(1,'#a9a08b');mc.fillStyle=g;mc.beginPath();mc.roundRect?mc.roundRect(-R2,-R2,L2,R2*2,R2*.6):mc.rect(-R2,-R2,L2,R2*2);mc.fill();
    mc.strokeStyle='#555';mc.lineWidth=1;for(let i=1;i<6;i++){mc.beginPath();mc.moveTo(-R2+i*L2/7,-R2*.8);mc.lineTo(-R2+i*L2/7+6,R2*.8);mc.stroke()}mc.fillStyle='#222';mc.font='900 '+Math.round(R2*.9)+'px Nunito,sans-serif';mc.fillText('BLÖD',L2*.35,R2*.32);ell2(-R2*.2,0,R2*.5,R2,'#cfc6b0')}
  else{const sw=SP.swatter;const sz=big*.42;if(sw&&sw.naturalWidth){mc.rotate(-.35);mc.drawImage(sw,-sz*.25,-sz*.25,sz*.5,sz)}else{mc.fillStyle='#d33';mc.fillRect(-sz*.15,-sz*.15,sz*.3,sz*.3);mc.fillRect(-sz*.02,sz*.15,sz*.04,sz*.6)}}
  mc.restore();function ell2(x2,y2,rx,ry,f){mc.fillStyle=f;mc.beginPath();mc.ellipse(x2,y2,rx,ry,0,0,7);mc.fill()}}

// ---------- Stereoanlage ----------
let MUS=null,stereoN=0;
const STEREO_T=['Anlage aus. Die ganze Straße atmet auf.','Leise Mucke. Langweilig wie dein Leben, aber nachbarfreundlich.','VOLLE PULLE! Die Gläser im Schrank wackeln, Kowalskis Gebiss auch.'];
function stereoTap(){S.stereo=((S.stereo||0)+1)%3;snd('plop');toast(STEREO_T[S.stereo]);musicSet()}
function musicSet(){const v=S.stereo||0;if(!AC||!soundOn||!v||document.hidden){if(MUS){clearInterval(MUS.iv);try{MUS.g.disconnect()}catch(e){}MUS=null}return}
  if(!MUS){const g=AC.createGain();g.connect(AC.destination);MUS={g,step:0,next:AC.currentTime+.05,iv:setInterval(musSched,40)}}
  MUS.g.gain.setTargetAtTime(v===2?.22:.05,AC.currentTime,.1)}
const BASS=[41,41,0,41,44,0,39,0,41,41,0,46,44,0,39,36];
function musSched(){if(!MUS)return;const st=.13;while(MUS.next<AC.currentTime+.15){const t=MUS.next,i=MUS.step%16,g=MUS.g;
  if(i%4===0){const o=AC.createOscillator(),e=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);e.gain.setValueAtTime(1,t);e.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(e);e.connect(g);o.start(t);o.stop(t+.2)}
  if(i%8===4||i%2===1){const n=AC.createBufferSource(),len=AC.sampleRate*.06|0,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(let k=0;k<len;k++)d[k]=(Math.random()*2-1)*(1-k/len);n.buffer=b;const e=AC.createGain(),f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=i%8===4?1200:6000;e.gain.value=i%8===4?.7:.18;n.connect(f);f.connect(e);e.connect(g);n.start(t)}
  if(BASS[i]){const o=AC.createOscillator(),e=AC.createGain();o.type='sawtooth';o.frequency.value=440*Math.pow(2,(BASS[i]-69+12)/12);e.gain.setValueAtTime(.35,t);e.gain.exponentialRampToValueAtTime(.001,t+st*.9);const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;o.connect(f);f.connect(e);e.connect(g);o.start(t);o.stop(t+st)}
  MUS.next+=st;MUS.step++}}
document.addEventListener('visibilitychange',()=>musicSet());
const LOUD_L=[
 'MACH DEN SCHEISS LEISER, du asozialer Bassbomber! Mein Wellensittich ist tot umgefallen!',
 'Ich hör deine Drecksmucke durch drei Wände, du gehirnamputierter Ghettoblaster! Leiser oder ich schneid dir das Kabel ab – und was anderes gleich mit!',
 'Es ist mir scheißegal, ob das „Kunst“ ist! Noch ein Bums und ich steh mit der Axt vor deiner Tür, du versiffte Lautsprecherbox!',
 'Mein Kind kann nicht schlafen, mein Mann kann nicht schlafen, und ich überleg grad, wie lang man für Totschlag sitzt!'];
function stereoTick(dt){if(!S.furn.stereo){if(S.stereo){S.stereo=0;musicSet()}return}
  if(S.stereo===2){const night=S.hour>=22||S.hour<6;S.loud=(S.loud||0)+dt*(night?2:1);S.bo=Math.max(0,S.bo-dt*.5)}else{S.loud=Math.max(0,(S.loud||0)-dt*.4);if(S.stereo===1)S.bo=Math.max(0,S.bo-dt*.12)}
  if(S.loud>45&&!VISIT&&!CARD&&!CALL&&!busyUI&&!PUKE){S.loud=20;stereoN++;S.h.neighbor++;
    if(stereoN>=3&&Math.random()<.6){stereoN=0;CUR_EV='stereo';visit('police','Ruhestörung. Drei Anzeigen in einer Stunde. Der Bass kommt bis aufs Revier, Sie akustischer Sondermüll.',[
      {t:'Sofort leiser (40 €)',f:()=>{S.stereo=0;musicSet();const f=Math.min(S.money,40);return{say:'Geht doch. Nächstes Mal nehmen wir die Anlage mit – und dich gleich dazu.',fx:fx({money:-f,police:1}),pose:2}}},
      {t:'„Welche Musik?“',f:()=>{S.stereo=0;musicSet();const f=Math.min(S.money,80);return{say:'Witzig. 80 Euro und die Sicherung nehm ich mit, du Clown.',fx:fx({money:-f,police:3}),pose:1}}}]);return}
    CUR_EV='stereo';const who=Math.random()<.5?'brandt':'kowalski';visit(who,pick(LOUD_L),[
      {t:'Leiser machen',f:()=>{S.stereo=1;musicSet();return{say:pick(['Na also. Und jetzt verpiss dich zurück auf dein Schimmelsofa.','Danke. War das so schwer, du Hirnschwamm?']),fx:fx({neighbor:-1}),pose:2}}},
      {t:'Noch lauter drehen',f:()=>{S.loud=35;return{say:pick(['Das wirst du bereuen, du Wichser! Ich ruf die Bullen!','Gut. Dann lernst du jetzt meinen Anwalt kennen. Und meinen Schwager.']),fx:fx({neighbor:2,police:1,bo:-10,xp:3}),pose:1}}},
      {t:'Tür zuknallen',f:()=>{return{say:'BUMM. Durchs Holz hört man noch: „…verrecken sollst du!“',fx:fx({neighbor:1,bo:-5}),pose:1}}}])}}
function drawStereo(t){if(!S.furn.stereo||!L.stereo)return;const b=L.stereo,on=S.stereo||0,beat=on?Math.abs(Math.sin(t*(on===2?8:4))):0;{const sk='stereo_'+on;if(SP[sk]&&SP[sk].naturalWidth){const im=SP[sk],w=b.w,h=w*im.naturalHeight/im.naturalWidth,sc=1+(on===2?.03:.012)*beat,cl=L.stereoClip;cx.save();if(cl){cx.beginPath();cx.rect(cl.x,cl.y,cl.w,cl.h);cx.clip()}const sh=cx.createRadialGradient(b.x+b.w/2,b.y+b.h,2,b.x+b.w/2,b.y+b.h,b.w*.55);sh.addColorStop(0,'rgba(0,0,0,.55)');sh.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=sh;cx.fillRect(b.x-b.w*.1,b.y+b.h-b.w*.14,b.w*1.2,b.w*.12);cx.translate(b.x+b.w/2,b.y+b.h);cx.scale(sc,sc);cx.filter='brightness(.72) sepia(.18) saturate(.9)';cx.drawImage(im,-w/2,-h,w,h);cx.filter='none';if(on){cx.globalCompositeOperation='lighter';cx.globalAlpha=.10+.12*beat;cx.drawImage(im,-w/2,-h,w,h);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}cx.restore();hit('stereo',{x:b.x,y:b.y+b.h-h,w:b.w,h:h});return}}
  const sw=b.w*.24,sh=b.h*(.95+(on===2?beat*.05:0));
  for(const sx of[b.x,b.x+b.w-sw]){rr(sx,b.y+b.h-sh,sw,sh,3,'#1b1b1d');ell(sx+sw/2,b.y+b.h-sh*.62,sw*.36*(1+(on===2?beat*.12:0)),sw*.36*(1+(on===2?beat*.12:0)),'#333');ell(sx+sw/2,b.y+b.h-sh*.62,sw*.14,sw*.14,'#555');ell(sx+sw/2,b.y+b.h-sh*.2,sw*.16,sw*.12,'#2a2a2a')}
  const ux=b.x+sw+b.w*.03,uw=b.w-2*sw-b.w*.06,uh=b.h*.7;rr(ux,b.y+b.h-uh,uw,uh,3,'#2b2b30');cx.fillStyle='#111';cx.fillRect(ux+uw*.08,b.y+b.h-uh*.85,uw*.84,uh*.32);
  for(let i=0;i<8;i++){const lv=on?(.25+.75*Math.abs(Math.sin(t*(3+i*1.7)+i))):.05;cx.fillStyle=i<5?'#3ddc6a':i<7?'#ffd23d':'#ff4040';const bh=uh*.28*lv;cx.fillRect(ux+uw*.1+i*uw*.1,b.y+b.h-uh*.55-bh,uw*.07,bh)}
  ell(ux+uw*.5,b.y+b.h-uh*.25,uh*.13,uh*.13,'#888');cx.fillStyle=on?'#ff3030':'#400';cx.fillRect(ux+uw*.1,b.y+b.h-uh*.2,uw*.06,uh*.08);
  hit('stereo',b)}

// Klatsch-Werkzeug mit echten Bildern: Kopf/Spitze sitzt am Finger, beim Schlag kurz das Schlag-Bild
function drawSwatTool(kind,x,y,since){const base=kind==='roach'?'newspaper':'swatter',hitK=base+'_hit',hitNow=since>=0&&since<.2,k=hitNow&&SP[hitK]&&SP[hitK].naturalWidth?hitK:base,im=SP[k];
  if(!im||!im.naturalWidth)return drawSwatToolOld(kind,x,y,since);
  const big=Math.min(mcv.width,mcv.height),h=big*(base==='swatter'?.5:.42),w=h*im.naturalWidth/im.naturalHeight;
  const ax=base==='swatter'?(hitNow?.86:.74):(hitNow?.9:.78),ay=base==='swatter'?(hitNow?.3:.24):(hitNow?.22:.2);
  mc.save();mc.translate(x,y);if(!hitNow)mc.rotate(-.05);mc.drawImage(im,-w*ax,-h*ay,w,h);mc.restore()}
function splatKey(kind,v){const k=(kind==='roach'?'splat_roach_':'splat_fly_')+(v||1);return SP[k]&&SP[k].naturalWidth?k:null}

// ---------- Taubenkacke überall ----------
// Taubenkacke nur auf waagrechten Flächen: Fensterbrett, Boden vor dem Schrank, Tischplatte
const POOPZ=[[700,566,768,586,'s'],[330,912,860,985,'f'],[60,1010,880,1200,'t']];
function poopBlocked(x,y){const B=[[95,905,300,1085],[318,995,412,1095],[395,1035,525,1112],[525,1045,670,1130],[396,1118,471,1231],[625,962,759,1087],[600,1100,760,1205],[370,1200,660,1300]];
  if(S.furn.console)B.push([330,1110,450,1185]);if(S.furn.fridge)B.push([196,778,344,962]);if(S.furn.gold)B.push([495,705,765,1005]);if(S.furn.massage)B.push([735,560,1075,1000]);
  try{const z=xSeason();if(z){B.push([425,872,605,1042]);if(z.tree)B.push([645,415,895,945])}}catch(e){}
  return B.some(b=>x>b[0]-18&&x<b[2]+18&&y>b[1]-12&&y<b[3]+12)}
function pigeonPoop(n,sillOnly){if(!Array.isArray(S.poop))S.poop=[];S.poop=S.poop.filter(p=>p.z!=='w');let made=0;
  for(let i=0;i<n&&S.poop.length<40;i++){const z=sillOnly?POOPZ[0]:POOPZ[i===0?0:1+Math.floor(Math.random()*(POOPZ.length-1))];let x,y,ok=false;
    for(let tr=0;tr<12&&!ok;tr++){x=R(z[0],z[2]);y=R(z[1],z[3]);ok=!poopBlocked(x,y)}if(!ok)continue;
    S.poop.push({x,y,z:z[4],s:R(.8,1.2),a:R(0,6.3),v:pick(['s','s','m','m','l','big']),t:S.tot,ft:Date.now()+made*140});made++}
  S.chaos=clamp(S.chaos+made*.3,0,100);S.dirt=clamp((S.dirt||0)+made*.4,0,100)}
function drawPoop(){if(!L.roomMode||!Array.isArray(S.poop))return;if(S.poop.some(p=>p.z==='w'))S.poop=S.poop.filter(p=>p.z!=='w');const m=L.mm,base=L.bottleH*.16,now=Date.now();
  for(let i=0;i<S.poop.length;i++){const p=S.poop[i];if(p.z==='w')continue;const q=m(p.x,p.y),sz={s:.75,m:1,l:1.15,big:1.3}[p.v||'m']||1,r=base*p.s*sz*(p.z==='s'?.8:1);
    // fällt gerade noch herunter
    const fa=p.ft?(now-p.ft)/420:2;if(fa<1){if(fa>=0&&SP.poop_drop&&SP.poop_drop.naturalWidth){const dh=r*2.6,dw=dh*SP.poop_drop.naturalWidth/SP.poop_drop.naturalHeight;cx.drawImage(SP.poop_drop,q.x-dw*.6,q.y-dh-(1-fa)*H*.35,dw,dh)}continue}
    const dry=p.t!==undefined&&S.tot-p.t>900,key=dry?'poop_dry':(p.v==='big'?'poop_big':'poop_'+(p.v||'m')),im=SP[key];
    cx.save();cx.translate(q.x,q.y);cx.scale(1,.55);cx.rotate(p.a);
    if(im&&im.naturalWidth){const w=r*2.8,h=w*im.naturalHeight/im.naturalWidth;cx.drawImage(im,-w/2,-h/2,w,h)}
    else{cx.fillStyle='rgba(240,238,228,.95)';cx.beginPath();for(let k=0;k<9;k++){const ang=k/9*Math.PI*2,rr=r*(.75+((i*7+k*5)%4)*.12);cx.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr)}cx.closePath();cx.fill();cx.fillStyle='#4a4436';cx.beginPath();cx.arc(-r*.12,r*.08,r*.28,0,7);cx.fill()}
    cx.restore();HITS.push({id:'poop',x:q.x-r*1.5,y:q.y-r*1.1,w:r*3,h:r*2.2,pi:i})}}
function poopTap(i){if(!Array.isArray(S.poop)||!S.poop[i])return;S.poop.splice(i,1);S.st.clean=(S.st.clean||0)+1;snd('wipe');vib(15);cleanDone(['Die ganze Taubenkacke ist weg. Du hast sie mit dem Ärmel abgekratzt.','Kein Vogelschiss mehr. Die Taube plant schon den nächsten Angriff.'],{chaos:-1,xp:1})}
// ================= TELEFONIEREN: Kontakte anrufen =================
const CONTACTS=[
 {k:'kevin',n:'Kevin',img:'kevin_0',hi:['Ey Digga, was geht? Ich bin grad im Netto. Also… vor dem Netto.','Bruder! Ich wollt dich auch grad anrufen. Wegen Geld. Egal.'],a:[
  {t:'Komm rüber',f:()=>{callVisit('kevin',20,1);return{say:'Bin in zehn Minuten da. Ich bring was zu trinken mit.'}}},
  {t:'Leih mir 10 €',f:()=>Math.random()<.4?{say:'Hier, aber ich will’s zurück. Mit Zinsen. In Bier.',fx:{money:10,xp:2}}:{say:'Ich? Geld? Ich hab grad 40 Cent und ’ne Packung Kaugummi. Benutzt.',fx:{bo:-5}}},
  {t:'Bring Bier mit (5 €)',c:()=>S.money>=5,f:()=>{S.money-=5;later(20,()=>{S.beer+=6;snd('clink');toast('Kevin stellt dir ein Sixpack vor die Tür und rennt weg.','Bier +6')});return{say:'Klar. Ich hol’s. Ganz legal. Fast.'}}}]},
 {k:'uwe',n:'Uwe',img:'uwe_0',hi:['Moin. Uwe hier. Hast du Leergut? Ich hör’s klimpern.','Wer stört? Ich sortier grad Flaschen nach Farbe.'],a:[
  {t:'Hol mein Leergut ab',c:()=>(S.basket||0)>0,f:()=>{const n=S.basket,m=Math.round(n*.12*100)/100;S.basket=0;S.money+=m;snd('clink');return{say:'Ich nehm alles. Du kriegst die Hälfte vom Pfand. Plus meinen Segen.',fx:{xp:2},extra:'Geld +'+eur(m)+' für '+n+' Flaschen'}}},
  {t:'Komm vorbei',f:()=>{callVisit('uwe',15,1);return{say:'Bin unterwegs. Mit Einkaufswagen für dein Leergut.'}}}]},
 {k:'pizza',n:'Pizza Fista',img:'pizza_0',hi:['Pizza Fista, was willst du? Wieder Salami mit extra Fett?','Fista. Wenn’s wieder du bist, kostet’s doppelt. Spaß. Oder nicht.'],a:[
  {t:'Pizza bestellen',f:()=>{callVisit('pizza',25);return{say:'Kommt in 30 Minuten. Oder kalt in 60.'}}},
  {t:'30 Pizzen an Herrn Brandt',f:()=>{const caught=Math.random()<.3;return caught?{say:'Moment… DU schon wieder? Ich hab deine Nummer. Ich ruf die Polizei.',fx:{police:1,bo:-10}}:{say:'Dreißig Familienpizzen an Brandt, bar bei Lieferung. Wird gemacht, Chef.',fx:{neighbor:1,bo:-25,xp:3}}}}]},
 {k:'kowalski',n:'Frau Kowalski',img:'kowalski_0',hi:['Schätzchen! Ich wusste, dass du anrufst. Ich hab schon die Stützstrümpfe aus.','Kowalski. Wer da? Ach DU, mein Hengst.'],a:[
  {t:'Süßholz raspeln',f:()=>{callVisit('kowalski',20,1);return{say:'Ich komm rüber. Ich bring Eierlikör und schlechte Absichten.',fx:{bo:-5}}}},
  {t:'Kuchen schnorren',f:()=>Math.random()<.6?(S.h.cake=true,{say:'Morgen steht ein Kuchen vor deiner Tür. Mit Liebe gebacken. Und Haaren.',fx:{xp:2}}):{say:'Kuchen gibt’s nur gegen Gegenleistung, Bärchen.',fx:{bo:-3}}},
  {t:'Beleidigen',f:()=>{S.h.kowNo++;return{say:'DU UNDANKBARES FERKEL! Ich schreib dich in mein Tagebuch. Ganz unten.',fx:{bo:-10}}}}]},
 {k:'brandt',n:'Herr Brandt',img:'brandt_0',hi:['Brandt. Ich hoffe, es ist wichtig. Ich messe gerade die Ruhe.','WER RUFT HIER UM DIESE ZEIT AN? Ach, Sie.'],a:[
  {t:'Entschuldigen',f:()=>{S.h.brandtNice=(S.h.brandtNice||0)+1;return{say:'Hm. Na gut. Ich nehme das zu Protokoll. Positiv. Ausnahmsweise.',fx:{neighbor:-1,nice:1}}}},
  {t:'Telefonstreich',f:()=>({say:'„Ist da die Kläranlage? Sie stinken!“ – Er legt brüllend auf. Du lachst dich schlapp.',fx:{neighbor:1,bo:-15,xp:2}})},
  {t:'Ins Telefon rülpsen',f:()=>{snd('burp');return{say:'BÖÖÖRPS. Stille. Dann leises Weinen. Dann ein Klick.',fx:{neighbor:1,bo:-10}}}}]},
 {k:'jessica',n:'Jessica (Ex)',img:'jessica_0',hi:['Was willst du? Ich hab dich doch blockiert. Neues Handy?','Oh nein. Nicht du. Mein Neuer liegt neben mir.'],a:[
  {t:'Zurückbetteln',f:()=>({say:'HAHAHA. Nein. Aber danke, das schick ich als Sprachnachricht an alle.',fx:{bo:5}})},
  {t:'Besoffen anrufen',c:()=>S.prom>=1,f:()=>({say:'Du lallst „Ich liebe dich, Kevin“. Sie legt auf. Kevin ruft verwirrt zurück.',fx:{bo:-20,xp:3}})},
  {t:'Komm vorbei',f:()=>Math.random()<.5?(callVisit('jessica',30,1),{say:'Na gut. Aber nur um zu gucken, ob du noch lebst.'}):{say:'Lieber lass ich mir die Zähne ziehen.',fx:{bo:3}}}]},
 {k:'landlord',n:'Vermieter',img:'landlord_0',hi:['Hausverwaltung. Wenn’s um den Schimmel geht: Der gehört zur Wohnung.','Ja? Wenn Sie zahlen wollen, ich hör zu. Sonst nicht.'],a:[
  {t:'Schimmel melden',c:()=>S.mold>0,f:()=>Math.random()<.5?(S.mold=Math.max(0,S.mold-1),{say:'Ich schick den Hausmeister. Mit ’nem Lappen und viel Fantasie.',fx:{xp:2}}):{say:'Lüften Sie halt mal, Sie Höhlenmensch.',fx:{bo:3}}},
  {t:'Auf ein Bier einladen',f:()=>{callVisit('landlord',30,1);return{say:'Bier? Gratis? Bin gleich da. Erzählen Sie’s keinem.'}}}]},
 {k:'police',n:'Polizei (110)',img:'police_0',hi:['Polizei, Notruf. Was ist passiert?','Notrufzentrale. Bitte sprechen Sie.'],a:[
  {t:'Herrn Brandt anzeigen',c:()=>S.h.police>0,f:()=>({say:'Ruhestörung beim Nachbarn? Danke für Ihre Mithilfe, Bürger. Wir vermerken das. Positiv.',fx:{police:-1,neighbor:2,xp:2}})},
  {t:'Scherzanruf',f:()=>{setTimeout(()=>snd('fail'),400);return{say:'Wir haben Ihre Nummer. Und Ihre Adresse. Bis gleich.',fx:{police:2,bo:-20}}}}]}];
let CALL_UI=null;
function later(sec,fn){const due=S.tot+sec;const tk=setInterval(()=>{if(S.tot>=due&&!busyUI){clearInterval(tk);fn()}},500)}
function callVisit(id,sec,guest){S.callVisit={id,at:S.tot+sec,guest:!!guest}}
setInterval(()=>{try{const cv=S.callVisit;if(!cv||!S.started||S.tot<cv.at||VISIT||CARD||CALL||busyUI||PUKE||toastBusy||S.guest)return;S.callVisit=null;if(cv.guest){startGuest(cv.id);return}const e=EVENTS.find(x=>x.id===cv.id);if(e){CUR_EV=e.id;noteEvent(e);e.run()}}catch(e){}},1000);
function contactsHtml(){return`<h4>Anrufen</h4><div class="list">${CONTACTS.map((c,i)=>{if(c.w&&!isW())return'';const cd=(S.callCd&&S.callCd[c.k]||0)>S.tot;return`<div class="row${cd?' off':''}"><img src="sprites/${sprKey(c.img)}.webp" alt="" style="width:38px;height:44px;object-fit:cover;object-position:top;border-radius:8px;margin-right:8px"><div class="t"><b>${c.n}</b><span>${cd?'hat gerade keinen Bock auf dich':'anrufen'}</span></div><button class="btn pri" data-call="${i}" ${cd?'disabled':''}>📞</button></div>`}).join('')}</div>`}
function callContact(c){if(!S.callCd)S.callCd={};S.callCd[c.k]=S.tot+30;
  openModal(`<div style="text-align:center"><img src="sprites/${sprKey(c.img)}.webp" alt="" style="height:150px;margin:6px auto 4px;display:block"><h2 style="margin:4px 0">${esc(c.n)}</h2><p id="callSt">Klingelt …</p></div>`,()=>{});
  snd('ring');vib([200,100,200]);setTimeout(()=>snd('ring'),1400);
  setTimeout(()=>{if(!M||M.style.display==='none')return;
    const pickUp=c.k==='police'||Math.random()<.85;
    if(!pickUp){document.getElementById('callSt').textContent='Geht nicht ran. Vermutlich mit Absicht.';setTimeout(()=>{closeModal()},1800);return}
    const acts=c.a.filter(a=>!a.c||a.c());
    M.innerHTML=`<div style="text-align:center"><img src="sprites/${sprKey(c.img)}.webp" alt="" style="height:150px;margin:6px auto 4px;display:block"><h2 style="margin:4px 0">${esc(c.n)}</h2><p>„${esc(pick(c.hi))}“</p></div><div class="list">${acts.map((a,i)=>`<button class="btn pri" data-a2="${i}">${esc(a.t)}</button>`).join('')}<button class="btn" data-hang>Auflegen</button></div>`;
    bindAll({'[data-a2]':el=>{const r=acts[+el.dataset.a2].f()||{};const sub=[r.fx?fx(r.fx):'',r.extra||''].filter(Boolean).join(' · ');addXP(1);checkAch();
      M.innerHTML=`<div style="text-align:center"><img src="sprites/${sprKey(c.img)}.webp" alt="" style="height:150px;margin:6px auto 4px;display:block"><h2 style="margin:4px 0">${esc(c.n)}</h2><p>„${esc(r.say||'…')}“</p>${sub?'<p style="color:#f2c14e;font-weight:800">'+esc(sub)+'</p>':''}</div><div class="list"><button class="btn" data-hang>Auflegen</button></div>`;
      bindAll({'[data-hang]':()=>{snd('pop');closeModal()}})},'[data-hang]':()=>{snd('pop');closeModal()}})},2400)}

// ================= RANGLISTE (alle, die gerade spielen) =================
const RANK_TOPIC='assisim-rangliste-n3r0x89-story',RANK_URL='https://ntfy.sh/'+RANK_TOPIC;
function playerId(){let id='';try{id=localStorage.getItem('sofastory_pid')||''}catch(e){}if(!id){id=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);try{localStorage.setItem('sofastory_pid',id)}catch(e){}}return id}
let rankLastSend=0;
async function rankSendNtfy(force){try{if(!S.started||!assiName())return;const now=Date.now();if(!force&&now-rankLastSend<180000)return;rankLastSend=now;
  const body=JSON.stringify({v:1,id:playerId(),n:assiName().slice(0,20),l:S.lvl,x:Math.floor(S.xp),d:S.day,t:now});await fetch(RANK_URL,{method:'POST',body})}catch(e){}}
// ntfy.sh hebt Nachrichten nur 12 Stunden auf. Damit die Rangliste trotzdem alle Assis zeigt:
// 1) jedes Handy merkt sich jeden Spieler, den es einmal gesehen hat (Archiv im Speicher)
// 2) alle paar Stunden schickt ein Handy die ganze bekannte Liste als "board" mit, so lebt sie weiter,
//    solange irgendwer mindestens alle 12 Stunden spielt.
const RANK_ARCH='sofastory_rankarch',BOARD_EVERY=3*3600*1000;let lastBoardSeen=0;
function rankArch(){try{return JSON.parse(localStorage.getItem(RANK_ARCH)||'{}')||{}}catch(e){return{}}}
function rankArchSave(A){const v=Object.values(A).sort((a,b)=>b.seen-a.seen).slice(0,300);const o={};for(const p of v)o[p.id]=p;try{localStorage.setItem(RANK_ARCH,JSON.stringify(o))}catch(e){}return o}
function rankClean(p){if(!p||typeof p.id!=='string'||typeof p.n!=='string'||p.id.length>24)return null;return{id:p.id,n:p.n.slice(0,20),l:Math.max(1,Math.min(999,+p.l||1)),x:Math.max(0,+p.x||0),d:Math.max(1,+p.d||1),seen:+p.seen||0,ord:+p.ord||0}}
function rankPut(P,p){if(!p)return;const o=P[p.id];if(!o||o.seen<p.seen||(o.seen===p.seen&&(o.ord||0)<=(p.ord||0)))P[p.id]=p}
async function rankLoadNtfy(){const r=await fetch(RANK_URL+'/json?poll=1&since=12h',{cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);const tx=await r.text();const P=rankArch();
  for(const line of tx.split('\n')){if(!line.trim())continue;let m;try{m=JSON.parse(line)}catch(e){continue}if(m.event!=='message')continue;let p;try{p=JSON.parse(m.message)}catch(e){continue}
    const mt=(m.time||0)*1000;
    if(p&&p.type==='board'&&Array.isArray(p.b)){lastBoardSeen=Math.max(lastBoardSeen,mt);for(const e of p.b.slice(0,60))if(Array.isArray(e))rankPut(P,rankClean({id:e[0],n:e[1],l:e[2],x:e[3],d:e[4],seen:Math.min(+e[5]||0,mt)}));continue}
    if(!p||p.type)continue;p.seen=mt;p.ord=(+p.t||0);rankPut(P,rankClean(p))}
  const A=rankArchSave(P);return Object.values(A).sort((a,b)=>b.l-a.l||b.x-a.x||b.d-a.d)}

// ---- Eigene Rangliste (Cloudflare Worker). Leer = alte ntfy-Rangliste ----
const RANK_API='https://assi-rangliste.wtgames89.workers.dev';
function playerKey(){let k='';try{k=localStorage.getItem('sofastory_pkey')||''}catch(e){}if(k.length<16){k='';const a=new Uint8Array(18);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<18;i++)a[i]=Math.random()*256}for(const b of a)k+=b.toString(36);k=k.slice(0,32);try{localStorage.setItem('sofastory_pkey',k)}catch(e){}}return k}
async function rankSend(force){if(!RANK_API)return rankSendNtfy(force);try{if(!S.started||!assiName())return;const now=Date.now();if(!force&&now-rankLastSend<180000)return;rankLastSend=now;
  await fetch(RANK_API+'/score',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:playerId(),k:playerKey(),n:assiName().slice(0,20),l:S.lvl,x:Math.floor(S.xp),d:S.day})})}catch(e){}}
async function rankImportOld(){try{if(localStorage.getItem('sofastory_rankimp'))return;try{await rankLoadNtfy()}catch(e){}const b=Object.values(rankArch()).sort((a,b)=>b.seen-a.seen).slice(0,80).map(p=>[p.id,p.n,p.l,p.x,p.d,p.seen]);
  if(b.length){const r=await fetch(RANK_API+'/import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({b})});if(!r.ok)return}localStorage.setItem('sofastory_rankimp','1')}catch(e){}}
async function rankLoad(){if(!RANK_API)return rankLoadNtfy();await rankImportOld();const r=await fetch(RANK_API+'/top',{cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);const j=await r.json();
  const P=rankArch();const list=[];for(const q of (j.players||[])){const p=rankClean(q);if(p){list.push(p);rankPut(P,p)}}rankArchSave(P);RANK_TOTAL=+j.total||list.length;
  return list.sort((a,b)=>b.l-a.l||b.x-a.x||b.d-a.d)}
let RANK_TOTAL=0;
async function rankBoardSend(list){try{if(RANK_API)return;const now=Date.now();let mine=0;try{mine=+localStorage.getItem('sofastory_boardsent')||0}catch(e){}
  if(now-lastBoardSeen<BOARD_EVERY||now-mine<BOARD_EVERY||list.length<2)return;
  let b=list.slice(0,50).map(p=>[p.id,p.n,p.l,p.x,p.d,p.seen]);let body=JSON.stringify({type:'board',v:1,b});while(body.length>3800&&b.length>5){b=b.slice(0,b.length-5);body=JSON.stringify({type:'board',v:1,b})}
  await fetch(RANK_URL,{method:'POST',body});try{localStorage.setItem('sofastory_boardsent',String(now))}catch(e){}lastBoardSeen=now}catch(e){}}
setInterval(async()=>{try{if(!S.started||document.hidden)return;const l=await rankLoad();rankBoardSend(l)}catch(e){}},20*60000);
setTimeout(async()=>{try{if(!S.started)return;const l=await rankLoad();rankBoardSend(l)}catch(e){}},45000);
function rankAgo(ms){const h=ms/3600000;if(!isFinite(h)||h>24*400)return'lange nicht da';if(h<24)return'vor '+Math.round(h)+' Std. da';const d=Math.round(h/24);return'vor '+d+(d===1?' Tag':' Tagen')+' da'}
async function rankMenu(back){openModal(`<h2>Rangliste & Streiche</h2><p>Alle Assis, die je mitgespielt haben. 🟢 = gerade online.</p><div id="rankBox" class="list"><p>Lade …</p></div><p style="font-size:12px;color:var(--dim)">Dein Name, Level und Tag sind dafür öffentlich sichtbar.</p><div class="list"><button class="btn" data-r="back">Zurück</button></div>`,()=>bindAll({'[data-r]':()=>back?back():closeModal()}));
  await rankSend(true);let list=[];let err=false;try{list=await rankLoad();rankBoardSend(list)}catch(e){err=true;list=Object.values(rankArch()).sort((a,b)=>b.l-a.l||b.x-a.x||b.d-a.d)}
  const me=playerId();if(!list.some(p=>p.id===me)&&assiName())list.push({id:me,n:assiName(),l:S.lvl,x:Math.floor(S.xp),d:S.day,seen:Date.now()});list.sort((a,b)=>b.l-a.l||b.x-a.x||b.d-a.d);
  const box=document.getElementById('rankBox');if(!box)return;const now=Date.now();
  const canPrank=list.length>2&&!err;RANK_LIST=list;
  box.innerHTML=(RANK_API&&!err&&RANK_TOTAL?`<p style="font-size:13px;color:var(--dim);margin:0 0 6px">${RANK_TOTAL} Assis in der Rangliste</p>`:'')+(err?'<p style="color:#e88">Rangliste gerade nicht erreichbar. Du siehst nur dich selbst.</p>':'')+(list.length<=2?'<p style="font-size:13px;color:var(--dim)">Streiche gehen erst, wenn mehr als 2 Assis in der Liste stehen.</p>':'')+list.slice(0,100).map((p,i)=>{const cd=prankCdLeft(p.id),off=now-p.seen>11*3600000;return`<div class="row"${p.id===me?' style="outline:2px solid #f2c14e"':''}><div class="t"><b>${i+1}. ${now-p.seen<10*60000?'🟢 ':''}${esc(p.n)}${p.id===me?' (du)':''}</b><span>Level ${p.l} · ${p.x} XP · Tag ${p.d}${p.id!==me&&off?' · '+rankAgo(now-p.seen):''}${p.id!==me&&canPrank&&!off&&cd?' · Streich wieder in '+cd:''}</span></div>${p.id!==me&&canPrank&&!off?`<button class="btn pri" data-pr="${i}" ${cd?'disabled':''}>😈</button>`:''}</div>`}).join('');
  bindAll({'[data-pr]':el=>prankMenu(RANK_LIST[+el.dataset.pr],back),'[data-r]':()=>back?back():closeModal()})}