// ===== Assi-Horoskop + Ranglisten-Medaillen =====
const SIGNS=['Widder','Stier','Zwillinge','Krebs','Löwe','Jungfrau','Waage','Skorpion','Schütze','Steinbock','Wassermann','Fische'];
const SIGN_E=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const SIGN_INSULT=['Sturkopf','Fettsack','Zweigesicht','Heulsuse','Großmaul','Putzteufel ohne Putzmittel','Unentschlossener Sack','Giftzwerg','Rumtreiber','Geizhals','Spinner','Weichei'];
const AHORO=[
 {k:'geld',f:()=>{const n=RI(3,8);S.money+=n;return'+'+eur(n)},t:['Die Sterne sagen: Zwischen den Sofaritzen liegt Geld. Und ein Haarbüschel von 2014. Nimm nur das Geld.','Merkur steht im Arsch der Venus. Heißt: Heute findest du Kohle, die nicht dir gehört. Behalt sie.','Ein alter Bekannter schuldet dir Geld. Er weiß es nur noch nicht. Heute schon.']},
 {k:'bier',f:()=>{S.beer+=2;return'+2 Bier'},t:['Jupiter steht im Bierkasten. Zwei Flaschen tauchen auf, die du gestern im Suff versteckt hast.','Heute ist ein guter Tag zum Saufen. Gestern auch. Morgen auch. Zwei Bier gehen aufs Universum.','Die Sterne schenken dir zwei Bier. Die Sterne sind betrunkener als du.']},
 {k:'kippen',f:()=>{const n=Math.min(S.cigs,2);S.cigs-=n;return n?'−'+n+' Kippen':''},t:['Saturn klaut dir Kippen. Saturn heißt Kevin und war gestern da.','Ein dunkler Planet nähert sich deiner Kippenschachtel. Er hat eine Jogginghose an und schnorrt.','Heute verlierst du etwas. Nicht die Würde, die ist schon lange weg. Kippen.']},
 {k:'xp',f:()=>{S.horoXP=S.day;return'XP ×1,25 heute'},t:['Mars gibt dir Kraft. Nicht genug zum Aufstehen, aber genug zum Rumprollen. Heute läuft alles besser.','Heute bist du ein Gewinner. Also für deine Verhältnisse. Mehr Erfahrung für jeden Scheiß.','Die Sterne glauben an dich. Sie sind die Einzigen. Nutz es.']},
 {k:'pech',f:()=>{S.horoXP=-S.day;return'XP ×0,9 heute'},t:['Venus hat Migräne, und du bist schuld. Heute klappt nix. Wie sonst auch, nur offiziell.','Bleib heute im Bett. Ach, du bist eh nie woanders. Trotzdem: weniger Erfahrung, mehr Peinlichkeit.','Ein schwarzer Kater kreuzt deinen Weg. Er pisst dir dabei ans Bein.']},
 {k:'glueck',f:()=>{S.horoLuck=S.day;return'Mehr Glück beim Rubbeln'},t:['Fortuna hat heute einen Schwips und mag dich. Kauf ein Rubbellos, bevor sie wieder nüchtern wird.','Glück im Spiel, Pech in der Liebe. Das mit der Liebe hat sich ja eh erledigt.','Die Sterne zwinkern dir zu. Oder es ist ein Satellit. Rubbel trotzdem.']},
 {k:'nix',f:()=>'',t:['Heute passiert nix. Die Sterne haben dich vergessen. Willkommen im Club.','Neptun war beim Horoskop-Schreiben besoffen. Mach einfach dein Ding. Also nix.','Die Kristallkugel zeigt nur Fingerabdrücke und einen Krümel Leberkäs. Deutung: Hunger.']},
 {k:'liebe',f:()=>{S.bo=Math.max(0,S.bo-15);return'Langeweile −15'},t:['Venus steht im Schlafzimmer. Das ist bei dir das Sofa. Heute flirtet dich jemand an. Wahrscheinlich Frau Kowalski.','Amor schießt heute auf dich. Er trifft daneben, aber der Gedanke heitert dich auf.','Ein heißer Flirt liegt in der Luft. Oder dein eigener Furz. Die Sterne sind sich nicht sicher.']}];
