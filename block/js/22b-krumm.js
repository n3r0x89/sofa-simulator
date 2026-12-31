/* ===== Krumme Dinger: Macken, Sabotage, Wetten. Jedes lässt sich beim neuen Spiel abschalten ===== */
/* ----- Macken: n Name, t Wirkung, z Aufgabe zum Freispielen [Zähler, Anzahl, Text]. Ohne z von Anfang an da ----- */
const MACKEN={
 kampf:{n:'Kampftrinker',t:'Startet mit 4 Bier und kann auch 4 schleppen.'},
 erb:{n:'Erbschleicher',t:'Startet mit 100 € mehr. Oma war geizig.',z:['sieg',1,'Gewinne einmal gegen Computer']},
 schwindel:{n:'Heiratsschwindler',t:'Das Fuggi-Date bringt 100 € statt 40 €.',z:['fuggi',3,'Zieh 3 Leute beim Fuggi-Date ab']},
 sprint:{n:'Fluchtprofi',t:'10 % mehr Chance beim Abhauen.',z:['flucht',5,'Hau 5-mal ab, ohne erwischt zu werden']},
 pfand:{n:'Flaschensammler',t:'Findet vor jedem Zug 10 € Pfand.',z:['pfand',5,'Lande 5-mal am Pfandautomaten']},
 kumpel:{n:'Bullenfreund',t:'Polizei, Zelle und Gerichtsvollzieher kosten nix.',z:['zelle',3,'Lande 3-mal in der Zelle']},
 amt:{n:'Amtsliebling',t:'40 € mehr bei jedem Besuch im Jobcenter.',z:['amt',12,'Komm 12-mal am Jobcenter vorbei']},
 feil:{n:'Schnäppchenjäger',t:'Freie Straßen kosten 10 % weniger.',z:['gekauft',15,'Kauf oder ersteigere 15 Straßen']},
 hai:{n:'Miethai',t:'Mieter zahlen 10 % mehr.',z:['kassiert',15,'Kassier 15-mal Miete']},
 pfusch:{n:'Pfuscher',t:'Bauen kostet 20 % weniger.',z:['gebaut',12,'Bau 12 Stufen aus']},
 zock:{n:'Falschspieler',t:'Verliert er in der Kneipe, würfelt er heimlich nochmal.',z:['kneipe',5,'Schlag Moni 5-mal in der Kneipe']},
 hehl:{n:'Hehler',t:'Kriegt beim Notverkauf 80 % statt der Hälfte.',z:['pleite',2,'Mach 2 Leute mit deiner Miete pleite']}};
const mk=(p,k)=>!!(p&&G&&G.mak&&p.m===k),zst=c=>c==='sieg'?M.sieg:(M.z||{})[c]||0,frei=k=>!MACKEN[k].z||zst(MACKEN[k].z[0])>=MACKEN[k].z[1],freie=()=>Object.keys(MACKEN).filter(frei);
const preis=(p,i)=>mk(p,'feil')?Math.round(FELDER[i].p*.9/5)*5:FELDER[i].p,stuetze=p=>REGEL.stuetze+(mk(p,'amt')?40:0),bierMax=p=>mk(p,'kampf')?4:REGEL.bierMax,zellGeld=p=>mk(p,'kumpel')?0:REGEL.zelle;
/* Fortschritt zählt nur für Menschen. Neues wird am Ende des Zugs gezeigt */
let FRISCH=[];
function zaehl(p,c,n=1){if(SIM||!p||zuschau(p))return;const v=freie();if(c!=='sieg'){M.z=M.z||{};M.z[c]=(M.z[c]||0)+n}freie().forEach(k=>v.includes(k)||FRISCH.push(k))}
async function frisch(){while(FRISCH.length){const k=FRISCH.shift();if(!G.mak&&scr!=='ende')continue;klang('tusch');await moni(`Neue Macke freigespielt: <b>${MACKEN[k].n}</b>. ${MACKEN[k].t} Ab dem nächsten Spiel kannst du sie aussuchen.`,1,'Geil')}}
function gibMacke(p,k){p.mw=1;p.m=k;if(k==='kampf')p.bier=4;if(k==='erb')p.geld+=100}
/* Computer bekommen verschiedene Macken, egal was schon frei ist */
function botMacken(){const L=misch(Object.keys(MACKEN));G.sp.forEach(p=>{if(p.bot)gibMacke(p,L.pop())})}
async function mackeWahl(p){const L=freie().sort((a,b)=>(b===M.mk)-(a===M.mk)),n=Object.keys(MACKEN).length-L.length;
 const c=await waehl(p,p.du?'Such dir eine Macke aus':p.n+', such dir eine Macke aus',`Sie gilt das ganze Spiel.${n?` <b>${n} weitere</b> kannst du noch freispielen. Wie, steht im Hauptmenü unter „Macken“.`:''}`,L.map(k=>({t:MACKEN[k].n,s:MACKEN[k].t,c:'#2f8a3a'})),'Ohne Macke spielen');
 gibMacke(p,c<0?'':L[c]);if(c>=0&&p.du)M.mk=L[c]}
