// ================= MENUS =================
const M=$('modal');
var mainOpen=false;
function openModal(html,onBind){mainOpen=false;busyUI=true;M.innerHTML=fem(html);M.style.display='flex';M.scrollTop=0;onBind&&onBind();save()}
function closeModal(){M.style.display='none';busyUI=false;if(S.right==='phone'||S.right==='ctrl'){} }
function bindAll(map){for(const[sel,fn]of Object.entries(map))M.querySelectorAll(sel).forEach(el=>el.onclick=()=>{initAudio();snd('pop');fn(el)})}
const closeBtn='<button class="btn close" data-x>Zurück</button>';

function splashHtml(){const PAIR='<img src="sprites/splash_pair.webp" alt="" style="width:100%;max-height:40vh;object-fit:cover;object-position:center 30%;border-radius:14px;margin-bottom:-36px"><div class="menuT">Assi<br>Simulator</div>';
  const chosen=!!assiName();let xm=false;const sw=S.sex==='w'?'_w':'';try{xm=chosen&&!!xSeason()&&SP['splash_xmas'+sw]&&SP['splash_xmas'+sw].naturalWidth}catch(e){}
  if(xm)return'<img src="sprites/splash_xmas'+sw+'.webp" alt="Assi Simulator" style="width:100%;max-height:50vh;object-fit:contain;display:block;margin:0 auto 2px">';
  return PAIR}
function mainMenu(){const has=S.started;openModal(`${splashHtml()}<div class="menuS">Ziel? Gibt’s nicht. Wie bei dir.</div>${assiName()?'<div style="text-align:center;font:800 16px Nunito,sans-serif;color:#f2c14e;margin-top:4px">Assi: '+esc(assiName())+'</div>':''}<div style="text-align:center;font-size:11px;color:var(--dim);margin-top:2px">Version ${APPVER} · Freigegeben ab 16 Jahren</div>
 <div class="list">${UPD?'<button class="btn upd" data-a="upd">Update da! Jetzt aktualisieren (Version '+UPD+')</button>':''}${has?'<button class="btn pri" data-a="go">Weiterglotzen</button>':'<button class="btn pri" data-a="go">Spiel starten</button>'}
 ${has?'<button class="btn" data-a="new">Neues Spiel</button>':''}
 <button class="btn" data-a="rank">🏆 Rangliste</button><button class="btn" data-a="ach">Erfolge</button><button class="btn" data-a="home">Wohnung</button><button class="btn" data-a="how">So geht’s</button>
 <button class="btn" data-a="snd">Ton: ${soundOn?'an':'aus'}</button><button class="btn" data-a="flav">💬 Sprüche: ${S.flavor?'viele':'nur bei Ereignissen'}</button><button class="btn" data-a="code">💾 Spielstand sichern/laden</button><button class="btn" data-a="idea">Verbesserungsvorschlag</button><button class="btn sup" data-a="sup">🍺 Spendier dem Assi ein Bier</button>
 ${UPD?'':'<button class="btn" data-a="upd" id="updLow">Aktualisieren</button>'}</div><div style="text-align:center;font-size:12px;margin:10px 0 4px"><a href="/impressum.html" target="_blank" rel="noopener" style="color:var(--dim)">Impressum</a> · <a href="/impressum.html#datenschutz" target="_blank" rel="noopener" style="color:var(--dim)">Datenschutz</a></div>`,()=>{mainOpen=true;checkUpdate();bindAll({'[data-a]':el=>{const a=el.dataset.a;
  if(a==='go'){if(!assiName())return nameMenu(()=>{S.started=true;closeModal();showDay();(newsCheck()||rateCheck());stat('spiel-start');setTimeout(()=>startTut(),700)});S.started=true;closeModal();showDay();(newsCheck()||rateCheck());stat('spiel-start');setTimeout(()=>startTut(),700)}
  if(a==='new')confirmBox('Wirklich neu anfangen? Dein ganzes verkorkstes Leben ist dann weg.',()=>newGameWithName('Tag 1. Du sitzt auf dem Sofa. Für immer.'),mainMenu);
  if(a==='ach')achMenu(mainMenu);if(a==='home')homeMenu(mainMenu);if(a==='how')howMenu(mainMenu);if(a==='img')imgMenu(mainMenu);if(a==='upd')doUpdate();if(a==='rank')rankMenu(mainMenu);if(a==='idea')ideaMenu(mainMenu);if(a==='sup')supportMenu(mainMenu);if(a==='code')codeMenu(mainMenu);
  if(a==='flav'){S.flavor=!S.flavor;save();mainMenu()}
  if(a==='snd'){soundOn=!soundOn;try{localStorage.setItem('sofastory_snd',soundOn?'1':'0')}catch(e){}musicSet();mainMenu()}}})})}
function pauseMenu(){openModal(`<h2>Pause</h2><div class="list">
 <button class="btn pri" data-a="go">Weiterspielen</button><button class="btn" data-a="ach">Erfolge</button><button class="btn" data-a="home">Wohnung</button><button class="btn" data-a="diary">Tagebuch</button><button class="btn" data-a="how">So geht’s</button>
 <button class="btn" data-a="snd">Ton: ${soundOn?'an':'aus'}</button><button class="btn" data-a="flav">💬 Sprüche: ${S.flavor?'viele':'nur bei Ereignissen'}</button><button class="btn" data-a="sex">👫 Mann/Frau wechseln</button><button class="btn" data-a="quest">Aufgaben</button><button class="btn" data-a="idea">Verbesserungsvorschlag</button><button class="btn sup" data-a="sup">🍺 Spendier dem Assi ein Bier</button><button class="btn red" data-a="new">Neu starten</button><button class="btn" data-a="main">Hauptmenü</button></div><div style="text-align:center;font-size:12px;margin:10px 0 4px"><a href="/impressum.html" target="_blank" rel="noopener" style="color:var(--dim)">Impressum</a> · <a href="/impressum.html#datenschutz" target="_blank" rel="noopener" style="color:var(--dim)">Datenschutz</a></div>`,()=>bindAll({'[data-a]':el=>{const a=el.dataset.a;
  if(a==='sex')sexSwitchMenu();
  if(a==='quest')questMenu(pauseMenu);if(a==='idea')ideaMenu(pauseMenu);if(a==='sup')supportMenu(pauseMenu);if(a==='go')closeModal();if(a==='ach')achMenu(pauseMenu);if(a==='home')homeMenu(pauseMenu);if(a==='diary')diaryMenu(pauseMenu);if(a==='how')howMenu(pauseMenu);if(a==='img')imgMenu(pauseMenu);if(a==='main')mainMenu();
  if(a==='flav'){S.flavor=!S.flavor;save();pauseMenu()}
  if(a==='snd'){soundOn=!soundOn;try{localStorage.setItem('sofastory_snd',soundOn?'1':'0')}catch(e){}musicSet();pauseMenu()}
  if(a==='new')confirmBox('Wirklich alles löschen und neu anfangen?',()=>newGameWithName('Neues Spiel. Gleiches Sofa.'),pauseMenu)}}))}
