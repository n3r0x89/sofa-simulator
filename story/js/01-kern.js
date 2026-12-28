const APPVER=207;
const IDEA_MAIL='wtgames89@outlook.de';
const PAYPAL='https://www.paypal.me/wtgames89';
const TIME_SCALE=.75; // 1 Spielstunde = gut 13 Sekunden
// ================= CORE =================
const $=id=>document.getElementById(id);
const R=(a,b)=>a+Math.random()*(b-a);
const RI=(a,b)=>Math.floor(R(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const eur=v=>(Math.round(v*100)/100).toFixed(2).replace('.',',')+' €';
const SAVE='sofastory_v2';

function fresh(){return{
  day:1,hour:8,tot:0,lvl:1,xp:0,money:5,beer:6,snacks:2,cigs:10,
  th:20,hu:20,bo:20,chaos:0,prom:0,hang:0,mold:0,
  empties:0,basket:0,pfandStock:0,bottle:null,right:'empty',cigPuffs:0,butts:0,ash:0,stash:0,stashIn:0,stashDay:0,dirt:25,lastBeer:0,lastCig:0,mag:false,magCd:0,tissues:0,punches:0,stereo:0,loud:0,packClosed:false,smolderUntil:0,
  ch:0,tvOn:true,powerOutUntil:0,remoteGone:0,
  furn:{},lampOn:false,fridge:0,fridgeColdAt:0,massageAt:0,
  puddles:[],stains:[],splats:[],
  h:{neighbor:0,nice:0,niceDeeds:0,jc:0,inkasso:0,cutDays:0,police:0,lf:0,kowNo:0,kowYes:0,crimes:0,crimesOk:0,legal:0,caught:0,ignored:0,insults:0,calls:0,pizza:0,kowLast:-9,cake:false,banUntil:0,giftDone:false,uweTrades:0,lfVisit:0,jessLast:-9,jessTv:false},
  pukeAt:R(2.1,2.5),lastPuke:-999,sickSaid:false,taskDone:false,taskIdx:0,
  diary:0,diaryNew:false,
  jobCd:{},plasmaUntil:0,
  vhs:[],vhsV2:1,
  ach:{},st:{beers:0,throws:0,puke:0,filmriss:0,clean:0,pfandBottles:0,pfandMoney:0,tvH:0,films:0,tasks:0,games:0,zaps:[],schnitzel:0},
  best:{flight:0,pong:0,catch:0},
  sound:true,hintsDone:{},started:false
}}
let S=null;
function load(){try{const t=localStorage.getItem(SAVE);if(t){const o=JSON.parse(t);if(!o.vhsV2){o.vhs=[];o.vhsV2=1}const f=fresh();for(const k in f)if(o[k]===undefined)o[k]=f[k];for(const k in f.h)if(o.h[k]===undefined)o.h[k]=f.h[k];for(const k in f.st)if(o.st[k]===undefined)o.st[k]=f.st[k];if(o.ash===undefined||o.ash===0&&o.butts)o.ash=Math.min(o.butts||0,20);return o}}catch(e){}return null}
let NOSAVE=false;
function save(){if(NOSAVE)return;try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function hasSave(){try{return !!localStorage.getItem(SAVE)}catch(e){return false}}
// Umzug auf eigene Domain: Spielstand mitnehmen
const NEWHOST='assi-simulator.de';
function dumpLS(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sofastory'))o[k]=localStorage.getItem(k)}}catch(e){}return o}
function encSave(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function decSave(t){return JSON.parse(decodeURIComponent(escape(atob(t.trim()))))}
function saveScore(t){try{const o=JSON.parse(t);return o&&o.started?(o.lvl||1)*1e7+(o.day||1)*1e4+(o.xp||0):-1}catch(e){return -1}}
function applySave(o,force){if(!o||typeof o!=='object'||!o[SAVE])return false;let cur=null;try{cur=localStorage.getItem(SAVE)}catch(e){}
  if(!force&&saveScore(cur)>=saveScore(o[SAVE]))return false;try{for(const k in o)if(k.startsWith('sofastory'))localStorage.setItem(k,o[k]);return true}catch(e){return false}}
let IMPORTED=false;
(function(){const m=location.hash.match(/#import=([^&]+)/);if(!m)return;try{IMPORTED=applySave(decSave(decodeURIComponent(m[1])),false)}catch(e){}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}})();
(async function(){if(!/github\.io$/.test(location.hostname))return;try{const r=await fetch(location.pathname+'?probe='+Date.now(),{redirect:'manual',cache:'no-store'});
  if(r.type==='opaqueredirect'||r.redirected){const d=encSave(dumpLS());try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(x=>x.unregister()))}catch(e){}
    location.replace('https://'+NEWHOST+'/v2/#import='+encodeURIComponent(d))}}catch(e){}})();
S=load()||fresh();

// ---------- Audio (synth) ----------
let AC=null,soundOn=true;
try{soundOn=localStorage.getItem('sofastory_snd')!=='0'}catch(e){}
function initAudio(){if(AC)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{AC=new (window.AudioContext||window.webkitAudioContext)();const b=AC.createBuffer(1,1,22050);const s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){AC=null}loadBanks();setTimeout(()=>{try{musicSet()}catch(e){}},0)}
function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)}
function tone(f,d,type='sine',v=.2,f2){if(!AC||!soundOn)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.01,d,v);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)}
function noise(d,v=.2,fl=800,q=1,type='lowpass',sweep){if(!AC||!soundOn)return;const t=AC.currentTime,n=AC.sampleRate*d,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(fl,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+d);f.Q.value=q;const g=AC.createGain();env(g,t,.01,d,v);s.connect(f).connect(g).connect(AC.destination);s.start(t)}
function wob(f,d,v,rate){if(!AC||!soundOn)return;const t=AC.currentTime,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;l.frequency.value=rate;lg.gain.value=f*.35;l.connect(lg).connect(o.frequency);fl.type='lowpass';fl.frequency.value=400;env(g,t,.03,d,v);o.connect(fl).connect(g).connect(AC.destination);o.start(t);l.start(t);o.stop(t+d+.1);l.stop(t+d+.1)}
const SND={
  plop:()=>{tone(500,.08,'sine',.3,180);noise(.05,.1,3000)},
  gulp:()=>{tone(220,.12,'sine',.25,90);setTimeout(()=>tone(200,.1,'sine',.2,80),160)},
  burp:()=>wob(85,.55,.35,22),
  fart:()=>{wob(60,.8,.4,30);noise(.6,.15,300)},
  cough:()=>{noise(.18,.35,900,2,'bandpass');setTimeout(()=>noise(.2,.3,800,2,'bandpass'),260)},
  lighter:()=>{noise(.05,.3,4000,1,'highpass');setTimeout(()=>noise(.4,.08,2500,1,'bandpass'),80)},
  puff:()=>noise(.5,.12,1200,1,'bandpass',500),
  retch:()=>{wob(110,.5,.35,12);setTimeout(()=>noise(.7,.35,600,1,'lowpass',200),400)},
  whoosh:()=>noise(.3,.25,400,1,'bandpass',3000),
  smash:()=>{tone(2400,.25,'triangle',.2);tone(3100,.3,'triangle',.15);noise(.2,.2,5000,1,'highpass')},
  clink:()=>{tone(2400,.25,'triangle',.2);tone(3100,.3,'triangle',.15);noise(.2,.2,5000,1,'highpass')},
  slap:()=>noise(.08,.5,2000,1,'lowpass'),
  buzz:()=>tone(220,.4,'sawtooth',.05,240),
  knock:()=>{for(let i=0;i<3;i++)setTimeout(()=>noise(.06,.5,300),i*180)},
  bell:()=>{tone(880,.4,'triangle',.2);setTimeout(()=>tone(660,.6,'triangle',.2),350)},
  ring:()=>{for(let i=0;i<4;i++)setTimeout(()=>tone(1320,.08,'square',.08),i*110)},
  cash:()=>{tone(1800,.08,'square',.1);setTimeout(()=>tone(2400,.25,'triangle',.15),90)},
  stat:()=>noise(.25,.15,3000,.5,'highpass'),
  lvl:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.18,'triangle',.18),i*110)),
  bad:()=>{noise(.03,.22,2400,2,'bandpass');tone(140,.04,'square',.08)},
  pop:()=>tone(700,.06,'square',.08)
};
const BANKS={fart:['sounds/fart1.mp3','sounds/fart2.mp3','sounds/fart3.mp3','sounds/fart4.mp3','sounds/fart5.mp3','sounds/fart6.mp3','sounds/fart7.mp3'],burp:['sounds/burp1.mp3','sounds/burp2.mp3','sounds/burp3.mp3','sounds/burp4.mp3'],cough:['sounds/cough1.mp3','sounds/cough2.mp3'],retch:['sounds/retch1.mp3','sounds/retch2.mp3','sounds/retch3.mp3'],puff:['sounds/puff1.mp3','sounds/puff2.mp3'],plop:['sounds/plop1.mp3','sounds/plop2.mp3'],gulp:['sounds/gulp1.mp3','sounds/gulp2.mp3','sounds/gulp3.mp3','sounds/gulp4.mp3','sounds/gulp5.mp3'],bell:['sounds/bell1.mp3'],knock:['sounds/knock1.mp3'],clink:['sounds/clink1.mp3','sounds/clink2.mp3','sounds/clink3.mp3'],smash:['sounds/smash1.mp3','sounds/smash2.mp3','sounds/smash3.mp3','sounds/smash4.mp3'],lighter:['sounds/lighter1.mp3'],buzz:['sounds/buzz1.mp3','sounds/buzz2.mp3'],wake:['sounds/wake1.mp3'],fail:['sounds/fail1.mp3'],slap:['sounds/slap1.mp3'],cash:['sounds/cash1.mp3','sounds/cash2.mp3'],ring:['sounds/ring1.mp3'],lvl:['sounds/lvl1.mp3'],coo:['sounds/coo1.mp3'],groan:['sounds/groan1.mp3'],wake_w:['sounds/wake1_w.mp3'],cork:['sounds/cork1.mp3'],swipe:['sounds/swipe1.mp3'],kobold:['sounds/kobold1.mp3'],koblaugh:['sounds/koblaugh1.mp3','sounds/koblaugh2.mp3'],kobwhine:['sounds/kobwhine1.mp3'],bird:['sounds/bird1.mp3','sounds/bird2.mp3','sounds/bird3.mp3'],birdwtf:['sounds/birdwtf1.mp3'],meow:['sounds/meow1.mp3'],hiss:['sounds/hiss1.mp3'],canopen:['sounds/canopen1.mp3'],screwcap:['sounds/screwcap1.mp3'],cough_w:['sounds/cough1_w.mp3','sounds/cough2_w.mp3','sounds/cough3_w.mp3'],retch_w:['sounds/retch1_w.mp3'],groan_w:['sounds/groan1_w.mp3'],vibe_w:['sounds/vibe1_w.mp3'],wipe:['sounds/wipe1.mp3','sounds/wipe2.mp3','sounds/wipe3.mp3']};
const NOOVER={puff:1};const BUSY={};
const BUF={},ORD={},LAST={};let bankLoading=false;
function loadBanks(){if(!AC||bankLoading)return;bankLoading=true;for(const k in BANKS){BUF[k]=[];ORD[k]=[];BANKS[k].forEach((u,i)=>{fetch(u).then(r=>r.arrayBuffer()).then(b=>new Promise((res,rej)=>{const pr=AC.decodeAudioData(b,res,rej);if(pr&&pr.catch)pr.catch(rej)})).then(buf=>{BUF[k][i]=buf}).catch(()=>{})})}}
function playBank(k){if(!AC||!soundOn||!BUF[k])return false;const ok=BUF[k].map((b,i)=>b?i:-1).filter(i=>i>=0);if(!ok.length)return false;
  if(!ORD[k].length){ORD[k]=ok.slice().sort(()=>Math.random()-.5);if(ORD[k][0]===LAST[k]&&ORD[k].length>1)ORD[k].push(ORD[k].shift())}
  if(NOOVER[k]&&AC.currentTime<(BUSY[k]||0))return true;const i=ORD[k].shift();LAST[k]=i;try{const s=AC.createBufferSource();s.buffer=BUF[k][i];if(NOOVER[k])BUSY[k]=AC.currentTime+BUF[k][i].duration-.15;const g=AC.createGain();g.gain.value=.9;s.connect(g).connect(AC.destination);s.start();return true}catch(e){return false}}
