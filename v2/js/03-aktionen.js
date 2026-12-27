// ================= ACTIONS =================
let busyUI=false; // modal/minigame open
function needRightFree(want){if(S.right!=='empty'&&S.right!==want){toast(T('busy'));snd('bad');return false}return true}
function takeBeer(cold){if(S.bottle&&S.bottle.sips>0){toast(pick(['Du hast doch noch Bier in der Hand, du gieriger Saufschlauch.','Erst austrinken, du Pisser. Eine zweite Hand für Bier hat dir Gott nicht gegeben, nur ein Spatzenhirn.']));return}
  if(S.bottle){epPush(S.bottle);S.empties++;S.pfandStock++;S.bottle=null}
  if(cold){if(S.fridge<=0){return fridgeTap(true)}if(S.tot<S.fridgeColdAt){toast('Noch warm, du ungeduldiger Lappen. Wie deine Leistung im Bett: lauwarm und zu früh.');return}S.fridge--;S.bottle={sips:3,cold:true,opened:false};addXP(2)}
  else{if(S.beer<=0){toast(T('noBeer'));snd('bad');return}S.beer--;S.bottle={sips:3,cold:false,opened:false};addXP(1)}
  snd('pop');doneHint('beer');checkAch()}
function fridgeTap(){FX.fridgeOpen=S.tot+1.2;if(S.fridge>0&&S.tot>=S.fridgeColdAt)return takeBeer(true);
  if(S.fridge>0){toast('Wird noch kalt. Noch '+Math.ceil(S.fridgeColdAt-S.tot)+' Sekunden, du zappelige Sackratte.');return}
  if(S.beer<=0){toast('Kühlschrank leer, Sixpack leer, Leben leer. Respekt, du Nullnummer.');return}
  const n=Math.min(6,S.beer);S.beer-=n;S.fridge=n;S.fridgeColdAt=S.tot+10;toast(n+' Flaschen in den Kühlschrank gestellt.','In einer Stunde kalt')}
function openBottle(){const b=S.bottle;if(!b||b.opened!==false)return;b.opened=true;snd(b.sekt?'cork':'plop');vib(30);handAnim.capT=1;if(b.sekt){handAnim.capT=0;toast(pick(['PLOPP! Der Korken fliegt Richtung Fernseher. Knapp vorbei.','Sekt auf. Es schäumt über deine Finger. Ableckt. Elegant.','Plopp. Silvester-Feeling. Im November. Allein.']));doneHint('open');return}toast(pick(['Plopp. Das einzige Loch, das du heute aufmachst.','Kronkorken ab. Zum Glück kriegst du wenigstens das noch auf.','Zisch. Feierabend, obwohl du seit 2011 nicht angefangen hast.']));doneHint('open')}
function sip(){const b=S.bottle;if(!b)return;if(b.opened===false){toast('Erst aufmachen, du hirnloser Nuckelbubi. Flasche antippen.');snd('bad');return}if(b.sips<=0){toast(pick(['Die Flasche ist leer, du Flaschenlutscher. Saugen bringt nix.','Da ist nix mehr drin. Wie in deinem Kopf und deiner Hose.']));return}
  b.sips--;S.lastBeer=S.tot;const pl=S.tot<S.plasmaUntil?1.5:1;S.th-=b.cold?18:12;S.prom+=(b.sekt?.15:.19)*pl;if(b.sekt)S.bo=Math.max(0,S.bo-4);S.chaos+=1.5;addXP(1);handAnim.drink=1.2;snd('gulp');vib(20);
  if(b.sips===2){S.st.beers++;}
  if(b.sips<=0){setTimeout(()=>{if(S.bottle===b&&b.sips<=0&&!busyUI){S.bottle=null;if(b.sekt){toast(pick(['Piccolo leer. Klein, aber gemein.','Leer. Die Flasche fliegt hinters Sofa. Da liegen schon sieben.']));return}epPush(b);S.empties++;S.pfandStock++;snd('clink');checkAch()}},1600)}
  clampAll();doneHint('drink');checkAch();promCheck()}
