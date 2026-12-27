/* ===== EINBINDUNG =====
   In der Kneipe des Assi Simulators läuft das Spiel in einem Rahmen (Adresse endet auf #kneipe).
   Es meldet sich dort mit „bereit“, „ende“ und „heim“. Gegenstück: story/js/21-stammtisch.js */
const EB=window.parent!==window&&location.hash==='#kneipe',melde=(lr,x)=>{if(EB)try{parent.postMessage({lr,...x},location.origin)}catch(e){}};
const HEIM=EB?'Zurück an den Tresen':'Zum Assi Simulator';
/* ===== STAND ===== */
const KEY='letzte_runde_p1',V=2,$=s=>document.querySelector(s),app=$('#app');
const neuM=()=>({bons:0,fl:[0],ab:0,sieg:0,best:0,ton:1,z:{},stufe:0,offen:0,neu:[],tut:0,tipp:{}});
const neu=()=>({v:V,scr:'haus',m:neuM(),e:null});
let S,busy=false,fast=false,sheet='',ac=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(x){}};
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const fmt=n=>Math.round(n).toLocaleString('de-DE'),prom=p=>(p/10).toFixed(1).replace('.',',')+' ‰',mu=m=>String(Math.round(m*10)/10).replace('.',',');
const hat=i=>S.m.fl.includes(i),gast=id=>S.e.g.find(x=>x.id===id),aktiv=id=>gast(id)&&S.e.pf!==id,plaetze=()=>hat(5)?6:5;
const belegt=()=>S.e.g.length+(gast('jessica')?1:0),passt=id=>belegt()+(id==='jessica'?2:1)<=plaetze();
const geg=()=>STUNDEN[S.e.k].g[S.e.t],boss=x=>geg().boss===x,leicht=()=>S.e.l&&S.e.k===0&&S.e.t===0;
const ziel=()=>leicht()?300:S.e.l&&S.e.k===0&&S.e.t===1?700:Math.round(STUNDEN[S.e.k].z[S.e.t]*(1+REGEL.stufe*S.e.stufe)/50)*50;
const kipp=p=>(p>=15?.45:p>=9?.25:0)*(hat(7)?.6:1),pz=x=>Math.round(x*100);
const W=t=>pick(t?ZINKEN[t].a:[1,2,3,4,5,6]),wurf=(d,h)=>d.map((x,i)=>h&&h[i]?x:W(S.e.wt[i]));
const frei=id=>{const z=GAESTE[id].z;return!z||(S.m.z[z[0]]||0)>=z[2]};
/* Zählt Ziele und merkt sich neu freigeschaltete Gäste */
function zaehl(k,n=1,max){const vor=Object.keys(GAESTE).filter(frei);S.m.z[k]=max?Math.max(S.m.z[k]||0,n):(S.m.z[k]||0)+n;Object.keys(GAESTE).filter(i=>frei(i)&&!vor.includes(i)).forEach(i=>S.m.neu.push(i))}

/* ===== REGELN ===== */
function kombi(d){const z={};d.forEach(x=>z[x]=(z[x]||0)+1);const c=Object.values(z).sort((a,b)=>b-a),s=new Set(d);
 if(c[0]===5)return'fuenf';if(c[0]===4)return'vier';if(c[0]===3&&c[1]===2)return'voll';
 if([1,2].some(a=>[0,1,2,3,4].every(i=>s.has(a+i))))return'gross';
 if([1,2,3].some(a=>[0,1,2,3].every(i=>s.has(a+i))))return'klein';
 return c[0]===3?'drei':c[0]===2?(c[1]===2?'zwei':'paar'):'nix'}
function wirkung(j,d,k){const e=S.e,g=e.g[j];if(!g||e.pf===g.id)return null;
 switch(g.id){
  case'uwe':return e.bi?{b:15*e.bi}:null;
  case'kevin':return{m:8};
  case'kowalski':{const n=[1,2,3,4,5,6].filter(x=>d.filter(y=>y===x).length===2).length;return n?{m:4*n}:null}
  case'horst':{const n=d.filter(x=>x===1).length;return n?{b:10*n}:null}
  case'erwin':return e.du===1?{x:3}:null;
  case'klaus':return g.n?{m:2*g.n}:null;
  case'ralle':return k==='klein'||k==='gross'?{x:3}:null;
  case'jessica':return{x:2};
  case'toni':return e.na===nachMax()?{x:3}:null;
  case'taube':return e.um?{m:25}:null;
  case'kobold':return j?wirkung(j-1,d,k):null}
 return null}
function rechne(d){const e=S.e,k=kombi(d),lv=e.dk[k]||0;let b=KOMBI[k][1]+25*lv+d.reduce((a,x)=>a+x,0),m=KOMBI[k][2]+3*lv;const st=[{b,m}];
 const add=(o,src,t)=>{b+=o.b||0;m+=o.m||0;m*=o.x??1;st.push({b,m,src,t:t||(o.b?'+'+o.b+' Punkte':o.m?'+'+o.m+' Multi':'×'+o.x)})};
 const pm=Math.floor(e.p/3)*(aktiv('rudi')?2:1);if(pm)add({m:pm},'bier','Bier: +'+pm+' Multi');
 e.g.forEach((g,j)=>{const w=wirkung(j,d,k);if(w)add(w,g.id)});
 if(boss('verm')&&(k==='paar'||k==='zwei'))add({x:0},'boss','Zählt nicht!');
 if(boss('poli')&&e.p>9)add({x:.5},'boss','Halbiert!');
 if(boss('moni')&&e.us.includes(k))add({x:0},'boss','Hatten wir schon!');
 return{k,st,sum:Math.round(b*m)}}