const mackenBlatt=()=>`<h2 style="font-size:26px">Macken</h2><p>${freie().length} von ${Object.keys(MACKEN).length} freigespielt. Vor jedem Spiel suchst du dir eine aus.</p><div class="ma">${Object.keys(MACKEN).map(k=>{const m=MACKEN[k],f=frei(k),z=m.z;return`<div class="${f?'da':''}"><b>${m.n}</b><span>${m.t}</span>${f?'':`<small>${z[2]}</small><i role="img" aria-label="${zst(z[0])} von ${z[1]}" style="--w:${Math.min(100,zst(z[0])/z[1]*100)}%"><em>${zst(z[0])} von ${z[1]}</em></i>`}</div>`}).join('')}</div><div class="op" style="--n:1"><button class="btn" data-a="zu" data-i="">Zurück</button></div>`;
/* ----- Vorrat: So viele krumme Dinger hat jeder pro Partie (kurz, normal, bis alle pleite). Sabotage, Wette und freiwilliges Leihen kosten je eins, Dennis rauswerfen und Hilfe bei Schulden nichts ----- */
const KRUMM=[3,5,8],krummMax=()=>KRUMM[G.max===DAUER[0][1]?0:G.max?1:2],krummRest=p=>Math.max(0,krummMax()-(p.kd||0));
/* ----- Sabotage: alle 3 Runden einmal, und kein Opfer zweimal kurz hintereinander ----- */
const SABO={ratten:{n:'Ratten aussetzen',k:40,t:'Eine Straße bringt bis zum Ende der nächsten Runde keine Miete'},abf:{n:'Abführmittel ins Bier',b:1,t:'Das Opfer läuft im nächsten Zug nur den kleineren Würfel'},anz:{n:'Anonyme Anzeige',k:40,t:'Das Ordnungsamt kassiert 15 € für jede Bude, höchstens 120 €'},klau:{n:'Bier klauen',k:20,t:'Du nimmst dem Opfer ein Bier weg und behältst es'},um:{n:'Post umleiten',k:60,t:'Die nächste Miete vom Opfer landet bei dir, höchstens 200 €'},bullen:{n:'Bullen rufen',k:120,t:'Das Opfer wandert in die Zelle und kassiert dort keine Miete'}},PECH=.25;
/* Geht die Sabotage bei diesem Opfer? Wer auf die Zelle gewettet hat, darf nicht selbst die Bullen rufen */
const saboZiel=(p,a,q)=>a==='klau'?q.bier>0&&p.bier<bierMax(p):a==='um'?!q.um&&buden(q).length>0:a==='bullen'?!q.zelle&&!(p.wt&&p.wt.a==='zelle'&&p.wt.q===q.id):true;
const ratten=i=>!!(G.sab&&G.rat&&G.rat[i]>G.r),saboGeht=p=>G.sab&&G.r>1&&krummRest(p)>0&&!(p.sc>G.r),opfer=p=>da().filter(q=>q!==p&&!(q.sv>G.r)),saboKann=(p,a)=>SABO[a].b?p.bier>=SABO[a].b:p.geld>=SABO[a].k;
const rattenZiele=p=>opfer(p).flatMap(q=>buden(q)).filter(i=>!ratten(i)&&!besitz(i).h).sort((a,b)=>miete(b)-miete(a));
async function sabotage(p,a,q,i){const S=SABO[a],ne=n=>n.du?'dir':n.n,wer=p.du?'Du':p.n;p.kd=(p.kd||0)+1;p.sc=G.r+3;q.sv=G.r+2;S.b?p.bier-=S.b:geld(p,-S.k);
 /* Trifft es einen Menschen, muss er es wegtippen */const an=p.bot&&!q.bot?q:p;
 if(glueck(PECH)){const n=Math.min(30,Math.max(0,p.geld));geld(p,-n);geld(q,n);klang('lachen');return sag(an,p.id,'Sabotage geht schief!',`${wer} ${p.du?'wolltest':'wollte'} ${ne(q)} eins auswischen (${S.n}) und ${p.du?'wurdest':'wurde'} erwischt. ${n} € Schmerzensgeld für ${q.du?'dich':q.n}.`)}
 if(a==='ratten'){G.rat=G.rat||{};G.rat[i]=G.r+2;klang('sperrmuell');return sag(an,'e_2','Rattenalarm!',`${wer} ${p.du?'setzt':'setzt'} Ratten aus: ${FELDER[i].n} bringt ${ne(q)} bis zum Ende der nächsten Runde keine Miete.`)}
 if(a==='abf'){q.abf=1;klang('prost');klang('lachen',700);return sag(an,q.id,'Abführmittel im Bier!',`Ein Gruß von ${p.du?'dir':p.n}. ${q.du?'Du läufst':q.n+' läuft'} im nächsten Zug nur den kleineren Würfel. Mit zusammengekniffenen Backen.`)}
 if(a==='klau'){q.bier--;H.bier(p,1);klang('pfand');klang('lachen',500);return sag(an,p.id,'Bier geklaut!',`${wer} ${p.du?'greifst':'greift'} ${ne(q)} in den Kasten. Ein Bier weniger für ${q.du?'dich':q.n}, eins mehr für ${p.du?'dich':p.n}. Noch warm von der Hand.`)}
 if(a==='um'){q.um=p.id;klang('brief');return sag(an,p.id,'Post umgeleitet!',`${wer} ${p.du?'hast':'hat'} am Briefkasten von ${q.du?'dir':q.n} das Namensschild getauscht. Die nächste Miete geht an ${p.du?'dich':p.n}, höchstens 200 €.`)}
 if(a==='bullen'){klang('sirene');await sag(an,'g_polizei_0','Bullen im Haus!',`${wer} ${p.du?'meldest':'meldet'} bei ${ne(q)} eine Hanfplantage. Es war nur der Kühlschrank, aber gerochen hat’s genauso. Ab in die Zelle!`);return inZelle(q)}
 const n=Math.min(120,15*buden(q).length,Math.max(0,q.geld));geld(q,-n);klang('klopf');return sag(an,'g_gericht_3','Ordnungsamt!',`${wer} ${p.du?'hast':'hat'} ${q.du?'dich':q.n} anonym angezeigt. ${buden(q).length} ${buden(q).length===1?'Bude':'Buden'} mit Mängeln: −${n} €.`)}
