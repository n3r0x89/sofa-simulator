/* ===== Schulden begleichen: Straßen an den Vermieter geben oder an die Bank verscherbeln ===== */
/* Abgeben und verkaufen geht nur bei Farben ohne Bauten. Bauten gehen zuerst weg, die höchsten zuerst */
const ohneBau=(p,i)=>!gruppe(FELDER[i].g).some(j=>besitz(j)&&besitz(j).o===p.id&&besitz(j).l),gebbar=p=>buden(p).filter(i=>!besitz(i).h&&ohneBau(p,i)),
 rueckbau=p=>buden(p).filter(i=>besitz(i).l&&besitz(i).l===Math.max(...gruppe(FELDER[i].g).filter(j=>besitz(j)&&besitz(j).o===p.id).map(j=>besitz(j).l))),
 bankPreis=(i,q)=>Math.round((besitz(i).l?aus0(i):FELDER[i].p)*q/5)*5,rettbar=(p,an,q)=>buden(p).filter(i=>!besitz(i).h).reduce((a,i)=>a+Math.round(aus0(i)*q/5)*5*besitz(i).l+(an?FELDER[i].p:Math.round(FELDER[i].p*q/5)*5),0)>=-p.geld;
/* Der Vermieter hat die Miete schon gutgeschrieben: Er gibt den Teil zurück, den die Straße abdeckt */
function abgeben(p,an,i){const n=Math.min(-p.geld,FELDER[i].p);p.geld+=n;an.geld-=n;G.bes[i].o=an.id}
function anBank(p,i,q){p.geld+=bankPreis(i,q);if(besitz(i).l)besitz(i).l--;else delete G.bes[i]}
async function begleichen(p,an,q){if(!rettbar(p,an,q))return;const weg=[],vk=[],dn=[];
 const selbst=()=>{const pf=G.hyp&&q<=.5,z2=i=>{if(pf){verpfaenden(p,i);dn.push(i)}else{anBank(p,i,q);vk.push(i)}};
  /* Computer: gibt die Straße her, bei der er am wenigsten verliert. Eine volle Farbe schenkt er ungern her */
  while(p.geld<0){const d=-p.geld,L=gebbar(p),ex=i=>(an&&macht(an,i)?FELDER[i].p*.9:0)+(anteil(p,i)-1)*FELDER[i].p*.3;if(!L.length){const R=rueckbau(p)[0];if(R===undefined)break;anBank(p,R,q);vk.push(R);continue}
   const g=!an?[]:L.filter(i=>FELDER[i].p>=d).map(i=>({i,v:FELDER[i].p-d+ex(i)})),b=L.filter(i=>bankPreis(i,q)>=d).map(i=>({i,bank:1,v:pf?FELDER[i].p*.35:FELDER[i].p-bankPreis(i,q)+(anteil(p,i)-1)*FELDER[i].p*.3})),w=[...g,...b].sort((x,y)=>x.v-y.v)[0]||{bank:!an,i:L.sort((x,y)=>FELDER[y].p-ex(y)-FELDER[x].p+ex(x))[0]};
   if(w.bank)z2(w.i);else{abgeben(p,an,w.i);weg.push(w.i)}}};
 if(p.bot)selbst()
 else while(p.geld<0){const d=eu(-p.geld),L=an?gebbar(p):[],wer=p.du?'Dir fehlen':p.n+', dir fehlen',D=G.hyp?gebbar(p):[];let a=1;
  if(L.length||D.length){const O=[{t:'Mit einer Straße',s:`${(an||p).n} nimmt sie zum vollen Kaufpreis. Wechselgeld gibt’s nicht`,c:'#2f8a3a',a:0},{t:'Bei Dennis leihen',s:`Halber Kaufpreis, dafür zieht er ${LEIH} Runden in die Straße ein`,c:'#5a3fa3',a:2},{t:'Was verscherbeln',s:`Die Bank zahlt ${q>.5?'dir 80 %':'nur die Hälfte'}, was übrig ist, behältst du`,c:'#a3262f',a:1}].filter(x=>x.a===0?L.length:x.a===2?D.length:1),c=await waehl(`${wer} ${d}`,an?`Womit zahlst du ${an.n}?`:'Woher nimmst du das Geld?',O,'Mach du das für mich');if(c<0){selbst();break}a=O[c].a}
  if(a===2){const k=await dennisWahl(p,D,`Es fehlen noch <b>${d}</b>.`);if(k>=0)verpfaenden(p,D[k]),dn.push(D[k]);continue}
  if(a===0){const S=[...L].sort((x,y)=>FELDER[x].p-FELDER[y].p),k=await waehl('Welche Straße gibst du her?',`Du schuldest ${an.n} noch <b>${d}</b>.`,S.map(i=>({t:FELDER[i].n,s:`zählt ${eu(FELDER[i].p)}${FELDER[i].p<-p.geld?', reicht nicht ganz':''}${macht(an,i)?`, macht ${an.n} die Farbe voll!`:''}`,c:VIERTEL[FELDER[i].g].c})));if(k<0)continue;abgeben(p,an,S[k]);weg.push(S[k]);klang('stempel')}
  else{const B=[...rueckbau(p),...gebbar(p)],k=await waehl(L.length||D.length?'Was verscherbelst du?':`${wer} ${d}`,L.length||D.length?`Es fehlen noch <b>${d}</b>.`:'Du musst was verscherbeln. Bauten gehen vor den Straßen weg.',B.map(i=>({t:besitz(i).l?`${FELDER[i].n}: ${AUSBAU[besitz(i).l]}`:FELDER[i].n,s:`${besitz(i).l?'eine Stufe abreißen':'Straße weg'}, bringt ${eu(bankPreis(i,q))}`,c:VIERTEL[FELDER[i].g].c})),L.length||D.length?'Zurück':'Mach du das für mich');if(k<0){if(L.length||D.length)continue;break}anBank(p,B[k],q);klang('kasse')}}
 if(vk.length)await sag(p,'e_2','Notverkauf',`${p.du?'Du verscherbelst':p.n+' verscherbelt'} an die Bank: ${[...new Set(vk)].map(i=>besitz(i)&&besitz(i).o===p.id?'Bauten in '+FELDER[i].n:FELDER[i].n).join(', ')}.`);
 if(dn.length){klang('klopf');await sag(p,'dennis_0','Dennis zieht ein',`${name(p)} ${p.du?'leihst dir':'leiht sich'} Geld von Dennis. Er wohnt jetzt ${LEIH} Runden in: ${dn.map(i=>FELDER[i].n).join(', ')}.`)}
 if(!weg.length)return;const N=weg.map(i=>FELDER[i].n).join(' und ');
 klang('stempel');if(p.bot||an.bot)await sag(p.bot&&!an.bot?an:p,an.id,'Bezahlt mit Straßen',`${name(p)} ${p.du?'hast':'hat'} kein Geld mehr und ${p.du?'zahlst':'zahlt'} mit ${N}. ${weg.length>1?'Die gehören':'Die gehört'} jetzt ${an.du?'dir':an.n}.`);
 else await sag(p,an.id,'Bezahlt mit Straßen',`${N} ${weg.length>1?'gehören':'gehört'} jetzt ${an.n}.`);
 for(const g of new Set(weg.map(i=>FELDER[i].g)))if(satz(an,g))await sag(an,'e_3',VIERTEL[g].n+' komplett!',`Alle Straßen gehören ${an.du?'dir':an.n}. Ab jetzt doppelte Grundmiete, und hier darf gebaut werden.`)}