/* Schlägt vor, welche Würfel man behält */
function vorschlag(d){const k=kombi(d),n=x=>d.filter(y=>y===x).length;if(k==='voll'||k==='gross'||k==='fuenf')return[1,1,1,1,1];
 if(k==='klein'){const a=[1,2,3].find(a=>[0,1,2,3].every(i=>d.includes(a+i))),da={};return d.map(x=>x>=a&&x<a+4&&!da[x]?(da[x]=1):0)}
 return d.map(x=>n(x)>1?1:0)}
const nachMax=()=>REGEL.nach+(aktiv('mandy')?1:0),promBier=()=>aktiv('rudi')?4:REGEL.bier;
function tisch(){const e=S.e;Object.assign(e,{sc:0,bi:0,us:[],pf:'',pose:0});if(boss('geri')&&e.g.length)e.pf=pick(e.g).id;
 e.max=REGEL.durch+(e.t===2&&hat(3)?1:0)-(boss('jobc')?1:0);e.du=e.max;e.say=pick(geg().s);durchgang()}
function durchgang(){const e=S.e;Object.assign(e,{ph:'vor',d:e.wt.map(W),h:[0,0,0,0,0],na:nachMax(),tr:0,tp:0,um:0})}
function abend(){const m=S.m;m.ab++;m.neu=[];S.e={k:0,t:0,p:0,geld:REGEL.start+(hat(1)?3:0),g:[],wt:['','','','',''],dk:{},top:0,won:0,l:m.gelernt?0:1,stufe:m.gelernt?m.stufe:0,ev:[]};
 if(hat(4))S.e.g.push({id:pick(Object.keys(GAESTE).filter(i=>frei(i)&&i!=='jessica')),n:0});if(hat(9))S.e.wt[0]=pick(Object.keys(ZINKEN));tisch();S.scr='tisch'}
function tutorial(){S.m.gelernt=0;abend();Object.assign(S.e,{g:[],wt:['','','','',''],geld:REGEL.start,tut:0});tisch()}
const angebot=()=>Object.keys(GAESTE).filter(i=>frei(i)&&!gast(i)).sort(()=>Math.random()-.5).slice(0,hat(2)?3:2);
function theke(){S.e.th={g:angebot(),dk:Object.keys(KOMBI).filter(x=>x!=='nix').sort(()=>Math.random()-.5).slice(0,2),zi:S.e.wt.some(x=>!x)?pick(Object.keys(ZINKEN)):null,sn:1,neu:2};if(tutS())S.e.th.g=['kevin','kowalski'];S.scr='theke'}
/* true = Tisch zu Ende */
function verbuche(sum,k){const e=S.e;e.sc+=sum;e.top=Math.max(e.top,sum);S.m.best=Math.max(S.m.best,sum);
 if(k){e.us.push(k);if(k==='fuenf')zaehl('lokal');if(e.na===nachMax())zaehl('ohne')}
 e.du--;
 if(e.sc>=ziel()){e.won++;const lohn=(e.t===2?REGEL.bosslohn:REGEL.lohn)+e.du+2*e.k+(hat(6)?1:0);e.geld+=lohn;e.lohn=lohn;
  if(aktiv('kevin'))e.geld=Math.max(0,e.geld-1);if(gast('klaus'))gast('klaus').n++;if(aktiv('pizza'))e.p=Math.max(0,e.p-6);
  e.pf='';if(e.t===1)S.m.gelernt=1;
  if(e.t<2){e.t++;theke();return true}
  if(e.k===STUNDEN.length-1){ende(true);return true}
  e.k++;e.t=0;e.p=Math.max(0,e.p-6);zaehl('stunde',e.k+1,1);
  const r=EREIGNISSE.map((_,i)=>i).filter(i=>!e.ev.includes(i));e.er=pick(r);e.ev.push(e.er);e.et='';S.scr='ereignis';return true}
 if(e.du<=0){if(aktiv('mutti')){e.g=e.g.filter(g=>g.id!=='mutti');e.du=2;e.say='Muttersöhnchen! Mutti hat dich freigekauft. Zwei Durchgänge noch.';durchgang();return false}
  ende(false);return true}
 durchgang();return false}
function ende(sieg,auf){const e=S.e,m=S.m;e.pau='';e.sieg=sieg;e.fehlt=sieg?0:ziel()-e.sc;e.bons=Math.round(((auf?0:1)+e.won*REGEL.bons+(sieg?REGEL.siegbons:0))*(1+.25*e.stufe));m.bons+=e.bons;
 if(sieg){m.sieg++;if(e.stufe===m.offen&&m.offen<5){m.offen++;e.auf=m.offen}}else if(!auf)zaehl('nieder');
 e.spruch=sieg?'Moni sperrt ab, und du bist der Letzte, der noch steht. Naja, lehnt.':auf?'Schwanz eingezogen und heimgewankt. Moni lacht jetzt noch.':pick(VERLOREN);e.feig=auf;S.scr='ende';melde('ende',{won:e.won,sieg:!!sieg})}

/* ===== TON ===== */
function ton(fr,dur=.09,ty='square',v=.05){if(!S.m.ton)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=fr;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+dur);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+dur)}catch(x){}}
const melodie=(a,ty,dt=90,d=.2)=>a.forEach((f,i)=>setTimeout(()=>ton(f,d,ty),i*dt));
const brumm=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(x){}};
const wart=ms=>new Promise(r=>setTimeout(r,fast?ms/5:ms));