/* ----- Wetten: ein offener Zettel je Spieler. f ist die Quote, Einsatz inbegriffen ----- */
const WETTE={pasch:'würfelt den nächsten Pasch',zelle:'landet als Nächstes in der Zelle',pleite:'geht als Nächstes pleite'};
const quote=(a,q)=>{if(a!=='pleite')return da().length;const L=da().sort((x,y)=>reich(x)-reich(y));return[2,3,5,5][L.indexOf(q)]},wettText=w=>`${name(G.sp.find(q=>q.id===w.q))} ${G.sp.find(q=>q.id===w.q).du?WETTE[w.a].replace('würfelt','würfelst').replace('landet','landest').replace('geht','gehst'):WETTE[w.a]}, ${eu(w.e)} auf ${w.f}-fach`;
function setze(p,a,q,e){p.kd=(p.kd||0)+1;p.wt={a,q:q.id,e,f:quote(a,q)};geld(p,-e)}
async function wetteAus(a,q){if(!G.wet)return;for(const w of da()){const t=w.wt;if(!t)continue;const ziel=G.sp.find(x=>x.id===t.q);
  if(t.a===a){w.wt=null;const n=t.e*t.f;if(t.q===q.id){geld(w,n);klang('muenzen');await sag(w,w.id,'Wette gewonnen!',`${name(q)} ${q.du?WETTE[a].replace('würfelt','würfelst').replace('landet','landest').replace('geht','gehst'):WETTE[a]}. ${w.du?'Du kassierst':w.n+' kassiert'} ${eu(n)}.`)}
   else if(!w.bot){klang('pech');await sag(w,w.id,'Wette verloren',`${name(q)} war schneller als ${name(ziel).replace('Du','du')}. ${eu(t.e)} futsch.`)}}
  else if(ziel.raus){w.wt=null;w.kd=Math.max(0,(w.kd||0)-1);geld(w,t.e)}}}