function confirmBox(q,yes,no){openModal(`<h2>Sicher?</h2><p>${esc(q)}</p><div class="list"><button class="btn red" data-y>Ja, weg damit</button><button class="btn" data-n>Nein</button></div>`,()=>bindAll({'[data-y]':yes,'[data-n]':no}))}
function howMenu(back){openModal(`<h2>So geht’s</h2>
 <p><b>Fernbedienung</b> antippen, dann links/rechts wischen: Sender wechseln.</p><p><b>Sixpack</b> antippen: neue Flasche. <b>Flasche antippen</b>: Kronkorken ab. <b>Flasche gedrückt halten</b>: trinken. Ab 0,8 ‰ Flasche schnell <b>nach oben wischen</b>: gegen die Wand.</p>
 <p><b>Zigaretten</b> antippen, dann die Kippe in der rechten Hand gedrückt halten: 5 Züge.</p><p><b>Tisch</b> antippen: Gegenstand aus der Hand ablegen. Die rechte Hand hält immer nur eins.</p>
 <p><b>Leergut</b>: Jede leere Flasche bleibt auf dem Tisch stehen. Flasche antippen legt sie in den Korb, den Korb antippen räumt alle ein. Pfand gibt es im Shop nur für Flaschen im Korb.</p><p><b>Handy</b>: Jobs und Anrufe. <b>Katalog</b>: Möbel. <b>Kotze</b> 3× antippen zum Wegwischen. Möbel antippen zum Benutzen.</p>
 <p>Unten: 🥨 Snack, 🛒 Shop, 📖 Tagebuch, 🛏 Schlafen (19 bis 6 Uhr). 1 Spielstunde = 10 Sekunden.</p>
 <p>Durst, Hunger und Langeweile über 80 kosten Erfahrung. Promille: ab 1,1 lallst du, ab 1,9 wird dir schlecht, zweimal kotzen in kurzer Zeit gibt Filmriss.</p><div class="list"><button class="btn pri" data-tut="1">🎓 Tutorial nochmal ansehen</button></div>${closeBtn}`,()=>bindAll({'[data-x]':back,'[data-tut]':()=>{closeModal();S.started=true;setTimeout(()=>startTut(true),300)}}))}

// ---------- Shop ----------
const SHOP=[
 {n:'Chips & Co. (3 Stück)',p:3,d:'+3 Snacks, einer wird sofort gegessen',f:()=>{S.snacks+=2;return fx({hu:-30})}},
 {n:'Döner „Kebap-Bude Nr. 7“',p:4.5,d:'Hunger −55, Promille −0,2',f:()=>fx({hu:-55,prom:-.2})},
 {n:'Pommes rot-weiß „Frittenhölle“',p:3,d:'Hunger −35',f:()=>fx({hu:-35})},
 {n:'Tiefkühlpizza „Salami-Pappe“',p:2.5,d:'Hunger −45',f:()=>fx({hu:-45})},
 {n:'Sixpack',p:4,d:'+6 Bier',f:()=>fx({beer:6})},
 {n:'Schmuddelheft „Busen-Express“',p:6,d:'Gegen Langeweile. Bleibt auf dem Tisch liegen',f:()=>{if(S.mag){S.money+=6;return 'Du hast doch schon eins, du Sammler. Geld zurück.'}S.mag=true;return 'Liegt jetzt auf dem Tisch. Antippen, wenn dir langweilig ist.'}},
 {n:'Zigaretten „Gelbe Lunge“',p:5,d:'+20 Kippen',f:()=>{S.packClosed=true;return fx({cigs:20})}}];
const SHOP_CATS=[['🍺 Saufen',/Sixpack|Keilerkotze|Couchpotato|Glühkotze|Sekt/],['🍕 Fressen',/Chips|Döner|Pommes|Pizza|Fleischwurst|Ravioli|Mett|Fressen|Leberkäs|Currywurst|Fischstäbchen|Pudding|Kartoffelsalat/],['🚬 Kippen & Rauchen',/Zigaretten|Shisha|Kippen/],['🎰 Zocken',/Rubbellos|Lotto/],['🛍️ Sonstiges',/./]];
function shopRows(){const used=new Set();return SHOP_CATS.map(([h,re])=>{const rows=SHOP.map((it,i)=>[it,i]).filter(([it,i])=>!used.has(i)&&re.test(it.n)&&!((it.w&&!isW())||(it.c&&!it.c())));rows.forEach(([it,i])=>used.add(i));if(!rows.length)return'';
 return`<h4 style="margin:12px 0 4px;text-align:left">${h}</h4>`+rows.map(([it,i])=>`<div class="row${S.money<it.p?' off':''}"><div class="t"><b>${esc(it.n)}</b><span>${esc(it.d)}</span></div><button class="btn pri" data-b="${i}" ${S.money<it.p?'disabled':''}>${eur(it.p)}</button></div>`).join('')}).join('')}
function shopMenu(){const pf=S.basket;openModal(`<h2>Späti-Shop</h2><p>Kasse: <b>${eur(S.money)}</b> · Bier ${S.beer} · Snacks ${S.snacks} · Kippen ${S.cigs}</p><div class="list">
 ${shopRows()}
 <div class="row${pf?'':' off'}"><div class="t"><b>Pfand abgeben</b><span>${pf} Flaschen im Korb × 0,25 €${S.empties?' · '+S.empties+' stehen noch auf dem Tisch – erst in den Korb legen':''}</span></div><button class="btn pri" data-pf ${pf?'':'disabled'}>+${eur(pf*.25)}</button></div></div>${closeBtn}`,()=>bindAll({
  '[data-b]':el=>{const it=SHOP[+el.dataset.b];if(S.money<it.p)return;S.money-=it.p;const r=it.f();snd('cash');addXP(1);toast('Gekauft: '+it.n,r);shopMenu()},
  '[data-pf]':()=>{const n=S.basket;const m=n*.25;S.money+=m;S.st.pfandBottles+=n;S.st.pfandMoney+=m;S.basket=0;S.pfandStock=0;snd('cash');toast('Pfand: +'+eur(m),'Die Kassiererin hält die Luft an.');checkAch();shopMenu()},
  '[data-x]':closeModal}))}
// ---------- Catalog ----------
const CAT=[
 {k:'stash',n:'Geheimversteck „Hohles Buch“',p:12,d:'Geld im Regal verstecken – Strafen und Kevin kommen nicht ran'},
 {k:'stereo',n:'Stereoanlage „Nachbarschreck 3000“',p:25,d:'Antippen: aus / leise / LAUT. Laut killt Langeweile – und den Hausfrieden'},
 {k:'plant',n:'Zimmerpflanze „Grünzeug“',p:15,d:'Chaos sinkt doppelt so schnell'},
 {k:'lamp',n:'Stehlampe „Verhörzimmer“',p:18,d:'Kein Stromausfall, an/aus'},
 {k:'neon',n:'Neon-Wandlampe „Love Noodles“',p:25,d:'+10 % Erfahrung'},
 {k:'fridge',n:'Mini-Kühlschrank „Eiszeit 46“',p:35,d:'Kaltes Bier, Durst steigt langsamer'},
 {k:'massage',n:'Massagesessel „Relax-O-Mat 3000“',p:60,d:'Langeweile steigt langsamer, Massage'},
 {k:'vcr',n:'Videorekorder „Retro-Max“',p:90,d:'Videothek',u:()=>S.lvl>=8,ul:'ab Level 8'},
 {k:'tv43',n:'Flachbild „Plattmacher 43“',p:150,d:'Ersetzt den Röhrenfernseher',u:()=>S.h.niceDeeds>=10||S.lvl>=15,ul:()=>{const n=S.h.niceDeeds||0;return`noch ${Math.max(0,10-n)} freundliche Taten (${n}/10) oder Level 15 (du: Level ${S.lvl})`}},
 {k:'tv55',n:'Flachbild „Glotzmax 55“',p:500,d:'Ersetzt jeden Fernseher',u:()=>S.h.crimesOk>=10,ul:()=>{const n=S.h.crimesOk||0;return`noch ${Math.max(0,10-n)} erfolgreiche Straftaten (${n}/10)`}}];