/* ===== ANZEIGE ===== */
const im=(n,o='')=>`<img src="img/${n}.webp" alt="" ${o}>`;
const btn=(a,t,c='',o='')=>`<button class="btn ${c}" data-a="${a}" data-i="" ${o}>${t}</button>`;
const ZUR='<button class="zur" data-a="menue" data-i="" aria-label="Zurück"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const pip=(n,t)=>`<svg viewBox="0 0 90 90" aria-hidden="true">${PIPS[n].map(i=>`<circle cx="${21+i%3*24}" cy="${21+Math.floor(i/3)*24}" r="8.5" fill="#2a120b"/>`).join('')}</svg>${t?`<u style="color:${ZINKEN[t].c}"></u>`:''}`;
const zinkBild=t=>`<svg viewBox="0 0 90 90"><rect x="5" y="5" width="80" height="80" rx="14" fill="#fff8ea" stroke="${ZINKEN[t].c}" stroke-width="8"/>${PIPS[t==='kleb'?3:6].map(i=>`<circle cx="${21+i%3*24}" cy="${21+Math.floor(i/3)*24}" r="7.5" fill="#2a120b"/>`).join('')}</svg>`;
const DECKEL='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff1d6"/><circle cx="50" cy="50" r="36" fill="none" stroke="#e0402b" stroke-width="4"/><path d="M34 40h26v32H34z" fill="#ffc02e"/><path d="M60 47h10v17H60" fill="none" stroke="#ffc02e" stroke-width="5"/><path d="M31 42q0-12 10-10 8-8 14 0 10-1 8 10z" fill="#fff" stroke="#c9b28c"/></svg>';
/* Ab 1,5 ‰ lallt alles */
const lall=t=>S.e&&S.e.p>=15?t.replace(/s(?!ch)/g,'sch').replace(/S(?!ch)/g,'Sch').replace(/z/g,'sch'):t;
const pose=()=>{const p=S.e.pose;return`g_${geg().b}_${p}`};
function zeig(){const a=document.activeElement,fk=a&&a.dataset&&a.dataset.a?`[data-a="${a.dataset.a}"][data-i="${a.dataset.i||''}"]`:'',sy=$('.scrl')?.scrollTop,old=app.dataset.s;
 app.innerHTML=({haus:vHaus,tisch:vTisch,theke:vTheke,ende:vEnde,ereignis:vEreignis})[S.scr]()+sheet;
 if(old===S.scr&&$('.scrl'))$('.scrl').scrollTop=sy||0;app.dataset.s=S.scr;if(fk)$(fk)?.focus({preventScroll:true});zeigTut();save()}
/* ===== TUTORIAL ===== */
const tutS=()=>S.e&&S.scr!=='haus'&&S.scr!=='ende'&&S.e.tut>=0?TUTORIAL[S.e.tut]:null;
function tippS(){const t=S.m.tipp,e=S.e;if(sheet)return'';
 if(S.scr==='haus')return S.m.tut&&S.m.fl.length===1&&S.m.bons>=10&&!t.haus?'haus':'';
 if(S.scr==='theke')return!t.zink&&$('[data-a="zkauf"]')?'zink':'';
 if(S.scr!=='tisch'||e.ph!=='vor')return'';
 return boss('verm')&&!t.boss?'boss':e.p>=9&&!t.kipp?'kipp':''}
function zeigTut(){const st=tutS(),tp=st?'':tippS(),x=st||TIPPS[tp];if(!x)return;
 const b=document.createElement('div');b.id='tut';const zl=x.z&&$(x.z);if(zl&&zl.closest('.scrl'))zl.scrollIntoView({block:'center'});
 const H=app.clientHeight,ar=app.getBoundingClientRect(),q=zl&&zl.getBoundingClientRect();
 const weiter=x.k?'<p class="tp">Tipp auf das gelb umrandete Feld.</p>':`<button class="btn" data-a="${st?'tutw':'tippw'}" data-i="${tp}">${x.los||'Weiter'}</button>`;
 b.innerHTML=`${q?`<div class="loch ${x.k?'puls2':''}" style="left:${q.left-ar.left-5}px;top:${q.top-ar.top-5}px;width:${q.width+10}px;height:${q.height+10}px"></div>`:'<div class="loch" style="left:50%;top:-20px;width:0;height:0;border:0"></div>'}
<div class="mo" role="dialog" aria-label="Moni erklärt">${im('g_moni_'+x.p)}<div class="mt"><p>${x.t}</p>${weiter}</div>${st?`<div class="tf"><span>${S.e.tut+1} von ${TUTORIAL.length}</span><button data-a="tutx" data-i="">Überspringen</button></div>`:''}</div>`;
 app.append(b);const mo=b.querySelector('.mo');
 if(!q)mo.style.top=Math.max(10,(H-mo.offsetHeight)/2)+'px';
 else if((q.top+q.bottom)/2-ar.top>H/2)mo.style.top=Math.max(8,q.top-ar.top-mo.offsetHeight-18)+'px';
 else mo.style.top=Math.min(H-mo.offsetHeight-8,q.bottom-ar.top+18)+'px'}