function throwBottle(){if(!S.bottle)return;if(S.prom<.8){toast('Nüchtern traust du dich nicht mal, ’ne Flasche zu schmeißen. Eierlose Lusche.');return}
  handAnim.throwT=1;snd('whoosh');setTimeout(()=>{snd('smash');vib(80);{const z=L.stainZone||{x:150,y:H*.15,w:270,h:L.wall-60-H*.15};S.stains.push({x:R(z.x,z.x+z.w),y:R(z.y,z.y+z.h)})};if(S.stains.length>14)S.stains.shift()},420);
  S.bottle=null;S.st.throws++;toast(pick(['KLIRR! Mehr Treffer als du je bei Frauen hattest.','Volltreffer, du asoziales Stück. Die Tapete weint.','Herr Brandt hat das gehört und sich vor Angst eingeschissen.']),fx({bo:-20,chaos:6,neighbor:1}));checkAch()}
function takeCig(){if(!needRightFree('cig'))return;if(S.right==='cig')return;if(S.cigs<=0){toast('Schachtel leer. Wie dein Konto, deine Zukunft und deine Eier.');return}S.cigs--;S.packClosed=false;handAnim.cigFly=1;S.right='cig';S.cigPuffs=0;snd('lighter');doneHint('cig')}
function puff(){if(S.right!=='cig')return;S.cigPuffs++;S.lastCig=S.tot;S.bo-=1.2;smokeLevel=Math.min(2,smokeLevel+.25);handAnim.puff=.5;snd('puff');setTimeout(exhale,700);addXP(.5);
  coughCnt++;if(coughCnt>=coughNext){coughCnt=0;coughNext=RI(1,7);setTimeout(()=>{snd('cough');vib([40,40,40]);toast(T('cough'))},500)}
  if(S.cigPuffs>=5){S.right='empty';S.butts++;S.ash++;S.smolderUntil=S.tot+30;toast(pick(['Kippe aus. Deine Lunge hat gerade den Notarzt gerufen.','Aus. Noch ein Sargnagel, du Teerfresse.','Fertig gequalmt. Riechst jetzt wie ein Kneipenklo von innen.']));checkAch()}clampAll()}
function eatSnack(){if(S.snacks<=0){toast('Keine Snacks mehr, du verfressenes Schwabbelschwein. Ab in den Shop.');snd('bad');return}S.snacks--;S.hang=Math.max(0,S.hang-1);snd('pop');handAnim.snack=1.2;toast(pick(['Mampf. Die Krümel in deinem Brusthaar sind dein Notvorrat.','Lecker Fett. Deine Arterien machen schon die Schotten dicht.','Du frisst wie ein Schwein. Schweine finden das beleidigend.']),fx({hu:-30,prom:-.15,xp:1}))}
function zap(dir){if(S.right!=='remote')return;if(S.prom>=1.4&&Math.random()<.35){dir=-dir;toast('Falsche Richtung, du besoffener Daumenlutscher.')}
  stopFilm(true);S.ch=(S.ch+dir+CH.length)%CH.length;tvState.chStart=S.tot;tvState.zapFx=S.tot+.35;tvState.night=isNight()&&Math.random()<.4;tvState.nightLine++;snd('stat');
  S.bo-=6;addXP(.5);S.st.zaps.push(S.tot);S.st.zaps=S.st.zaps.filter(z=>S.tot-z<300);schnitzelT=0;clampAll();doneHint('zap');checkAch()}
function cleanStain(s,k){s.taps=(s.taps||0)+1;snd('wipe');vib(20);const need=k==='stain'?2:1;if(s.taps>=need){const a=k==='stain'?S.stains:S.splats;a.splice(a.indexOf(s),1);S.st.clean=(S.st.clean||0)+1;cleanDone(['Die Bude glänzt. Also für deine Verhältnisse.','Kein Fleck, kein Matsch, keine Kotze. Deine Mutter würde weinen vor Glück.','Sauber wie nie. Die Kakerlaken ziehen beleidigt aus.'],{chaos:-1,xp:1});checkAch()}}
function cleanPuddle(p){p.taps++;snd('wipe');if(p.wet&&p.taps>=2){S.puddles.splice(S.puddles.indexOf(p),1);S.st.clean++;cleanDone(['Weggewischt. Wo das herkam, weiß nur Rudi.','Pfütze weg. Das Sofa bleibt aber feucht. Für immer.','Trockengelegt. Mit dem Ärmel. Sehr damenhaft.'],{chaos:-2,xp:1});return}if(p.taps>=3){S.puddles.splice(S.puddles.indexOf(p),1);S.st.clean++;cleanDone(['Weggewischt, du Reiherwischer. Deine Mutter wäre stolz. Nein, wäre sie nicht.','Sauber. Na ja, für deine Verhältnisse. Also immer noch ekelhaft.'],{chaos:-3,xp:2});checkAch()}}
function promCheck(){
  if(S.prom>=1.1&&!S.taskDone&&!busyUI){S.taskDone=true;setTimeout(offerDrunkTask,1500)}
  if(S.prom>=1.9&&!S.sickSaid){S.sickSaid=true;toast(T('sick'))}
  if(S.prom>=3&&!busyUI){filmriss();return}
  if(S.prom>=S.pukeAt&&S.prom<3)puke()}