function openCatalog(){openModal(`<h2>Möbel-Katalog</h2><p>Kasse: <b>${eur(S.money)}</b></p><div class="list">
 ${CAT.map((it,i)=>{const own=S.furn[it.k],lock=it.u&&!it.u();return`<div class="row${own||lock?' off':''}"><div class="t"><b>${esc(it.n)}</b><span>${esc(it.d)}${lock?' · gesperrt: '+(typeof it.ul==='function'?it.ul():it.ul):''}</span></div>${own?'<span class="ok">✓</span>':`<button class="btn pri" data-b="${i}" ${lock||S.money<it.p?'disabled':''}>${eur(it.p)}</button>`}</div>`}).join('')}
 <div class="row off"><div class="t"><b>Lavalampe</b><span>Geschenk ab Level 20</span></div>${S.furn.lava?'<span class="ok">✓</span>':''}</div>
 <div class="row off"><div class="t"><b>Goldener Fernsehsessel</b><span>Geschenk ab Level 50</span></div>${S.furn.gold?'<span class="ok">✓</span>':''}</div></div>${closeBtn}`,()=>bindAll({
  '[data-b]':el=>{const it=CAT[+el.dataset.b];if(S.money<it.p)return;S.money-=it.p;S.furn[it.k]=true;if(it.k==='lamp')S.lampOn=true;snd('cash');addXP(5);layout();if(it.k==='stash'&&!S.stashGuide){closeModal();setTimeout(guideStash,400);return}toast('Geliefert: '+it.n,'Der Paketbote hat gelacht.');openCatalog()},'[data-x]':closeModal}))}
// ---------- Phone & Jobs ----------
const JOBS=[
 {k:'pfand',n:'Pfandflaschen sammeln',d:2,r:()=>R(2,4),risk:0,legal:1},
 {k:'zeitung',n:'Zeitungen austragen',d:3,r:()=>R(4.5,5.5),risk:0,legal:1,c:()=>S.hour>=3&&S.hour<10,cl:'nur 3 bis 10 Uhr'},
 {k:'floh',n:'Flohmarkt',d:2,r:()=>R(3.2,6),risk:0,legal:1,c:()=>S.chaos>=15,cl:'erst ab Chaos 15',ex:()=>fx({chaos:-6})},
 {k:'plasma',n:'Plasma spenden',d:2,r:()=>6,risk:0,legal:1,c:()=>S.prom<.05,cl:'nur nüchtern',ex:()=>{S.plasmaUntil=S.tot+240;return'Bier knallt jetzt 1,5×'}},
 {k:'schwarz',n:'Schwarzarbeit',d:3,r:()=>R(16,22),risk:.15,fine:20},
 {k:'klau',n:'Supermarkt-Klau',d:1,r:()=>0,risk:.25,fine:10,c:()=>S.tot>S.h.banUntil,cl:'Hausverbot',ex:()=>fx({beer:6,snacks:2})},
 {k:'rad',n:'Fahrrad klauen',d:2,r:()=>R(30,42),risk:.3,fine:40},
 {k:'sozial',n:'Sozialstunden ableisten',d:3,r:()=>0,risk:0,legal:1,lbl:'kein Geld · Polizei −2',c:()=>S.h.police>0,cl:'Polizei kennt dich nicht',ex:()=>{S.h.police=Math.max(0,S.h.police-2);addXP(6);return'Polizei −2 · XP +6'}},
 {k:'bribe',n:'Dorfsheriff schmieren',d:1,r:()=>0,risk:0,lbl:'25 € · Polizei −3 (riskant)',c:()=>S.h.police>0&&S.money>=25,cl:'kein Geld oder keine Akte'},
 {k:'kabel',n:'Kupferkabel',d:4,r:()=>R(80,120),risk:.4,fine:60,c:()=>S.hour>=21||S.hour<5,cl:'nur 21 bis 5 Uhr'}];
function jobRisk(j){if(!j.risk)return 0;return Math.min(.95,j.risk+.04*S.h.police+(S.prom>=.8?.15:0)+(S.h.kowNo>=3?.05:0))}
function openPhone(){if(CALL){busyUI=false;return answerCall()}
  openModal(`<h2>Handy</h2><p>${eur(S.money)} · ${hourStr()} Uhr · Polizei-Interesse ${S.h.police}</p><div class="list"><button class="btn pri" data-tinda style="background:#ff5a6e;color:#fff">🔥 Fuggi öffnen</button></div>${contactsHtml()}<h4>Jobs</h4><div class="list">
  ${JOBS.map((j,i)=>{const cd=(S.jobCd[j.k]||0)>S.tot,bad=j.c&&!j.c();const rk=jobRisk(j);return`<div class="row${cd||bad?' off':''}"><div class="t"><b>${j.n}</b><span>${j.d} Std. · ${j.lbl?j.lbl:j.k==='klau'?'Sixpack + 2 Snacks':j.k==='plasma'?'6,00 €':eur(j.k==='pfand'?2:j.k==='zeitung'?4.5:j.k==='floh'?3.2:j.k==='schwarz'?16:j.k==='rad'?30:80)+' +'}${rk?' · Risiko '+Math.round(rk*100)+' % / '+eur(j.fine):''}${bad?' · '+j.cl:''}${cd?' · Abkühlzeit':''}</span></div><button class="btn pri" data-j="${i}" ${cd||bad?'disabled':''}>Los</button></div>`}).join('')}</div>${closeBtn}`,()=>bindAll({'[data-tinda]':()=>tindaOpen(),'[data-j]':el=>doJob(JOBS[+el.dataset.j]),'[data-call]':el=>callContact(CONTACTS[+el.dataset.call]),'[data-x]':()=>{closeModal()}}))}
function doJob(j){closeModal();S.right='empty';stopFilm(true);for(let i=0;i<j.d*10;i++)advance(1);S.jobCd[j.k]=S.tot+j.d*20+40;
  if(j.k==='bribe'){S.money-=25;if(Math.random()<.3){S.h.police+=2;S.h.caught++;snd('fail');toast('Der Beamte nimmt das Geld – und dich gleich mit aufs Revier. Bestechung, du Vollpfosten!','−25,00 € · Polizei +2',4500)}else{S.h.police=Math.max(0,S.h.police-3);snd('cash');addXP(5);toast(pick(['Ein Kasten Bier und ein Fuffi unterm Tisch – deine Akte ist plötzlich verschwunden.','Der Wachtmeister zwinkert. Deine Akte hat jetzt Kaffeeflecken. Unlesbar.','Geld weg, Akte dünner. So funktioniert Deutschland.']),'−25,00 € · Polizei −3 · XP +5',4500)}checkAch();showDay();return}
  const rk=jobRisk(j);if(j.risk)S.h.crimes++;
  if(j.risk&&Math.random()<rk){S.h.caught++;const f=Math.min(S.money,j.fine);S.money-=f;S.h.police+=2;if(j.k==='klau')S.h.banUntil=S.tot+480;snd('fail');toast('ERWISCHT bei: '+j.n+'. Du Amateur.','Strafe −'+eur(f)+' · Polizei +2',4000);checkAch();showDay();return}
  const m=Math.round(j.r()*100)/100;let extra=j.ex?j.ex():'';if(j.legal)S.h.legal++;else S.h.crimesOk++;if(j.risk)S.h.police+=1;
  S.money+=m;snd('cash');addXP(j.risk?6:4);toast(j.n+' erledigt.',(m?'Geld +'+eur(m):'')+(extra?' · '+extra:'')+(j.risk?' · Polizei +1':''),3500);checkAch();showDay()}
