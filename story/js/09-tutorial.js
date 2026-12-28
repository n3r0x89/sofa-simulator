// ================= TUTORIAL beim ersten Start =================
const TUT_KEY='sofastory_tut';
function tutDone(){try{return localStorage.getItem(TUT_KEY)==='1'}catch(e){return true}}
function tutSetDone(){try{localStorage.setItem(TUT_KEY,'1')}catch(e){}}
function cvRect(b){if(!b)return null;const r=cv.getBoundingClientRect(),sc=r.width/W;return{x:r.left+b.x*sc,y:r.top+b.y*sc,w:b.w*sc,h:b.h*sc}}
function elRects(ids){return ids.map(id=>elRect([id])).filter(Boolean)}
function elRect(ids){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ok=false;for(const id of ids){const e=document.getElementById(id);if(!e||!e.offsetParent)continue;const r=e.getBoundingClientRect();if(!r.width)continue;ok=true;x0=Math.min(x0,r.left);y0=Math.min(y0,r.top);x1=Math.max(x1,r.right);y1=Math.max(y1,r.bottom)}return ok?{x:x0,y:y0,w:x1-x0,h:y1-y0}:null}
const TUT=[
 {t:()=>'🛋️ Willkommen in deiner Bude, '+esc(assiName()||'du Penner')+'!',d:'Ziel? Gibt’s nicht. Du sitzt auf dem Sofa, säufst, glotzt und versuchst, nicht völlig zu verwahrlosen. Ich zeig dir kurz, wie der Laden läuft.'},
 {t:'Deine Werte',d:'Durst, Hunger, Langeweile: Je voller der Balken, desto mieser geht’s dir. Über 80 kostet’s Erfahrung. Also runter damit.',r:()=>elRect(['nTh','nHu','nBo'])},
 {t:'🍺 Das Sixpack',d:'Antippen = Flasche in die Hand. Flasche antippen = Kronkorken ab. Flasche gedrückt halten = saufen. Hilft gegen Durst, aber pass auf die Promille auf.',r:()=>cvRect(L.crate)},
 {t:'📺 Die Fernbedienung',d:'Antippen, dann links oder rechts wischen zum Zappen. Glotzen hilft gegen Langeweile.',r:()=>cvRect(L.remote)},
 {t:'🚬 Die Kippen',d:'Schachtel antippen, dann die Kippe in der Hand gedrückt halten. Die Asche gehört in den Ascher. Meistens.',r:()=>cvRect(L.cigpack)},
 {t:'📱 Das Handy',d:'Jobs gegen Kohle, Leute anrufen (Kevin, Pizza, Tattoo-Toni …) und die Rangliste. Ohne Handy bist du nix.',r:()=>cvRect(L.phone)},
 {t:'📕 Der Katalog',d:'Möbel und Kram für deine Bude. Kostet Kohle, macht aber was her. Fast.',r:()=>cvRect(L.catalog)},
 {t:'🧺 Leergut und Korb',d:'Leere Flaschen bleiben auf dem Tisch stehen. Antippen = ab in den Korb. Volle Körbe gibt’s im Shop gegen Pfand.',r:()=>cvRect(L.basket)},
 {t:'Die Ecken',d:'🥨 Essen, 🚿 Duschen, 🛒 Shop, 🛏 Schlafen (abends bis morgens). Duschen solltest du ab und zu. Wirklich.',r:()=>elRects(['bSnack','bWash','bShop','bSleep'])},
 {t:'Oben rechts',d:'🎯 Aufgaben für Erfahrung, 😈 Streiche gegen andere Spieler aus der Rangliste, ☰ Menü mit Rangliste, Spielstand und Einstellungen.',r:()=>elRects(['bQuest','bPrank','bMenu'])},
 {t:'Und sonst so',d:'Es klingeln Besucher, Fliegen nerven, die Taube kackt dir auf den Tisch, und irgendwer kotzt immer. Dreck antippen = wegwischen. Mehr musst du nicht wissen. Viel Spaß beim Verwahrlosen!'}];