const wettenZurueck=()=>{for(const p of da())if(p.wt){p.geld+=p.wt.e;p.wt=null}};
/* ----- Fenster für Menschen ----- */
const krummGeht=p=>(G.sab&&G.r>1)||G.wet||(G.hyp&&buden(p).length>0);
async function krumm(p){for(;;){const L=[],R=krummRest(p),alle='Aufgebraucht für diese Partie';
  if(G.sab&&G.r>1)L.push({a:'sabo',t:'Sabotage',s:saboGeht(p)?'Ratten, Bullen, Abführmittel: Mach den anderen das Leben schwer':R?`Erst wieder ab Runde ${p.sc}`:alle,c:'#a3262f',x:!saboGeht(p)||!opfer(p).length});
  if(G.wet)L.push({a:'wette',t:'Wetten',s:p.wt?'Läuft: '+wettText(p.wt):!R?alle:'Pasch, Zelle oder Pleite: Wen erwischt es?',c:'#e08a1e',x:!!p.wt||!R||p.geld<20});
  if(G.hyp){const V=gebbar(p),H=verpf(p);if(V.length)L.push({a:'hyp',t:'Geld von Dennis leihen',s:R?`Halber Kaufpreis bar auf die Hand, dafür zieht er ${LEIH} Runden in eine deiner Straßen ein`:alle,c:'#5a3fa3',x:!R});if(H.length)L.push({a:'los',t:'Dennis rausschmeißen',s:H.map(i=>`${FELDER[i].n}: ${eu(loesegeld(i))}, Frist bis Runde ${besitz(i).h-1}`).join('. '),c:'#5a3fa3',x:!H.some(i=>p.geld>=loesegeld(i))})}
  const c=await waehl(p,'Krumme Dinger',R?`Du hast noch <b>${R} von ${krummMax()}</b> für diese Partie.`:'Dein Vorrat ist leer. Jetzt musst du ehrlich gewinnen.',L);if(c<0)return;let a=L[c].a;
  if(a==='wette'){if(await wetten(p))return;continue}
  if(a==='hyp'){await leihen(p);continue}if(a==='los'){await rauswurf(p);continue}
  {const K=Object.keys(SABO),s=await waehl(p,'Sabotage','Klappt in drei von vier Fällen. Sonst zahlst du Schmerzensgeld.',K.map(a=>({t:SABO[a].n,s:`${SABO[a].b?'Kostet 1 Bier':'Kostet '+eu(SABO[a].k)}. ${SABO[a].t}.`,c:'#a3262f',x:!saboKann(p,a)||!(a==='ratten'?rattenZiele(p).length:opfer(p).some(q=>saboZiel(p,a,q)))})));if(s<0)continue;a=K[s]}
  if(a==='ratten'){const Z=rattenZiele(p).slice(0,10),k=await waehl(p,'Wo sollen die Ratten hin?','Oben stehen die teuersten Straßen.',Z.map(i=>({t:FELDER[i].n,s:`${G.sp.find(q=>q.id===besitz(i).o).n}, Miete ${eu(miete(i))}`,c:VIERTEL[FELDER[i].g].c,v:FELDER[i].g})));if(k<0)continue;return sabotage(p,a,G.sp.find(q=>q.id===besitz(Z[k]).o),Z[k])}
  const Q=da().filter(q=>q!==p),k=await waehl(p,SABO[a].n,'Wen soll’s erwischen?',Q.map(q=>({t:q.n,s:q.sv>G.r?`passt gerade auf, erst ab Runde ${q.sv}`:!saboZiel(p,a,q)?'geht gerade nicht':`${eu(q.geld)} bar, ${buden(q).length} Buden, ${q.bier} Bier`,c:q.c,x:q.sv>G.r||!saboZiel(p,a,q)})));if(k<0)continue;return sabotage(p,a,Q[k])}}