// ---------- Diary ----------
const DIARY=['Tag 1: Herr Brandt hat einen Zettel an meine Tür geklebt. „RUHE!“ In Großbuchstaben. Mit Ausrufezeichen. Ich hab ihn eingerahmt.','Tag 2: Kevin war bei „Hartz & Herzlich“ als Statist. Er hat einen Becher geworfen. Er sagt, das war seine Idee.','Tag 3: Der Pizzabote kennt mein Gesicht. Er hat gewinkt. Ich hab zurückgewinkt. Wir sind jetzt quasi Familie.','Tag 4: Frau Kowalski hat mir zugezwinkert. Oder sie hat was im Auge. Ich hoffe auf das Auge.','Tag 5: Die Pflanze vom Vormieter lebt noch. Sie ist zäher als ich.','Tag 6: Ich hab versucht, mich zu bewerben. Dann lief Schnitzel-Duell.','Tag 7: Uwe hat mir erklärt, wie Pfand funktioniert. Er hat Tränen in den Augen gehabt. Ich auch. Wegen des Geruchs.','Tag 8: Ich hab gezählt: Das Sofa hat drei Dellen. Alle von mir. Das ist mein Lebenswerk.'];
function diaryMenu(back){S.diaryNew=false;openModal(`<h2>Tagebuch</h2>${S.diary?DIARY.slice(0,S.diary).map(t=>`<p>${esc(t)}</p>`).reverse().join(''):'<p>Noch leer. Jeden Morgen um 6 kommt ein Eintrag dazu.</p>'}${closeBtn}`,()=>bindAll({'[data-x]':back||closeModal}))}
// ---------- Achievements ----------
const ACH=[
 ['beer1','Erstes Feierabendbier','Eine Flasche getrunken',()=>S.st.beers>=1],['wall','Wandschmuck','10 Flaschen geworfen',()=>S.st.throws>=10],['ash','Aschenbecher-Architekt','100 Kippen',()=>S.butts>=100],['puke','Kotzbrocken','Einmal gekotzt',()=>S.st.puke>=1],['riss','Filmriss','Einen Filmriss gehabt',()=>S.st.filmriss>=1],['clean','Putzteufel wider Willen','10 Pfützen gewischt',()=>S.st.clean>=10],
 ['pfand1000','Pfandflaschen-Millionär','1.000 Flaschen abgegeben',()=>S.st.pfandBottles>=1000],['pfand10','Pfandfinder','10 € Pfand kassiert',()=>S.st.pfandMoney>=10],['kap','Kleinkapitalist','50 € auf einmal',()=>S.money>=50],
 ['glotz','Dauerglotzer','48 Stunden Fernsehen',()=>S.st.tvH>=48],['zapp','Zapp-Meister','100 Sender in 5 Minuten',()=>S.st.zaps.length>=100],['schnitzel','Schnitzel-Fan','Schnitzel-Duell ganz geguckt',()=>S.st.schnitzel>=1],['video','Videothekar','3 Filme geguckt',()=>S.st.films>=3],
 ['nschreck','Nachbarschreck','Nachbar-Ärger 5',()=>S.h.neighbor>=5],['nichtda','Ich bin nicht da','20× ignoriert',()=>S.h.ignored>=20],['liefer','Lieferdienst-Stammkunde','5 Pizzen',()=>S.h.pizza>=5],['nett','Netter Typ','10 freundliche Taten',()=>S.h.niceDeeds>=10],['beleid','Beleidigungskünstler','10 Beleidigungen',()=>S.h.insults>=10],['tel','Telefonterror','10 Anrufe angenommen',()=>S.h.calls>=10],
 ['ehrlich','Ehrliche Haut','10 legale Jobs',()=>S.h.legal>=10],['krimi','Kleinkrimineller','5 Straftaten',()=>S.h.crimes>=5],['stamm','Stammgast bei der Polizei','3× erwischt',()=>S.h.caught>=3],
 ['l50','Sofa-Verwachsen','Level 50',()=>S.lvl>=50],['woche','Eine Woche Sofa','Tag 8 erreicht',()=>S.day>=8],['task','Beschäftigungstherapie','10 Suff-Aufgaben',()=>S.st.tasks>=10],['zock','Zocker ohne Zukunft','5 Konsolenspiele',()=>S.st.games>=5]];
function checkAch(){for(const[k,n,,c]of ACH)if(!S.ach[k]&&c()){S.ach[k]=S.day;snd('lvl');S.lastToastDelay=2400;setTimeout(()=>toast('Erfolg: '+n,'',2600),900)}}
function achMenu(back){const got=Object.keys(S.ach).length;openModal(`<h2>Erfolge ${got}/${ACH.length}</h2><div class="list">${ACH.map(([k,n,d])=>`<div class="ach${S.ach[k]?' got':''}"><div class="ic">${S.ach[k]?'★':'?'}</div><div><b>${esc(n)}</b><br><span class="lab">${esc(d)}${S.ach[k]?' · Tag '+S.ach[k]:''}</span></div></div>`).join('')}</div>${closeBtn}`,()=>bindAll({'[data-x]':back}))}
function homeMenu(back){const F=[['plant','Zimmerpflanze'],['lamp','Stehlampe'],['neon','Neon-Wandlampe'],['fridge','Mini-Kühlschrank'],['massage','Massagesessel'],['vcr','Videorekorder'],['console','Spielkonsole'],['tv43','Plattmacher 43'],['tv55','Glotzmax 55'],['lava','Lavalampe'],['gold','Goldener Sessel']];
  openModal(`<h2>Wohnung</h2><p>Tag ${S.day} · Level ${S.lvl} · Schimmel ${S.mold}/3 · Chaos ${Math.round(S.chaos)} · Leergut ${S.empties} auf dem Tisch, ${S.basket} im Korb · Kippen im Ascher ${S.butts}</p><h4>Möbel</h4><div class="grid">${F.map(([k,n])=>`<div class="row${S.furn[k]?'':' off'}"><div class="t"><b>${n}</b><span>${S.furn[k]?'vorhanden':'fehlt'}</span></div></div>`).join('')}</div>
  <h4>Bestwerte Konsole</h4><p>Flaschen-Flug ${S.best.flight} · Assi-Pong ${S.best.pong} · Bierfänger ${S.best.catch}</p>${closeBtn}`,()=>bindAll({'[data-x]':back}))}