/* ----- Dennis statt Hypothek: leiht den halben Kaufpreis und zieht dafür ein. besitz.h = Runde, ab der die Straße weg ist ----- */
const LEIH=6,ZOLL=10,loesegeld=i=>Math.round(FELDER[i].p*.6/5)*5,verpf=p=>buden(p).filter(i=>besitz(i).h);
function verpfaenden(p,i){geld(p,Math.round(FELDER[i].p/2/5)*5);besitz(i).h=G.r+LEIH+1}
const dennisWahl=(p,L,t)=>waehl('Wo zieht Dennis ein?',t+` Solange kriegst du dort keine Miete. Schmeißt du ihn nicht in ${LEIH} Runden raus, behält er die Straße.`,L.map(i=>({t:FELDER[i].n,s:`${eu(Math.round(FELDER[i].p/2/5)*5)} jetzt, Rauswurf kostet ${eu(loesegeld(i))}`,c:VIERTEL[FELDER[i].g].c})));
async function leihen(p){const L=gebbar(p),k=await dennisWahl(p,L,'');if(k<0)return;verpfaenden(p,L[k]);klang('klopf');await sag(p,'dennis_0','Dennis zieht ein',`„Schöne Bude. Wo ist das Klo? Ach, egal.“ Er wohnt jetzt in ${FELDER[L[k]].n}, Frist bis Runde ${besitz(L[k]).h-1}.`)}
async function losWerden(p,i){geld(p,-loesegeld(i));delete besitz(i).h;klang('kaputt');await sag(p,'dennis_1','Dennis fliegt raus',`${FELDER[i].n} gehört wieder ganz ${p.du?'dir':p.n}. Die Tür hat er mitgenommen. ${p.du?'Und deine Zahnbürste.':'Und den Klodeckel.'}`)}
async function rauswurf(p){const L=verpf(p),k=await waehl('Dennis rausschmeißen','Er geht nur, wenn die Kohle stimmt.',L.map(i=>({t:FELDER[i].n,s:`${eu(loesegeld(i))}, Frist bis Runde ${besitz(i).h-1}`,c:VIERTEL[FELDER[i].g].c,x:p.geld<loesegeld(i)})));if(k>=0)await losWerden(p,L[k])}
/* Jemand landet dort, wo Dennis wohnt */
async function dennisFeld(p,i){const b=besitz(i),n=FELDER[i].n;if(b.o===p.id){const k=loesegeld(i),c=await frage(p,'dennis_0',n+': Dennis ist da',p.bot?`Er liegt auf dem Sofa von ${p.n}.`:'Er liegt auf deinem Sofa und isst deine Chips. Rausschmeißen?',[{t:'Rausschmeißen',s:eu(k),x:p.geld<k,b:p.geld-k>80?1:0},{t:'Lass ihn',s:`Frist bis Runde ${b.h-1}`,k:'d',b:.5}]);if(!c)await losWerden(p,i);return}
 klang('klatsch');const o=G.sp.find(q=>q.id===b.o);await sag(p,'dennis_1','Dennis macht auf!',pick([`Er macht Kampfsport. Im Flur. ${p.du?'Du zahlst':p.n+' zahlt'} ${ZOLL} €, damit er aufhört.`,`„Eintritt!“ ${p.du?'Du zahlst':p.n+' zahlt'} ihm ${ZOLL} €. ${o.du?'Du siehst':o.n+' sieht'} davon keinen Cent.`,`Er will Armdrücken. ${p.du?'Du gibst':p.n+' gibt'} ihm lieber gleich ${ZOLL} €.`]));return zahl(p,ZOLL)}
/* Rundenwechsel: erst mahnen, dann ist die Straße weg und wieder frei zu kaufen */
async function dennisFrist(){for(const i of Object.keys(G.bes).map(Number)){const b=G.bes[i];if(!b||!b.h)continue;const p=G.sp.find(q=>q.id===b.o);if(b.h===G.r+1&&!p.bot)await sag(p,'dennis_0','Letzte Runde für '+FELDER[i].n,`${p.du?'Schmeiß':p.n+', schmeiß'} Dennis jetzt raus (${eu(loesegeld(i))}, unter „Krumme Dinger“), sonst ist die Straße weg.`);
 if(b.h<=G.r){delete G.bes[i];klang('hammer');await sag(p,'dennis_1','Dennis macht Kasse',`Frist vorbei! Er hat ${FELDER[i].n} von ${p.du?'dir':p.n} beim Kartenspielen verzockt. Die Straße ist wieder frei.`)}}}
async function botDennis(p){for(const i of verpf(p).sort((a,b)=>anteil(p,b)-anteil(p,a)||besitz(a).h-besitz(b).h))if(p.geld-loesegeld(i)>=(besitz(i).h-G.r<3?40:140))await losWerden(p,i)}