let lastBad=0;function snd(n){try{if(n==='fail'){const nw=performance.now();if(nw-lastBad<3500)return;lastBad=nw}try{if(isW()&&BANKS[n+'_w']&&playBank(n+'_w'))return}catch(e){}if(BANKS[n]&&playBank(n))return;SND[n]&&SND[n]()}catch(e){}}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}

// ---------- Texte ----------
function slur(t){t=fem(t);if(S.prom<1.1)return t;const k=clamp((S.prom-1.1)/1.2,0,1);
  return t.split(' ').map(w=>{if(Math.random()<.35*k)w=w.replace(/s(?!ch)/g,'sch');if(Math.random()<.3*k)w=w.replace(/([aeiou])/i,'$1$1');if(Math.random()<.12*k)w+='… hicks';return w}).join(' ')}
const TX={
  busy:['Eine Hand, ein Ding, du Hirnamputierter. Erst auf den Tisch legen.','Willst du das mit deinem Pimmel halten? Ach so, zu klein. Erst was weglegen.','Deine Wichsgriffel sind voll, du Sackgesicht. Tisch antippen.','Zwei Sachen gleichzeitig? Du schaffst ja nicht mal eine, du Hohlbrot.'],
  noBeer:['Kein Bier mehr, du Pissbirne. Ab in den Shop, oder verdurste wie die Ratte, die du bist.','Sixpack leer. Wie dein Sack seit Jessica.','Nix mehr da, du Suffkopp. Selbst deine Leber feiert.'],
  morning:['Guten Morgen, du verwichster Schandfleck. Die Sonne hat schon gekotzt, als sie dich gesehen hat.','Aufgewacht, leider. Der liebe Gott hat wieder nicht zugehört.','Tag {d}. Du hast wieder nichts erreicht außer einer Morgenlatte, und selbst die ist wieder weg.','Morgen, Matratzenschimmel. Dein Mundgeruch hat die Tapete gelöst.','Tag {d}. Deine Mutter hat dich heute Nacht wieder aus ihren Träumen abgetrieben.'],
  burp:['BÖÖRPS. Selbst die Kakerlaken haben sich übergeben.','Rülps. Damit hast du mehr Ausdruck gezeigt als in deinem ganzen Lebenslauf.','Das kam aus tiefster Seele. Also aus dem Dreck.','Ein Rülpser wie ein Brunftschrei. Und trotzdem kommt keine Frau.'],
  fart:['Pfffrrt. Das Sofa hat gerade um Sterbehilfe gebeten.','Furz mit Bremsspur, oder? Du weißt es nicht mal mehr.','PRÖÖT. Die Fliegen fallen tot von der Decke, du Gülletank.','Das roch nach verwestem Döner und gescheiterten Lebensentscheidungen.','Gut, dass dich keiner besucht. Ach nee, das liegt nicht am Furz, das liegt an dir.'],
  cough:['KCHHH-KCHHH. Deine Lunge sieht aus wie ein Aschenbecher am Hauptbahnhof.','Husten wie ein alter Diesel. Wenigstens irgendwas an dir springt noch an.','Bring den Schleim ruhig raus, ist eh das Einzige, was du produzierst.'],
  th:'Du verdurstest, du ausgetrocknete Pflaume. Trink was, bevor dein Hirn ganz zur Rosine wird.',
  hu:'Dein Magen knurrt lauter als Herr Brandt beim Kacken. Friss was, du Fressmaschine.',
  bo:'Dir ist so scheißlangweilig, dass du schon deine Fußpilzkolonie benennst.',
  lvl:['Sofa-Level {l}! Dein Arsch ist jetzt offiziell mit dem Polster verwachsen.','Level {l}. Andere machen Karriere, du machst Bremsspuren.','Level {l}. Deine Mutter erzählt Bekannten immer noch, du wärst im Ausland.','Level {l}. Gratuliere, du Versager auf höchstem Niveau.'],
  sick:'Dir wird kotzübel. Der Raum dreht sich schneller als dein Lebensabstieg.',
  puke:['BLÖÖÄRGH. Auf den Boden, du Reiherkönig. Schmeckt nach Döner von vorgestern.','Du kotzt dir die Seele aus dem Leib. Viel war da eh nicht.','Gereihert wie ein Weltmeister. Das Einzige, bei dem du ganz vorne mitspielst.'],
  filmriss:'FILMRISS. Sechs Stunden weg, Hose feucht. Du willst nicht wissen, wovon.',
  zap:['Zapp.','Nächster Scheiß.','Weiter, du Daumenwichser.']
};
function T(k){const v=TX[k];return Array.isArray(v)?pick(v):v}