// ---------- Sprite loader ----------
function imgMenu(back){openModal(`<h2>Bilder laden</h2><p>Lade ein fertiges Sammelbild hoch. Es wird nach dem Raster zerschnitten, der weiße Hintergrund wird durchsichtig, und die Platzhalter im Spiel werden ersetzt. Die Bilder bleiben in diesem Browser gespeichert.</p><div class="list">
 ${SHEETS.map((s,i)=>{const have=s.k.filter(k=>SP[k]).length;return`<div class="sheet"><div class="t"><b>${s.n==='G'?'Grundbild':'Sammelbild '+s.n} – ${esc(s.name)}</b><br><span>${s.c} × ${s.r} Felder · ${have?'<span class="ok">'+have+'/'+s.k.length+' geladen</span>':'Platzhalter'}</span></div><label class="btn pri" style="display:grid;place-items:center">Datei<input type="file" accept="image/*" data-s="${i}" hidden></label></div>`}).join('')}
 </div><button class="btn red" data-clr style="margin-top:10px">Alle Bilder entfernen</button>${closeBtn}`,()=>{
  M.querySelectorAll('input[type=file]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;const sh=SHEETS[+inp.dataset.s];const url=URL.createObjectURL(f);const im=new Image();im.onload=()=>{const n=cutSheet(sh,im);URL.revokeObjectURL(url);toast(n+' Bilder ausgeschnitten','Sammelbild '+sh.n);imgMenu(back)};im.onerror=()=>toast('Das Bild ließ sich nicht öffnen.');im.src=url});
  bindAll({'[data-x]':back,'[data-clr]':()=>confirmBox('Alle geladenen Bilder entfernen und Platzhalter zeigen?',()=>{for(const k in SP)delete SP[k];dbClear();imgMenu(back)},()=>imgMenu(back))})})}
// ---------- Admin ----------
let adminTaps=0,adminT=0;
let ADM_TAB='werte';
const ADM={
 werte:{n:'📊 Werte',f:[['money','Geld €',10],['lvl','Level',1],['xp','XP',10],['prom','Promille ‰',.5],['th','Durst',10],['hu','Hunger',10],['bo','Langeweile',10],['chaos','Chaos',10],['dirt','Dreck',10]],
  q:[['+100 €',()=>{S.money+=100}],['+1 Level',()=>{S.lvl++;levelUp()}],['Bedürfnisse auf 0',()=>{S.th=S.hu=S.bo=0}],['Nüchtern',()=>{S.prom=0;S.hang=0}],['Sturzbesoffen',()=>{S.prom=3}],['Bude sauber',()=>{S.dirt=0;S.chaos=0;S.puddles=[];S.stains=[];S.splats=[]}]]},
 vorrat:{n:'🍺 Vorrat',f:[['beer','Bier',6],['bp','Couchpotato',6],['kk','Keilerkotze',6],['gk','Glühkotze',6],['snacks','Snacks',5],['cigs','Kippen',10],['empties','Leergut',5],['basket','Pfandkorb',5],['butts','Kippen im Ascher',5],['petfood','Tierfutter',10]],
  q:[['Alles voll',()=>{S.beer=24;S.bp=12;S.kk=12;S.gk=12;S.snacks=10;S.cigs=40}],['Kühlschrank voll',()=>{if(typeof FOOD!=='undefined')for(const k in FOOD)foodAdd(k,3)}],['Leergut weg',()=>{S.empties=0;S.basket=0;S.pfandStock=0}],['Ascher leer',()=>{S.butts=0;S.ash=0}]]},
 zeit:{n:'⏰ Zeit',f:[['hour','Uhrzeit',1],['day','Tag',1]],
  q:[['Morgens 8 Uhr',()=>{S.hour=8}],['Abends 20 Uhr',()=>{S.hour=20}],['Nachts 23 Uhr',()=>{S.hour=23}],['Nächster Tag',()=>{S.day++;S.hour=8}]],
  x:()=>`<div class="row"><div class="t"><b>Datum testen</b><span>z. B. 2026-12-24, lädt neu</span></div><input type="date" id="admD" style="width:150px"></div><button class="btn" data-adx="datum">Mit Datum neu laden</button><button class="btn" data-adx="heute">Echtes Datum</button>`},
 aerger:{n:'🚨 Ärger',h:[['police','Polizei'],['neighbor','Nachbar sauer'],['nice','Nachbar nett'],['jc','Jobcenter'],['inkasso','Inkasso'],['lf','Vermieter'],['kowNo','Kowalski abgewiesen']],
  q:[['Alles auf 0',()=>{for(const k of['police','neighbor','jc','inkasso','lf','kowNo'])S.h[k]=0}],['Hausverbot Kneipe weg',()=>{if(S.kn){S.kn.ban=-1;S.kn.deckel=0}}]]},
 frei:{n:'🔓 Freischalten',
  q:[['Alle Möbel',()=>{['plant','lamp','neon','fridge','massage','vcr','console','tv43','lava','gold','stash','stereo'].forEach(k=>S.furn[k]=true)}],['Alle Tapeten & Poster',()=>{const b=B();b.walls=Object.keys(WALLS).map(Number).filter(Boolean);b.posters=Object.keys(POSTERS).map(Number)}],['Dartscheibe',()=>{const b=B();b.dart=1;b.dartEx=1}],['Alle Haustiere',()=>{if(!S.pets)S.pets={};for(const k in PETS)if(!S.pets[k])S.pets[k]={fed:S.day,pose:0,poseT:0};S.petfood=(S.petfood||0)+10}],['Haustiere weg',()=>{S.pets={}}]]},
 action:{n:'⚡ Auslösen',
  q:[['Zufallsereignis',()=>{evTimer=0},1],['Kneipe',()=>{kneipeGo()},1],['Rubbellos',()=>{scratchGame()},1],['Lotto-Ziehung jetzt',()=>{if(S.lotto){S.lotto.day=S.day-1;S.hour=20}else toast('Erst Lottoschein kaufen')},1],['Neue Tagesaufgaben',()=>{newQuests()}],['Dart spielen',()=>{dartGame()},1],['Spielstand-Code',()=>{codeMenu(adminMenu)},2]]}};
function adminMenu(){const T=ADM[ADM_TAB];const v=k=>{const x=S[k]||0;return k==='money'||k==='prom'?Math.round(x*100)/100:k==='hour'?Math.round(x*10)/10:Math.round(x)};
 const tabs=Object.keys(ADM).map(k=>`<button class="btn${k===ADM_TAB?' pri':''}" data-adt="${k}" style="flex:1 1 30%;min-width:0;padding:8px 4px;font-size:13px">${ADM[k].n}</button>`).join('');
 const fld=(T.f||[]).map(([k,n,st])=>`<div class="row"><div class="t"><b>${n}</b></div><button class="btn" data-ads="${k}:-${st}" style="width:38px;padding:6px 0">−</button><input type="number" step="any" data-k="${k}" value="${v(k)}" style="width:76px;text-align:center"><button class="btn" data-ads="${k}:${st}" style="width:38px;padding:6px 0">+</button></div>`).join('')
  +(T.h||[]).map(([k,n])=>`<div class="row"><div class="t"><b>${n}</b></div><button class="btn" data-adh="${k}:-1" style="width:38px;padding:6px 0">−</button><input type="number" data-h="${k}" value="${S.h[k]||0}" style="width:76px;text-align:center"><button class="btn" data-adh="${k}:1" style="width:38px;padding:6px 0">+</button></div>`).join('');
 const qk=(T.q||[]).map(([n],i)=>`<button class="btn" data-adq="${i}" style="flex:1 1 45%;min-width:0;font-size:13px">${n}</button>`).join('');
 openModal(`<h2>🛠️ Cheat-Menü</h2><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${tabs}</div>
 <p style="font-size:12px;color:var(--dim);margin:0 0 6px">Geld ${eur(S.money)} · Level ${S.lvl} · ${S.prom.toFixed(2)} ‰ · Tag ${S.day}, ${Math.floor(S.hour)} Uhr</p>
 ${qk?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${qk}</div>`:''}<div class="list">${fld}${T.x?T.x():''}</div><button class="btn pri close" data-adok>Fertig</button>`,()=>{
  const upd=()=>{clampAll();if(S.lvl<1)S.lvl=1;S.lvl=Math.round(S.lvl);S.hour=((S.hour%24)+24)%24;S.day=Math.max(1,Math.round(S.day));layout()};
  M.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>{const x=parseFloat(i.value);if(!isNaN(x))S[i.dataset.k]=x;upd();adminMenu()});
  M.querySelectorAll('[data-h]').forEach(i=>i.onchange=()=>{const x=parseFloat(i.value);if(!isNaN(x))S.h[i.dataset.h]=x;adminMenu()});
  bindAll({'[data-adt]':el=>{ADM_TAB=el.dataset.adt;adminMenu()},
  '[data-ads]':el=>{const[k,d]=el.dataset.ads.split(':');S[k]=Math.round(((S[k]||0)+parseFloat(d))*100)/100;if(S[k]<0&&k!=='money')S[k]=0;upd();adminMenu()},
  '[data-adh]':el=>{const[k,d]=el.dataset.adh.split(':');S.h[k]=Math.max(0,(S.h[k]||0)+parseFloat(d));adminMenu()},
  '[data-adq]':el=>{const q=T.q[+el.dataset.adq];if(q[2])closeModal();try{q[1]()}catch(e){toast('Geht gerade nicht',String(e.message||e))}upd();if(q[2]===1)return;if(q[2]!==2){toast('Erledigt: '+q[0]);adminMenu()}},
  '[data-adx]':el=>{const u=new URL(location.href);if(el.dataset.adx==='datum'){const d=document.getElementById('admD').value;if(!d)return toast('Erst Datum wählen');u.searchParams.set('datum',d)}else u.searchParams.delete('datum');save();location.replace(u.toString())},
  '[data-adok]':()=>{upd();save();closeModal()}})})}
// ---------- Video ----------
function stopFilm(silent){if(tvState.film===null)return;tvState.film=null;if(!silent)toast('Film gestoppt.')}
function openVideo(){if(S.lvl<8){toast('Videothek erst ab Level 8. Streng dich an. Also nicht.');return}
  openModal(`<h2>Videothek</h2><p>Leihe plus 2 € Kaution, höchstens 2 Kassetten, Rückgabe nach 2 Tagen. Ausgeliehen: ${S.vhs.length}/2</p><div class="list">
 ${FILMS.map((f,i)=>{const own=S.vhs.find(v=>v.id===i);return`<div class="row"><div class="t"><b>${esc(f.t)}</b><span>${own?'ausgeliehen, Rückgabe bis Tag '+own.due:eur(f.p)+' + 2 € Kaution'}</span></div>${own?`<button class="btn pri" data-play="${i}">Abspielen</button><button class="btn" data-ret="${i}">Zurück</button>`:`<button class="btn pri" data-rent="${i}" ${S.vhs.length>=2||S.money<f.p+2?'disabled':''}>Leihen</button>`}</div>`}).join('')}</div>${closeBtn}`,()=>bindAll({
  '[data-rent]':el=>{const i=+el.dataset.rent,f=FILMS[i];S.money-=f.p+2;S.vhs.push({id:i,due:S.day+2});snd('cash');openVideo()},
  '[data-ret]':el=>{const i=+el.dataset.ret;const v=S.vhs.find(v=>v.id===i);S.vhs=S.vhs.filter(x=>x!==v);S.money+=2;toast('Zurückgegeben, Kaution +2 €');openVideo()},
  '[data-play]':el=>{tvState.film=+el.dataset.play;tvState.filmStart=S.tot;tvState.filmRT=performance.now()/1000;S.tvOn=true;closeModal();toast('Film läuft: '+FILMS[tvState.film].t,'Zappen oder Wischen beendet ihn')},'[data-x]':closeModal}))}

// ---------- Update-Knopf ----------
let UPD=null;
async function checkUpdate(){try{const r=await fetch('./index.html?u='+Date.now(),{cache:'no-store'});if(!r.ok)return;const tx=await r.text();const m=tx.match(/const APPVER=(\d+)/);
  if(m&&+m[1]>APPVER){const neu=UPD!==+m[1];UPD=+m[1];if(mainOpen&&document.getElementById('updLow'))mainMenu();
    const bm=document.getElementById('bMenu');if(bm)bm.classList.add('updDot');if(neu&&!mainOpen)toast('Neues Update da (Version '+UPD+')','Im Menü auf „Aktualisieren“ tippen',4000)}}catch(e){}}
async function doUpdate(){const b=document.querySelector('[data-a="upd"]');if(b)b.textContent='Wird aktualisiert …';
  try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('sofa-story-')).map(k=>caches.delete(k)))}
    if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.update().catch(()=>{})))}}catch(e){}
  save();location.replace(location.pathname+'?v='+Date.now())}
setTimeout(checkUpdate,8000);setInterval(checkUpdate,5*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()});
// ---------- Verbesserungsvorschlag ----------
function codeMenu(back){save();const code=encSave(dumpLS());
  openModal(`<div class="sugg"><h2>💾 Spielstand sichern/laden</h2><p>Dein Code enthält deinen ganzen Assi. Kopier ihn dir irgendwohin (Notizen, WhatsApp an dich selbst). Auf einem anderen Handy oder einer anderen Adresse fügst du ihn unten wieder ein.</p>
  <textarea id="codeOut" readonly style="height:70px">${code}</textarea><div class="list"><button class="btn pri" data-c="copy">Code kopieren</button></div>
  <p style="margin-top:14px">Code von woanders laden:</p><textarea id="codeIn" placeholder="Code hier einfügen …" style="height:70px"></textarea>
  <div class="list"><button class="btn" data-c="load">Code laden</button><button class="btn" data-c="back">Zurück</button></div></div>`,()=>bindAll({'[data-c]':el=>{const a=el.dataset.c;
   if(a==='copy'){const t=document.getElementById('codeOut');t.select();try{navigator.clipboard.writeText(code).then(()=>toast('Code kopiert','Gut aufheben!',2000),()=>{document.execCommand('copy');toast('Code kopiert','Gut aufheben!',2000)})}catch(e){document.execCommand('copy')}}
   if(a==='load'){const v=document.getElementById('codeIn').value;let o=null;try{o=decSave(v)}catch(e){}
     if(!o||!o[SAVE]){snd('bad');toast('Code kaputt','Ganz kopiert? Nochmal versuchen.',2500);return}
     confirmBox('Diesen Spielstand laden? Dein jetziger Assi hier wird überschrieben.',()=>{if(applySave(o,true)){NOSAVE=true;location.reload()}else{snd('bad');toast('Ging nicht','Speicher voll oder gesperrt.',2500)}},()=>codeMenu(back))}
   if(a==='back')back()}}))}
function supportMenu(back){openModal(`<h2>🍺 Spendier dem Assi ein Bier</h2><p>Das Spiel ist kostenlos und bleibt es auch. Keine nervige Werbung, keine Abzocke.</p><p>Wenn du trotzdem was in die Kasse werfen willst, damit es weitergeht: Jeder Euro hilft – für neue Bilder, Töne, Besucher und die eigene Domain.</p><p style="font-size:12px;color:var(--dim)">Freiwillig. Du bekommst dafür nichts im Spiel – in der Rangliste sind alle gleich. Bezahlt wird sicher über PayPal, das Spiel sieht davon nichts.</p>
  <div class="list"><button class="btn pri" data-s="pay">Mit PayPal unterstützen</button><button class="btn" data-s="back">Zurück</button></div>`,()=>bindAll({'[data-s]':el=>{const a=el.dataset.s;if(a==='pay'){window.open(PAYPAL,'_blank','noopener');snd('cash')}if(a==='back')back()}}))}
function ideaMenu(back){let draft='';try{draft=localStorage.getItem('sofastory_idea')||''}catch(e){}
  openModal(`<div class="sugg"><h2>Verbesserungsvorschlag</h2><p>Was soll besser, lustiger oder fieser werden? Fehler gefunden? Schreib’s rein.</p><textarea id="ideaTx" placeholder="Zum Beispiel: Der Pizzabote soll öfter kommen …">${esc(draft)}</textarea>
  <div class="list"><button class="btn pri" data-i="send">Abschicken</button><button class="btn" data-i="copy">Text kopieren</button><button class="btn" data-i="back">Zurück</button></div>
  <p style="font-size:12px;color:var(--dim)">„Abschicken“ öffnet dein E-Mail-Programm mit fertigem Text an den Entwickler. Dort nur noch auf „Senden“ tippen.</p></div>`,()=>{
  const tx=document.getElementById('ideaTx');tx.addEventListener('input',()=>{try{localStorage.setItem('sofastory_idea',tx.value)}catch(e){}});
  bindAll({'[data-i]':el=>{const a=el.dataset.i,v=tx.value.trim();
    if(a==='back')return back?back():closeModal();
    if(!v){toast('Erst was reinschreiben, du Schreibfaulpelz.');snd('bad');return}
    const info='\n\n---\nVersion '+APPVER+' · Level '+S.lvl+' · Tag '+S.day+' · '+navigator.userAgent;
    if(a==='copy'){try{navigator.clipboard.writeText(v+info);toast('Kopiert. Jetzt einfach irgendwo einfügen.')}catch(e){toast('Kopieren ging nicht. Markier den Text von Hand.')}return}
    if(a==='send'){const title='Vorschlag: '+v.split('\n')[0].slice(0,60);const url='mailto:'+IDEA_MAIL+'?subject='+encodeURIComponent('Assi Simulator – '+title)+'&body='+encodeURIComponent(v+info);
      location.href=url;try{localStorage.removeItem('sofastory_idea')}catch(e){}toast('Danke! Jetzt in der E-Mail noch auf „Senden“ tippen.','Kein E-Mail-Programm? Text kopieren und an '+IDEA_MAIL+' schicken.',5000);(back?back:closeModal)()}}})})}

// ---------- Gefällt dir das Spiel? (höchstens alle paar Tage, nie beim ersten Start) ----------
const SHARE_URL='https://assi-simulator.de';
function rateGet(){try{return JSON.parse(localStorage.getItem('sofastory_rate'))||{}}catch(e){return {}}}
function rateSet(o){try{localStorage.setItem('sofastory_rate',JSON.stringify(o))}catch(e){}}
function rateLater(days){const o=rateGet();o.next=Date.now()+days*864e5;rateSet(o)}
function rateDone(){const o=rateGet();o.done=1;rateSet(o)}
let rateAsked=false;
function rateCheck(){if(rateAsked)return;rateAsked=true;const o=rateGet();o.n=(o.n||0)+1;rateSet(o);
  if(o.done||o.n<2||Date.now()<(o.next||0))return;
  const tryShow=()=>{if(busyUI){setTimeout(tryShow,4000);return}rateMenu()};setTimeout(tryShow,6000)}
function rateMenu(){snd('ring');openModal(`<div class="sugg" style="text-align:center"><h2>🛋️ Ey, du Sofakartoffel!</h2>
  <p>Mal ehrlich: Gefällt dir der Scheiß hier eigentlich?</p>
  <div class="list"><button class="btn pri" data-r="yes">Geil, ja! 🍺</button><button class="btn" data-r="meh">Geht so</button><button class="btn" data-r="no">Nö, Müll</button></div>
  <p style="margin-top:10px"><span data-r="later" style="color:var(--dim);font-size:13px;text-decoration:underline;cursor:pointer">Lass mich in Ruhe, ich sauf grad</span></p></div>`,()=>bindAll({'[data-r]':(el,e)=>{const a=el.dataset.r;
   if(a==='yes')return rateShareMenu();
   if(a==='meh'||a==='no'){rateLater(5);openModal(`<div class="sugg" style="text-align:center"><h2>${a==='no'?'🙄 Na toll, ein Kritiker.':'😒 „Geht so“, ja?'}</h2>
     <p>${a==='no'?'Selber Müll, du Lappen. Aber gut – sag halt, was dir nicht passt, dann wird’s besser.':'Du bist auch nur „geht so“, du Meckerfritze. Sag halt, was besser werden soll.'}</p>
     <div class="list"><button class="btn pri" data-q="idea">Meckern 📝</button><button class="btn" data-q="x">Ach, vergiss es</button></div></div>`,()=>bindAll({'[data-q]':el2=>{if(el2.dataset.q==='idea')ideaMenu(closeModal);else{closeModal();toast('Typisch. Erst motzen, dann nix sagen.')}}}));return}
   if(a==='later'){rateLater(3);closeModal();toast('Jaja, sauf weiter, du Penner. 🍺')}}}))}
const SOCIAL={insta:'https://www.instagram.com/assi_simulator/',tiktok:'https://www.tiktok.com/@assi_simulator'};
const SHARE_TXT='Ich hock im Assi Simulator auf dem Sofa und sauf mich durch den Tag 🛋️🍺 Kannst du besser? Gratis, direkt im Browser:';
function rateShareMenu(){openModal(`<div class="sugg" style="text-align:center"><h2>😏 Wusst ich’s doch!</h2>
  <p>Hast ja sonst eh nix zu tun. Dann beweg mal deinen faulen Arsch und erzähl’s weiter – kostet dich nix außer zwei Sekunden deiner verschwendeten Lebenszeit.</p>
  <p style="font-size:13px;color:var(--dim)">Als Dankeschön gibt’s für deinen Assi ein Freibier. 🍺</p>
  <h4 style="margin:12px 0 6px">📤 Teilen</h4>
  <div class="list"><button class="btn pri" data-s="share">Teilen (WhatsApp, Insta, TikTok …)</button>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn" data-s="wa">WhatsApp</button><button class="btn" data-s="copy">Link kopieren</button></div></div>
  <h4 style="margin:14px 0 6px">💬 Kommentieren</h4>
  <div class="list"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn" data-s="insta">Instagram</button><button class="btn" data-s="tiktok">TikTok</button></div>
   <button class="btn" data-s="cmt">Per E-Mail</button></div>
  <div class="list" style="margin-top:12px"><button class="btn" data-s="later">${(rateGet().done)?'Fertig':'Später, mein Bier wird warm'}</button></div></div>`,()=>bindAll({'[data-s]':async el=>{const a=el.dataset.s;
   if(a==='later'){if(!rateGet().done)rateLater(3);closeModal();toast(rateGet().done?'Ehrenmann. Jetzt weiterglotzen.':'Faule Sau. Ich frag dich später nochmal.');return}
   if(a==='cmt')return rateCommentMenu();
   if(a==='insta'||a==='tiktok'){window.open(SOCIAL[a],'_blank','noopener');toast(a==='insta'?'Ab zu Insta. Schreib unter einen Post was Nettes. Oder was Ehrliches.':'Ab zu TikTok. Hau einen Kommentar unter ein Video, du Influencer.','',4000);return rateThanks(true)}
   if(a==='wa'){window.open('https://wa.me/?text='+encodeURIComponent(SHARE_TXT+' '+SHARE_URL),'_blank','noopener');return rateThanks(true)}
   if(a==='copy'){try{await navigator.clipboard.writeText(SHARE_TXT+' '+SHARE_URL);toast('Link kopiert!','Jetzt in Insta-Story, TikTok oder sonstwo einfügen.',3500);return rateThanks(true)}catch(e){toast('Kopieren ging nicht','Schick einfach assi-simulator.de rum.',3500);return}}
   if(a==='share'){let ok=false;
     try{if(navigator.share){await navigator.share({title:'Assi Simulator',text:SHARE_TXT,url:SHARE_URL});ok=true}}catch(e){if(e&&e.name==='AbortError'){toast('Abgebrochen? Feigling.');return}}
     if(!ok){try{await navigator.clipboard.writeText(SHARE_TXT+' '+SHARE_URL);ok=true;toast('Link kopiert!','Jetzt irgendwo einfügen, du Werbefigur.',3500)}catch(e){toast('Teilen ging nicht','Schick einfach assi-simulator.de rum.',3500);return}}
     rateThanks(true)}}}))}
function rateCommentMenu(){openModal(`<div class="sugg"><h2>💬 Na los, schleim mal rum</h2><p>Was gefällt dir am Assi Simulator? Ein Satz reicht, du Schreibfaulpelz.</p>
  <textarea id="cmtTx" placeholder="Zum Beispiel: Bestes Spiel seit Bier erfunden wurde …"></textarea>
  <div class="list"><button class="btn pri" data-c="send">Abschicken</button><button class="btn" data-c="back">Zurück</button></div>
  <p style="font-size:12px;color:var(--dim)">Öffnet dein E-Mail-Programm mit fertigem Text. Dort nur noch auf „Senden“ tippen.</p></div>`,()=>bindAll({'[data-c]':el=>{const a=el.dataset.c;
   if(a==='back')return rateShareMenu();const v=document.getElementById('cmtTx').value.trim();
   if(!v){snd('bad');toast('Leer abschicken? Echt jetzt?');return}
   location.href='mailto:'+IDEA_MAIL+'?subject='+encodeURIComponent('Assi Simulator – Kommentar')+'&body='+encodeURIComponent(v+'\n\n---\nVersion '+APPVER+' · Level '+S.lvl+' · Tag '+S.day);
   rateThanks()}}))}
function rateThanks(stay){stat('geteilt-oder-kommentiert');const first=!rateGet().beer;rateDone();const o=rateGet();o.beer=1;rateSet(o);if(first){fx({beer:1});snd('cash');setTimeout(()=>toast('Ehrenmann! 🍺','Freibier für deinen Assi.',3500),stay?3800:0)}if(stay)rateShareMenu();else closeModal()}

// ---------- Tagesaufgaben (XP verdienen) ----------
const QUESTS=[
 {k:'beer',n:'Trink {n} Bier',r:[3,6],g:()=>S.st.beers,xp:4},
 {k:'cig',n:'Rauch {n} {Kippe|Kippen}',r:[3,6],g:()=>S.butts,xp:3},
 {k:'clean',n:'Putz {n} {Sauerei|Sauereien} weg',r:[2,4],g:()=>S.st.clean||0,xp:6},
 {k:'pfand',n:'Bring {n} {Pfandflasche|Pfandflaschen} weg',r:[4,9],g:()=>S.st.pfandBottles,xp:3},
 {k:'tasks',n:'Erledige {n} {Suff-Aufgabe|Suff-Aufgaben}',r:[1,2],g:()=>S.st.tasks,xp:12},
 {k:'film',n:'Guck {n} Film zu Ende',r:[1,1],g:()=>S.st.films,xp:15,ok:()=>!!S.furn.vcr},
 {k:'job',n:'Mach {n} {ehrlichen Job|ehrliche Jobs}',r:[1,2],g:()=>S.h.legal,xp:12},
 {k:'game',n:'Spiel {n} {Konsolen-Spiel|Konsolen-Spiele}',r:[1,3],g:()=>S.st.games,xp:8,ok:()=>!!S.furn.console},
 {k:'throw',n:'Wirf {n} {Flasche|Flaschen} an die Wand',r:[2,4],g:()=>S.st.throws,xp:4},
 {k:'tv',n:'Glotz {n} {Stunde|Stunden} Fernsehen',r:[2,4],g:()=>Math.floor(S.st.tvH),xp:5}];
function qn(Q,n){return Q.n.replace('{n}',n).replace(/\{([^|}]*)\|([^}]*)\}/g,(m,s,pl)=>n===1?s:pl)}
function newQuests(){const prev=S.quests?S.quests.list.map(q=>q.k):[];const pool=QUESTS.filter(q=>!prev.includes(q.k)&&(!q.ok||q.ok())).sort(()=>Math.random()-.5).slice(0,3);S.quests={set:((S.quests&&S.quests.set)||0)+1,list:pool.map(q=>{const n=RI(q.r[0],q.r[1]);return{k:q.k,n,base:q.g(),xp:Math.round(10+n*q.xp),money:Math.round(RI(2,6)),done:false}})}}
function questTick(){if(!S.started||busyUI)return;if(!S.quests||!S.quests.list){newQuests()}
  for(let i=0;i<S.quests.list.length;i++){const q=S.quests.list[i],Q=QUESTS.find(x=>x.k===q.k);if(!q.done&&Q&&Q.ok&&!Q.ok()){const used=S.quests.list.map(x=>x.k);const alt=QUESTS.filter(x=>!used.includes(x.k)&&(!x.ok||x.ok())).sort(()=>Math.random()-.5)[0];if(alt){const n=RI(alt.r[0],alt.r[1]);S.quests.list[i]={k:alt.k,n,base:alt.g(),xp:Math.round(10+n*alt.xp),money:RI(2,6),done:false}}}}
  for(const q of S.quests.list){if(q.done)continue;const Q=QUESTS.find(x=>x.k===q.k);if(Q&&Q.g()-q.base>=q.n){q.done=true;addXP(q.xp);S.money+=q.money;snd('lvl');toast('Tagesaufgabe geschafft: '+qn(Q,q.n),'XP +'+q.xp+' · Geld +'+eur(q.money),4000)}}
  const all=S.quests.list.every(q=>q.done);if(all&&!S.quests.bonus){S.quests.bonus=true;addXP(40);S.money+=10;toast('Alle drei Aufgaben erledigt! Fast schon produktiv.','Bonus: XP +40 · Geld +10,00 € · 3 neue Aufgaben warten',4500);setTimeout(()=>{newQuests();snd('pop');toast('3 neue Aufgaben','Tippe oben auf 🎯',3500)},5000)}}
function questMenu(back){if(!S.quests||!S.quests.list)newQuests();
  openModal(`<h2>Aufgaben</h2><p>Drei Aufgaben. Jede bringt XP und ein bisschen Geld. Sind alle drei erledigt, gibt’s einen Bonus und drei neue.</p><div class="list">${S.quests.list.map(q=>{const Q=QUESTS.find(x=>x.k===q.k),pr=Math.min(q.n,Math.max(0,Q.g()-q.base));return`<div class="row${q.done?' off':''}"><div class="t"><b>${q.done?'✔ ':''}${esc(qn(Q,q.n))}</b><span>${pr} / ${q.n} · XP +${q.xp} · ${eur(q.money)}</span></div></div>`}).join('')}</div>${S.quests.bonus?'<p><b>Bonus kassiert.</b></p>':''}<div class="list"><button class="btn" data-q="back">Zurück</button></div>`,()=>bindAll({'[data-q]':()=>back?back():closeModal()}))}
setInterval(()=>{try{questTick()}catch(e){}},1500);

// ---------- Name des Assis (bleibt fest, für das spätere Ranking) ----------
function assiName(){let n=S&&S.name;if(!n){try{n=localStorage.getItem('sofastory_name')||''}catch(e){}if(n&&S)S.name=n}return n||''}
function newGameWithName(msg){stat('neues-spiel');const old=assiName();S=fresh();S.name='';try{localStorage.removeItem('sofastory_name')}catch(e){}layout();nameMenu(()=>{S.started=true;layout();save();closeModal();setTimeout(()=>toast(msg),3200)},old)}
function nameMenu(then,prefill){openModal(`<div class="sugg"><img src="sprites/splash_pair.webp" alt="" style="width:100%;max-height:26vh;object-fit:cover;object-position:center 25%;border-radius:14px;margin-bottom:6px"><h2>Wer bist du?</h2><div class="list" style="display:flex;gap:8px;flex-direction:row"><button class="btn" data-sx="m" style="flex:1">🧔 Mann</button><button class="btn" data-sx="w" style="flex:1">👩 Frau</button></div><h2 style="margin-top:14px">Wie heißt dein Assi?</h2><p>Name und Mann/Frau bleiben für dieses Spiel. Erst bei einem neuen Spiel kannst du sie wieder ändern.</p>
  <input id="nameIn" maxlength="20" autocomplete="off" placeholder="z. B. Kalle Kotzbrocken" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #6a5546;background:#1d1510;color:#f4e9dc;font:800 18px Nunito,sans-serif">
  <p id="nameErr" style="color:#e66;font-size:13px;min-height:16px"></p><div class="list"><button class="btn pri" data-n="ok">Los geht’s</button><button class="btn" data-n="rnd">Zufallsname</button></div></div>`,()=>{
  const inp=document.getElementById('nameIn');if(prefill)inp.value=prefill;setTimeout(()=>{try{inp.focus()}catch(e){}},200);
  const RN=['Kalle Kotzbrocken','Dieter Dosenbier','Ronny Ranzig','Uwe Unterhemd','Heinz Hartgeld','Manni Mundgeruch','Bodo Bierbauch','Kevin Kippenkönig','Olaf Ochsenfrosch','Siggi Sofapilz','Jürgen Jogginghose','Horst Hackedicht'];
  const sxBtns=[...document.querySelectorAll('[data-sx]')];const sxShow=()=>sxBtns.forEach(b=>b.classList.toggle('pri',b.dataset.sx===(S.sex==='w'?'w':'m')));if(S.sex!=='w')S.sex='m';sxShow();
  sxBtns.forEach(b=>b.onclick=()=>{S.sex=b.dataset.sx;snd('pop');sxShow();layout();if(RN.includes(inp.value)||RN_W.includes(inp.value))inp.value=pick(S.sex==='w'?RN_W:RN);inp.placeholder=S.sex==='w'?'z. B. Chantal Chipstüte':'z. B. Kalle Kotzbrocken'});
  bindAll({'[data-n]':el=>{if(el.dataset.n==='rnd'){inp.value=pick(S.sex==='w'?RN_W:RN);return}
    const v=inp.value.replace(/\s+/g,' ').trim();const err=document.getElementById('nameErr');
    if(v.length<2){err.textContent='Mindestens 2 Zeichen, du Analphabet.';snd('bad');return}
    if(!/^[A-Za-zÄÖÜäöüß0-9 ._\-]+$/.test(v)){err.textContent='Nur Buchstaben, Zahlen, Leerzeichen, Punkt, Strich.';snd('bad');return}
    S.name=v;try{localStorage.setItem('sofastory_name',v)}catch(e){}save();setTimeout(()=>rankSend(true),1500);snd('lvl');toast('Willkommen, '+v+'. Das Sofa wartet.','',3000);then&&then()}})})}