function horoSeed(){return((S.day*2654435761)^((S.sign||0)*40503))>>>0}
function horoToday(){if(S.sign==null)return null;if(!S.horo||S.horo.day!==S.day){const s=horoSeed();const h=AHORO[s%AHORO.length];S.horo={day:S.day,k:h.k,t:h.t[(s>>>4)%h.t.length],fx:'',applied:false}}return S.horo}
function horoApply(){const h=horoToday();if(!h||h.applied)return null;const H=AHORO.find(x=>x.k===h.k);h.fx=H?H.f()||'':'';h.applied=true;clampAll();return h}
// XP-Bonus/Malus und Glück beim Rubbellos
{const _xf=xpFactor;xpFactor=function(){let f=_xf.apply(this,arguments);if(S.horoXP===S.day)f*=1.25;else if(S.horoXP===-S.day)f*=.9;return f}}
{const _sg=scratchGame;scratchGame=function(){if(S.horoLuck!==S.day)return _sg.apply(this,arguments);const mr=Math.random;let first=true;Math.random=function(){if(first){first=false;return mr()*.5}return mr()};try{return _sg.apply(this,arguments)}finally{Math.random=mr}}}
// Neuer Tag: Horoskop wirkt, Zeile in der Tagesübersicht
{const _nd=newDay;newDay=function(){const r=_nd.apply(this,arguments);try{if(S.sign==null){if(!S.horoHint){S.horoHint=1;(S.pendingDay||[]).push('🔮 Neu: Das Assi-Horoskop! Zapp zum Sender „Astro-Assi“ und tipp auf den Fernseher.')}}else{const h=horoApply();if(h)(S.pendingDay||[]).push('🔮 Horoskop '+SIGNS[S.sign]+(h.fx?': '+h.fx:'')+' · Ganzer Text auf „Astro-Assi“')}}catch(e){}return r}}
// Sternzeichen wählen / Horoskop lesen
function horoMenu(){if(S.sign==null){openModal(`<h2>🔮 Madame Kotzowa</h2><p>„Sag mir dein Sternzeichen, Schätzchen. Ich sehe sowieso nur Elend, aber ich muss es wissen.“</p><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">${SIGNS.map((n,i)=>`<button class="btn" data-sg="${i}" style="padding:8px 2px;font-size:13px">${SIGN_E[i]} ${n}</button>`).join('')}</div><button class="btn close" data-x>Später</button>`,()=>bindAll({'[data-sg]':el=>{S.sign=+el.dataset.sg;snd('pop');horoApply();horoMenu()},'[data-x]':closeModal}));return}
 const h=horoToday();if(!h.applied)horoApply();
 openModal(`<h2>${SIGN_E[S.sign]} ${SIGNS[S.sign]} – Tag ${S.day}</h2><p style="font-size:13px;color:var(--dim);margin-top:-6px">Madame Kotzowa sagt, du ${SIGN_INSULT[S.sign]}:</p><p style="font-size:17px;line-height:1.4">„${esc(h.t)}“</p>${h.fx?`<p style="color:#f2c14e;font-weight:800">Heute: ${esc(h.fx)}</p>`:''}<p style="font-size:12px;color:var(--dim)">Morgen gibt’s ein neues Horoskop. Die Sterne kennen kein Erbarmen.</p><div class="list"><button class="btn" data-ch>Sternzeichen ändern</button><button class="btn pri close" data-x>Danke, Madame</button></div>`,
  ()=>bindAll({'[data-ch]':()=>{S.sign=null;horoMenu()},'[data-x]':closeModal}))}