/* Im Tutorial geht nur der gezeigte Knopf */
function darf(a,i){const st=tutS();if(st)return a==='tutx'||(st.k?a===st.k&&(!st.i||i===st.i):a==='tutw');return!$('#tut')||a==='tippw'}
function gaeste(){const e=S.e,n=plaetze(),j=gast('jessica');return`<div class="gs" style="--n:${n}">${Array.from({length:n},(_,i)=>{const g=e.g[i];return g?`<button class="g ${e.pf===g.id?'x':''}" data-a="gast" data-i="${i}" id="g-${g.id}" aria-label="${GAESTE[g.id].n}: ${GAESTE[g.id].t}">${im(g.id)}${GAESTE[g.id].n.replace('Bier-','').replace('bote','')}</button>`:`<div class="g e">${j&&i===n-1?'Jessis Tasche':'frei'}</div>`}).join('')}</div>`}
const naechst=()=>WOHNUNGEN.findIndex((w,i)=>!hat(i));
function vHaus(){const m=S.m,nx=naechst();return`<div class="st" style="flex:0 0 150px;--t:linear-gradient(#0000 40%,#3a1512)"><h1 style="position:absolute;left:16px;bottom:10px;font-size:40px;text-shadow:0 3px 0 #000a">Letzte Runde</h1></div>
<div class="scrl" style="padding-top:8px"><p style="margin-bottom:12px">Zock die Kneipe leer, kassier Pfandbons und kauf dir den ganzen Block, du Immobilienhai aus der Gosse.</p>
${m.offen?`<div class="wh" style="background:#5a261a;border-radius:12px;padding:8px 10px;margin-bottom:12px;align-items:center"><button class="btn d" data-a="stufe" data-i="-1" ${m.stufe?'':'disabled'} aria-label="leichter">−</button><span style="text-align:center"><b>Sperrstunde ${m.stufe}</b><br>${m.stufe?`Ziele +${m.stufe*30} %, Bons +${m.stufe*25} %`:'Normale Ziele'}</span><button class="btn d" data-a="stufe" data-i="1" ${m.stufe<m.offen?'':'disabled'} aria-label="schwerer">+</button></div>`:''}
<div class="wh" style="margin-bottom:8px"><b class="f" style="font-size:22px;color:var(--beer)">${m.bons} Pfandbons</b><span>${m.fl.length} von ${WOHNUNGEN.length} Wohnungen</span></div>
<div class="house">${WOHNUNGEN.map((w,i)=>{const o=hat(i),k=!o&&m.bons>=w.p;return`<button class="fl ${o?'o':''} ${k?'k':''}" data-a="kauf" data-i="${i}" ${k?'':'disabled style="opacity:1"'}><i>${im(w.w)}</i><b>${w.n}</b><span>${w.t}</span>${o?'':`<em>${k?'Kaufen: ':''}${w.p} Bons</em>`}</button>`}).join('')}</div>
<p style="margin-top:14px">Abende: ${m.ab} · Siege: ${m.sieg} · Bester Durchgang: ${fmt(m.best)}</p>
<div class="row">${btn('album',`Stammgäste<small>${Object.keys(GAESTE).filter(frei).length} von ${Object.keys(GAESTE).length}</small>`,'d')}${btn('hilfe','So geht’s','d')}${btn('ton',m.ton?'Ton aus':'Ton an','d')}</div><div class="row">${btn('heim',HEIM,'d')}</div>${EB?'':'<p style="margin-top:14px;font-size:14px">Ab 16. Nur Spielgeld. <a href="../impressum.html" style="color:inherit">Impressum und Datenschutz</a></p>'}</div><div class="ft">${S.e&&S.e.pau?btn('schluss','Abend beenden','d')+btn('weiterz',`Weiterzocken<small>${STUNDEN[S.e.k].n}, Tisch ${S.e.t+1}</small>`):btn('abend','Ab in die Kneipe')}</div>`}
function vTisch(){const e=S.e,g=geg(),z=ziel(),r=rechne(e.d),vor=e.ph==='vor',nb=e.p+promBier(),all=e.h.every(x=>x);
 const fehlt=fmt(z-e.sc),lt=leicht(),neuBier=e.l&&e.k===0&&e.t===1,ww=!vor&&e.na>0&&!all;
 const hint=vor?(lt?(e.sc?`Noch ${fehlt} Punkte bis zum Ziel. Würfel nochmal.`:`Dein Ziel: ${z} Punkte. Drück auf „Würfeln“.`)
   :e.tr?`Prost! Die rote Zahl ist beim Kassieren um ${Math.floor(e.p/3)*(aktiv('rudi')?2:1)} höher.`
   :neuBier&&!e.bi?'Neu: Bier. Es macht die rote Zahl größer, also mehr Punkte. Aber ab 0,9 ‰ kippen dir Würfel um.'
   :nb>=REGEL.kotz?'Noch ein Bier, und du kotzt. Dann ist der Durchgang weg!':`Dir fehlen ${fehlt} Punkte.${kipp(nb)?` Mit noch einem Bier kippt zu ${pz(kipp(nb))} % ein Würfel um.`:' Erst ein Bier oder gleich würfeln?'}`)
  :boss('moni')&&e.us.includes(r.k)&&ww?`${KOMBI[r.k][0]} hattest du schon, das zählt nicht nochmal!`
  :boss('verm')&&(r.k==='paar'||r.k==='zwei')&&ww?'Paare zählen hier nichts. Du brauchst drei gleiche oder eine Reihe.'
  :ww?(e.h.some(x=>x)?(lt?'Gelb behältst du, das passt zusammen. „Nachwerfen“ wirft nur die weißen neu.':'Gelb bleibt liegen, Weiß wird neu geworfen. Antippen zum Ändern.'):'Nichts passt zusammen. Wirf alle neu.')
  :lt?'Fertig! Kassier deine Punkte.':'Jetzt kassieren.';
 const pu=e.l&&e.k===0&&!tutS()?(vor?(neuBier&&!e.bi?'bier':'wurf'):ww?'nach':'wert'):'';
 return`<div class="hd">${ZUR}<div><span>${STUNDEN[e.k].n} · Tisch ${e.t+1}/3</span><b>${e.geld} €</b></div><div><b class="f" style="font-size:23px"><span id="sc">${fmt(e.sc)}</span> / ${fmt(z)}</b><b style="color:${e.p>=15?'#ff7a5c':e.p>=9?'#ffc02e':'inherit'}">${prom(e.p)}</b></div><div class="bar"><i id="pb" style="width:${Math.min(100,e.sc/z*100)}%"></i></div></div>
<div class="st" id="g-boss" style="--t:${STUNDEN[e.k].f}">${im(pose(),'id="gi"')}<div class="say"><b>${g.n}</b><span id="say">${lall(e.say)}</span></div>${g.boss?`<div class="rg">${g.r}${e.pf?` Weg ist: ${GAESTE[e.pf].n}!`:''}</div>`:''}</div>${lt&&!e.g.length?'':gaeste()}
<div class="tb ${e.p>=15?'voll':''}"><div class="cb f" id="cb">${vor?`Noch ${e.du} ${e.du===1?'Durchgang':'Durchgänge'}`:`${KOMBI[r.k][0]} (${KOMBI[r.k][3]})`}</div><div class="sc f"><span id="b">${vor?0:fmt(r.st[0].b)}</span><b>×</b><span id="m">${vor?0:r.st[0].m}</span></div>
<div class="ds">${e.d.map((x,i)=>`<button class="die ${e.h[i]?'h':''}" data-a="halt" data-i="${i}" ${vor?'disabled style="opacity:.6"':''} aria-pressed="${!!e.h[i]}" aria-label="Würfel ${x}">${pip(x,e.wt[i])}</button>`).join('')}</div>
<p class="hint">${hint}</p></div>
<div class="ft">${vor?(lt?'':btn('bier',`Bier saufen<small>+${prom(promBier())}, mehr Multi</small>`,'d'+(pu==='bier'?' puls':''),e.tr?'disabled':''))+btn('wurf','Würfeln',pu==='wurf'?'puls':''):btn('nach',`Nachwerfen<small>noch ${e.na}×</small>`,'d'+(pu==='nach'?' puls':''),e.na<1||all?'disabled':'')+btn('wert',`Kassieren<small>${fmt(r.sum)} Punkte</small>`,'r'+(pu==='wert'?' puls':''))}</div>`}
function vTheke(){const e=S.e,t=e.th,v=belegt()>=plaetze(),g=geg(),l1=e.l&&e.k===0&&e.t===1,dp=hat(8)?0:REGEL.snack;
 const it=(b,n,tx,a,i,p,aus)=>`<div class="it">${b}<div><b>${n}</b><br>${tx}</div><button class="btn" data-a="${a}" data-i="${i}" ${aus||e.geld<p?'disabled':''} aria-label="${n} für ${p} Euro">${p?p+' €':'Gratis'}</button></div>`;
 return`<div class="st" style="flex:0 0 118px;--t:linear-gradient(90deg,#0000,#1f0a08cc)">${ZUR}${im('g_moni_2','style="height:112px;left:62px"')}<div style="position:absolute;right:14px;bottom:10px;text-align:right"><h1 style="font-size:28px">An der Theke</h1><b class="f" style="font-size:30px;color:var(--beer)">${e.geld} €</b></div></div>${gaeste()}
<div class="scrl" style="padding:10px 14px 16px"><p>Letzter Tisch: ${e.lohn} € kassiert. Du hast ${prom(e.p)}.</p>
${l1&&!tutS()?`<p class="hint" style="margin-top:8px">${e.g.length?'Der sitzt jetzt bei dir und hilft dir. Weiter zum nächsten Tisch!':'Hol dir einen Stammgast. Er setzt sich zu dir und hilft dir ab jetzt den ganzen Abend.'}</p>`:''}
${v?'<p style="margin-top:6px">Alle Plätze voll. Tipp oben einen Gast an, um ihn rauszuwerfen.</p>':''}
${t.g.map(i=>it(im(i),GAESTE[i].n,GAESTE[i].t,'gkauf',i,GAESTE[i].p,!passt(i))).join('')}
${l1?'':(t.zi?it(zinkBild(t.zi),ZINKEN[t.zi].n,'Gezinkter Würfel. '+ZINKEN[t.zi].t,'zkauf','',REGEL.zinken):'')+t.dk.map(k=>it(DECKEL,'Bierdeckel: '+KOMBI[k][0],`${KOMBI[k][3]} bringt heute +25 Punkte und +3 Multi.${e.dk[k]?' Schon '+e.dk[k]+'× verbessert.':''}`,'dkauf',k,REGEL.deckel)).join('')+(t.sn?it(im('snack'),'Was zu fressen','Saugt 0,6 ‰ auf.','snack','',dp,e.p<=0):'')}
<div class="row">${btn('neu',`Neues Angebot<small>${t.neu} €</small>`,'d',e.geld<t.neu?'disabled':'')}</div></div>
<div style="background:var(--deep);padding:10px 16px 0">Als Nächstes: <b>${g.n}, ${fmt(ziel())} Punkte.</b> ${g.r||''}</div><div class="ft">${btn('weiter','An den nächsten Tisch')}</div>`}
function vEreignis(){const e=S.e,x=EREIGNISSE[e.er],n=GAESTE[x.w].n;return`<div class="hd">${ZUR}<div><span>Vor der Tür, gleich ${STUNDEN[e.k].u}</span><b>${e.geld} €</b></div></div>
<div class="scrl" style="display:flex;flex-direction:column;justify-content:center;gap:18px;background:linear-gradient(#121a33,#3a1512)">${im(x.w,'style="width:170px;height:170px;margin:auto auto 0;filter:drop-shadow(0 8px 8px #000a)"')}
<div style="background:var(--foam);color:var(--ink);border-radius:18px;padding:16px;font-size:18px;margin-bottom:auto">${e.et?e.et:`<b style="color:#a3200f">${n}</b><br>„${x.t}“`}</div></div>
<div class="ft" style="grid-template-columns:1fr 1fr">${e.et?btn('zurtheke','Zurück rein'):x.a.map((a,i)=>`<button class="btn ${i?'d':''}" data-a="antwort" data-i="${i}">${a[0]}</button>`).join('')}</div>`}
function vEnde(){const e=S.e,m=S.m,w=WOHNUNGEN[naechst()],g=geg();return`<div class="st" style="flex:0 0 34%;--t:linear-gradient(#0000 60%,#3a1512)">${e.sieg?im('pokal','style="left:8%;height:80%"'):im(`g_${g.b}_${POSE3.includes(g.b)?3:0}`)}<h1 style="position:absolute;right:14px;top:16px;width:52%;text-align:right;font-size:clamp(20px,6vw,25px);color:var(--beer);text-shadow:0 3px 0 #000">${e.sieg?'Lokalheld!':e.feig?'Feierabend':'Rausgeflogen'}</h1></div>
<div class="scrl"><p style="font-size:18px">${e.spruch}</p>
<div class="kv"><span>${e.sieg||e.feig?'Gewonnene Tische':'Dir fehlten gegen '+g.n}</span><b>${e.sieg||e.feig?e.won:fmt(e.fehlt)+' Punkte'}</b><span>Gekommen bis</span><b>${STUNDEN[e.k].n}</b><span>Bester Durchgang</span><b>${fmt(e.top)}</b><span>Pfandbons verdient</span><b style="color:var(--beer)">+${e.bons}</b></div>
${e.auf?`<p style="margin-bottom:10px"><b>Sperrstunde ${e.auf} freigeschaltet:</b> höhere Ziele, mehr Bons.</p>`:''}
${m.neu.map(i=>`<div class="it" style="background:var(--beer);color:var(--ink);grid-template-columns:58px 1fr">${im(i)}<div><b>Neuer Stammgast: ${GAESTE[i].n}</b><br>${GAESTE[i].t}</div></div>`).join('')}
${w?`<p style="margin-top:12px"><b>${w.n}</b>: ${w.t}</p><div class="bar"><i style="width:${Math.min(100,m.bons/w.p*100)}%"></i></div><p style="margin-top:4px">${m.bons>=w.p?'Kannst du dir jetzt leisten!':`Noch ${w.p-m.bons} Bons.`}</p>`:'<p>Der ganze Block gehört dir.</p>'}</div>
<div class="ft">${btn('haus','Zum Block','d')}${btn('abend','Noch eine Runde')}</div>`}
const POSE3=['brandt','vermieter','polizei','jobcenter','nikolaus','kotz','gericht','ronny','moni'];
const blatt=h=>{sheet=`<div class="sheet" data-a="zu" data-i=""><div role="dialog">${h}</div></div>`;zeig()};
const hilfe=()=>blatt(`<h2 style="font-size:26px">So geht’s</h2><p style="margin:8px 0;font-size:18px"><b>Sammle gleiche Zahlen, bis du das Punktziel am Tisch knackst.</b></p><p>Du hast 4 Durchgänge. In jedem würfelst du, behältst die guten Würfel und wirfst den Rest bis zu zweimal neu. Dann kassierst du.</p><p style="margin-top:8px">Bier und Stammgäste machen aus denselben Würfeln mehr Punkte. Fünf Stunden mit je drei Tischen, dann hast du gewonnen. Mit den Pfandbons kaufst du Wohnungen, die dir dauerhaft helfen.</p><div class="row">${btn('zu','Kapiert')}${btn('ueben','Tutorial nochmal','d')}</div><h2 style="font-size:20px;margin-top:20px">Was wie viel bringt</h2><div class="kv">${Object.keys(KOMBI).reverse().map(k=>`<span><b>${KOMBI[k][0]}</b> (${KOMBI[k][3]})</span><span>${KOMBI[k][1]} × ${KOMBI[k][2]}</span>`).join('')}</div><p>Punkte = (Kombination + Augen) × Multi. Ab 0,9 ‰ kippen Würfel um, bei 2,1 ‰ kotzt du.</p>`);
const album=()=>blatt(`<h2 style="font-size:26px">Deine Stammgäste</h2><div class="al">${Object.keys(GAESTE).map(i=>{const g=GAESTE[i],o=frei(i);return`<div class="${o?'':'z'}">${im(i)}<b>${o?g.n:'???'}</b>${o?g.t:`${g.z[1]}${g.z[0]==='stunde'?'':` (${S.m.z[g.z[0]]||0}/${g.z[2]})`}`}</div>`}).join('')}</div><div class="row">${btn('zu','Zurück')}</div>`);
function popp(t,gross){const p=document.createElement('div');p.className='pop f';p.textContent=t;app.append(p);setTimeout(()=>p.remove(),920);
 if(gross){app.classList.remove('sh');void app.offsetWidth;app.classList.add('sh');for(let i=0;i<14;i++){const k=new Image();k.src='img/korken.webp';k.className='kk';k.style.cssText=`--x:${rnd(360)-180}px;--y:${-60-rnd(300)}px;--r:${rnd(900)-450}deg`;app.append(k);setTimeout(()=>k.remove(),900)}}}

