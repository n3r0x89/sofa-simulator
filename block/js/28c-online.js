/* ===== Online mit Freunden: Räume mit Code =====
   Jedes Handy rechnet dieselbe Partie mit derselben Zufallsfolge. Über den Server laufen nur die Entscheidungen, eine nach der anderen.
   Wer rausfliegt, holt sie nach und ist wieder drin. Solange spielt der Computer für ihn */
const ONV=5,ON_API=location.hostname==='localhost'?location.origin+'/block':'https://assi-rangliste.wtgames89.workers.dev/block',ON_ZEIT=90,AUTO=-2;
let ON=null,onCode='',onMeld='',onBusy=0;/* ON: {c Raumcode, ver, st, cfg, sp, ich, log, i nächste Entscheidung} */
const onGeht=()=>/(^|\.)assi-simulator\.de$|^localhost$/.test(location.hostname),onSauber=n=>String(n||'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,12);
const ON_FEHLER={'not found':'Der Online-Server ist noch nicht eingeschaltet.',raum:'Den Raum gibt’s nicht (mehr). Code nochmal prüfen.',figur:'Die Figur hat schon jemand. Nimm eine andere.',platz:'Der Raum ist voll.',laeuft:'Da läuft schon eine Partie ohne dich.',name:'Du brauchst einen Namen.',allein:'Allein macht’s keinen Spaß. Warte auf einen Freund.',voll:'Gerade sind zu viele Räume offen. Versuch’s später.',chef:'Das darf nur, wer den Raum aufgemacht hat.',fremd:'Du bist nicht mehr in diesem Raum.',netz:'Keine Verbindung zum Server. Hast du Internet?',alt:'Ihr habt verschiedene Fassungen vom Spiel. Ladet alle die Seite neu.'};
const onKey=()=>{if(!M.ok||M.ok.length<20){M.ok=[...crypto.getRandomValues(new Uint8Array(18))].map(x=>(x%36).toString(36)).join('')+Date.now().toString(36);save()}return M.ok};
async function onPost(o,ms=12000){const a=new AbortController(),t=setTimeout(()=>a.abort(),ms);try{const r=await fetch(ON_API,{method:'POST',body:JSON.stringify({k:onKey(),...o}),signal:a.signal});return await r.json()}catch(e){return{ok:false,e:'netz'}}finally{clearTimeout(t)}}
/* ----- Verbindung halten ----- */
async function onHolen(o){let f=0;while(ON===o){const r=await onPost({a:'holen',c:o.c,i:o.log.length,ver:o.ver},25000);if(ON!==o)return;
  if(!r.ok){if(['raum','fremd'].includes(r.e)&&!(o.st==='spiel'&&G.fertig)){onMeld=ON_FEHLER[r.e];M.raum='';onZu();scr='online';zeig();return}o.netz=++f;onUhr();await warte(Math.min(8000,700*f));continue}
  f=o.netz=0;onNeu(r);await warte(60)}}
/* Antwort vom Server einarbeiten */
function onNeu(r){const o=ON;if(!o||r.c!==o.c)return;
 if(r.ver!==o.ver){if(r.ver<o.ver||(r.z.length&&r.z[0][0]))return;Object.assign(o,{ver:r.ver,st:r.st,cfg:r.cfg,sp:r.sp,ich:r.ich,log:[],i:0,schief:0});onLog(r.z);
  if(r.st==='spiel')onStart();else{lauf++;SIM=false;ZUF=Math.random;warten=null;offen='';if(scr!=='online')scr='raum';sheet='';onUhr();zeig()}return}
 const w=JSON.stringify(o.sp)!==JSON.stringify(r.sp);o.sp=r.sp;onLog(r.z);if(w&&scr==='raum')zeig()}
function onLog(z){const o=ON;let n=0;for(const[i,nr,v]of z)if(i===o.log.length){o.log.push({nr,v:v&&v.v,h:v&&v.h});n=1}if(!n||o.st!=='spiel')return;
 /* Jemand hat schon entschieden, oder wir hängen hinterher: offene Fenster schließen */
 const hinten=o.log.length-o.i>3;if(warten&&(o.frag?o.log[o.i]:hinten)){if(hinten)SIM=true;const r=warten;warten=null;sheet=offen='';r(-1)}}
/* ----- Entscheidungen ----- */
const onSumme=()=>G.sp.reduce((a,p)=>(a*31+p.geld*7+p.pos*3+p.bier)>>>0,(ON.zu()^Object.keys(G.bes).length)>>>0);
async function onSende(o,i,v){const h=onSumme();for(let n=0;ON===o&&!o.log[i]&&o.st==='spiel';n++){const r=await onPost({a:'zug',c:o.c,i,ver:o.ver,v:{v,h}});if(ON!==o)return;if(r.ok&&r.ver===o.ver)onNeu(r);if(!o.log[i])await warte(Math.min(5000,400*(n+1)))}}
async function entscheide(p,zeigen,fern){const o=ON,l=lauf,i=o.i;
 if(!o.log[i]){if(SIM){SIM=false;B3.ok&&B3.reset();zeig()}o.wer=p;o.seit=Date.now();
  if(p.du){o.frag=1;let v;try{v=await zeigen()}finally{o.frag=0}if(l!==lauf||ON!==o)throw'ende';if(!o.log[i]){pan={...pan,o:[]};zeig();onSende(o,i,v)}}else fern();
  while(!o.log[i]){await warte(60);if(l!==lauf||ON!==o)throw'ende';
   /* Ist einer weg oder pennt, entscheidet nach einer Weile der Computer */
   const s=(Date.now()-o.seit)/1000,q=o.sp.find(x=>x.nr===p.nr);if(!p.du&&!o.netz&&s>(q&&q.weg?1.2:ON_ZEIT)&&!(o.auto>Date.now())){o.auto=Date.now()+4000;onPost({a:'zug',c:o.c,i,ver:o.ver,v:{v:AUTO}}).then(r=>{if(ON===o&&r.ok&&r.ver===o.ver)onNeu(r)})}}
  o.wer=null;onUhr()}
 const e=o.log[i],echt=e.nr===p.nr&&e.v!==AUTO;
 if(echt&&e.h!==onSumme()&&!p.du){if(!o.schief){o.schief=1;console.warn('Assi-Block: Stand weicht ab, rechne neu');setTimeout(()=>{if(ON===o&&l===lauf)onStart()},0);await new Promise(()=>{})}else if(o.schief===1){o.schief=2;onUhr()}}
 o.i++;const v=SIM;SIM=o.log.length-o.i>3;if(v&&!SIM){B3.ok&&B3.reset();zeig()}return echt?e.v:AUTO}
const onDenkt=(p,t,mehr={})=>{pan={bild:p.id,titel:p.n+(p.id===G.sp[G.dran].id?' ist dran':' ist gefragt'),text:t||(((ON.sp.find(x=>x.nr===p.nr)||{}).weg)?'ist gerade weg, der Computer spielt':'überlegt …'),o:[],...mehr};zeig();pan.neu=0};
async function onFrage(p,bild,titel,text,o,mehr){let v=await entscheide(p,()=>frageZeig(p,bild,titel,text,o,mehr),()=>{if(mehr.karte&&mehr.karte!=='st'){pan={bild,titel,text,o:[],...mehr};neuTon(mehr,bild);zeig();pan.neu=0}else onDenkt(p,mehr.fern,mehr.karte?{}:mehr)});
 if(!Number.isInteger(v)||!o[v]||o[v].x)v=beste(o);if(!p.du&&!SIM&&o.length>1){pan={...pan,text:'„'+o[v].t+'“',o:[],neu:0};zeig();await z(mehr.flott?300:600)}return v}
async function onWaehl(p,titel,text,L,zu){const v=await entscheide(p,()=>waehlZeig(titel,text,L,zu),()=>onDenkt(p,'heckt gerade was aus …'));return Number.isInteger(v)&&L[v]&&!L[v].x?v:-1}
async function onTisch(v,e,st){const x=await entscheide(v,()=>tischZeig(v,e,st),()=>onDenkt(v,`feilscht mit ${name(e).replace('Du','dir')} …`));if(!x||typeof x!=='object'||!Array.isArray(x.gib)||!Array.isArray(x.krieg))return null;
 const kl=(k,a,b)=>[...new Set(k)].filter(i=>handelbar(b,a).includes(i)),gib=kl(x.gib,v,e),krieg=kl(x.krieg,e,v),n=Math.max(-e.geld,Math.min(v.geld,Math.round(+x.n||0)));return(gib.length||n>0)&&(krieg.length||n<0)?{gib,krieg,n}:null}
/* ----- Partie starten oder nach einer Pause nachrechnen ----- */
function onStart(){const o=ON,c=o.cfg;if(c.pv!==ONV){onMeld=ON_FEHLER.alt;onZu();scr='online';zeig();return}
 lauf++;warten=null;offen=sheet='';pan={};FRISCH=[];o.i=0;o.frag=0;o.wer=null;SIM=o.log.length>3;
 let s=c.seed>>>0;o.zu=()=>s;ZUF=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const K=['dauer','karten','erh','verst','mak','sab','wet','hyp'],alt=K.map(k=>M[k]);K.forEach(k=>M[k]=c[k]);
 const S=o.sp.map(x=>({...x}));S.forEach((x,i)=>{if(!LEUTE[x.f]||S.some((y,j)=>j<i&&y.f===x.f))x.f=Object.keys(LEUTE).find(k=>!S.some(y=>y.f===k))});
 const B=misch(Object.keys(LEUTE).filter(k=>!S.some(x=>x.f===k))).slice(0,Math.max(0,c.ges-S.length));neu(misch([...S.map(x=>({id:x.f})),...B.map(id=>({id,bot:true}))]),'online');K.forEach((k,i)=>M[k]=alt[i]);
 G.sp.forEach(p=>{const x=S.find(x=>x.f===p.id);if(!x)return;p.nr=x.nr;p.n=onSauber(x.n)||p.n;p.du=x.nr===o.ich;p.mw=1;if(G.mak&&MACKEN[x.m])gibMacke(p,x.m)});
 scr='brett';B3.ok&&B3.reset();if(SIM){SIM=false;pan={bild:'e_4',titel:'Bin gleich da',text:'Rechne nach, was du verpasst hast …',o:[]};zeig();SIM=true}else{zeig();klang('tusch')}spiel()}
/* Verbindung kappen. raus: dem Server sagen, dass man weg ist */
function onZu(raus){const o=ON;ON=null;if(o&&raus)onPost({a:'raus',c:o.c});if(raus&&o&&o.st==='lobby')M.raum='';lauf++;SIM=false;ZUF=Math.random;warten=null;offen=sheet='';pan={};G=JSON.parse(GS);onUhr();save()}
/* Kleine Anzeige: Verbindung weg, Zeit läuft ab */
function onUhr(){let e=$('#onb');const o=ON;let t='';if(o){const r=o.wer?Math.ceil(ON_ZEIT-(Date.now()-o.seit)/1000):99;if(o.netz>1)t='Verbindung weg, versuche es weiter …';else if(o.schief===2)t='Die Handys sind sich uneinig. Ladet alle neu.';else if(o.st==='spiel'&&o.wer&&r<=30)t=o.wer.du?`Noch ${Math.max(0,r)} s, dann spielt der Computer`:`${o.wer.n} hat noch ${Math.max(0,r)} s`}
 if(!t){e&&e.remove();return}if(!e){e=document.createElement('div');e.id='onb';e.setAttribute('role','status');document.body.append(e)}if(e.textContent!==t)e.textContent=t}
setInterval(()=>{if(ON)onUhr()},1000);
/* ----- Bildschirme ----- */
const onChef=()=>{const s=ON.sp.filter(x=>!x.weg||x.nr===ON.ich);return s.length&&s[0].nr===ON.ich},onLinkText=()=>`https://assi-simulator.de/block/?raum=${ON?ON.c:''}`;
function vOnline(){if(!LEUTE[M.wahl])M.wahl='guenther';const weg=ON?ON.sp.filter(x=>x.nr!==ON.ich).map(x=>x.f):[],mm=MACKEN[M.mk]&&frei(M.mk)?M.mk:'';return`<div class="kz"><button class="zur" data-a="${ON?'onraum':'haupt'}" data-i="" aria-label="Zurück">${PFEIL}</button><h2>${ON?'Figur ändern':'Online spielen'}</h2></div><div class="scr">
${onMeld?`<p class="onm" role="alert">${onMeld}</p>`:''}<h2>Wie heißt du?</h2><input class="oni" id="onn" maxlength="12" autocomplete="off" placeholder="${LEUTE[M.wahl]}" value="${onSauber(M.nick)}" aria-label="Dein Name">
<h2>Wer bist du?</h2><div class="wa">${Object.keys(LEUTE).map(k=>`<button data-a="onwer" data-i="${k}" aria-pressed="${M.wahl===k}" class="${M.wahl===k?'an':''}" ${weg.includes(k)?'disabled':''}>${im(k)}${LEUTE[k]}</button>`).join('')}</div>
<h2>Deine Macke</h2><div class="ex"><button data-a="onmacke" data-i=""><span><b>${mm?MACKEN[mm].n:'Keine'}</b><small>${mm?MACKEN[mm].t:'Tippen zum Aussuchen'}</small></span><u>Ändern</u></button></div></div>
<div class="fu">${ON?'<button class="btn g" data-a="onrein" data-i="">Übernehmen</button>':`${onCode?'':`<button class="btn g" data-a="onneu" data-i="" ${onBusy?'disabled':''}>Raum aufmachen</button><p style="margin:9px 0 6px">oder mit dem Code von einem Freund:</p>`}<div class="onc"><input class="oni" id="onc" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="CODE" value="${onCode}" aria-label="Raumcode"><button class="btn ${onCode?'':'d'}" data-a="onrein" data-i="" ${onBusy?'disabled':''}>Beitreten</button></div>`}</div>`}
function vRaum(){const o=ON,c=o.cfg,ch=onChef(),n=o.sp.length,chef=o.sp.find(x=>!x.weg)||o.sp[0],ab=ch?'':'disabled';return`<div class="kz"><button class="zur" data-a="haupt" data-i="" aria-label="Raum verlassen">${PFEIL}</button><h2>Dein Raum</h2></div><div class="scr">${onMeld?`<p class="onm" role="alert">${onMeld}</p>`:''}
<div class="onr"><small>Raumcode</small><b>${o.c}</b><button class="btn" data-a="onteil" data-i="">Freunde einladen</button></div>
<h2>Wer ist da?</h2>${o.sp.map(x=>`<div class="ra" style="grid-template-columns:56px 1fr auto;--c:#8a4a2c;${x.weg?'opacity:.5':''}">${im(LEUTE[x.f]?x.f:'guenther')}<div><b>${onSauber(x.n)}${x.nr===o.ich?' (du)':''}</b><br><span style="font-size:14px">${x.weg?'gerade weg':c.mak&&MACKEN[x.m]?MACKEN[x.m].n:'ist bereit'}</span></div>${x.nr===o.ich?'<button class="btn d" data-a="onfigur" data-i="">Ändern</button>':''}</div>`).join('')}${c.ges>n?`<div class="ra" style="grid-template-columns:1fr"><span>${c.ges-n} ${c.ges-n>1?'Plätze':'Platz'} frei. Kommt keiner, ${c.ges-n>1?'spielen Computer':'spielt ein Computer'} mit.</span></div>`:''}
<h2 style="margin-top:18px">${ch?'Einstellungen':'Einstellungen von '+onSauber(chef.n)}</h2><p style="font-size:14.5px;margin-top:6px">Spieler insgesamt</p><div class="op" style="--n:3;margin:6px 0">${[2,3,4].map(k=>`<button class="btn ${c.ges===k?'':'d'}" data-a="oncfg" data-i="ges:${k}" ${ch&&k>=n?'':'disabled'}>${k}</button>`).join('')}</div>
<p style="font-size:14.5px">Länge</p><div class="op" style="--n:3;margin:6px 0">${DAUER.map((d,k)=>`<button class="btn ${c.dauer===k?'':'d'}" data-a="oncfg" data-i="dauer:${k}" ${ab}>${d[0]}${d[1]?`<small>${d[1]} Runden</small>`:''}</button>`).join('')}</div>
<div class="ex">${[['karten','Startkarten'],['erh','Mieterhöhung'],['verst','Versteigerung'],['mak','Macken'],['sab','Sabotage'],['wet','Wetten'],['hyp','Dennis']].map(x=>`<button data-a="oncfg" data-i="${x[0]}:${c[x[0]]?0:1}" role="switch" aria-checked="${!!c[x[0]]}" ${ab}><span><b>${x[1]}</b></span><i></i></button>`).join('')}</div></div>
<div class="fu">${ch?`${n<2?'<p>Warte auf mindestens einen Freund.</p>':''}<button class="btn g" data-a="onstart" data-i="" ${n<2||onBusy?'disabled':''}>Spiel starten</button>`:`<p style="font-size:16px;margin:8px 0">Gleich geht’s los. ${onSauber(chef.n)} startet das Spiel.</p>`}</div>`}
const onEnde=()=>{const ch=onChef(),c=ON.sp.find(x=>!x.weg);return`<div class="op" style="--n:${ch?2:1}"><button class="btn d" data-a="haupt" data-i="">Raum verlassen</button>${ch?'<button class="btn" data-a="onwieder" data-i="">Nochmal</button>':''}</div>${ch?'':`<p style="text-align:center;font-size:14.5px;margin-top:8px">${c?onSauber(c.n):'Der Chef'} kann eine neue Runde aufmachen.</p>`}`};
function onPause(){if(sheet&&!/data-a="zu"/.test(sheet))offen=sheet;fenster(`<h2 style="font-size:26px">Raum ${ON.c}</h2><p>Das Spiel läuft weiter. Bist du weg, spielt der Computer für dich, bis du zurück bist.</p><div class="op" style="--n:1"><button class="btn" data-a="zu" data-i="">Weiterspielen</button><button class="btn d" data-a="hilfe" data-i="">So geht’s</button><button class="btn d" data-a="ton2" data-i="">Ton ${M.ton?'aus':'an'}</button><button class="btn d" data-a="haupt" data-i="">Raum verlassen</button></div>`)}
/* Antwort auf Aufmachen oder Beitreten */
function onDrin(r){onBusy=0;if(!r.ok){onMeld=ON_FEHLER[r.e]||'Das hat nicht geklappt. Versuch’s nochmal.';if(r.e==='raum')M.raum='';save();zeig();return}
 onMeld='';onCode='';M.raum=r.c;const neu=!ON;if(neu){lauf++;ON={c:r.c,ver:-1,log:[],i:0};scr='raum'}else scr='raum';onNeu(r);save();if(neu&&ON)onHolen(ON);if(scr==='raum')zeig()}
const onWer=()=>({n:onSauber(M.nick)||LEUTE[M.wahl],f:M.wahl,m:MACKEN[M.mk]&&frei(M.mk)?M.mk:''}),onCfgM=()=>({ges:M.geg+1,dauer:M.dauer,karten:M.karten,erh:M.erh,verst:M.verst,mak:M.mak,sab:M.sab,wet:M.wet,hyp:M.hyp,pv:ONV});
async function onTu(o){if(onBusy)return;onBusy=1;onMeld='';onDrin(await onPost(o))}
Object.assign(A,{online(){onMeld='';if(M.raum&&!ON){fenster(`<h2 style="font-size:26px">Raum ${M.raum}</h2><p>Du warst zuletzt in diesem Raum. Wieder rein?</p><div class="op" style="--n:1"><button class="btn" data-a="onzurueck" data-i="">Zurück in den Raum</button><button class="btn d" data-a="onfrisch" data-i="">Neuer Raum</button></div>`);return}scr='online'},
 onfrisch(){M.raum='';sheet='';scr='online'},onzurueck(){sheet='';onTu({a:'rein',c:M.raum,i:0,...onWer()});scr='online'},onraum(){onMeld='';scr='raum'},onfigur(){onMeld='';scr='online'},
 onwer(k){M.wahl=k},async onmacke(){const L=freie(),c=await waehlZeig('Deine Macke','Weitere spielst du unterwegs frei.',L.map(k=>({t:MACKEN[k].n,s:MACKEN[k].t,c:'#2f8a3a'})),'Ohne Macke');M.mk=c<0?'':L[c];save();zeig()},
 onneu(){onTu({a:'neu',cfg:onCfgM(),...onWer()})},onrein(){const c=ON?ON.c:onCode.toUpperCase();if(!ON&&!/^[A-Z]{4}$/.test(c)){onMeld='Der Code hat vier Buchstaben.';return}onTu({a:'rein',c,i:0,...onWer()})},
 oncfg(x){const[k,v]=x.split(':');ON.cfg={...ON.cfg,[k]:+v};onPost({a:'cfg',c:ON.c,cfg:{...ON.cfg,pv:ONV}}).then(r=>{if(r.ok)onNeu(r)})},onstart(){onTu({a:'start',c:ON.c})},onwieder(){onTu({a:'wieder',c:ON.c})},
 async onteil(){const t=`Komm in meinen Raum bei Assi-Block! Code: ${ON.c}`,u=onLinkText();try{if(navigator.share)return await navigator.share({text:t,url:u})}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(t+' '+u);onMeld='Einladung kopiert. Jetzt bei WhatsApp einfügen.'}catch(e){onMeld='Schick deinen Freunden diesen Link: '+u}zeig()}});
app.addEventListener('input',e=>{if(e.target.id==='onn')M.nick=onSauber(e.target.value);if(e.target.id==='onc')onCode=e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')});
/* Einladungslink ?raum=ABCD */
function onLink(){const c=(new URLSearchParams(location.search).get('raum')||'').toUpperCase();if(!onGeht()||!/^[A-Z]{4}$/.test(c))return;try{history.replaceState(null,'',location.pathname)}catch(e){}scr='online';if(M.raum===c)A.onzurueck();else onCode=c}