function puke(){if(S.guest&&GUESTS[S.guest.who]){const gn=GUESTS[S.guest.who].n;if(Math.random()<.5||S.guest.who==='jessica'){S.guest=null;guestDraw();setTimeout(()=>toast(gn+' springt angewidert auf und haut ab.','',3500),3800)}else setTimeout(()=>toast(gn+': „Boah, du Sau! … Gib mal ’n Bier, ich hab jetzt Platz.“','',3500),3800)}snd('retch');vib([100,60,200,80,300]);const z=L.puddleZone;const pd={x:R(z.x,z.x+z.w),y:R(z.y,z.y+z.h),taps:0,g:0};S.puddles.push(pd);PUKE={t:0,pd,parts:[],splat:[]};S.dirt=Math.min(100,S.dirt+12);setTimeout(()=>say('afterPuke',true),3200);if(S.right==='cig'){S.right='empty';S.butts++;S.ash++}S.prom=Math.max(0,S.prom-.9);S.hu+=40;S.st.puke++;S.pukeAt=R(3.3,3.7);S.sickSaid=false;clampAll();
  toast(T('puke'),'Promille −0,90 · Hunger +40');S.lastPuke=S.tot;checkAch()}
function filmriss(){if(busyUI)return;busyUI=true;const gWas=S.guest&&GUESTS[S.guest.who]?GUESTS[S.guest.who].n:'';if(S.guest){S.guest=null;guestDraw()}PUKE=null;S.st.filmriss++;stopFilm(true);S.right='empty';
  if(S.bottle&&S.bottle.sips<=0){epPush(S.bottle);S.bottle=null;S.empties++;S.pfandStock++}
  snd('groan');vib([200,100,400]);const f=document.createElement('div');f.className='fade';f.innerHTML='<div style="text-align:center">FILMRISS<br><small style="font:600 16px Nunito,sans-serif;opacity:.8">Sechs Stunden später …</small></div>';document.getElementById('stage').appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));
  setTimeout(()=>{const tot0=S.tot;for(let i=0;i<60;i++)advance(1,.75);const slept=S.tot-tot0;S.lastBeer=(S.lastBeer||0)+slept;S.lastCig=(S.lastCig||0)+slept;S.prom=Math.min(S.prom,.6);S.pukeAt=R(2.1,2.5);S.hang=Math.max(S.hang,2);clampAll();
    setTimeout(()=>{f.classList.remove('on');setTimeout(()=>f.remove(),600);busyUI=false;snd('wake');toast(T('filmriss')+(gWas?' '+gWas+' ist natürlich längst weg.':''),'Kater · 6 Stunden weg',5000);checkAch();showDay()},1800)},900)}
function putDown(){if(S.right!=='empty'){if(S.right==='phone'&&CALL){missCall();}S.right='empty';snd('pop');toast(pick(['Abgelegt. Wahnsinn, du Genie. Nobelpreis kommt per Post.','Weggelegt. Das ist mehr Arbeit, als du letzte Woche gemacht hast.']));doneHint('put');return}
  if(S.bottle&&S.bottle.sips<=0){epPush(S.bottle);S.bottle=null;S.empties++;S.pfandStock++;snd('clink');checkAch()}}
function massage(){if(S.tot<S.massageAt){toast('Der Sessel muss sich von deinem Fettarsch erholen. Noch '+Math.ceil((S.massageAt-S.tot)/10)+' Std.');return}
  S.massageAt=S.tot+40;advance(10);S.hang=Math.max(0,S.hang-1);snd('buzz');toast('Brrrrr. Das Einzige, was dich je so lange angefasst hat.',fx({bo:-40,prom:-.15,xp:3}))}