// ---------- UI helpers ----------
let toastT=0,toastQ=[],toastBusy=false,toastPrio=false;
function toast(msg,sub,long){const item={msg:slur(msg),sub:fem(sub),dur:Math.max(long||0,Math.min(7000,2800+msg.length*45+(sub?String(sub).length*20:0))),prio:!!long||msg.length>70};
  if(toastBusy&&toastPrio){toastQ.push(item);if(toastQ.length>3)toastQ.shift();return}
  if(toastBusy&&item.prio){toastQ.unshift(item);showToast(toastQ.shift());return}
  showToast(item)}
function visitOpen(){try{return !!(VISIT||CARD)}catch(e){return false}}
function showToast(it){if(visitOpen()){toastQ.unshift(it);if(toastQ.length>4)toastQ.length=4;toastBusy=false;toastPrio=false;clearTimeout(toastT);toastT=setTimeout(()=>{if(toastQ.length)showToast(toastQ.shift())},900);return}const el=$('toast');el.innerHTML=it.msg+(it.sub?'<small>'+it.sub+'</small>':'');el.classList.add('on');toastBusy=true;toastPrio=it.prio;clearTimeout(toastT);
  toastT=setTimeout(()=>{if(toastQ.length){showToast(toastQ.shift())}else{el.classList.remove('on');toastBusy=false;toastPrio=false}},toastQ.length?Math.min(it.dur,3000):it.dur)}
