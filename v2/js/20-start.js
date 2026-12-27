
// Seitenknöpfe: Essen/Duschen links unten, Einkaufen/Schlafen rechts unten
(()=>{try{const st=document.getElementById('stage');const mk=(cls,ids)=>{const d=document.createElement('div');d.className='sideBtns '+cls;for(const id of ids){const b=document.getElementById(id);if(b)d.appendChild(b)}st.appendChild(d)};mk('l',['bSnack','bWash']);mk('r',['bShop','bSleep'])}catch(e){}})();
// ================= HUD =================
function setNeed(id,v,label){const el=$(id);el.classList.toggle('hot',v>=80);el.querySelector('i').style.width=v+'%';el.querySelector('.lab span:last-child').textContent=label!==undefined?label:Math.round(v)}
var warnT={th:0,hu:0,bo:0};
function hud(){if(S.lvl>=20&&!S.furn.lava)S.furn.lava=true;if(S.lvl>=50&&!S.furn.gold)S.furn.gold=true;$('lvl').textContent='Lv '+S.lvl;{const pn=$('pname');const nm=assiName();if(pn&&pn.textContent!==nm)pn.textContent=nm}$('xpbar').style.width=(S.xp/(S.lvl*40)*100)+'%';$('xplab').textContent=Math.floor(S.xp)+' / '+S.lvl*40+' XP · ×'+xpFactor().toFixed(2).replace('.',',');
  
  setNeed('nTh',S.th);setNeed('nHu',S.hu);setNeed('nBo',S.bo);const b=S.bottle;setNeed('nBe',b?b.sips/3*100:0,b?(b.sips?Math.round(b.sips/3*100)+'%':'leer'):'–');
  const bits=['<b>'+eur(S.money)+'</b>','Bier <b>'+S.beer+'</b>','Snacks <b>'+S.snacks+'</b>','Kippen <b>'+S.cigs+'</b>','Tag <b>'+S.day+'</b> <b>'+hourStr()+'</b>','<b>'+S.prom.toFixed(2).replace('.',',')+' ‰</b>','Leergut <b>'+S.empties+'</b>','Korb <b>'+S.basket+'</b>','Chaos <b>'+Math.round(S.chaos)+'</b>'];
  bits.push('Gestank <b>'+Math.round(S.dirt||0)+'</b>');if(S.furn.stash)bits.push('Versteck <b>'+eur(S.stash||0)+'</b>');if(withdrawal().v>.2)bits.push('<b style="color:var(--red)">Entzug</b>');if(S.hang>0)bits.push('Kater <b>'+'●'.repeat(S.hang)+'</b>');if(S.mold>0)bits.push('Schimmel <b>'+S.mold+'</b>');if(S.h.police>=3)bits.push('<b style="color:var(--red)">Polizei '+S.h.police+'</b>');if(S.h.cutDays>0)bits.push('Kürzung');
  $('info').innerHTML=bits.join(' · ');$('bSleep').disabled=!canSleep();{const IO=k=>typeof icoOk==='function'&&icoOk(k),sh=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h}};sh($('bDiary'),(IO('diary')?icoImg('diary','1.7em'):'📖')+(S.diaryNew?'•':''));if(S.quests){const d=S.quests.list.filter(q=>q.done).length;sh($('bQuest'),(IO('quest')?icoImg('quest','1.5em'):'🎯')+'<small>'+d+'/3</small>')}}
  $('hint').textContent=busyUI?'':hintText()}