// Eigener Fernsehsender
CH.push({n:'Astro-Assi',bg:['#3a1a5a','#0c0418'],l:['„Die Sterne lügen nie. Nur ich manchmal.“','„Ruf an! 3 Euro die Minute, die Zukunft ist teuer.“','„Ich sehe … einen Kasten Bier in deiner Zukunft.“','„Tipp auf den Fernseher für dein Horoskop!“']});
const HORO_CH=CH.length-1;
{const _dc=drawTVContent;drawTVContent=function(s,t){_dc.apply(this,arguments);if(S.ch!==HORO_CH||tvState.zapFx>S.tot||tvState.film||(tvState.adUntil||0)>S.tot)return;
 // Sternenhimmel, Kristallkugel, Text
 cx.save();cx.fillStyle=grad(s.y,s.y+s.h,'#3a1a5a','#0c0418');cx.fillRect(s.x,s.y,s.w,s.h);
 for(let i=0;i<26;i++){const x=s.x+((i*53)%100)/100*s.w,y=s.y+((i*37)%60)/100*s.h,a=.4+.6*Math.abs(Math.sin(t*1.5+i));cx.fillStyle=`rgba(255,240,200,${a})`;cx.fillRect(x,y,2,2)}
 const bx=s.x+s.w*.5,by=s.y+s.h*.5,br=s.h*.2;const g=cx.createRadialGradient(bx-br*.3,by-br*.3,br*.1,bx,by,br);g.addColorStop(0,'#e8d8ff');g.addColorStop(.5,'#8a5ad8');g.addColorStop(1,'#2a0a4a');cx.fillStyle=g;cx.beginPath();cx.arc(bx,by,br,0,7);cx.fill();
 cx.fillStyle='#5a3a1a';cx.fillRect(bx-br*.8,by+br*.85,br*1.6,br*.35);cx.fillStyle=`rgba(255,255,255,${.15+.1*Math.sin(t*3)})`;cx.beginPath();cx.arc(bx,by,br*.75,0,7);cx.fill();
 cx.fillStyle='#f2c14e';cx.font=`900 ${Math.round(s.h*.09)}px Nunito,sans-serif`;cx.textAlign='center';cx.fillText('✦ ASTRO-ASSI ✦',bx,s.y+s.h*.16);
 const h=horoToday();cx.fillStyle='#fff';cx.font=`700 ${Math.round(s.h*.075)}px Nunito,sans-serif`;
 const line=h?SIGN_E[S.sign]+' '+SIGNS[S.sign]+': antippen für dein Horoskop':'Antippen: Sternzeichen wählen';cx.fillText(line,bx,s.y+s.h*.93);cx.restore();
 hit('horo',L.scr)}}
{const _tp=tap;tap=function(id,p){if(id==='horo'){horoMenu();return}return _tp.apply(this,arguments)}}