function sleep(){if(!canSleep()){toast('Schlafen erst ab 19 Uhr, du stinkfaule Matratzenleiche.');return}
  S.pukeAt=R(2.1,2.5);const tot0=S.tot;let n=0;const target=8;while(!(S.hour>=target&&S.hour<target+.2)&&n<400){advance(1,.75);n++}
  {const slept=S.tot-tot0;S.lastBeer=(S.lastBeer||0)+slept;S.lastCig=(S.lastCig||0)+slept}S.bo-=30;clampAll();stopFilm(true);warnT.th=warnT.hu=warnT.bo=S.tot+15;snd('wake');toast(T('morning').replace('{d}',S.day),'Langeweile −30',3500);evTimer=Math.max(evTimer,R(15,25));showDay()}
function showDay(){if(S.pendingDay){const l=S.pendingDay;S.pendingDay=null;setTimeout(()=>toast('Neuer Tag '+S.day,l.join(' · '),4500),S.lastToastDelay||0)}}
// ---------- Hints ----------
const HINTS=[['remote','Fernbedienung antippen, dann links/rechts wischen zum Zappen.'],['zap','Wischen links/rechts wechselt den Sender.'],['beer','Sixpack antippen für eine Flasche.'],['open','Flasche antippen: Kronkorken öffnen.'],['drink','Flasche gedrückt halten zum Trinken.'],['cig','Zigarettenschachtel antippen, dann Kippe gedrückt halten.'],['put','Auf den Tisch tippen legt ab, was du in der Hand hast.']];
function doneHint(k){S.hintsDone[k]=1;if(k==='zap')S.hintsDone.remote=1}
function hintText(){if(S.lvl>4)return'';for(const[k,t]of HINTS)if(!S.hintsDone[k]){if(k==='zap'&&S.right!=='remote')continue;if(k==='drink'&&(!S.bottle||S.bottle.opened===false))continue;if(k==='open'&&!(S.bottle&&S.bottle.opened===false))continue;if(k==='put'&&S.right==='empty')continue;return t}return''}

// ================= INPUT =================
let PUKE=null,PD=null,burpT=0,burpCnt=0,burpNext=RI(1,5),coughCnt=0,coughNext=RI(1,7);
function lp(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}
function hitAt(p){for(const pid of ['basket','phone']){const kb=HITS.find(h=>h.id===pid);if(kb&&p.x>=kb.x&&p.x<=kb.x+kb.w&&p.y>=kb.y&&p.y<=kb.y+kb.h)return pid}for(let i=HITS.length-1;i>=0;i--){const h=HITS[i];if(p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h)return h.id}return null}
cv.addEventListener('pointerdown',e=>{initAudio();if(busyUI||PUKE)return;const p=lp(e);PD={p,t:performance.now(),id:hitAt(p),last:performance.now(),acted:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!PD)return;PD.cur=lp(e)});
cv.addEventListener('pointerup',e=>{if(!PD)return;const p=lp(e),dt=performance.now()-PD.t,dx=p.x-PD.p.x,dy=p.y-PD.p.y;const id=PD.id;const acted=PD.acted;PD=null;if(busyUI)return;
  if(acted&&id==='bottle'){burpCnt++;if(burpCnt>=burpNext){burpCnt=0;burpNext=RI(1,5);clearTimeout(burpT);burpT=setTimeout(()=>{snd('burp');vib(60);if(Math.random()<.5)toast(T('burp'))},600)}}
  if(id==='bottle'&&dy<-70&&dt<450&&Math.abs(dy)>Math.abs(dx)){throwBottle();return}
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)&&dt<700){if(S.right==='remote'){zap(dx<0?1:-1);return}}
  if(acted||dt>450&&(id==='bottle'||id==='right'))return;
  if(Math.hypot(dx,dy)>25)return;tap(id,p)});
cv.addEventListener('pointercancel',()=>PD=null);
function holdTick(){if(!PD||busyUI)return;const now=performance.now();if(now-PD.t<350)return;const cur=PD.cur||PD.p;if(Math.hypot(cur.x-PD.p.x,cur.y-PD.p.y)>30)return;
  if(now-PD.last<650&&PD.acted)return;
  if(PD.id==='bottle'&&S.bottle){PD.acted=true;PD.last=now;sip()}
  else if(PD.id==='right'&&S.right==='cig'){PD.acted=true;PD.last=now;puff()}}