/* ===== AKTIONEN ===== */
async function rollen(idx){busy=true;const el=[...document.querySelectorAll('.die')],e=S.e;for(let r=0;r<5;r++){idx.forEach(i=>{el[i].innerHTML=pip(W(e.wt[i]),e.wt[i]);el[i].classList.remove('w');void el[i].offsetWidth;el[i].classList.add('w');el[i].style.opacity=1});ton(120+rnd(120),.04,'triangle',.12);await wart(65)}brumm(20);busy=false}
function kippe(){const e=S.e;if(Math.random()>=kipp(e.p))return-1;const i=rnd(5);if(e.wt[i]==='kleb')return-1;e.d[i]=W(e.wt[i]);e.um=1;zaehl('kipp');return i}
const goldzahn=()=>{const n=S.e.d.filter((x,i)=>x===6&&S.e.wt[i]==='gold').length;S.e.geld+=n;return n};
async function werten(){const e=S.e;busy=true;fast=false;document.querySelectorAll('.ft button').forEach(b=>b.disabled=true);
 const ki=kippe();if(ki>=0){popp('Umgekippt!');ton(90,.3,'sawtooth');brumm(80);await wart(450);const x=document.querySelectorAll('.die')[ki];x.innerHTML=pip(e.d[ki],e.wt[ki]);x.classList.add('w');await wart(500)}
 const r=rechne(e.d);$('#cb').textContent=KOMBI[r.k][0];let n=0;
 for(const s of r.st){$('#b').textContent=fmt(s.b);$('#m').textContent=mu(s.m);ton(300*Math.pow(1.13,n++),.13);if(s.src){$('#cb').textContent=(GAESTE[s.src]?GAESTE[s.src].n+': ':'')+s.t;const g=$('#g-'+s.src);if(g){g.classList.add('hit');setTimeout(()=>g.classList.remove('hit'),300)}brumm(12)}await wart(s.src?430:330)}
 const au=goldzahn();if(au){$('#cb').textContent='Goldzahn: +'+au+' €';ton(1200,.2,'sine');await wart(400)}
 const z=ziel(),dick=r.sum>z*.4;popp(r.sum?fmt(r.sum):'Null!',dick);ton(r.sum?660:80,.35,r.sum?'square':'sawtooth',.07);brumm(dick?[40,30,80]:30);
 if(dick&&$('#gi')){e.pose=1;$('#gi').src=`img/${pose()}.webp`;$('#say').textContent=lall(pick(WUETEND))}
 const von=e.sc;for(let i=1;i<=10;i++){const v=von+r.sum*i/10;$('#sc').textContent=fmt(v);$('#pb').style.width=Math.min(100,v/z*100)+'%';await wart(38)}
 await wart(350);if(e.sc+r.sum>=z){popp('Abgezockt!',1);melodie([523,659,784,1047]);await wart(900)}
 const say=e.say,aus=verbuche(r.sum,r.k);if(!aus&&say===e.say){e.pose=0;if(Math.random()<.5)e.say=pick(geg().s)}
 if(S.scr==='ende')S.e.sieg?melodie([523,659,784,1047,784,1047,1319],'square',130,.25):melodie([300,240,180],'sawtooth',160,.25);busy=false;fast=false;zeig()}