function fxStr(o){const N={money:['Geld',v=>(v>0?'+':'−')+eur(Math.abs(v))],beer:['Bier'],snacks:['Snacks'],cigs:['Kippen'],th:['Durst'],hu:['Hunger'],bo:['Langeweile'],chaos:['Chaos'],prom:['Promille',v=>(v>0?'+':'−')+Math.abs(v).toFixed(2)+'‰'],xp:['XP'],nice:['Ruf'],neighbor:['Nachbar'],police:['Polizei'],jc:['Jobcenter'],inkasso:['Inkasso'],lf:['Vermieter'],empties:['Leergut']};
  return Object.entries(o).filter(([k,v])=>v&&N[k]).map(([k,v])=>N[k][0]+' '+(N[k][1]?N[k][1](v):(v>0?'+':'−')+Math.abs(Math.round(v*10)/10))).join(' · ')}
function fx(o){for(const[k,v]of Object.entries(o)){if(!v)continue;
  if(k==='xp')addXP(v);
  else if(['money','beer','snacks','cigs','th','hu','bo','chaos','prom','empties'].includes(k)){S[k]+=v;if(k==='money'&&v)snd('cash')}
  else if(k in S.h){S.h[k]+=v;if(k==='nice'&&v>0)S.h.niceDeeds+=v;if(k==='police')S.h.police=Math.max(0,S.h.police)}}
  clampAll();return fxStr(o)}