function tap(id,p){
  // puddles
  for(const pd of S.puddles){if(Math.hypot(p.x-pd.x,(p.y-pd.y)*2)<46){cleanPuddle(pd);return}}
  // Taschentücher und Flecken an der Wand
  {const kh=HITS.filter(h=>h.id==='kp'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).pop();if(kh)return kpTap(kh.ki)}
  {const wh=HITS.filter(h=>h.id==='wet'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).pop();if(wh)return wetTap(wh.wi)}
  {const ph=HITS.filter(h=>h.id==='poop'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).pop();if(ph)return poopTap(ph.pi)}
  {const th=HITS.find(h=>h.id==='tissue'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h);if(th&&S.tissues>0)return tissueTap(th.ti)}
  if(!id||id==='wall'){for(const st of S.stains){if(Math.hypot(p.x-st.x,p.y-st.y)<34){return cleanStain(st,'stain')}}
    for(const sp of S.splats){if(Math.hypot(p.x-sp.x,p.y-sp.y)<24){return cleanStain(sp,'splat')}}}
  // furniture
  const inB=b=>b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
  if(S.mag&&L.magR&&inB(L.magR)&&(id==='right'||id==='lefthand')&&S.right!=='cig'&&!S.bottle)return magTap();
  if(VISIT&&inB({x:L.visitor.x+VISIT.x,y:L.visitor.y,w:L.visitor.w,h:L.visitor.h})&&!id)return;
  switch(id){
   case'crate':return takeBeer(false);
   case'cigpack':return takeCig();
   case'remote':if(!needRightFree('remote'))return;S.right='remote';snd('pop');doneHint('remote');return;
   case'phone':if(!needRightFree('phone'))return;S.right='phone';snd('pop');return openPhone();
   case'catalog':return openCatalog();
   case'ctrl':if(!needRightFree('ctrl'))return;S.right='ctrl';snd('pop');return openGames();
   case'empty':return toBasket(false,p);
   case'basket':if(S.empties>0)return toBasket(true);return toast(S.basket?S.basket+' Flaschen im Korb. Im Shop gibt’s Pfand dafür.':'Der Korb ist leer. Wie dein Bett seit Jessica.');
   case'ash':if(S.right==='cig'){S.right='empty';S.butts++;S.ash++;S.cigPuffs=0;S.smolderUntil=S.tot+20;snd('pop');toast(pick(['Kippe im Ascher ausgedrückt. Halb geraucht, halb verschwendet.','Ausgedrückt. Die halbe Kippe hebst du dir für schlechte Zeiten auf.','Zack, in den Ascher. Deine Lunge atmet kurz auf.']));return}return emptyAsh();
   case'stash':return stashMenu();
   case'xcal':return xcalMenu();
   case'wreath':return wreathTap();
   case'xtree':return xtreeTap();
   case'xlights':return xlightsTap();
   case'stereo':return stereoTap();
   case'mag':return magTap();
   case'sekt':return sektTap();
   case'tissue':return tissueTap();
   case'table':return putDown();
   case'right':if(S.right==='phone')return openPhone();if(S.right==='ctrl')return openGames();return;
   case'bottle':if(S.bottle&&S.bottle.opened===false)return openBottle();if(S.bottle&&S.bottle.sips<=0)return putDown();return toast('Gedrückt halten zum Trinken, du Saufanfänger. Selbst Babys können nuckeln.');
  }
  if(S.furn.fridge&&inB(L.fridge))return fridgeTap();
  if(S.furn.massage&&!xTreeUp()&&inB(L.massage))return massage();
  if(S.furn.lamp&&!xTreeUp()&&inB(L.lamp)){S.lampOn=!S.lampOn;snd('pop');return toast(S.lampOn?'Licht an. Jetzt sieht man das ganze Elend, inklusive dir.':'Licht aus. Jetzt muss keiner mehr deine Fresse sehen.')}
  if(S.furn.vcr&&inB(L.vcr))return openVideo();
  if(S.furn.console&&inB(L.console)){if(!needRightFree('ctrl'))return;S.right='ctrl';return openGames()}
  if(inB(L.tv)){if(S.right==='remote')return toast('Wischen, nicht tippen, du Fingerakrobat. Links oder rechts. Selbst du kriegst das hin.');return toast('Nimm die Fernbedienung, du Neandertaler. Mit Draufglotzen allein schaltet nix um.')}
}