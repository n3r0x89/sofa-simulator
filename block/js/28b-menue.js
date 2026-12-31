/* ===== Hauptmenü, Einstellungen, Statistik, Zurück-Taste des Handys ===== */
const PFEIL='<svg viewBox="0 0 24 24" width="24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const laeuft=()=>G&&!G.fertig;
/* Vorne steht die zuletzt gewählte Figur, daneben zwei Kumpel */
function vMenue(){if(!LEUTE[M.wahl])M.wahl='guenther';const k=['chantale','guenther','ruediger'].filter(x=>x!==M.wahl),d=laeuft()&&G.sp.find(p=>p.du);
 return`<div class="hm"><div class="hb"><h1>Assi-<br>Block</h1><p>Kauf Buden. Kassier Miete. Null Moral.</p><div class="hf">${im('p_'+k[0])}${im('p_'+k[1])}${im('p_'+M.wahl,'vo')}</div></div>
<div class="ht">${laeuft()?`<button class="btn g" data-a="weiter" data-i="">Weiterspielen<small>Runde ${G.r}${G.max?' von '+G.max:''} · ${d?eu(d.geld):G.sp.length+' Spieler'}</small></button>`:''}<button class="btn g ${laeuft()?'d':''}" data-a="start" data-i="">Neues Spiel</button>${onGeht()?`<button class="btn g d" data-a="online" data-i="">Online mit Freunden</button>`:''}
<div class="op" style="--n:2"><button class="btn d" data-a="macken" data-i="">Macken ${freie().length}/${Object.keys(MACKEN).length}</button><button class="btn d" data-a="hilfe" data-i="">So geht’s</button><button class="btn d" data-a="stat" data-i="">Statistik</button><button class="btn d" data-a="opt" data-i="">Optionen</button></div>
${EB?`<button class="btn d" data-a="heim" data-i="">Zurück an den Tresen</button>`:`<a class="asl" href="https://assi-simulator.de" target="_blank" rel="noopener">${im('assi_sim')}<span><b>Inspiriert durch den Assi Simulator</b>assi-simulator.de</span></a>`}</div></div>`}
const schalter=(a,k,t,s)=>`<button data-a="${a}" data-i="${k}" role="switch" aria-checked="${!!M[k]}"><span><b>${t}</b><small>${s}</small></span><i></i></button>`;
Object.assign(A,{haupt(){if(ON)onZu(1);sheet='';scr='menu'},
 opt(){fenster(`<h2 style="font-size:26px">Optionen</h2><div class="ex">${schalter('optS','ton','Ton','Würfel, Geld und Gerülpse')}${schalter('optS','musik','Musik','Gute Laune trotz Mietschulden')}${schalter('optS','tut','Tutorial','Moni erklärt dir alles beim Spielen')}</div><div class="op" style="--n:1"><button class="btn" data-a="zu" data-i="">Fertig</button><button class="btn d" data-a="weg" data-i="">Alles zurücksetzen</button></div><p style="margin-top:12px;font-size:14px;text-align:center"><a style="color:inherit" href="https://assi-simulator.de/impressum.html" target="_blank" rel="noopener">Impressum und Datenschutz</a></p>`)},
 optS(k){A.schalt(k);tonAn();A.opt()},
 weg(){fenster(`<h2 style="font-size:26px">Alles zurücksetzen?</h2><p style="margin-top:8px">Dein laufendes Spiel, deine Statistik und deine Macken sind dann weg. Endgültig.</p><div class="op" style="--n:2"><button class="btn d" data-a="opt" data-i="">Lieber nicht</button><button class="btn r" data-a="wegJa" data-i="">Alles weg</button></div>`)},
 wegJa(){G=null;merk();M.sp=M.sieg=M.best=0;M.intro=0;M.tipp={};M.z={};M.mk='';sheet=''},
 macken(){fenster(mackenBlatt())},
 stat(){fenster(`<h2 style="font-size:26px">Statistik</h2><div class="kv" style="font-size:17px"><span>Partien gespielt</span><b>${M.sp}</b><span>Gegen Computer gewonnen</span><b>${M.sieg}</b><span>Größtes Vermögen</span><b>${M.best?eu(M.best):'–'}</b></div>${M.sp?'':'<p style="margin-top:10px">Noch nix gerissen. Wird Zeit.</p>'}<div class="op" style="--n:1"><button class="btn" data-a="zu" data-i="">Zurück</button></div>`)}});
/* Zurück-Taste oder Wischgeste am Handy: Fenster zu, im Spiel Pause, sonst Hauptmenü. Erst im Hauptmenü verlässt sie das Spiel */
const wache=()=>{try{if((scr!=='menu'||sheet)&&!(history.state&&history.state.ab))history.pushState({ab:1},'')}catch(e){}};
addEventListener('popstate',()=>{if(/data-a="zu"/.test(sheet))A.zu();else if(scr==='brett')A.menue();else if(scr!=='menu')A.haupt();zeig();wache()});
/* App im Hintergrund: Ton aus */
document.addEventListener('visibilitychange',()=>{try{if(ac)document.hidden?ac.suspend():ac.resume();musik_()}catch(e){}});
A.heim=()=>melde('heim');