function clampAll(){S.th=clamp(S.th,0,100);S.hu=clamp(S.hu,0,100);S.bo=clamp(S.bo,0,100);S.chaos=clamp(S.chaos,0,100);S.prom=Math.max(0,S.prom);S.beer=Math.max(0,S.beer);S.snacks=Math.max(0,S.snacks);S.cigs=Math.max(0,S.cigs);S.empties=Math.max(0,S.empties);S.money=Math.round(S.money*100)/100}

// ---------- XP ----------
function xpFactor(){let f=1;for(const n of[S.th,S.hu,S.bo])if(n>80)f-=.25;if(S.hang>0)f-=.25;f-=.1*S.mold;if(S.dirt>70)f-=.1;try{f-=.15*withdrawal().v}catch(e){}f=Math.max(.25,f);if(S.furn.neon)f+=.1;return f}
function addXP(n){S.xp+=n*xpFactor();while(S.xp>=S.lvl*40){S.xp-=S.lvl*40;S.lvl++;levelUp()}}
function levelUp(){snd('lvl');try{setTimeout(()=>rankSend(true),500)}catch(e){}vib([60,40,60]);let extra='';
  if(S.lvl===8)extra='Videorekorder jetzt im Katalog.';
  if(S.lvl===15)extra='Größerer Fernseher im Katalog freigeschaltet.';
  if(S.lvl===20){S.furn.lava=true;extra='Geschenk: Lavalampe steht auf dem Schrank.'}
  if(S.lvl===50){S.furn.gold=true;S.furn.massage=true;extra='Der goldene Fernsehsessel ersetzt den schwarzen Sessel – mit Massage.'}
  if(S.lvl===2)extra='Frau Kowalski hat dich jetzt auf dem Schirm…';
  toast(T('lvl').replace('{l}',S.lvl),extra,3200);checkAch()}