let tutEl=null,tutI=0,TCUR=TUT,TEND=null;
function startTut(force){if(!force&&tutDone())return;if(!force&&(S.lvl>1||S.day>1)){tutSetDone();return}runGuide(TUT,()=>{tutSetDone();stat('tutorial-'+(tutI>=TUT.length?'fertig':'abgebrochen-'+(tutI+1)))})}
function runGuide(steps,onEnd){TCUR=steps;TEND=onEnd;
  if(tutEl)tutEl.remove();tutI=0;busyUI=true;tutEl=document.createElement('div');tutEl.id='tut';
  tutEl.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:auto';
  tutEl.innerHTML='<canvas id="tutCv" style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none"></canvas><div id="tutCard" style="position:fixed;left:12px;right:12px;background:#2a1f18;border:2px solid #f2c14e;border-radius:16px;padding:14px 14px 12px;color:#f6e8cf;box-shadow:0 8px 30px #000a"><h3 id="tutT" style="margin:0 0 6px;font:22px/1.1 \'Assi Schild\',sans-serif;color:#f2c14e"></h3><p id="tutD" style="margin:0 0 12px;font-size:15px;line-height:1.4"></p><div style="display:flex;gap:8px"><button class="btn" id="tutSkip" style="flex:1">Überspringen</button><button class="btn pri" id="tutNext" style="flex:1.4">Weiter</button></div></div>';
  document.body.appendChild(tutEl);
  tutEl.querySelector('#tutNext').onclick=()=>{initAudio();snd('pop');tutI++;if(tutI>=TCUR.length)return endTut();tutShow()};
  tutEl.querySelector('#tutSkip').onclick=()=>{snd('pop');endTut()};
  tutShow()}
function tutShow(){const s=TCUR[tutI],card=tutEl.querySelector('#tutCard'),c=tutEl.querySelector('#tutCv');
  tutEl.querySelector('#tutT').innerHTML=typeof s.t==='function'?s.t():s.t;tutEl.querySelector('#tutD').textContent=s.d;
  tutEl.querySelector('#tutNext').textContent=tutI===TCUR.length-1?(TCUR===TUT?'Los geht’s! 🍺':'Alles klar'):'Weiter ('+(tutI+1)+'/'+TCUR.length+')';
  tutEl.querySelector('#tutSkip').style.display=tutI===TCUR.length-1?'none':'';
  let rs=s.r?s.r():null;if(rs&&!Array.isArray(rs))rs=[rs];rs=(rs||[]).filter(Boolean);
  const vw=window.innerWidth,vh=window.innerHeight,dpr=window.devicePixelRatio||1;c.width=vw*dpr;c.height=vh*dpr;const g=c.getContext('2d');g.scale(dpr,dpr);
  g.fillStyle='rgba(10,6,4,.78)';g.fillRect(0,0,vw,vh);const p=8;
  for(const r of rs){g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.roundRect?g.roundRect(r.x-p,r.y-p,r.w+p*2,r.h+p*2,14):g.rect(r.x-p,r.y-p,r.w+p*2,r.h+p*2);g.fill();g.restore();
    g.strokeStyle='#f2c14e';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(r.x-p,r.y-p,r.w+p*2,r.h+p*2,14):g.rect(r.x-p,r.y-p,r.w+p*2,r.h+p*2);g.stroke()}
  if(rs.length){const top=Math.min(...rs.map(r=>r.y)),bot=Math.max(...rs.map(r=>r.y+r.h)),mid=(top+bot)/2;
    if(rs.length>2&&bot-top>vh*.4){card.style.bottom='auto';card.style.top=Math.max(90,vh*.32)+'px'}
    else if(mid>vh*.5){card.style.top='auto';card.style.bottom=Math.max(12,vh-(top-p)+12)+'px'}else{card.style.bottom='auto';card.style.top=Math.min(vh-220,bot+p+12)+'px'}}
  else{card.style.bottom='auto';card.style.top=Math.max(80,vh*.3)+'px'}}
function endTut(){if(tutEl){tutEl.remove();tutEl=null}busyUI=false;try{TEND&&TEND()}catch(e){}TEND=null}

// Einmalige Erklärung nach dem Kauf des Geheimverstecks
function guideStash(){if(S.stashGuide)return;S.stashGuide=1;save();
  runGuide([
   {t:'📕 Dein Geheimversteck',d:'Das hohle Buch steht jetzt oben links im Regal: „Kapital“ von Karl Marx, innen ausgehöhlt. Antippen öffnet es – wir machen’s gleich mal auf.',r:()=>stashR()},
   {t:'Was bringt’s?',d:'Steck Geld rein, bevor Gerichtsvollzieher, Bullen oder Kevin es dir abknöpfen. Hier finden die nix. Pro Tag gehen höchstens '+eur(STASH_DAY)+' rein, insgesamt '+eur(STASH_MAX)+'. Rausholen geht jederzeit.',r:()=>stashR()}],()=>{stat('versteck-erklaert');setTimeout(()=>{try{stashMenu()}catch(e){}},250)})}
function stashR(){const r=cvRect(L.stash);if(!r)return null;const e=10;return{x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}}