// ================= LOOP =================
let lastT=performance.now(),acc=0,idleFart=R(50,150),saveT=0;
function frame(now){const dtr=Math.min(.1,(now-lastT)/1000);lastT=now;const t=now/1000;
  try{
  if(MG&&MG.step){mc.clearRect(0,0,mcv.width,mcv.height);MG.step(dtr)}
  if(!busyUI&&S.started){advance(dtr*TIME_SCALE);
    holdTick();eventTick(dtr);moreTick(dtr);
    // TV ads / night / film
    if(tvState.film!==null){S.bo-=1.6*dtr;if(S.tot-tvState.filmStart>=56){S.st.films++;addXP(12);toast('Abspann. Großes Kino.','XP +12');tvState.film=null;checkAch()}
      if(!tvState.brandtDone&&S.tot-tvState.filmStart>20){tvState.brandtDone=true;if(Math.random()<.25){snd('knock');S.h.neighbor++;toast('Herr Brandt hämmert an die Wand: „DAS HÖRT MAN BIS HIER!“','Nachbar +1')}}}
    else{tvState.brandtDone=false;if(S.tot-tvState.lastAd>=60&&S.tvOn){tvState.lastAd=S.tot;tvState.adUntil=S.tot+8;tvState.flies=0}
      if(tvState.adUntil>S.tot&&Math.random()<dtr*1.5)tvState.flies++;
      if(!isNight())tvState.night=false;
      if(S.ch===3&&tvState.adUntil<S.tot){schnitzelT+=dtr;if(schnitzelT>40&&!S.st.schnitzel){S.st.schnitzel=1;checkAch()}}}
    if(S.tvOn&&!powerOut())addXP(.12*dtr);
    // idle body stuff
    idleFart-=dtr;if(idleFart<=0){idleFart=R(50,150);if(!VISIT&&!CARD){snd('fart');vib(80);toast(T('fart'))}}
    // need warnings
    if(!VISIT&&!CARD&&!toastBusy&&S.tot-(warnT.last||0)>25){for(const k of['th','hu','bo']){if(S[k]>=80&&S.tot-warnT[k]>70){warnT[k]=S.tot;warnT.last=S.tot;toast(TX[k]);snd('bad');break}}}
    smokeLevel=Math.max(0,smokeLevel-dtr*.03);
    if(handAnim.drink>0)handAnim.drink-=dtr*1.5;if(handAnim.throwT>0)handAnim.throwT-=dtr*2.2;if(handAnim.puff>0)handAnim.puff-=dtr;if(handAnim.snack>0)handAnim.snack-=dtr;if(handAnim.capT>0)handAnim.capT-=dtr*1.6;if(handAnim.cigFly>0)handAnim.cigFly-=dtr*2.5;
    if(S.prom>=S.pukeAt)puke();if(S.prom<.5){S.taskDone=false}
    if(S.prom>=1.1&&!S.taskDone&&!VISIT&&!CARD&&!PUKE){S.taskDone=true;setTimeout(offerDrunkTask,1500)}
    if(S.prom>=1.9&&!S.sickSaid){S.sickSaid=true;toast(T('sick'))}
    if(S.pendingDay)showDay();
    saveT+=dtr;if(saveT>10){saveT=0;save()}}
  // draw
  HITS=[];cx.save();
  if(PUKE){const k=PUKE.t;const sh=k<.55?k*16:k<1.9?7:Math.max(0,7-(k-1.9)*10);cx.translate(R(-sh,sh),R(-sh,sh)+(k>.4&&k<1.9?6:0));const sq=k<.55?1-k*.04:1;cx.translate(W/2,H/2);cx.scale(1,sq);cx.translate(-W/2,-H/2)}
  if(S.prom>=1.1){const k=Math.min(1,(S.prom-1)/1.5);cx.translate(W/2,H/2);cx.rotate(Math.sin(t*.9)*.015*k);cx.translate(-W/2+Math.sin(t*.7)*6*k,-H/2)}
  pukeTick(Math.min(.05,dtr));if(typeof KN!=='undefined'&&KN&&document.getElementById('kneipe')){cx.restore();requestAnimationFrame(frame);return}drawRoom(t);drawVisitor(t);drawTable(t);drawHands(t);smokeTick(t);drawOverlay(t);drawPuke(t);drawFist();drawMagAnim(t);cx.restore();
  hud()}catch(err){console.error(err)}
  requestAnimationFrame(frame)}

// ================= BINDINGS =================
$('bMenu').onclick=()=>{initAudio();snd('pop');pauseMenu()};
$('bSnack').onclick=()=>{initAudio();if(!busyUI)eatSnack()};
$('bShop').onclick=()=>{initAudio();snd('pop');shopMenu()};
$('bDiary').onclick=()=>{initAudio();snd('pop');diaryMenu()};
$('bPrank').onclick=()=>{initAudio();snd('pop');$('bPrank').classList.remove('new');rankMenu()};
$('bQuest').onclick=()=>{initAudio();snd('pop');questMenu()};
$('bWash').onclick=()=>{initAudio();snd('pop');if(!busyUI)washMenu()};
$('bSleep').onclick=()=>{initAudio();if(!busyUI)sleep()};
$('lvl').onclick=()=>{const n=performance.now();if(n-adminT>1500)adminTaps=0;adminT=n;if(++adminTaps>=5){adminTaps=0;adminMenu()}};
window.addEventListener('resize',()=>{layout();if(VISIT)placeBubble()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(!busyUI&&S.started)pauseMenu()}});
window.addEventListener('pagehide',save);
layout();try{window.__dbg={L:()=>L,W:()=>W,H:()=>H,ev:id=>{CUR_EV=id;EVENTS.find(e=>e.id===id).run()},swat:(k,t)=>swat(k,t),S:()=>S,hits:()=>HITS,dist:n=>{const c={},w={};let last='';const nv=()=>{};for(let i=0;i<n;i++){const ok=EVENTS.filter(e=>e.id!==last&&!e.prio&&e.c());const e=pickEvent(ok);noteEvent(e);c[e.id]=(c[e.id]||0)+1;if(EV_WHO[e.id])w[EV_WHO[e.id]]=(w[EV_WHO[e.id]]||0)+1;last=e.id}return{c,w}},run:s=>eval(s),greet:()=>Object.fromEntries(Object.entries(GREET).map(([k,v])=>[k,v.length]))}}catch(e){}
loadSprites().then(()=>{});
mainMenu();
requestAnimationFrame(frame);
if(IMPORTED)setTimeout(()=>toast('Willkommen auf assi-simulator.de!','Dein Spielstand ist mitgezogen.',3500),1500);
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}