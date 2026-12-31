/* ===== Fragen, Runden, Züge, Zelle ===== */
const mensch=p=>!p.bot,zuschau=p=>p.bot||!!(ON&&!p.du);/* zuschau: jemand anders ist dran, Computer oder Mitspieler online */
const beste=o=>{let b=0;o.forEach((x,i)=>{if(!x.x&&((x.b||0)>(o[b].b||0)||o[b].x))b=i});return b};
/* Frage an Mensch oder Computer. o: [{t,s,k,b}] b = Bewertung für den Computer */
async function frage(p,bild,titel,text,o,mehr={}){
 if(p.bot){const b=beste(o);if(!SIM){pan={bild,titel,text,o:[],...mehr};neuTon(mehr,bild);zeig();await z(mehr.karte?2000:mehr.flott?450:900);pan.neu=0;pan.text='„'+o[b].t+'“';zeig();await z(mehr.flott?350:650)}return b}
 if(ON)return onFrage(p,bild,titel,text,o,mehr);return frageZeig(p,bild,titel,text,o,mehr)}
async function frageZeig(p,bild,titel,text,o,mehr){
 pan={bild,titel,text,o,...mehr};neuTon(mehr,bild);zeig();pan.neu=0;const l=lauf;const r=await new Promise(r=>warten=r);if(l!==lauf)throw'ende';pan={...pan,o:[],mk:0};return r}
async function sag(p,bild,titel,text,mehr={}){if(SIM)return;if(zuschau(p)){pan={bild,titel,text,o:[],...mehr};neuTon(mehr,bild);zeig();pan.neu=0;await z(mehr.karte||mehr.lang?2400:1500)}else await frageZeig(p,bild,titel,text,[{t:'Weiter'}],mehr)}
async function tipp(k){if(SIM||ON||!M.tut||M.tipp[k])return;M.tipp[k]=1;await moni(TIPPS[k],k==='gv'?1:0)}
async function moni(t,p,kn='Alles klar'){const l=lauf;sheet=`<div class="sh"><div role="dialog"><div class="mo"><img src="img/g_moni_${p}.webp" alt=""><p>${t}</p></div><div class="op" style="--n:1"><button class="btn" data-w="0">${kn}</button></div></div></div>`;zeig();await new Promise(r=>warten=r);sheet='';if(l!==lauf)throw'ende';zeig()}
async function spiel(){const l=++lauf;try{
 if(!SIM&&!ON&&M.tut&&!M.intro){for(const x of EINLEITUNG)await moni(x.t,x.p,x===EINLEITUNG.at(-1)?'Los geht’s':'Weiter');M.intro=1}
 if(!SIM&&!ON&&G.mak)for(const p of G.sp)if(!p.bot&&!p.mw)await mackeWahl(p);
 if(!SIM&&!G.sk&&G.r===1&&Object.keys(G.bes).length){G.sk=1;const m=G.sp.find(p=>p.du);if(m){sheet=`<div class="sh"><div role="dialog">${kartenBlatt(m).replace(/data-a="feld"/g,'').replace('Deine Straßen','Deine Startkarten').replace(/<p>\d+ von 22[^<]*<\/p>/,'<p>Jeder bekommt gleich viele. Mach die Farben voll!</p>')}<div class="op" style="--n:1"><button class="btn" data-w="0">Los geht’s</button></div></div></div>`;zeig();await new Promise(r=>warten=r);sheet='';if(l!==lauf)return;zeig()}}
 while(!G.fertig){const p=G.sp[G.dran];merk();save();if(l!==lauf)return;
  if(!p.raus){if(!SIM&&G.mod==='reihum')await frage(p,p.id,p.n+' ist dran','Handy weitergeben!',[{t:'Ich bin’s, '+p.n}]);await zug(p);if(!SIM)await frisch()}
  if(l!==lauf)return;if(da().length<2||(!SIM&&G.mod==='bot'&&G.sp.find(p=>p.du).raus)){G.fertig=1;break}
  G.dran++;if(G.dran>=G.sp.length){G.dran=0;G.r++;if(G.max&&G.r>G.max){G.fertig=1;break}
   if(!SIM&&G.erh!==0&&(G.max?G.r===G.hoch:G.r>1&&(G.r-1)%G.hoch===0)){klang('klopf');await moni(G.max?`Mieterhöhung! Ab jetzt kostet jede Miete <b>das Doppelte</b>. Noch ${G.max-G.hoch+1} Runden, dann wird abgerechnet.`:`Mieterhöhung! Jede Miete kostet ab jetzt <b>${mal()}-mal</b> so viel wie am Anfang. Viel Spaß unter der Brücke.`,1)}
   await dennisFrist();
   const n=1+rnd(6);for(let i=0;i<n;i++){G.gv=(G.gv+1)%N;if(!SIM){geh(schnell?50:170);await z(190)}}}}
 wettenZurueck();const w=[...G.sp].sort((a,b)=>(a.raus?1:0)-(b.raus?1:0)||(b.ra||0)-(a.ra||0)||reich(b)-reich(a));G.rang=w.map(x=>x.id);
 if(!SIM||ON)melde('ende',{sieg:!!w[0].du&&G.mod!=='reihum'});
 if(ON){SIM=false;sheet='';onUhr();scr='ende';w[0].du?(klang('tusch'),klang('jubel',1200)):klang('pech');zeig();await frisch()}
 else if(!SIM){M.sp++;if(w[0].du){const v=freie();M.sieg++;freie().forEach(k=>v.includes(k)||FRISCH.push(k))}{const d=G.sp.find(p=>p.du);if(d&&!d.raus)M.best=Math.max(M.best||0,reich(d))}scr='ende';w[0].bot?klang('pech'):(klang('tusch'),klang('jubel',1200));merk();save();zeig();await frisch()}
 }catch(e){if(e!=='ende')throw e}}