// ===== Medaillen für die Rangliste =====
const MED={g:{n:'Gold',p:'Platz 1',c:['#f7e08a','#c9971f','#7a5a10'],r:4},s:{n:'Silber',p:'Platz 2',c:['#f2f2f2','#a8a8a8','#5a5a5a'],r:3},b:{n:'Bronze',p:'Platz 3',c:['#f0b07a','#b0642a','#5a2e10'],r:2},t:{n:'Blech',p:'Top 10',c:['#c9c9b0','#8a8a70','#4a4a3a'],r:1}};
function isoWeek(){const d=xNow();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const dn=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-dn+3);const fy=new Date(Date.UTC(t.getUTCFullYear(),0,4));return t.getUTCFullYear()+'-W'+String(1+Math.round(((t-fy)/864e5-3+((fy.getUTCDay()+6)%7))/7)).padStart(2,'0')}
function medalCheck(list){try{if(!S.started||!list||list.length<3)return;const me=playerId();const i=list.findIndex(p=>p.id===me);if(i<0)return;const pl=i+1;const k=pl===1?'g':pl===2?'s':pl===3?'b':pl<=10?'t':null;if(!k)return;
 if(!S.medals)S.medals=[];const w=isoWeek();const old=S.medals.find(m=>m.w===w);if(old&&MED[old.k].r>=MED[k].r)return;
 if(old){old.k=k;old.p=pl}else S.medals.push({w,k,p:pl,d:S.day});snd('cash');vib(60);
 setTimeout(()=>toast('🏅 '+MED[k].n+'-Medaille für '+MED[k].p+' in der Rangliste!',pick(['Hängt jetzt an der Wand. Rostet schon.','Aus echtem Blech. Fast echt. Hängt jetzt an der Wand.','Deine Mutter wäre stolz. Also ein bisschen. Hängt an der Wand.']),4500),600)}catch(e){}}
{const _rl=rankLoad;rankLoad=async function(){const l=await _rl.apply(this,arguments);try{const me=playerId();const L2=l.slice();if(!L2.some(p=>p.id===me)&&assiName())L2.push({id:me,l:S.lvl,x:Math.floor(S.xp),d:S.day});L2.sort((a,b)=>b.l-a.l||b.x-a.x||b.d-a.d);medalCheck(L2)}catch(e){}return l}}
// Zeichnen: gammelige Medaillen an einem Nagel unter dem Poster
function medalsShown(){return(S.medals||[]).slice().sort((a,b)=>MED[b.k].r-MED[a.k].r||(b.w>a.w?1:-1)).slice(0,4)}
function drawMedal(x,y,r,m,i,t){const M=MED[m.k],sw=Math.sin(t*1.3+i*1.7)*.05;cx.save();cx.translate(x,y);cx.rotate(sw);
 // Band
 const bw=r*.55,bl=r*1.6;const cols=m.k==='g'?['#c22','#fff','#c22']:m.k==='s'?['#226','#fff','#226']:m.k==='b'?['#262','#ddd','#262']:['#555','#888','#555'];
 for(let s=-1;s<=1;s+=2){cx.save();cx.rotate(s*.28);for(let j=0;j<3;j++){cx.fillStyle=cols[j];cx.fillRect(-bw/2+j*bw/3,0,bw/3+.5,bl)}cx.fillStyle='rgba(60,40,20,.35)';cx.fillRect(-bw/2,bl*.4,bw,bl*.25);cx.restore()}
 // Scheibe
 const cy=bl+r*.7;const g=cx.createRadialGradient(-r*.35,cy-r*.35,r*.1,0,cy,r);g.addColorStop(0,M.c[0]);g.addColorStop(.6,M.c[1]);g.addColorStop(1,M.c[2]);cx.fillStyle=g;cx.beginPath();cx.arc(0,cy,r,0,7);cx.fill();cx.strokeStyle=M.c[2];cx.lineWidth=r*.12;cx.stroke();
 // Rost, Dellen
 const rs=[[.4,.3,.22],[-.5,.45,.16],[.1,-.55,.12],[-.2,.1,.09]];for(const[a,b,c]of rs){cx.fillStyle='rgba(120,60,20,.55)';cx.beginPath();cx.arc(r*a,cy+r*b,r*c,0,7);cx.fill();cx.fillStyle='rgba(80,40,10,.4)';cx.beginPath();cx.arc(r*a+1,cy+r*b+1,r*c*.5,0,7);cx.fill()}
 cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1;cx.beginPath();cx.moveTo(-r*.6,cy+r*.2);cx.lineTo(-r*.2,cy+r*.35);cx.stroke();
 cx.fillStyle=M.c[2];cx.font=`900 ${Math.round(r*.8)}px Nunito,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(m.k==='t'?'10':String(m.p),0,cy+1);cx.restore()}
{const _dw=drawWallpaper;drawWallpaper=function(R0){const r=_dw.apply(this,arguments);try{const ms=medalsShown();if(ms.length){const box=mmR([25,30,240,142]);const t=performance.now()/1000;
 // Nagel und Schnur
 const nx=box.x+box.w/2,ny=box.y+2;cx.fillStyle='#444';cx.beginPath();cx.arc(nx,ny,2.5,0,7);cx.fill();
 const n=ms.length,rr0=Math.min(box.h/3.6,box.w/(n*1.9));const sp=box.w/(n+1);
 ms.forEach((m,i)=>{const x=box.x+sp*(i+1),y=box.y+6+Math.abs(i-(n-1)/2)*2;cx.strokeStyle='rgba(60,40,20,.8)';cx.lineWidth=1;cx.beginPath();cx.moveTo(nx,ny);cx.lineTo(x,y);cx.stroke();drawMedal(x,y,rr0,m,i,t)});
 hit('medals',box)}}catch(e){}return r}}
function medalMenu(){const all=(S.medals||[]).slice().sort((a,b)=>b.w>a.w?1:-1);const cnt=k=>all.filter(m=>m.k===k).length;
 openModal(`<h2>🏅 Deine Medaillen</h2><p>Jede Woche gibt’s für die Top 10 der Rangliste ein Stück gammeliges Blech. Die besten vier hängen an der Wand.</p><p style="font-weight:800">🥇 ${cnt('g')} · 🥈 ${cnt('s')} · 🥉 ${cnt('b')} · 🎖️ ${cnt('t')}</p><div class="list">${all.map(m=>`<div class="row"><div class="t"><b>${MED[m.k].n} – ${MED[m.k].p}</b><span>Woche ${m.w.split('-W')[1]}/${m.w.split('-')[0]} · Platz ${m.p}</span></div></div>`).join('')}</div><button class="btn pri close" data-x>Weiter rosten lassen</button>`,()=>bindAll({'[data-x]':closeModal}))}
{const _tp2=tap;tap=function(id,p){if(id==='medals'){medalMenu();return}return _tp2.apply(this,arguments)}}
// ===== Anleitung: Spiel als App auf den Startbildschirm =====
const INST_KEY='sofastory_installhint';
let instEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e});
window.addEventListener('appinstalled',()=>{instEvt=null;try{localStorage.setItem(INST_KEY,'done')}catch(e){};stat('app-installiert')});
function instStandalone(){try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true}catch(e){return false}}
function instPlatform(){const u=navigator.userAgent||'';
 if(/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|BytedanceWebview|Snapchat|Line\//i.test(u))return'inapp';
 const ios=/iPhone|iPad|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(ios)return /CriOS|FxiOS|EdgiOS/.test(u)?'ios-other':'ios-safari';
 if(/Android/.test(u)){if(/SamsungBrowser/.test(u))return'samsung';if(/Firefox/.test(u))return'firefox';return'android'}
 return'desktop'}
const I_SHARE='<span style="display:inline-block;border:2px solid currentColor;border-radius:4px;padding:0 4px;font-weight:900">⬆︎</span>';
function instSteps(p){
 if(p==='inapp')return['Du bist gerade im Browser von Instagram oder TikTok. Von hier aus geht das Installieren nicht.','Tippe oben rechts auf <b>⋯</b> (drei Punkte).','Wähle <b>„Im Browser öffnen“</b> bzw. <b>„In Safari/Chrome öffnen“</b>.','Dort öffnest du dieses Menü wieder (Pause → „Als App installieren“) und folgst der Anleitung.'];
 if(p==='ios-safari')return['Tippe unten in Safari auf das <b>Teilen-Symbol</b> '+I_SHARE+' (Viereck mit Pfeil nach oben).','Scrolle im Menü nach unten und tippe auf <b>„Zum Home-Bildschirm“</b>.','Oben rechts auf <b>„Hinzufügen“</b> tippen.','Fertig: Der Assi liegt jetzt als App-Symbol auf deinem Display. Ab jetzt immer darüber starten, dann läuft das Spiel im Vollbild.'];
 if(p==='ios-other')return['Tippe auf das <b>Teilen-Symbol</b> '+I_SHARE+' (oben rechts neben der Adresse oder unten in der Leiste).','Wähle <b>„Zum Home-Bildschirm“</b>. Falls es fehlt: Seite in <b>Safari</b> öffnen und dort machen.','Auf <b>„Hinzufügen“</b> tippen.','Fertig: Ab jetzt über das neue Symbol starten.'];
 if(p==='samsung')return['Tippe unten rechts auf das <b>Menü ≡</b>.','Wähle <b>„Seite hinzufügen zu“</b> → <b>„Startbildschirm“</b>.','Mit <b>„Hinzufügen“</b> bestätigen.','Fertig: Ab jetzt über das neue Symbol starten.'];
 if(p==='firefox')return['Tippe auf das <b>Menü ⋮</b>.','Wähle <b>„Installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.','Bestätigen.','Fertig: Ab jetzt über das neue Symbol starten.'];
 if(p==='android')return['Tippe oben rechts in Chrome auf das <b>Menü ⋮</b> (drei Punkte).','Wähle <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b>.','Mit <b>„Installieren“</b> bestätigen.','Fertig: Der Assi liegt jetzt als App auf deinem Display und startet im Vollbild.'];
 return['Am PC geht das in Chrome oder Edge: rechts in der Adressleiste auf das <b>Installieren-Symbol</b> klicken.','Am Handy ist es noch schöner: Öffne <b>assi-simulator.de</b> dort im Browser und folge dieser Anleitung.']}
function installMenu(auto){try{if(auto)localStorage.setItem(INST_KEY,'shown')}catch(e){}
 const p=instPlatform(),st=instStandalone();
 if(st){openModal(`<h2>📲 Schon installiert</h2><p>Du spielst schon in der App. Besser wird’s nicht. Also für dich.</p><button class="btn pri close" data-x>Weiter</button>`,()=>bindAll({'[data-x]':closeModal}));return}
 const steps=instSteps(p),direct=!!instEvt&&p!=='inapp';
 openModal(`<h2>📲 Assi als App aufs Handy</h2><p>Kein App Store, kein Download, kostenlos. Danach startet das Spiel mit eigenem Symbol im Vollbild, ohne Browserleiste. Dein Spielstand bleibt.</p>
 ${direct?'<button class="btn pri" data-in>📲 Jetzt installieren</button><p style="font-size:12px;color:var(--dim);text-align:center;margin:6px 0">Oder von Hand:</p>':''}
 <ol style="margin:6px 0 10px;padding-left:22px;line-height:1.45">${steps.map(s=>`<li style="margin-bottom:8px">${s}</li>`).join('')}</ol>
 ${p==='inapp'?'<button class="btn" data-cp>🔗 Link kopieren</button>':''}
 <p style="font-size:12px;color:var(--dim)">Diese Anleitung findest du jederzeit wieder im Pause-Menü unter „Als App installieren“.</p>
 <button class="btn ${direct?'':'pri '}close" data-x>${auto?'Später':'Schließen'}</button>`,
  ()=>bindAll({'[data-in]':async()=>{try{instEvt.prompt();const r=await instEvt.userChoice;instEvt=null;closeModal();if(r&&r.outcome==='accepted')toast('Installiert! Ab jetzt über das neue Symbol starten.')}catch(e){closeModal()}},
   '[data-cp]':()=>{const u='https://assi-simulator.de/';try{navigator.clipboard.writeText(u);toast('Link kopiert','Jetzt im Browser einfügen')}catch(e){toast(u)}},
   '[data-x]':closeModal}));stat('anleitung-app-'+p)}
// Pause-Menü: neuer Eintrag
{const _pm=pauseMenu;pauseMenu=function(){_pm.apply(this,arguments);try{if(instStandalone())return;const ref=M.querySelector('[data-a="how"]');if(!ref)return;const b=document.createElement('button');b.className='btn';b.textContent='📲 Als App installieren';b.onclick=()=>installMenu(false);ref.after(b)}catch(e){}}}
// Einmal automatisch zeigen: nach dem Tutorial bzw. beim ersten Start nach dem Update
setInterval(()=>{try{if(!S||!S.started||busyUI||M.style.display==='flex'||!tutDone()||typeof tutEl!=='undefined'&&tutEl)return;if(instStandalone())return;let s=null;try{s=localStorage.getItem(INST_KEY)}catch(e){return}if(s)return;
 if(!window.__instT){window.__instT=Date.now();return}if(Date.now()-window.__instT<20000)return;installMenu(true)}catch(e){}},2000);
// ===== Neuer Besucher: Bier-Rudi, Fahrer von Klopa Bier =====
VIS.beer={n:'Bier-Rudi',c:'#3a5a2a',h:'#888',s:1.02};
EV_WHO.beer='beer';EV_WHO.beerfirst='beer';
PUNCHABLE.beer=1;
PUNCH_FX.beer=()=>{const n=Math.min(S.bp||0,6);S.bp=(S.bp||0)-n;return{say:'AUA! Du schlägst den Mann, der dir das Bier bringt?! Ich nehm mir einen Sixpack als Schmerzensgeld, du undankbares Stück Hefe!',fx:fx({police:1,bo:-30,xp:4})}};
const RUDI_HI=['Klopa Bier, der Rudi ist da! Hab gehört, hier wohnt einer, der mehr säuft als ich. Das wollt ich sehen.','Na, du Durststrecke auf zwei Beinen? Rudi von Klopa. Ich hab Kartoffel-Lager im Wagen und keinen Feierabend.','Rudi hier, dein Bierfahrer des Vertrauens. Vertrauen ist übertrieben. Bierfahrer stimmt.','Ich hab dich vom Wagen aus riechen können. Dachte mir: Der braucht Nachschub. Oder ’ne Dusche. Bier ist billiger.','Klopa Bier, Lieferung für den Herrn Sofa-Kartoffel! Ach so, das bist du. Passt.'];
const RUDI_BYE=['Prost, du Sack! Und spül die Dosen nicht aus, das ist Pfand-Betrug.','Wenn du das alles allein säufst, bist du mein Held. Und bald mein Pflegefall.','Bis nächste Woche! Ich bring dann auch Kopfschmerztabletten mit. Gegen Aufpreis.','Couchpotato für die Couchkartoffel. Ich bin ein Marketing-Genie.'];
EVENTS.push(
 {id:'beerfirst',prio:1,c:()=>!S.h.beerMet&&S.day>=2&&S.started,run:()=>{S.h.beerMet=1;visit('beer','Servus! Ich bin der Rudi, der neue Bierfahrer von Klopa Bier. Zum Einstand gibt’s zwei Sixpack Couchpotato, unser Kartoffel-Lager. Gratis! Nicht, weil ich dich mag. Sondern weil mein Chef sagt, Stammkunden fängt man jung. Bei dir ist es schon zu spät, aber egal.',[
   {t:'Danke, Rudi! Du Engel!',f:()=>{S.bp=(S.bp||0)+12;S.dsel='d';return{say:'Engel? Ich riech nach Diesel und Hopfen. Aber gern geschehen, du durstige Sau. Ab jetzt komm ich öfter vorbei!',fx:fx({nice:1,bo:-15,xp:4}),pose:2}}},
   {t:'Wo ist der Haken?',f:()=>{S.bp=(S.bp||0)+12;S.dsel='d';return{say:'Kein Haken! Nur deine Seele und deine Leber. Die Leber nehmen wir in Raten.',fx:fx({bo:-10,xp:3}),pose:0}}},
   {t:'Verpiss dich, Vertreter!',f:()=>{S.bp=(S.bp||0)+12;S.dsel='d';return{say:'Vertreter?! Ich bin BIERFAHRER, du Kartoffel! Ich stell dir die Dinger trotzdem hin, ich krieg Provision pro Kiste. Und jetzt fick dich.',fx:fx({bo:-5,xp:2}),pose:3}}}])}},
 {id:'beer',c:()=>!!S.h.beerMet,run:()=>visit('beer',pick(RUDI_HI),[
   {t:'Sixpack Couchpotato (2,50 €)',f:()=>{if(!canPay(2.5))return{say:'Nicht mal 2,50? Du bist so pleite, dass sogar dein Pfandbon ein Dispo hat.',pose:1};S.bp=(S.bp||0)+6;S.dsel='d';return{say:pick(RUDI_BYE),fx:fx({money:-2.5,xp:2}),pose:2}}},
   {t:'Zwei Sixpacks assibräu (7 €)',f:()=>{if(!canPay(7))return{say:'Pleite? Dann sauf halt Leitungswasser, du Kamel.',pose:1};return{say:'Zwölf Mal assibräu! Damit kommst du bis morgen früh. Vielleicht.',fx:fx({money:-7,beer:12,xp:3}),pose:2}}},
   {t:'Anschreiben, Rudi!',f:()=>{if(Math.random()<.35){S.bp=(S.bp||0)+6;S.h.rudiDebt=(S.h.rudiDebt||0)+2.5;return{say:'Na gut, einmal. Aber ich schreib’s mit Edding auf deine Tür.',fx:fx({bo:-5,xp:1}),pose:0}}return{say:'Anschreiben? Ich bin Bierfahrer, nicht die Caritas, du Schnorrer!',fx:fx({bo:-3}),pose:1}}},
   {t:'Kein Bedarf',f:()=>({say:pick(['Kein Bedarf?! Bist du krank? Soll ich den Notarzt rufen?','Dann trocknest du halt aus wie eine Rosine. Eine hässliche Rosine.','Du hast Bier im Kühlschrank? Dass ich nicht lache. Du hast nicht mal einen ordentlichen Kühlschrank.']),pose:3})}])}
);
GREET.beer=RUDI_HI;