const A={
 menue(){blatt(`<h2 style="font-size:26px">Pause</h2><p style="margin:8px 0">Dein Abend wird gespeichert. Du kannst jederzeit weiterzocken.</p><div style="display:grid;gap:12px;margin-top:14px">${btn('zu','Weiterspielen')}${btn('pause','Zurück zum Block','d')}${btn('hilfe','So geht’s','d')}${btn('ton',S.m.ton?'Ton aus':'Ton an','d')}${btn('schluss','Abend beenden','r')}${btn('heim',HEIM,'d')}</div>`)},
 heim(){if(S.e&&!S.e.pau&&S.scr!=='haus'&&S.scr!=='ende'){sheet='';S.e.pau=S.scr;S.scr='haus'}save();if(EB)melde('heim');else location.href='../v2/'},
 pause(){sheet='';S.e.pau=S.scr;S.scr='haus'},weiterz(){S.scr=S.e.pau;S.e.pau=''},
 schluss(){const n=Math.round(S.e.won*REGEL.bons*(1+.25*S.e.stufe));blatt(`<h2 style="font-size:26px">Schon Schluss?</h2><p style="margin:8px 0">Der Abend ist dann vorbei, deine Stammgäste gehen heim. ${n?`Du bekommst ${n} Pfandbons für ${S.e.won} ${S.e.won===1?'gewonnenen Tisch':'gewonnene Tische'}.`:'Pfandbons gibt’s noch keine, du hast keinen Tisch gewonnen.'}</p><div class="row">${btn('zu','Doch nicht','d')}${btn('aus','Abend beenden','r')}</div>`)},
 aus(){sheet='';ende(false,1)},
 abend(){S.m.tut?abend():tutorial()},ueben(){sheet='';tutorial()},
 tutw(){S.e.tut++;if(S.e.tut>=TUTORIAL.length){S.e.tut=-1;S.m.tut=1}},tutx(){S.e.tut=-1;S.m.tut=1;S.m.gelernt=1;S.e=null;S.scr='haus'},tippw(i){S.m.tipp[i]=1},haus(){S.scr='haus'},hilfe(){hilfe()},album(){album()},ton(){S.m.ton=S.m.ton?0:1;if(sheet)A.menue()},zu(){sheet=''},
 stufe(i){S.m.stufe=Math.max(0,Math.min(S.m.offen,S.m.stufe+ +i))},
 kauf(i){i=+i;const w=WOHNUNGEN[i];if(!hat(i)&&S.m.bons>=w.p){S.m.bons-=w.p;S.m.fl.push(i);melodie([392,523,659],'square',100);A.ok=1}},
 bier(){const e=S.e;if(e.tr||e.ph!=='vor')return;e.tr=1;e.bi++;e.p+=promBier();zaehl('bier');ton(200,.2,'sine',.15);
  if(e.p>=REGEL.kotz){e.p-=9;ton(70,.6,'sawtooth',.1);brumm([200,60,200]);if(!verbuche(0))e.say='Bäh! Das wischst du selber auf, du Sau! Mit der Zunge!';setTimeout(()=>popp('Gekotzt!'),30)}},
 async wurf(){const e=S.e;e.d=tutS()?[...tutS().w]:wurf(e.d);await rollen([0,1,2,3,4]);e.ph='wahl';e.h=vorschlag(e.d)},
 halt(i){const e=S.e;if(e.ph==='wahl'){e.h[i]=e.h[i]?0:1;e.tp=1;ton(e.h[i]?420:320,.05)}},
 async nach(){const e=S.e,ix=[0,1,2,3,4].filter(i=>!e.h[i]);if(e.na<1||!ix.length)return;e.na--;e.d=tutS()?[...tutS().w]:wurf(e.d,e.h);await rollen(ix);if(!e.tp)e.h=vorschlag(e.d)},
 wert:werten,
 gast(i){const g=S.e.g[i],q=GAESTE[g.id];blatt(`<div style="display:flex;gap:12px;align-items:center">${im(g.id,'style="width:96px;height:96px"')}<div><h2 style="font-size:24px">${q.n}</h2><p>„${q.s}“</p></div></div><p style="margin-top:10px;font-size:18px"><b>${q.t}</b>${g.id==='klaus'?` Bisher: +${2*g.n}.`:''}</p><p style="margin-top:6px">Gäste zählen von links nach rechts. Wer den Multi malnimmt (×), gehört nach rechts.</p><div class="row"><button class="btn d" data-a="li" data-i="${i}" ${+i?'':'disabled'}>Nach links</button><button class="btn d" data-a="re" data-i="${i}" ${+i<S.e.g.length-1?'':'disabled'}>Nach rechts</button></div><div class="row">${S.scr==='theke'?`<button class="btn r" data-a="raus" data-i="${i}">Rauswerfen, +${Math.floor(q.p/2)} €</button>`:''}${btn('zu','Passt')}</div>`)},
 li(i){i=+i;const g=S.e.g;[g[i-1],g[i]]=[g[i],g[i-1]];A.gast(i-1)},re(i){i=+i;const g=S.e.g;[g[i+1],g[i]]=[g[i],g[i+1]];A.gast(i+1)},
 raus(i){const g=S.e.g.splice(+i,1)[0];S.e.geld+=Math.floor(GAESTE[g.id].p/2);sheet=''},
 gkauf(i){const e=S.e,p=GAESTE[i].p;if(e.geld<p||!passt(i))return;e.geld-=p;const at=GAESTE[i].mal?e.g.length:(e.g.findIndex(x=>GAESTE[x.id].mal)+1||e.g.length+1)-1;e.g.splice(at,0,{id:i,n:0});e.th.g=e.th.g.filter(x=>x!==i);melodie([523,784])},
 zkauf(){const e=S.e,i=e.wt.findIndex(x=>!x);if(e.geld<REGEL.zinken||i<0)return;e.geld-=REGEL.zinken;e.wt[i]=e.th.zi;e.th.zi=null;melodie([440,660])},
 dkauf(k){const e=S.e;if(e.geld<REGEL.deckel||!e.th.dk.includes(k))return;e.geld-=REGEL.deckel;e.dk[k]=(e.dk[k]||0)+1;e.th.dk=e.th.dk.filter(x=>x!==k);ton(600,.15)},
 snack(){const e=S.e,p=hat(8)?0:REGEL.snack;if(e.geld<p)return;e.geld-=p;e.p=Math.max(0,e.p-6);e.th.sn=0;ton(180,.2,'sine',.15)},
 neu(){const e=S.e,t=e.th;if(e.geld<t.neu)return;e.geld-=t.neu;t.neu++;t.g=angebot();t.dk=Object.keys(KOMBI).filter(x=>x!=='nix').sort(()=>Math.random()-.5).slice(0,2);ton(240,.1)},
 antwort(i){const e=S.e;e.et=EREIGNISSE[e.er].a[+i][1](e);ton(500,.12)},zurtheke(){theke()},
 weiter(){S.scr='tisch';tisch()}};
app.addEventListener('click',async ev=>{if(busy){fast=true;return}const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;if(b.classList.contains('sheet')&&ev.target!==b)return;const a=b.dataset.a;if(!darf(a,b.dataset.i))return;const ts=tutS();$('#tut')?.remove();await A[a](b.dataset.i);if(ts&&ts.k===a&&S.e){S.e.tut++;if(a==='wert')zeig()}if(a!=='wert')zeig();if(A.ok){A.ok=0;popp('Deins!',1)}});
/* Alte Spielstände: Bons und Wohnungen bleiben, ein angefangener Abend aus der ersten Version nicht */
function start(d){S=d&&d.S||null;if(!S)try{S=JSON.parse(localStorage.getItem(KEY))}catch(x){}
 if(!S||!S.m)S=neu();if(S.v!==V)S={v:V,scr:'haus',m:{...neuM(),...S.m},e:null};if(!S.m.tipp)S.m.tipp={};if(!S.m.tut&&(!S.e||S.scr==='haus'||S.scr==='ende'))tutorial();zeig()}
start();
/* Nach dem Zurückkommen vom Hintergrund und in anderen Fenstern gilt immer der gespeicherte Stand */
window.addEventListener('pagehide',save);melde('bereit');
try{if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