/* Zug: erst bauen und handeln, dann würfeln. Pasch = nochmal, dritter Pasch = Zelle */
async function zug(p){if(!SIM&&B3.ok)B3.nah(null);if(mk(p,'pfand'))geld(p,10);if(p.zelle){if(!await zelle(p))return}else if(p.bot)await botPlan(p);for(let n=1;;n++){
  if(!await wurfZug(p,n)||p.raus||p.zelle||G.w[0]!==G.w[1])return;if(da().length<2)return;
  if(!SIM&&B3.ok)B3.nah(null);await sag(p,p.id,'Pasch!',`Zweimal die ${G.w[0]}. ${p.du?'Du darfst':p.n+' darf'} nochmal ran${n===2?'. Noch ein Pasch, und die Polizei wird misstrauisch':''}.`)}}
/* Nie zweimal hintereinander dieselbe Summe bei einem Spieler, sonst wirkt es eintönig. In der Zelle zählt nur der Pasch, da bleibt es reiner Zufall */
async function wuerfeln(p){do G.w=[1+rnd(6),1+rnd(6)];while(!p.zelle&&G.w[0]+G.w[1]===p.ls);p.ls=G.w[0]+G.w[1];if(!SIM)await roll();if(G.w[0]===G.w[1])await wetteAus('pasch',p)}
async function wurfZug(p,n){
 for(let erst=1;;erst=0){G.zl=[];if(!SIM&&zuschau(p)){pan={bild:p.id,titel:p.n+' ist dran',text:'würfelt …',o:[]}}if(!p.bot&&erst&&n===1)await menue(p);else if(!p.bot&&erst)await frage(p,p.id,'Nochmal!','Pasch ist Pasch. Schüttel den Becher!',[{t:'Würfeln'}]);await wuerfeln(p);
  if(n===3&&erst&&G.w[0]===G.w[1]){klang('sirene');await sag(p,'g_polizei_0','Dritter Pasch!','Das glaubt dir keiner. Die Würfel sind gezinkt, ab in die Zelle.');await inZelle(p);return false}
  const [a,b]=G.w,m=Math.max(a,b),ab=p.abf,we=ab?[Math.min(a,b)]:p.bier?[a+b,m]:[a+b],zf=we.map(n=>(p.pos+n)%N);G.zl=p.bot?[]:zf;if(!p.bot)await tipp('wahl');
  const gu=we.map((n,i)=>guete(p,zf[i],p.pos+n>=N)),o=[{t:`${we[0]} laufen`,s:FELDER[zf[0]].n+zusatz(p,zf[0]),b:gu[0]}];
  p.abf=0;if(p.bier&&!ab){o.push({t:`Bier: nur ${m} laufen`,s:FELDER[zf[1]].n+zusatz(p,zf[1]),k:'d',b:gu[1]-30});o.push({t:'Bier: neu würfeln',k:'d',b:-25})}
  const c=await frage(p,p.id,p.du?'Wie weit läufst du?':p.n,p.bot?`hat ${a} und ${b} geworfen${ab?', kommt mit Bauchkrämpfen aber nicht weit':''}`:ab?'Abführmittel! Mit den Bauchkrämpfen schaffst du nur den kleineren Würfel.':p.bier?`Beide Würfel laufen, oder du trickst mit einem Bier. Du hast ${p.bier}.`:'Kein Bier, kein Trick. Du musst laufen.',o,{fern:`hat ${a} und ${b} geworfen`});G.zl=[];
  if(c===2){p.bier--;prost();continue}if(c===1){p.bier--;prost()}await laufe(p,we[c]);return true}}
