/* ===== Schulden begleichen: Straßen an den Vermieter geben oder an die Bank verscherbeln ===== */
/* Abgeben und verkaufen geht nur bei Farben ohne Bauten. Bauten gehen zuerst weg, die höchsten zuerst */
const ohneBau=(p,i)=>!gruppe(FELDER[i].g).some(j=>besitz(j)&&besitz(j).o===p.id&&besitz(j).l),gebbar=p=>buden(p).filter(i=>ohneBau(p,i)),
 rueckbau=p=>buden(p).filter(i=>besitz(i).l&&besitz(i).l===Math.max(...gruppe(FELDER[i].g).filter(j=>besitz(j)&&besitz(j).o===p.id).map(j=>besitz(j).l))),
 bankPreis=(i,q)=>Math.round((besitz(i).l?aus0(i):FELDER[i].p)*q/5)*5,rettbar=(p,an,q)=>buden(p).reduce((a,i)=>a+Math.round(aus0(i)*q/5)*5*besitz(i).l+(an?FELDER[i].p:Math.round(FELDER[i].p*q/5)*5),0)>=-p.geld;
/* Der Vermieter hat die Miete schon gutgeschrieben: Er gibt den Teil zurück, den die Straße abdeckt */
function abgeben(p,an,i){const n=Math.min(-p.geld,FELDER[i].p);p.geld+=n;an.geld-=n;G.bes[i].o=an.id}
function anBank(p,i,q){p.geld+=bankPreis(i,q);if(besitz(i).l)besitz(i).l--;else delete G.bes[i]}
async function begleichen(p,an,q){if(!rettbar(p,an,q))return;const weg=[],vk=[];
 const selbst=()=>{
  /* Computer: gibt die Straße her, bei der er am wenigsten verliert. Eine volle Farbe schenkt er ungern her */
  while(p.geld<0){const d=-p.geld,L=gebbar(p),ex=i=>(macht(an,i)?FELDER[i].p*.9:0)+(anteil(p,i)-1)*FELDER[i].p*.3;if(!L.length){const R=rueckbau(p)[0];if(R===undefined)break;anBank(p,R,q);vk.push(R);continue}
   const g=L.filter(i=>FELDER[i].p>=d).map(i=>({i,v:FELDER[i].p-d+ex(i)})),b=L.filter(i=>bankPreis(i,q)>=d).map(i=>({i,bank:1,v:FELDER[i].p-bankPreis(i,q)+(anteil(p,i)-1)*FELDER[i].p*.3})),w=[...g,...b].sort((x,y)=>x.v-y.v)[0]||{i:L.sort((x,y)=>FELDER[y].p-ex(y)-FELDER[x].p+ex(x))[0]};
   if(w.bank){anBank(p,w.i,q);vk.push(w.i)}else{abgeben(p,an,w.i);weg.push(w.i)}}};
 if(p.bot){if(!an)return;selbst()}
 else while(p.geld<0){const d=eu(-p.geld),L=an?gebbar(p):[],wer=p.du?'Dir fehlen':p.n+', dir fehlen';let a=1;
  if(L.length){a=await waehl(`${wer} ${d}`,`Womit zahlst du ${an.n}?`,[{t:'Mit einer Straße',s:`${an.n} nimmt sie zum vollen Kaufpreis. Wechselgeld gibt’s nicht`,c:'#2f8a3a'},{t:'Was verscherbeln',s:`Die Bank zahlt ${q>.5?'dir 80 %':'nur die Hälfte'}, was übrig ist, behältst du`,c:'#a3262f'}],'Mach du das für mich');if(a<0){selbst();break}}
  if(a===0){const S=[...L].sort((x,y)=>FELDER[x].p-FELDER[y].p),k=await waehl('Welche Straße gibst du her?',`Du schuldest ${an.n} noch <b>${d}</b>.`,S.map(i=>({t:FELDER[i].n,s:`zählt ${eu(FELDER[i].p)}${FELDER[i].p<-p.geld?', reicht nicht ganz':''}${macht(an,i)?`, macht ${an.n} die Farbe voll!`:''}`,c:VIERTEL[FELDER[i].g].c})));if(k<0)continue;abgeben(p,an,S[k]);weg.push(S[k]);klang('stempel')}
  else{const B=[...rueckbau(p),...gebbar(p)],k=await waehl(L.length?'Was verscherbelst du?':`${wer} ${d}`,L.length?`Es fehlen noch <b>${d}</b>.`:'Du musst was verscherbeln. Bauten gehen vor den Straßen weg.',B.map(i=>({t:besitz(i).l?`${FELDER[i].n}: ${AUSBAU[besitz(i).l]}`:FELDER[i].n,s:`${besitz(i).l?'eine Stufe abreißen':'Straße weg'}, bringt ${eu(bankPreis(i,q))}`,c:VIERTEL[FELDER[i].g].c})),L.length?'Zurück':'Mach du das für mich');if(k<0){if(L.length)continue;break}anBank(p,B[k],q);klang('kasse')}}
 if(vk.length)await sag(p,'e_2','Notverkauf',`${p.du?'Du verscherbelst':p.n+' verscherbelt'} an die Bank: ${[...new Set(vk)].map(i=>besitz(i)&&besitz(i).o===p.id?'Bauten in '+FELDER[i].n:FELDER[i].n).join(', ')}.`);
 if(!weg.length)return;const N=weg.map(i=>FELDER[i].n).join(' und ');
 klang('stempel');if(p.bot||an.bot)await sag(p.bot&&!an.bot?an:p,an.id,'Bezahlt mit Straßen',`${name(p)} ${p.du?'hast':'hat'} kein Geld mehr und ${p.du?'zahlst':'zahlt'} mit ${N}. ${weg.length>1?'Die gehören':'Die gehört'} jetzt ${an.du?'dir':an.n}.`);
 else await sag(p,an.id,'Bezahlt mit Straßen',`${N} ${weg.length>1?'gehören':'gehört'} jetzt ${an.n}.`);
 for(const g of new Set(weg.map(i=>FELDER[i].g)))if(satz(an,g))await sag(an,'e_3',VIERTEL[g].n+' komplett!',`Alle Straßen gehören ${an.du?'dir':an.n}. Ab jetzt doppelte Grundmiete, und hier darf gebaut werden.`)}