async function wetten(p){const A1=['pasch','zelle'];if(da().length>2)A1.push('pleite');const k=await waehl(p,'Worauf wettest du?','Der Einsatz ist erst mal weg. Liegst du richtig, kriegst du ihn mehrfach zurück.',A1.map(a=>({t:{pasch:'Pasch',zelle:'Zelle',pleite:'Pleite'}[a],s:`Wer ${WETTE[a]}?`})));if(k<0)return 0;
 const a=A1[k],Q=da().filter(q=>q!==p),j=await waehl(p,`Wer ${WETTE[a]}?`,'Auf dich selbst darfst du nicht wetten.',Q.map(q=>({t:q.n,s:`${quote(a,q)}-facher Einsatz zurück`,c:q.c})));if(j<0)return 0;
 const E=[20,50,100],e=await waehl(p,'Wie viel setzt du?',`${Q[j].n} ${WETTE[a]}. Du hast ${eu(p.geld)}.`,E.map(n=>({t:eu(n),s:`Gewinn: ${eu(n*quote(a,Q[j]))}`,x:p.geld<n})));if(e<0)return 0;setze(p,a,Q[j],E[e]);klang('geld');return 1}
/* ----- Computer: ab und zu, am liebsten gegen den Reichsten ----- */
async function botKrumm(p){if(saboGeht(p)&&glueck(.3)){const Q=opfer(p).sort((a,b)=>reich(b)-reich(a)),ra=Q.filter(x=>((p.wu||{})[x.id]||0)>=3),q=ra.length&&glueck(.6)?ra[0]:glueck(.65)?Q[0]:pick(Q);/* Wer oft bei jemandem gezahlt hat, rächt sich */if(q){const i=rattenZiele(p).filter(i=>besitz(i).o===q.id)[0],L=[];if(p.bier>1)L.push('abf');if(p.geld>160&&buden(q).length>3)L.push('anz');if(p.geld>160&&i!==undefined&&miete(i)>=60)L.push('ratten','ratten');if(saboZiel(p,'klau',q)&&p.geld>80)L.push('klau');if(p.geld>220&&buden(q).length>4&&saboZiel(p,'um',q))L.push('um');if(p.geld>400&&buden(q).length>5&&saboZiel(p,'bullen',q))L.push('bullen');if(L.length)await sabotage(p,pick(L),q,i)}}
 if(G.wet&&!p.wt&&krummRest(p)>1&&p.geld>250&&glueck(.08)){const a=pick(['pasch','zelle']),q=pick(da().filter(x=>x!==p));setze(p,a,q,20);await sag(p,p.id,p.n+' wettet',`20 € darauf, dass ${q.du?'du als Nächstes '+(a==='pasch'?'einen Pasch würfelst':'in der Zelle landest'):q.n+' '+(a==='pasch'?'den nächsten Pasch würfelt':'als Nächstes in der Zelle landet')}.`)}}