async function laufe(p,w){for(let i=0;i<w;i++){p.pos=(p.pos+1)%N;if(!SIM){if(!i)B3.ok&&B3.nah(p.id);geh(schnell?60:230);klang('schritt',schnell?0:170);await z(B3.ok?250:170)}if(p.pos===0&&i<w-1){geld(p,stuetze(p));zaehl(p,'amt');await z(300)}}
 await z(200);await feld(p)}
async function inZelle(p){p.pos=FELDER.findIndex(f=>f.t==='po');p.zelle=1;if(!SIM){geh(300);klang('gitter',250);await z(350)}zaehl(p,'zelle');await wetteAus('zelle',p)}
/* Zelle: freikaufen, Schein, oder in höchstens drei Versuchen einen Pasch würfeln */
async function zelle(p){const o=[{t:'Freikaufen',s:zellGeld(p)?eu(REGEL.zelle):'umsonst, unter Kumpels',x:p.geld<zellGeld(p),b:p.geld>250||!zellGeld(p)?1:0},{t:'Pasch würfeln',s:`Versuch ${p.zelle} von 3`,k:'d',b:.5}];if(p.schein)o.push({t:'Freilassungsschein',k:'d',b:2});
 const c=await frage(p,'e_1','Ausnüchterungszelle',p.bot?`${p.n} teilt sich das Klo mit Klaus.`:'Du teilst dir das Klo mit Klaus. Wie kommst du raus?',o);
 if(c===1){await wuerfeln(p);if(G.w[0]===G.w[1]){p.zelle=0;await sag(p,p.id,'Pasch! Frei!','Die Tür war gar nicht abgeschlossen.');await laufe(p,G.w[0]*2);return false}
  if(p.zelle<3){p.zelle++;await sag(p,'e_1','Kein Pasch',`${p.du?'Du bleibst':p.n+' bleibt'} sitzen. Klaus freut sich.`);return false}
  klang('lachen');await sag(p,'e_1','Rausgeschmissen',`Dreimal nix. ${p.du?'Du zahlst':p.n+' zahlt'} ${eu(zellGeld(p))} und ${p.du?'fliegst':'fliegt'} raus.`);p.zelle=0;await zahl(p,zellGeld(p));if(!p.raus)await laufe(p,G.w[0]+G.w[1]);return false}
 if(c===0)await zahl(p,zellGeld(p));else p.schein--;p.zelle=0;return!p.raus}