// ---------- Zeit ----------
function hourStr(){const h=Math.floor(S.hour),m=Math.floor((S.hour-h)*60);return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')}
function isNight(){return S.hour>=23||S.hour<5}
function canSleep(){return S.hour>=19||S.hour<6}
function advance(dt,mult=1){ // dt real seconds of game time passing
  const prev=S.hour;S.hour+=dt/10;S.tot+=dt;
  if(prev<6&&S.hour>=6)newDay();
  if(S.hour>=24){S.hour-=24;if(S.hour>=6)newDay()}
  const hk=S.hang>0?1.4:1;
  S.th+=.2*dt*(S.furn.fridge?.8:1)*hk*mult;S.hu+=.14*dt*hk*mult;S.bo+=.4*dt*(S.furn.massage?.6:1)*mult;
  S.chaos+=(S.furn.plant?-.06:-.03)*dt+.05*S.puddles.length*dt;
  S.prom=Math.max(0,S.prom-.006*dt);S.dirt=Math.min(100,(S.dirt||0)+dt*.11);
  if(S.tvOn&&!powerOut())S.st.tvH+=dt/10;
  clampAll()}
function powerOut(){return S.tot<S.powerOutUntil}
function newDay(){S.day++;let lines=[];
  const st=S.h.cutDays>0?3:6;S.money+=st;lines.push('Stütze +'+eur(st)+(S.h.cutDays>0?' (gekürzt)':''));if(S.h.cutDays>0)S.h.cutDays--;
  if(S.h.police>0){S.h.police--;lines.push('Ruhiger Tag: Polizei −1')}
  if(S.h.cake){S.snacks+=2;S.h.cake=false;lines.push('Kuchen von Frau Kowalski: +2 Snacks')}
  if(S.diary<DIARY.length){S.diary++;S.diaryNew=true;lines.push('Neuer Tagebucheintrag')}
  if(S.prom>1.6){S.hang=4;lines.push('Schwerer Kater')}else if(S.prom>0.8){S.hang=Math.max(S.hang,2);lines.push('Kater')}
  if(S.chaos>=65||S.empties>=10){if(S.mold<3){S.mold++;lines.push('Schimmel wächst (Stufe '+S.mold+')')}}else if(S.mold>0&&Math.random()<.5){S.mold--;lines.push('Schimmel geht zurück')}
  if(S.mold>=2){S.h.neighbor++;lines.push('Die Nachbarn meckern über den Gestank')}
  for(const v of S.vhs){const late=S.day-v.due;if(late>0){if(late>3){v.lost=true;lines.push('Videothek behält die Kaution für „'+FILMS[v.id].t+'“')}else{S.money-=1.5;lines.push('Mahngebühr Videothek −1,50 €')}}}
  S.vhs=S.vhs.filter(v=>!v.lost);
  S.pendingDay=lines;checkAch()}