// ================= NEUE GETRÄNKE: KEILERKOTZE (k) + BILLOPISSE (d) =================
const DRK={k:{st:'kk',n:'Keilerkotze',one:'Keilerkotze',e:'🐗',sips:2,bs:.62},d:{st:'bp',n:'Couchpotato',one:'Dose Couchpotato',e:'🥔',sips:3},g:{st:'gk',n:'Glühkotze',one:'Glühkotze',e:'🍷',sips:3,bs:1.12}};
const DTYPES=['k','d','g'];
function dStock(t){return t==='b'?S.beer:(S[DRK[t].st]||0)}
function curType(){const s=S.dsel||'b';if(dStock(s)>0)return s;for(const t of['b'].concat(DTYPES))if(dStock(t)>0)return t;return s}
function crateKey(){const t=curType();if(t==='b')return S.beer>0?'sixpack_'+Math.min(6,S.beer):(SP.sixpack_trash&&SP.sixpack_trash.naturalWidth?'sixpack_trash':'sixpack_0');
 const n=dStock(t),k=n>0?t+'_six_'+Math.min(6,n):t+'_six_trash';return SP[k]&&SP[k].naturalWidth?k:'sixpack_'+Math.min(6,n)}
function crateCnt(){return dStock(curType())}
SHOP.splice(SHOP.findIndex(x=>x.n==='Sixpack')+1,0,
 {n:'Keilerkotze 6er „Der Keiler schielt zurück“',p:6,d:'+6 Kräuterschnaps. Haut doppelt rein',f:()=>{S.kk=(S.kk||0)+6;S.dsel='k';return'Sechs Mal Keilerkotze. Der Name ist Programm.'}},
 {n:'Couchpotato 6er Dosen',p:2.5,d:'+6 Dosen Kartoffel-Lager. Mild, süffig, macht träge',f:()=>{S.bp=(S.bp||0)+6;S.dsel='d';return'Sechs Dosen Couchpotato. Kartoffel-Lager. Endlich ein Bier, das genauso faul ist wie du.'}});
// Leergut-Sorte merken
function epPush(b){if(!b||b.ep||b.sekt)return;b.ep=1;S.epend=(S.epend||[]).concat(b.t||'b').slice(-40)}
const _syncE=syncESlots;syncESlots=function(max,cnt){const before=new Set(S.eslots||[]);const a=_syncE(max,cnt);if(!S.etype)S.etype={};
 for(const i of a)if(!before.has(i)&&S.etype[i]==null)S.etype[i]=(S.epend&&S.epend.length)?S.epend.shift():'b';
 for(const k of Object.keys(S.etype))if(!a.includes(+k))delete S.etype[k];return a};
const _toBasketD=toBasket;toBasket=function(all,p){_toBasketD(all,p);if(all){S.etype={};S.epend=[]}};
// Liegende Leergut-Bilder: Länge echt, Höhe aus dem Bild
function lyH(k,len){const i=SP[k];return i&&i.naturalWidth?len*i.naturalHeight/i.naturalWidth:len*.45}
function drawEmptyAlt(p,i,bh){const t=S.etype&&S.etype[i];if(!t||t==='b')return false;
 if(DRK[t]&&DRK[t].bs){if(!(SP[t+'_empty_0']&&SP[t+'_empty_0'].naturalWidth))return false;const bh2=bh*DRK[t].bs;if(p.lying){const k=t+'_empty_'+(p.flip?3:2),lw=bh2,lh2=lyH(k,lw);cx.rotate(p.r*.35);spr(k,{x:-lw/2,y:-lh2,w:lw,h:lh2});EH.push({x:p.x-lw/2,y:p.y-lh2-8,w:lw,h:lh2+8,si:i})}
  else{const k=t+'_empty_'+(i%2),bw=bh2*.48;cx.rotate(p.r);spr(k,{x:-bw/2,y:-bh2,w:bw,h:bh2});EH.push({x:p.x-bw/2,y:p.y-bh2,w:bw,h:bh2,si:i})}return true}
 // Dose
 const ch=bh*.62,cw=ch*.42;const v=p.lying?(p.flip?3:2):(i%3===2?4:i%2);const k='d_empty_'+v;
 if(p.lying||v===4){const lw=bh*(v===4?.6:.68),lh2=lyH(k,lw);cx.rotate(p.r*.35);if(!spr(k,{x:-lw/2,y:-lh2,w:lw,h:lh2}))canFb(-lw/2,-lh2,lw,lh2,true);EH.push({x:p.x-lw/2,y:p.y-lh2-8,w:lw,h:lh2+8,si:i})}
 else{cx.rotate(p.r);if(!spr(k,{x:-cw/2,y:-ch,w:cw,h:ch}))canFb(-cw/2,-ch,cw,ch,false);EH.push({x:p.x-cw/2,y:p.y-ch,w:cw,h:ch,si:i})}return true}
function canFb(x,y,w,h,ly){cx.fillStyle='#e8c62a';cx.fillRect(x,y,w,h);cx.fillStyle='#f4f0e4';if(ly)cx.fillRect(x+w*.3,y,w*.3,h);else cx.fillRect(x,y+h*.35,w,h*.3);cx.fillStyle='#b9bcbf';if(ly)cx.fillRect(x+w*.9,y,w*.1,h);else cx.fillRect(x,y,w,h*.08)}
// Nehmen
const _takeBeerD=takeBeer;takeBeer=function(cold){const t=cold?'b':curType();if(t==='b')return _takeBeerD(cold);
 if(S.bottle&&S.bottle.sips>0)return _takeBeerD(cold);
 if(dStock(t)<=0){toast(pick({d:['Keine Couchpotato mehr, du Suffkopf. Der Sixpack ist leerer als dein Kopf.','Alle Dosen weg. Ruf Rudi an oder geh einkaufen, du faule Kartoffel.'],k:['Keilerkotze alle. Der Keiler ist weggelaufen, genau wie deine Ex.'],g:['Glühkotze alle. Weihnachten ist für dich gelaufen.']}[t]||[T('noBeer')]));snd('bad');return}
 if(S.bottle){if(!S.bottle.sekt){epPush(S.bottle);S.empties++;S.pfandStock++}S.bottle=null}
 S[DRK[t].st]--;S.bottle={sips:DRK[t].sips,cold:false,opened:false,t};S.dsel=t;addXP(1);snd('pop');doneHint('beer');checkAch();
 if(Math.random()<.4&&DRK[t].take)toast(pick(DRK[t].take))};
if(typeof sektTap==='function'){const _st=sektTap;sektTap=function(){if(S.bottle&&S.bottle.sips<=0)epPush(S.bottle);return _st()}}
const _openD=openBottle;openBottle=function(){const b=S.bottle;if(!b||!b.t||b.opened!==false)return _openD();b.opened=true;vib(30);
 snd(b.t==='d'?'canopen':'screwcap');handAnim.capT=0;if(DRK[b.t].open)toast(pick(DRK[b.t].open));doneHint('open')};
const _sipD=sip;sip=function(){const b=S.bottle,s0=b&&b.sips;_sipD();if(!b||!b.t||b.sips===s0)return;
 if(b.t==='k'){S.prom+=.22;S.th+=5;S.bo=Math.max(0,S.bo-5);if(b.sips>0&&Math.random()<.18+S.prom*.06){setTimeout(()=>{if(S.bottle!==b)return;snd('retch');vib([80,40,160]);b.sips=0;epPush(b);S.bottle=null;S.empties++;S.pfandStock++;toast(pick(['Würg. Der Keiler will wieder raus. Du gibst auf, die Flasche fliegt in die Ecke.','Uargh. Dein Magen sagt Nein. Der Rest Keilerkotze ist jetzt Leergut.','Bäh. Schmeckt wie ein nasser Hund im Wald. Schluss damit, ab in die Ecke.']))},700)}
  else if(b.sips===0&&Math.random()<.4)setTimeout(()=>{snd('retch');toast(pick(['Brrrr. Der Keiler kotzt innerlich mit.','Leer. Du schüttelst dich wie ein nasser Köter.']))},700)}
 else if(DRK[b.t].fx)DRK[b.t].fx(b);
 if(b.t==='d'){S.prom=Math.max(0,S.prom-.08);if(b.sips===0&&Math.random()<.4)setTimeout(()=>{snd('burp');toast(pick(['Rülps. Selbst dein Rülpser schmeckt nach Discounter.','Dose leer. Zerdrückt am Kopf. Aua.']))},600)}
 if(b.sips<=0)epPush(b);clampAll()};
// linke Hand: eigene Bilder für Flasche/Dose
const _bareKeyD=bareKey;bareKey=function(arm,key){const r=_bareKeyD(arm,key);const t=S.bottle&&S.bottle.t;
 if(arm==='l'&&t&&/^(lh_(full|open|empty)|drink_[123])$/.test(key)&&DRK[t]){const suf=/_w$/.test(r)?'_w':/_bare$/.test(r)?'_bare':(isW()?'_w':'');for(const k of[t+'_'+key+suf,t+'_'+key]){if(SP[k]&&SP[k].naturalWidth)return k}}return r};
// Auswahl-Knöpfe am Sixpack, wenn mehrere Sorten da sind
function drawDrinkChips(){if(!L.roomMode)return;const ts=['b'].concat(DTYPES).filter(t=>dStock(t)>0);if(ts.length<2)return;const c=L.crate,cur=curType(),r=Math.max(13,c.w*.085);
 ts.forEach((t,j)=>{const x=c.x+r+j*(r*2.3),y=c.y-r*.2;cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=t===cur?'#f2b632':'#000b';cx.fill();cx.lineWidth=2;cx.strokeStyle='#fff8';cx.stroke();
  cx.font=Math.round(r*1.05)+'px sans-serif';cx.textAlign='center';cx.textBaseline='middle';const ic=SP['ico_'+t];if(ic&&ic.naturalWidth){const q=r*1.5;cx.drawImage(ic,x-q/2,y-q/2,q,q)}else cx.fillText(t==='b'?'🍺':DRK[t].e,x,y+1);cx.textBaseline='alphabetic';hit('dsel_'+t,{x:x-r,y:y-r,w:r*2,h:r*2})})}
const _tapD=tap;tap=function(id,p){if(id&&id.startsWith('dsel_')){S.dsel=id.slice(5);snd('pop');toast({b:'assibräu am Start.',k:'Keilerkotze am Start. Gott steh dir bei.',d:'Couchpotato am Start. Der Arsch wächst schon mit dem Sofa zusammen.'}[S.dsel]);return}return _tapD(id,p)};
// Größe/Lage an die Bier-Hand angleichen
function drinkBox(lb,lk){const i=SP[lk],bi=SP[lk.slice(2)];if(!i||!bi||!bi.naturalWidth)return lb;const s=Math.min(lb.w/bi.naturalWidth,lb.h/bi.naturalHeight),bw=bi.naturalWidth*s,bh=bi.naturalHeight*s,bx=lb.x+(lb.w-bw)/2;
 const big=/drink_2/.test(lk),h=bh*(big?.95:.9),w=h*i.naturalWidth/i.naturalHeight;return{x:big?bx:bx-bw*.04,y:lb.y+lb.h-h,w,h}}

// Kotzen = Flasche ist sofort Leergut
const _pukeD=puke;puke=function(){const b=S.bottle;if(b&&b.sips>0){b.sips=0;S.bottle=null;if(!b.sekt){epPush(b);S.empties++;S.pfandStock++}setTimeout(()=>toast(pick(['Beim Kotzen fliegt dir die Flasche aus der Hand. Leergut. Wie du.','Die Flasche ist weg, der Mageninhalt auch. Gleichstand.'])),4600)}return _pukeD.apply(this,arguments)};
// Beim Anbieten auswählen: Bier, Keilerkotze oder Couchpotato
const DRK_TXT={k:{e:'🐗',n:'Keilerkotze',re:[' – „Keilerkotze?! Willst du mich umbringen? … Noch einen.“',' – Ein Schluck, und das Gesicht verzieht sich wie ein Pavianarsch.',' – „Schmeckt wie Hustensaft aus dem Gully. Geil.“']},
 d:{e:'🥔',n:'Couchpotato',re:[' – „Kartoffelbier? Was kommt als Nächstes, Pommes-Schnaps? … Gib her.“',' – „Mild und süffig. Das Gegenteil von deiner Ex.“',' – „Schmeckt nach Sofa. Im guten Sinne. Glaub ich.“',' – „Die Kartoffel auf der Dose hat mehr erreicht als du.“']}};
function isDrinkOpt(o){if(!o||typeof o.f!=='function'||!/Bier|[Gg]eben|schenken|anbieten|ausgeben|Prost|[Ss]aufen|Runde/.test(o.t||''))return false;const src=o.f.toString()+(o.c?o.c.toString():'');return/S\.beer\s*(-=|--)|beer:\s*-|S\.beer\s*<|S\.beer\s*>=|S\.beer\s*>/.test(src)&&!/S\.beer\s*\+=/.test(o.f.toString())}
function asDrink(t,fn){return function(){const st=DRK[t].st,b0=S.beer;S.beer=S[st]||0;let r;try{r=fn.apply(this,arguments)}finally{S[st]=Math.max(0,S.beer);S.beer=b0}
 const T=DRK_TXT[t];if(r&&typeof r==='object'){if(typeof r.say==='string'&&!/[Kk]ein|nix|nichts/.test(r.say.slice(0,30)))r.say=r.say.replace(/Bier(e|en|chen)?/g,T.n)+pick(T.re);if(typeof r.fx==='string')r.fx=r.fx.replace(/Bier/g,T.n)}return r}}
function drinkOpts(opts,live){if(!Array.isArray(opts)||opts._dx)return opts;const out=[];let any=false;for(const o of opts){if(!isDrinkOpt(o)){out.push(o);continue}const oi=out.length;out.push(o);
 for(const t of DTYPES){const st=DRK[t].st;if(live&&!((S[st]||0)>0))continue;const T=DRK_TXT[t];any=true;
  const lbl=/Bier/.test(o.t)?o.t.replace(/🍺|🍻/,T.e).replace(/ein Bier/g,'eine '+T.n).replace(/Bier(e|en|chen)?/g,T.n):T.e+' '+o.t.replace(/^\S*[^\wÄÖÜäöü\s]\s*/,'')+': '+T.n;const v=Object.assign({},o,{t:lbl,f:asDrink(t,o.f)});
  if(!live){const c0=o.c?asDrink(t,o.c):null;v.c=function(){return (S[st]||0)>0&&(!c0||c0.apply(this,arguments))}}else if(o.c)v.c=asDrink(t,o.c);
  out.push(v)}
  if(out.length>oi+1&&!/Bier/.test(o.t))out[oi]=Object.assign({},o,{t:'🍺 '+o.t+': Bier'})}
 if(!any&&live)return opts;out._dx=1;return out}
const _visitD=visit;visit=function(who,text,opts,pose){return _visitD(who,text,drinkOpts(opts,true),pose)};
const _cardD=showCard;showCard=function(title,text,opts){return _cardD(title,text,drinkOpts(opts,true))};
try{const g=drinkOpts(GUEST_COMMON,false);GUEST_COMMON.length=0;g.forEach(o=>GUEST_COMMON.push(o));for(const k in GUESTS){const G=GUESTS[k];if(Array.isArray(G.own)){const a=drinkOpts(G.own,false);G.own.length=0;a.forEach(o=>G.own.push(o))}}}catch(e){}
// Tattoos auf den neuen Handbildern (nackter Arm und Frau)
(function(){const A={
 k_bare:[[[.2,.75,.26,-.6],[.38,.32,.14,-.4],[.3,.55,.15,-.6]],[[.15,.8,.24,-.5],[.32,.3,.14,-.3],[.25,.58,.15,-.5]],[[.1,.82,.18,-.4],[.4,.12,.13,-.1],[.18,.5,.13,-.4]]],
 d_bare:[[[.2,.75,.26,-.6],[.38,.35,.14,-.4],[.3,.55,.15,-.6]],[[.15,.8,.24,-.5],[.32,.3,.14,-.3],[.25,.58,.15,-.5]],[[.12,.78,.18,-.4],[.38,.13,.13,-.1],[.2,.47,.13,-.4]]],
 k_w:[[[.13,.85,.22,-.6],[.38,.42,.14,-.5],[.25,.65,.14,-.6]],[[.15,.85,.22,-.5],[.42,.3,.14,-.4],[.3,.6,.14,-.5]],[[.1,.85,.16,-.3],[.45,.12,.12,0],[.2,.55,.12,-.3]]],
 d_w:[[[.18,.88,.2,-.6],[.4,.5,.14,-.5],[.3,.72,.14,-.6]],[[.15,.85,.22,-.5],[.35,.35,.14,-.4],[.28,.62,.14,-.5]],[[.08,.82,.16,-.3],[.4,.12,.12,0],[.16,.5,.12,-.3]]]};
 A.g_bare=A.d_bare;A.g_w=A.d_w;
 for(const g in A){const[t,suf]=g.split('_');['lh_full','lh_open','lh_empty','drink_1'].forEach(s=>TAT_ANCHOR[t+'_'+s+'_'+suf]=A[g][0]);TAT_ANCHOR[t+'_drink_3_'+suf]=A[g][1];TAT_ANCHOR[t+'_drink_2_'+suf]=A[g][2]}})();

Object.assign(DRK.k,{take:['Eine Keilerkotze. Der Keiler auf dem Etikett schielt dich an. Du schielst zurück.','Kräuterschnaps. Für die Verdauung. Und gegen das Leben.'],open:['Deckel ab. Es riecht nach Hustensaft und Waldboden.','Aufgeschraubt. Der Keiler grinst. Gleich grinst du auch.']});
Object.assign(DRK.d,{take:['Eine Couchpotato. Die Kartoffel auf der Dose liegt genauso faul rum wie du.','Dose Couchpotato. Kartoffel-Lager. Wenigstens eine Kartoffel in deinem Leben, die nicht du bist.','Couchpotato. Die Brauerei hat dich offensichtlich gekannt.'],open:['Zzzisch. Die Lasche bricht fast ab. Wie dein Rücken.','Dose auf. Der Schaum läuft über deine Finger. Abschlecken, du Sau.','Zisch. Der Sound deiner Kindheit.']});

// Bestände nie negativ (alte Spielstände reparieren)
{const _caD=clampAll;clampAll=function(){for(const t of DTYPES){const k=DRK[t].st;if(S[k]<0)S[k]=0}return _caD.apply(this,arguments)}}
// ================= WEIHNACHTEN 2: GLÜHKOTZE + HEILIGABEND MIT MUTTI =================
Object.assign(DRK.g,{take:['Eine Glühkotze. Kalt. Mikrowelle ist kaputt. Egal.','Glühkotze. Riecht nach Weihnachtsmarkt und Erbrochenem. Also nach Weihnachtsmarkt.'],
 open:['Deckel ab. Zimt, Nelken und Verzweiflung.','Aufgedreht. Das Rentier auf dem Etikett hat schon mehr Promille als du.'],
 fx:b=>{S.prom+=.08;S.bo=Math.max(0,S.bo-6);if(b.sips===0&&Math.random()<.4)setTimeout(()=>toast(pick(['Glühkotze leer. Dir ist warm. Von innen und in der Hose.','Leer. Du singst „Stille Nacht“. Herr Brandt klopft an die Wand.'])),700)}});
DRK_TXT.g={e:'🍷',n:'Glühkotze',re:[' – „Glühkotze? Kalt?! … Ach, scheiß drauf. Frohes Fest.“',' – „Schmeckt wie Weihnachten in der Bahnhofsmission. Lecker.“',' – Nach zwei Schluck fängt das Singen an.']};
SHOP.splice(SHOP.findIndex(x=>/^Couchpotato/.test(x.n))+1,0,
 {n:'Glühkotze 6er „Erwärmen und bereuen“',p:5,d:'Nur in der Weihnachtszeit. Wärmt, knallt, klebt',c:()=>!!xSeason(),f:()=>{S.gk=(S.gk||0)+6;S.dsel='g';return'Sechs Mal Glühkotze. Ohne Topf. Kalt aus der Flasche, wie echte Profis.'}});

// ---- Heiligabend: Mutti Gisela ----
VIS.mutti={n:'Mutti',c:'#c0506a',h:'#c9b98a',s:.9};
const MUTTI_V={m:['Wann bringst du endlich mal ’ne Frau mit? Oder nimmt dich keine, weil du riechst wie ein Aschenbecher mit Fußpilz?','Dein Cousin Marcel hat ein Haus gebaut. Du hast nicht mal den Müll runtergebracht. Seit 2019.','Ich hab dich neun Monate getragen. Hätte ich gewusst, was rauskommt, hätte ich dich nach drei zurückgegeben.','Deine Hose ist fleckig. Ich will gar nicht wissen, wovon. Doch, ich weiß es. Ich hab dich großgezogen.','Andere Söhne schenken ihrer Mutter eine Reise. Du schenkst mir Fußpilz und Scham.','Hast du überhaupt einen Job? Pfand sammeln zählt nicht! Und Frau Kowalski befriedigen auch nicht!','Ich hab bei deiner Geburt 22 Stunden in den Wehen gelegen. Für DAS hier? Ich hätte lieber ’nen Hund geboren.','Die Nachbarn fragen, was aus dir geworden ist. Ich sag immer, du bist tot. Ist weniger peinlich.','Dein Vater ist abgehauen, als du drei warst. Ich versteh ihn immer besser.','Jessica war das Beste, was dir je passiert ist. Und sie hat dich verlassen. Was sagt dir das?','Du bist so fett geworden. Man sieht ja gar nicht mehr, wo das Sofa aufhört und du anfängst.','Dein Schwanz war schon als Baby enttäuschend klein. Die Hebamme hat gelacht. Ich auch.','Riecht hier nach Wichse und Verzweiflung. Lüftest du nie?','Weißt du, was ich jeden Abend bete? Dass du adoptiert bist.'],
 w:['Wann bringst du endlich mal ’nen Mann mit? Oder nimmt dich keiner, weil du schnarchst wie ein Walross mit Asthma?','Deine Cousine Jacqueline hat ein Haus gebaut. Du hast nicht mal den Müll runtergebracht. Seit 2019.','Ich hab dich neun Monate getragen. Hätte ich gewusst, was rauskommt, hätte ich dich nach drei zurückgegeben.','Deine Leggins sind fleckig. Ich will gar nicht wissen, wovon. Doch, ich weiß es. Rüttel-Rudi, oder?','Andere Töchter schenken ihrer Mutter eine Reise. Du schenkst mir Fußpilz und Scham.','Hast du überhaupt einen Job? Pfand sammeln zählt nicht! Und Fuggi-Dates auch nicht!','Ich hab bei deiner Geburt 22 Stunden in den Wehen gelegen. Für DAS hier? Ich hätte lieber ’ne Katze geboren.','Die Nachbarn fragen, was aus dir geworden ist. Ich sag immer, du bist tot. Ist weniger peinlich.','Dein Vater ist abgehauen, als du drei warst. Ich versteh ihn immer besser.','Ronny war das Beste, was dir je passiert ist. Und er hat dich verlassen. Was sagt dir das?','Du bist so fett geworden. Man sieht ja gar nicht mehr, wo das Sofa aufhört und du anfängst.','Dein Damenbart ist dichter als der von deinem Vater. Und der war Grieche.','Riecht hier nach Sekt, Schweiß und Verzweiflung. Lüftest du nie?','Weißt du, was ich jeden Abend bete? Dass du adoptiert bist.']};
const MUTTI_DRUNK=['Hicks. Du bist … du bist eigentlich ganz okay. Für ’nen Unfall.','Weißt du was? Dein Vater war auch so ’ne Flasche. Im Bett sowieso. Prost!','Ich hab früher auch gesoffen. Bei deiner Zeugung zum Beispiel. Auf ’nem Parkplatz. HAHAHA.','Mach mal Musik an! Helene! HELEEENE! Atemlos durch die Naaacht!','Ich sag dir was … dein Patenonkel Heinz … der war damals … ach, vergiss es. HICKS.','Ich lieb dich. Glaub ich. Wer bist du nochmal?'];
const MUTTI_KONTER=['Und wer hat dir bis 14 die Socken gekauft? Und die Unterhosen gewaschen? Mit Handschuhen!','Ich hab dir den Hintern abgewischt. Ich wisch dir gleich auch die Fresse ab.','Dein Vater hätte dir jetzt eine gescheuert. Wenn er nicht mit der Friseuse abgehauen wäre.','Werd nicht frech, sonst erzähl ich allen, dass du bis 12 ins Bett gemacht hast. Ich hab Fotos.','Halt die Klappe, du Kaiserschnitt-Versager.','Weißt du, warum du keine Geschwister hast? Weil ich nach dir aufgehört habe, Kinder zu wollen.','Deine Zeugnisse hab ich noch. Sport: 5. Charakter: 6. Hygiene: nicht bewertbar.'];
const DU_KONTER={m:['Mutti, dein Kartoffelsalat ist trockener als dein Liebesleben seit 1994.','Marcel hat das Haus nur, weil er Tante Inge an den Ehemann von Doris verpfiffen hat.','Du riechst nach Klosterfrau Melissengeist, Mottenkugeln und Neid.','Wenigstens hab ich keine Dauerwelle wie ein Pudel nach dem Föhn.','Papa ist nicht abgehauen. Der ist geflüchtet. Vor deinem Gesang.','Deine Plätzchen sind so hart, damit könnte man Herrn Brandt erschlagen.','Du hast mehr Falten als mein Sofa. Und das ist von 1987.','Wenn du so weitermachst, schenk ich dir zum Geburtstag einen Platz im Altersheim. Mit Ausblick auf die Mülltonnen.'],
 w:['Mutti, dein Kartoffelsalat ist trockener als dein Liebesleben seit 1994.','Jacqueline hat das Haus nur, weil sie mit dem Bauleiter mehr als nur den Grundriss besprochen hat.','Du riechst nach Klosterfrau Melissengeist, Mottenkugeln und Neid.','Wenigstens hab ich keine Dauerwelle wie ein Pudel nach dem Föhn.','Papa ist nicht abgehauen. Der ist geflüchtet. Vor deinem Gesang.','Deine Plätzchen sind so hart, damit könnte man Herrn Brandt erschlagen.','Du hast mehr Falten als mein Sofa. Und das ist von 1987.','Wenn du so weitermachst, schenk ich dir zum Geburtstag einen Platz im Altersheim. Mit Ausblick auf die Mülltonnen.']};
const DU_LUEGE=['Ich hab ’ne Beförderung gekriegt. Zum … Oberpfandbeauftragten.','Ich bin seit drei Wochen trocken. Das sind nur Deko-Flaschen.','Ich spar auf ein Haus. Das Geld liegt … unterm Sofa. Bei den Kippen.','Ich hab jemanden kennengelernt. Bei Fuggi. Sehr seriös. Arzt. Für Füße.','Ich mach ’ne Umschulung. Zum Influencer.','Die Flecken auf der Hose? Kakao. Nur Kakao.'];
const DU_BOMBE=['Ich hab im Keller deine Briefe von Onkel Heinz gefunden, Mutti. „Für meine heiße Gisela“. Soll ich sie vorlesen?','Ich weiß, dass du 1998 beim Bingo betrogen hast. Und mit dem Pfarrer auch.','Papa hat mir erzählt, warum er wirklich weg ist. Es hatte mit dir, einer Gurke und dem Kegelclub zu tun.','Oma hat mir vor ihrem Tod gesagt, dass du adoptiert bist. Von Zirkusleuten.'];
const MUTTI_ZWISCHEN=[['🔥 Die Gans!','Mutti hat die Gans im Ofen vergessen. Die Küche brennt fast. Ihr reißt beide die Fenster auf und beschuldigt euch gegenseitig.',{ma:1,peace:-10}],['📞 Tante Inge ruft an','Mutti stellt auf laut: „Inge, er ist genauso ein Versager wie erwartet!“ Inge lacht so laut, dass das Handy kratzt.',{ma:1,peace:-8}],['👊 Herr Brandt klopft','Herr Brandt brüllt durch die Wand: „RUHE DA DRÜBEN!“ Mutti brüllt zurück: „HALT DEIN MAUL, BRANDT, DU HAST NICHT MAL ’NE MUTTER!“ Kurz seid ihr ein Team.',{peace:15}],['🎁 Bescherung','Mutti überreicht dir ihr Geschenk: eine Packung Deo. Benutzt. „Damit du’s endlich lernst.“',{ma:1,peace:-5}],['🍪 Plätzchen-Attacke','Mutti stopft dir ein Plätzchen in den Mund, damit du still bist. Du brichst dir fast einen Zahn ab.',{ma:1}],['😭 Mutti weint plötzlich','„Ich wollte doch nur ein schönes Weihnachten …“ Drei Sekunden später: „… mit einem anderen Kind.“',{peace:-5}]];
function heiligDue(){const z=xSeason();return!!z&&z.day===24&&S.h.hlA!==z.y&&S.started&&S.hour>=12&&S.hour<23}
EVENTS.unshift({id:'heiligabend',prio:1,c:heiligDue,run:()=>{S.h.hlA=xSeason().y;save();
 visit('mutti',isW()?'Frohe Weihnachten, mein Mädchen! Ich hab Plätzchen gebacken. Mach auf, ich seh doch, dass du da bist. Ich rieche dich bis hier.':'Frohe Weihnachten, mein Junge! Ich hab Plätzchen gebacken. Mach auf, ich seh doch, dass du da bist. Ich rieche dich bis hier.',[
  {t:'🎄 Reinlassen',f:()=>{setTimeout(muttiDuel,2400);return{say:'Mutti stellt die Plätzchen hin, wischt mit dem Finger über den Tisch und guckt dich an. Es geht los.',pose:0}}},
  {t:'🙈 So tun, als wärst du nicht da',f:()=>{setTimeout(()=>toast('Mutti hat die Plätzchen vor die Tür gestellt. Mit Zettel: „Dein Vater hätte aufgemacht.“','',5000),3000);return{say:'Ich weiß, dass du da bist! Ich hör dich atmen! Dann eben nicht! Ich hab dich NEUN MONATE getragen!',fx:fx({bo:15,hu:-25}),pose:1}}}],0)}});
function muttiDuel(){if(busyUI){setTimeout(muttiDuel,1500);return}busyUI=true;const g=isW()?'w':'m';const RN=8;const V=MUTTI_V[g].slice().sort(()=>Math.random()-.5);
 const Z=MUTTI_ZWISCHEN.slice().sort(()=>Math.random()-.5);const zAt=new Set([2,5]);
 const st={r:0,me:0,ma:0,drunk:0,peace:60,bomb:true,thrown:false};
 const img=p=>{const k='mutti_'+p;return SP[k]&&SP[k].naturalWidth?`<img src="sprites/${k}.webp" alt="" style="height:150px;display:block;margin:0 auto">`:''};
 const bar=(l,v,c)=>`<div style="display:flex;align-items:center;gap:8px;font-size:12px;margin:3px 0"><span style="width:96px;text-align:left">${l}</span><div style="flex:1;height:9px;background:#0005;border-radius:5px;overflow:hidden"><div style="width:${Math.max(0,Math.min(100,v))}%;height:100%;background:${c}"></div></div></div>`;
 const drinkT=()=>['g','b','k','d'].find(t=>dStock(t)>0);
 const show=(pose,msg)=>{const said=st.drunk>=3?pick(MUTTI_DRUNK):V[st.r%V.length];const dt=drinkT();
  openModal(`<h2>🎄 Heiligabend mit Mutti</h2>${img(pose)}<p style="font-size:12px;color:var(--dim);margin:2px 0">Runde ${st.r+1} von ${RN} · Du ${st.me} : ${st.ma} Mutti</p>${bar('Familienfrieden',st.peace,st.peace<25?'#e44':'#6c6')}${bar('Mutti-Promille',st.drunk/3*100,'#d55')}${msg?`<p style="font-size:13px;color:var(--dim)">${esc(msg)}</p>`:''}<p style="font-size:17px">„${esc(said)}“</p>
   <div class="list"><button class="btn pri" data-m="k">🗯️ Kontern</button><button class="btn" data-m="l">🤥 Lügen</button>${st.bomb?'<button class="btn" data-m="b" style="background:#7a1a1a;color:#fff">💣 Familiengeheimnis auspacken (nur einmal)</button>':''}<button class="btn" data-m="s" ${dt?'':'disabled'}>${dt?(dt==='b'?'🍺':DRK[dt].e)+' Nachschenken ('+(dt==='b'?'Bier':DRK[dt].n)+')':'🍷 Nachschenken (nix da)'}</button><button class="btn" data-m="i">📺 Ignorieren und glotzen</button></div>`,
   ()=>bindAll({'[data-m]':el=>step(el.dataset.m)}))};
 const step=m=>{let msg='',pose=st.drunk>=3?2:0;const late=st.r>=5;
  if(m==='k'){if(Math.random()<(st.drunk>=3?.8:late?.5:.58)){st.me++;st.peace-=12;msg='Du: „'+pick(DU_KONTER[g])+'“ – Mutti schnappt nach Luft. Punkt für dich.';pose=st.drunk>=3?2:1}else{st.ma++;st.peace-=8;msg='Du setzt an, aber Mutti ist schneller: „'+pick(MUTTI_KONTER)+'“';pose=1}}
  else if(m==='l'){if(Math.random()<.6){st.me++;st.peace+=10;msg='Du: „'+pick(DU_LUEGE)+'“ – Mutti glaubt es. Fast. Punkt für dich.'}else{st.ma++;st.peace-=15;msg='Du: „'+pick(DU_LUEGE)+'“ – Mutti: „Lüg mich nicht an! Ich hab dich geboren, ich seh das an deiner Nase! Die hast du vom Briefträger!“';pose=1}}
  else if(m==='b'){st.bomb=false;if(Math.random()<.7){st.me+=2;st.peace-=35;msg='Du: „'+pick(DU_BOMBE)+'“ – Totenstille. Muttis Gebiss fällt in den Kartoffelsalat. Doppelpunkt für dich.';pose=3}else{st.ma+=2;st.peace-=25;msg='Du: „'+pick(DU_BOMBE)+'“ – Mutti lacht eiskalt: „Und ich weiß, dass du bis heute mit Licht an schläfst. Ich sag’s gleich in der Familiengruppe.“ Doppelpunkt für Mutti.';pose=1}}
  else if(m==='s'){const t=drinkT();if(t){if(t==='b')S.beer--;else S[DRK[t].st]--;S.empties++;S.pfandStock=(S.pfandStock||0)+1;S.epend=(S.epend||[]).concat(t);st.drunk++;st.peace+=8;msg=st.drunk>=3?'Mutti kippt die '+(t==='b'?'Flasche':DRK[t].n)+' auf ex. Ihre Brille rutscht. Sie fängt an zu singen.':st.drunk===2?'Mutti: „Noch einen. Aber nur, weil du so hässlich bist, dass ich’s nüchtern nicht aushalte.“':'Mutti nippt. „Na gut, einen. Aber nur für den Kreislauf.“';pose=st.drunk>=3?2:0}}
  else{st.ma++;st.peace-=10;msg='Du glotzt Fernsehen. Mutti stellt sich vor die Glotze und redet einfach lauter. Punkt für Mutti.';pose=1}
  st.r++;
  if(st.peace<=0&&!st.thrown){st.thrown=true;vib([120,60,200]);snd('smash');msg+=' – DAS REICHT! Mutti wirft die Plätzchendose nach dir. Volltreffer an die Stirn. Punkt für Mutti.';st.ma++;st.peace=15;pose=1}
  if(st.r>=RN)return finish();
  if(zAt.has(st.r)&&Z.length){const z=Z.shift();st.ma+=z[2].ma||0;st.peace=Math.max(0,Math.min(100,st.peace+(z[2].peace||0)));return openModal(`<h2>${esc(z[0])}</h2>${img(1)}<p style="font-size:13px;color:var(--dim)">${esc(msg)}</p><p>${esc(z[1])}</p><div class="list"><button class="btn pri" data-go>Weiter streiten</button></div>`,()=>bindAll({'[data-go]':()=>show(st.drunk>=3?2:1,'')}))}
  show(pose,msg)};
 const finish=()=>{let t,f,pose;
  if(st.drunk>=3){pose=2;t='Mutti schläft besoffen auf dem Sofa ein, die Kittelschürze hochgerutscht, und schnarcht „O Tannenbaum“. Vorher hat sie dir einen Zwanni in die Hand gedrückt: „Für Kippen. Sag’s nicht deinem Vater. Der Wichser.“';f={money:20,bo:-40,xp:18}}
  else if(st.me-st.ma>=3){pose=3;t='Mutti packt heulend die Plätzchen wieder ein. „Ich enterbe dich! Alles kriegt der Hund von Tante Inge!“ Tür knallt so hart, dass der Weihnachtsbaum umfällt. Totaler Sieg. Fühlt sich trotzdem scheiße an.';f={bo:-20,xp:20,hu:-20,chaos:8}}
  else if(st.me>st.ma){pose=3;t='Mutti geht heulend. „Das hätte dein Vater nie gesagt! Der hat gar nix gesagt, der war ja weg!“ Du hast gewonnen.';f={bo:-15,xp:14,hu:-20}}
  else if(st.ma>st.me){pose=1;t='Mutti hat gewonnen. Sie lässt dir ein Paar Socken da („Die alten riechen man ja bis zum Treppenhaus“), postet ein Foto von deiner Bude in die Familiengruppe und geht erhobenen Hauptes.';f={bo:25,xp:8}}
  else{pose=0;t='Unentschieden. Mutti drückt dich, sagt „Du bist trotzdem mein Kind. Leider.“ und steckt dir zehn Euro zu. Du heulst ein bisschen. Nur ein bisschen.';f={money:10,bo:-25,xp:12}}
  stat('heiligabend');openModal(`<h2>🎄 Frohe Weihnachten</h2>${img(pose)}<p>${esc(t)}</p><p style="font-size:13px;color:var(--dim)">Endstand: Du ${st.me} : ${st.ma} Mutti</p><div class="list"><button class="btn pri" data-ok>Frohes Fest, ihr Penner</button></div>`,()=>bindAll({'[data-ok]':()=>{closeModal();toast('Heiligabend überstanden.',fx(f),4000)}}))};
 show(0,'')}
// ================= EIGENE ICONS statt Emojis (sobald die Bilder da sind) =================
const ICO_BTN={bSnack:'snack',bShop:'shop',bPrank:'prank',bWash:'wash',bSleep:'sleep',bMenu:'menu'};
const ICO_EMO={'🔥':'fuggi','🏆':'rank','💾':'save','👫':'sex','🍺':'b','🐗':'k','🥫':'d','🍷':'g'};
function icoOk(k){const i=SP['ico_'+k];return!!(i&&i.complete&&i.naturalWidth)}
function icoImg(k,sz){return`<img src="sprites/ico_${k}.webp" alt="" style="width:${sz};height:${sz};object-fit:contain;vertical-align:middle;pointer-events:none">`}
function icoApply(){let n=0;for(const id in ICO_BTN){const el=document.getElementById(id),k=ICO_BTN[id];if(!el||el.dataset.ico)continue;if(icoOk(k)){const b=el.querySelector('.bdg');el.innerHTML=icoImg(k,'1.7em');if(b)el.appendChild(b);el.dataset.ico=1;n++}}return n}
const _openModalI=openModal;openModal=function(html,bind){if(typeof html==='string')html=html.replace(/(<button[^>]*>)\s*(🔥|🏆|💾|👫|🍺|🐗|🥫|🍷)/g,(m,a,e)=>icoOk(ICO_EMO[e])?a+icoImg(ICO_EMO[e],'1.35em'):m);return _openModalI(html,bind)};
{let tries=0;const iv=setInterval(()=>{icoApply();if(++tries>40)clearInterval(iv)},500)}
// ================= GROSSES UPDATE (Teil 1): Aufgaben, Wochen-Challenge, Rubbellos, Lotto, Trinkspiele =================
// ---- Zähler ----
if(typeof tSwipe==='function'){const _ts=tSwipe;tSwipe=function(){S.st.swipes=(S.st.swipes||0)+1;return _ts.apply(this,arguments)}}
{const _s=sip;sip=function(){const b=S.bottle,s0=b&&b.sips;_s();if(b&&b.sips===0&&s0>0){const t=b.t||'b';S.st['dr_'+t]=(S.st['dr_'+t]||0)+1;S.st.drinks=(S.st.drinks||0)+1}}}
const stN=k=>S.st[k]||0;
// ---- mehr Tagesaufgaben ----
QUESTS.push(
 {k:'keiler',n:'Trink {n} Keilerkotze',r:[2,4],g:()=>stN('dr_k'),xp:6},
 {k:'billo',n:'Vernichte {n} {Dose|Dosen} Couchpotato',r:[2,4],g:()=>stN('dr_d'),xp:4},
 {k:'gluh',n:'Trink {n} Glühkotze',r:[2,3],g:()=>stN('dr_g'),xp:5,ok:()=>!!xSeason()},
 {k:'insult',n:'Beleidige {n} Leute',r:[3,6],g:()=>S.h.insults||0,xp:4},
 {k:'puke',n:'Kotz {n} Mal auf den Teppich',r:[1,2],g:()=>S.st.puke||0,xp:10},
 {k:'swipe',n:'Wisch {n} Mal auf Fuggi',r:[10,20],g:()=>stN('swipes'),xp:1},
 {k:'los',n:'Rubbel {n} {Los|Lose}',r:[2,3],g:()=>stN('lose'),xp:5},
 {k:'dgame',n:'Gewinn {n} {Trinkspiel|Trinkspiele} gegen Gäste',r:[1,1],g:()=>stN('dgame'),xp:20});
// ---- Wochen-Challenge (echte Kalenderwoche) ----
const WEEKLY=[
 {k:'drinks',n:'Trink diese Woche {n} Getränke',v:40,g:()=>stN('drinks')},
 {k:'pfand',n:'Bring diese Woche {n} Pfandflaschen weg',v:50,g:()=>S.st.pfandBottles||0},
 {k:'insult',n:'Beleidige diese Woche {n} Leute',v:25,g:()=>S.h.insults||0},
 {k:'clean',n:'Putz diese Woche {n} Sauereien weg',v:20,g:()=>S.st.clean||0},
 {k:'los',n:'Rubbel diese Woche {n} Lose',v:10,g:()=>stN('lose')},
 {k:'dgame',n:'Gewinn diese Woche {n} Trinkspiele',v:3,g:()=>stN('dgame')},
 {k:'puke',n:'Kotz diese Woche {n} Mal',v:6,g:()=>S.st.puke||0}];
function weekId(){const d=typeof xNow==='function'?xNow():new Date();const m=new Date(d);m.setDate(m.getDate()-((m.getDay()+6)%7));return m.getFullYear()+'-'+(m.getMonth()+1)+'-'+m.getDate()}
function weekCheck(){if(!S.started)return;const id=weekId();if(!S.wk||S.wk.id!==id){const prev=S.wk&&S.wk.k;const W=WEEKLY.filter(w=>w.k!==prev)[RI(0,WEEKLY.length-2)];S.wk={id,k:W.k,n:W.v,base:W.g(),done:false}}
 const W=WEEKLY.find(w=>w.k===S.wk.k);if(!W||S.wk.done)return;if(W.g()-S.wk.base>=S.wk.n&&!busyUI){S.wk.done=true;S.trophies=(S.trophies||0)+1;addXP(100);S.money+=25;snd('lvl');vib([80,40,80,40,200]);stat('wochen-assi');
  openModal(`<h2>🏆 Wochen-Assi!</h2>${SP.pokal&&SP.pokal.naturalWidth?'<img src="sprites/pokal.webp" alt="" style="height:140px;display:block;margin:0 auto">':''}<p>Du hast die Wochen-Challenge geschafft: <b>${esc(W.n.replace('{n}',S.wk.n))}</b>.</p><p>Der goldene Kronkorken steht jetzt in deinem Regal. Neben dem Staub.</p><p style="color:#f2c14e;font-weight:800">XP +100 · Geld +25,00 €</p><div class="list"><button class="btn pri" data-ok>Ich bin der Größte</button></div>`,()=>bindAll({'[data-ok]':closeModal}))}}
setInterval(()=>{try{weekCheck()}catch(e){}},2000);
const _questMenuW=questMenu;questMenu=function(back){_questMenuW(back);try{weekCheck();const W=WEEKLY.find(w=>w.k===S.wk.k);if(!W)return;const pr=Math.min(S.wk.n,Math.max(0,W.g()-S.wk.base));
 const row=document.createElement('div');row.className='row'+(S.wk.done?' off':'');row.style.border='1px solid #f2c14e';row.innerHTML=`<div class="t"><b>${S.wk.done?'✔ ':''}🏆 Woche: ${esc(W.n.replace('{n}',S.wk.n))}</b><span>${pr} / ${S.wk.n} · XP +100 · 25,00 € · Pokal fürs Regal (${S.trophies||0} im Regal) · neu jeden Montag</span></div>`;
 const lst=M.querySelector('.list');if(lst)lst.insertBefore(row,lst.firstChild)}catch(e){}};
// Pokal im Regal
function drawTrophy(){if(!(S.trophies>0)||!L.roomMode||!L.mm)return;const p=L.mm(196,138),h=L.bottleH*.55;const im=SP.pokal;
 if(im&&im.naturalWidth){const w=h*im.naturalWidth/im.naturalHeight;cx.drawImage(im,p.x-w/2,p.y-h,w,h)}else{cx.fillStyle='#6b4a2a';cx.fillRect(p.x-h*.3,p.y-h*.25,h*.6,h*.25);cx.fillStyle='#e8b830';cx.beginPath();cx.arc(p.x,p.y-h*.55,h*.3,0,7);cx.fill();cx.strokeStyle='#a87a10';cx.lineWidth=2;cx.stroke()}
 if(S.trophies>1){cx.font='800 11px Nunito,sans-serif';cx.textAlign='center';cx.fillStyle='#000a';cx.fillRect(p.x+h*.25,p.y-h,22,15);cx.fillStyle='#fff';cx.fillText('×'+S.trophies,p.x+h*.25+11,p.y-h+11)}}
{const _ds=drawStash;drawStash=function(){const r=_ds.apply(this,arguments);try{drawTrophy()}catch(e){}return r}}

// ---- Rubbellos „GlücksPilz“ ----
const LOS_SYM=['🍄','🍺','💩','🚬','🐀','💰','🎟️'];
SHOP.push({n:'Rubbellos „GlücksPilz“',p:2,d:'Rubbeln und hoffen. Kleine Gewinne, Gutscheine, manchmal mehr.',f:()=>{setTimeout(scratchGame,150);return'Rubbel, du Zocker.'}});
function losVoucher(){const pool=SHOP.filter(it=>!/Rubbellos|Lotto/.test(it.n)&&!(it.w&&!isW())&&!(it.c&&!it.c())&&it.p<=8);return pick(pool)}
function scratchGame(){busyUI=true;const r=Math.random();let win=0,vou=null;S.st.loseSince=(S.st.loseSince||0)+1;
 if(S.st.loseSince>=10&&Math.random()<.2){win=100;S.st.loseSince=0}else if(r<.06)win=RI(10,20);else if(r<.2)vou=losVoucher();else if(r<.45)win=RI(1,5);
 const sym=win===100?'💰':win>=10?'🍄':vou?'🎟️':win>0?'🍺':null;
 let fields;if(sym){const oth=LOS_SYM.filter(s=>s!==sym);fields=[sym,sym,sym,...oth.sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5)}else{fields=[];const cnt={};while(fields.length<6){const s=pick(LOS_SYM);if((cnt[s]||0)<2){cnt[s]=(cnt[s]||0)+1;fields.push(s)}}}
 openModal(`<h2>🍄 GlücksPilz</h2><p style="font-size:13px;color:var(--dim)">Mit dem Finger freirubbeln. Drei gleiche Zeichen gewinnen.</p>
  <div id="losBox" style="position:relative;width:280px;height:348px;margin:8px auto;border-radius:12px;overflow:hidden;${SP.lotto_0&&SP.lotto_0.naturalWidth?'background:url(sprites/lotto_0.webp) center/100% 100%':'background:linear-gradient(135deg,#2f7a2f,#c9a227)'}"><div style="position:absolute;left:7%;top:45%;width:86%;height:41%;display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${fields.map(s=>`<div style="background:#e9e4d4;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:34px">${s}</div>`).join('')}</div><canvas id="scr" width="241" height="143" style="position:absolute;left:7%;top:45%;width:86%;height:41%;touch-action:none;cursor:crosshair;border-radius:6px"></canvas></div>
  <div class="list"><button class="btn" data-all>Alles auf einmal aufrubbeln</button></div><p id="scrRes" style="font-weight:800;text-align:center;min-height:22px"></p>`,()=>{
  const c=document.getElementById('scr'),x=c.getContext('2d');const g=x.createLinearGradient(0,0,241,143);g.addColorStop(0,'#bfc3c7');g.addColorStop(.5,'#eef0f2');g.addColorStop(1,'#9da2a8');x.fillStyle=g;x.fillRect(0,0,241,143);x.fillStyle='#777';x.font='900 22px Nunito,sans-serif';x.textAlign='center';x.fillText('RUBBEL MICH',120,78);
  let done=false,down=false,last=0;const fin=()=>{if(done)return;done=true;x.clearRect(0,0,241,143);S.st.lose=(S.st.lose||0)+1;const res=document.getElementById('scrRes');
   const ban=t=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:-10%;right:-10%;top:38%;transform:rotate(-12deg);background:linear-gradient(90deg,#e8b830,#fff1a8,#e8b830);color:#7a1a1a;font:900 20px Nunito,sans-serif;text-align:center;padding:6px 0;box-shadow:0 3px 10px #0008;letter-spacing:1px;pointer-events:none';d.textContent=t;document.getElementById('losBox').appendChild(d)};
   if(vou){const fxr=vou.f();snd('cash');ban('GUTSCHEIN!');res.innerHTML='Gutschein eingelöst: '+esc(vou.n)+(typeof fxr==='string'&&fxr.length<80?'<br><span style="font-weight:600;font-size:13px">'+esc(fxr)+'</span>':'')}
   else if(win){S.money+=win;snd('cash');ban(win===100?'HAUPTGEWINN 100 €!':'GEWINN '+eur(win));res.innerHTML='GEWINN! +'+eur(win)+(win===100?' – Heute wird gesoffen!':'');if(win===100)setTimeout(halfGone,RI(25,50)*1000)}else{snd('bad');S.st.loseNiete=(S.st.loseNiete||0)+1;res.textContent=pick(['NIETE. Wie erwartet. Wie du.','Niete. Für die 2 Euro hättest du fast einen Sechserpack Couchpotato bekommen.','Niete. Der Pilz lacht dich aus.'])}
   M.querySelector('.list').innerHTML=`<button class="btn pri" data-again ${S.money<2?'disabled':''}>Noch eins (2,00 €)</button><button class="btn" data-x>Fertig</button>`;
   bindAll({'[data-again]':()=>{if(S.money<2)return;S.money-=2;scratchGame()},'[data-x]':()=>{closeModal();if((S.st.loseNiete||0)%6===5)toast('Spielsucht? Quatsch. Nur noch eins.','')}})};
  const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*241/r.width,(e.clientY-r.top)*143/r.height]};
  const scr=e=>{if(!down||done)return;const[px,py]=at(e);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,15,0,7);x.fill();x.globalCompositeOperation='source-over';
   const now=performance.now();if(now-last>200){last=now;snd('wipe');const d=x.getImageData(0,0,241,143).data;let cl=0;for(let i=3;i<d.length;i+=40)if(d[i]<40)cl++;if(cl/(d.length/40)>.62)fin()}};
  c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);scr(e)};c.onpointermove=scr;c.onpointerup=()=>down=false;
  bindAll({'[data-all]':fin})})}

// ---- Lotto 6 aus 49 (Ziehung um 20 Uhr im Spiel) ----
SHOP.push({n:'Lottoschein „6 aus 49“',p:3,d:'Eine Ziehung, um 20 Uhr im Fernsehen. Jackpot 1.000.000 €',c:()=>!S.lotto,f:()=>{setTimeout(()=>lottoPick(1),150);return'Kreuz deine Zahlen an.'}},
 {n:'Lotto-Dauerschein 5 Tage',p:12,d:'Gleiche Zahlen, 5 Ziehungen hintereinander. Spart 3 €',c:()=>!S.lotto,f:()=>{setTimeout(()=>lottoPick(5),150);return'Kreuz deine Zahlen an.'}});
function lottoPick(days){days=days||1;busyUI=true;const sel=new Set();const draw=()=>{openModal(`<h2>🎱 Lotto 6 aus 49${days>1?' · '+days+' Tage':''}</h2><p style="font-size:13px;color:var(--dim)">${sel.size}/6 Kreuze. Ziehung ${S.hour<20?'heute':'morgen'} um 20 Uhr.</p><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:330px;margin:0 auto">${Array.from({length:49},(_,i)=>i+1).map(n=>`<button class="btn${sel.has(n)?' pri':''}" data-n="${n}" style="padding:6px 0;min-width:0;font-size:14px">${n}</button>`).join('')}</div>
  <div class="list" style="margin-top:10px"><button class="btn" data-qt>🎲 Quicktipp</button><button class="btn pri" data-go ${sel.size===6?'':'disabled'}>Schein abgeben</button></div>`,()=>bindAll({
  '[data-n]':el=>{const n=+el.dataset.n;if(sel.has(n))sel.delete(n);else if(sel.size<6)sel.add(n);draw()},
  '[data-qt]':()=>{sel.clear();while(sel.size<6)sel.add(RI(1,49));draw()},
  '[data-go]':()=>{S.lotto={nums:[...sel].sort((a,b)=>a-b),day:S.hour<20?S.day:S.day+1,left:days};closeModal();toast('Schein abgegeben: '+S.lotto.nums.join(', '),'Ziehung '+(S.lotto.day===S.day?'heute':'morgen')+' um 20 Uhr')}}))};draw()}
function lottoDue(){return!!S.lotto&&(S.day>S.lotto.day||(S.day===S.lotto.day&&S.hour>=20))&&!busyUI&&S.started}
setInterval(()=>{try{if(lottoDue())lottoDraw()}catch(e){}},2500);
function lottoDraw(){busyUI=true;const L0=S.lotto;S.lotto=(L0.left||1)>1?{nums:L0.nums,day:L0.day+1,left:L0.left-1}:null;S.st.lottoSince=(S.st.lottoSince||0)+1;const jack=S.st.lottoSince>=10&&Math.random()<.25;if(jack)S.st.lottoSince=0;let pool=Array.from({length:49},(_,i)=>i+1).sort(()=>Math.random()-.5).slice(0,6).sort((a,b)=>a-b);if(jack)pool=L0.nums.slice();else if(pool.every(n=>L0.nums.includes(n)))pool[0]=[...Array(49)].map((_,i)=>i+1).find(n=>!L0.nums.includes(n));const hit=pool.filter(n=>L0.nums.includes(n)).length;
 const pay={3:10,4:100,5:2000,6:1000000}[hit]||0;let shown=0;
 const show=()=>{openModal(`<h2>📺 Ziehung der Lottozahlen</h2><p style="font-size:13px;color:var(--dim)">Deine Zahlen: ${L0.nums.join(', ')}${(L0.left||1)>1?' · noch '+(L0.left-1)+' Ziehung'+(L0.left-1>1?'en':'')+' auf dem Schein':''}</p><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0">${pool.slice(0,shown).map(n=>`<div style="width:40px;height:40px;border-radius:50%;background:${L0.nums.includes(n)?'#f2c14e':'#eee'};color:#222;font:900 17px Nunito,sans-serif;display:flex;align-items:center;justify-content:center">${n}</div>`).join('')}</div>
  ${shown>=6?`<p style="font-weight:800;text-align:center">${hit} Richtige. ${pay?'GEWONNEN: '+(pay>=1e4?pay.toLocaleString('de-DE')+',00 €':eur(pay))+'!':pick(['Nix. Die Lottofee hat dich persönlich verarscht.','Niete. Zocker-Erwin lacht dich aus.','Wieder nix. Nächste Woche bestimmt. Wie immer.'])}</p><div class="list"><button class="btn pri" data-ok>${hit===6?'ICH BIN MILLIONÄR! Sofort zur Lottoannahme!':pay?'Ich bin reich!':'Scheiße'}</button></div>`:''}`,()=>bindAll({'[data-ok]':()=>{closeModal();if(hit===6){S.lotto=null;return jackpotStory()}if(pay){S.money+=pay;snd('cash');toast('Lottogewinn: '+eur(pay),'')}else{S.st.lottoLoss=(S.st.lottoLoss||0)+1}}}))};
 show();const iv=setInterval(()=>{shown++;snd('pop');show();if(shown>=6)clearInterval(iv)},900)}

// ---- Trinkspiele mit Gästen ----
const NOCHNIE=['Ich hab noch nie in ein Waschbecken gepinkelt.','Ich hab noch nie beim Sex an meine Ex gedacht.','Ich hab noch nie Frau Kowalski auf den Hintern geguckt.','Ich hab noch nie einen Döner aus dem Müll gegessen.','Ich hab noch nie im Treppenhaus gekotzt.','Ich hab noch nie meinen eigenen Furz gerochen und gesagt: „Geht doch.“','Ich hab noch nie auf Fuggi nach links gewischt und es danach bereut.','Ich hab noch nie Pfandflaschen aus dem Altglas geklaut.','Ich hab noch nie nackt die Tür aufgemacht.','Ich hab noch nie mit dem Pizzaboten geflirtet, um Rabatt zu kriegen.','Ich hab noch nie beim Arzt gelogen, wie viel ich trinke.','Ich hab noch nie ein Date auf der Couch eingeschlafen.','Ich hab noch nie Unterhosen zwei Wochen am Stück getragen.','Ich hab noch nie heimlich die Socken von jemand anderem angezogen.','Ich hab noch nie Herrn Brandt in die Fußmatte gerotzt.'];
const NN_YES=['Echt jetzt?! Mit WEM?!','HAHAHA, du Sau! Erzähl!','Wusste ich’s doch. Man sieht’s dir an.','Igitt. Und ich sitz auf deiner Couch.','Respekt. Ekelhaft, aber Respekt.'];
const NN_NO=['Lügner! Das hat Kevin anders erzählt!','Ja klar. Und ich bin die Queen.','Langweiler. Trink trotzdem.','Na gut. Glaub ich dir. Nicht.'];
const WOP_W=['Wann hast du zuletzt die Bettwäsche gewechselt?','Wer war der peinlichste Mensch, mit dem du je was hattest?','Hast du schon mal an einer Socke gerochen, um zu prüfen, ob sie noch geht?','Was ist das Ekligste, was du je gegessen hast?','Hast du schon mal auf Fuggi ein Foto von jemand anderem benutzt?'];
const WOP_P=[['Ruf Herrn Brandt an und stöhn ins Telefon',{neighbor:1,bo:-20,xp:4}],['Leck einmal über den Aschenbecher',{hu:10,bo:-10,xp:4,dirt:2}],['Trink auf ex, was gerade offen ist',{prom:.35,bo:-10,xp:3}],['Zeig deinen Arsch aus dem Fenster',{neighbor:1,bo:-25,xp:5}],['Schreib deinem Ex: „Ich vermiss dich“',{bo:15,xp:5}],['Iss eine Kippe. Nur ein Stück.',{hu:-5,bo:-10,xp:4}]];
const WOP_G=['muss Frau Kowalski einen Heiratsantrag machen','muss den Teppich ablecken. Da, wo du gekotzt hast','muss im Treppenhaus „Atemlos“ singen','muss dir die Füße massieren. Ohne Handschuhe','muss Herrn Brandts Fußmatte klauen'];
GUEST_COMMON.splice(Math.max(0,GUEST_COMMON.findIndex(o=>/Wettsaufen/.test(o.t))),0,
 {t:'🎲 Trinkspiel: „Ich hab noch nie …“',c:()=>S.beer+(S.kk||0)+(S.bp||0)+(S.gk||0)>=2,f:g=>{setTimeout(()=>gameNochNie(g),0);return{say:'Los geht’s!'}}},
 {t:'🍾 Flaschendrehen',f:g=>{setTimeout(()=>gameFlasche(g),0);return{say:'Los geht’s!'}}});
function useDrink(){for(const t of['b','d','g','k']){if(dStock(t)>0){if(t==='b')S.beer--;else S[DRK[t].st]--;S.empties++;S.pfandStock=(S.pfandStock||0)+1;S.epend=(S.epend||[]).concat(t);return true}}return false}
function gWho(g){return GUESTS[g.who].n}
function gameEnd(g,win,txt,f){if(win)S.st.dgame=(S.st.dgame||0)+1;g.mood=(g.mood||0)+1;stat('trinkspiel');
 openModal(`<div style="text-align:center"><img src="sprites/${sprKey(GUESTS[g.who].img)}.webp" alt="" style="height:120px;display:block;margin:4px auto"></div><h2>${win?'🏆 Gewonnen!':'💀 Verloren'}</h2><p>${esc(txt)}</p><div class="list"><button class="btn pri" data-ok>Weiter</button></div>`,()=>bindAll({'[data-ok]':()=>{closeModal();toast(win?'Trinkspiel gewonnen':'Trinkspiel verloren',fx(f||{}));setTimeout(()=>{try{promCheck()}catch(e){}},500)}}))}
function gameNochNie(g){busyUI=true;const Q=NOCHNIE.slice().sort(()=>Math.random()-.5).slice(0,6);let r=0,me=0,gu=0,sips=0;const n=gWho(g);
 const show=msg=>{openModal(`<div style="text-align:center"><img src="sprites/${sprKey(GUESTS[g.who].img)}.webp" alt="" style="height:110px;display:block;margin:4px auto"></div><h2>„Ich hab noch nie …“</h2><p style="font-size:12px;color:var(--dim)">Runde ${r+1} von 6 · Du hast ${me}× getrunken · ${esc(n)} ${gu}×</p>${msg?`<p style="font-size:13px;color:var(--dim)">${esc(msg)}</p>`:''}<p style="font-size:17px">${esc(Q[r])}</p><div class="list"><button class="btn pri" data-d="1">🍺 Trinken (hab ich schon)</button><button class="btn" data-d="0">🙅 Nicht trinken</button></div>`,()=>bindAll({'[data-d]':el=>{
  const d=el.dataset.d==='1';let m='';if(d){me++;sips++;S.prom+=.12;snd('gulp');m=n+': „'+pick(NN_YES)+'“'}else{if(Math.random()<.35){me++;sips++;S.prom+=.12;m=n+': „'+pick(NN_NO)+'“ Du musst trotzdem trinken.'}else m=n+' glaubt dir. Diesmal.'}
  if(Math.random()<.5){gu++;sips++;m+=' '+n+' trinkt auch. Interessant …'}
  r++;if(sips>=3){sips-=3;useDrink()}
  if(r>=6||gu>=4){clampAll();const win=gu>=4||me<gu;return gameEnd(g,win,gu>=4?n+' ist hackedicht und lallt nur noch „Ich hab noch nie … nie … HICKS“. Du hast gewonnen.':win?'Du hast weniger getrunken. Das heißt: Du hast entweder ein sauberes Leben oder lügst besser. Gewonnen.':'Du hast öfter getrunken als '+n+'. Jetzt wissen alle, was für ein Schwein du bist.',win?{xp:12,bo:-25}:{xp:5,bo:-15})}
  show(m)}}))};show('')}
function gameFlasche(g){busyUI=true;const n=gWho(g);let spin=0,pf=0,rot=0;
 const res=html=>openModal(html,()=>bindAll({'[data-sp]':go,'[data-w]':()=>{const q=pick(WOP_W);res(`<h2>Wahrheit</h2><p style="font-size:17px">${esc(n)}: „${esc(q)}“</p><div class="list"><button class="btn pri" data-a="h">😳 Ehrlich antworten</button><button class="btn" data-a="l">🤥 Lügen</button></div>`)},
  '[data-a]':el=>{const h=el.dataset.a==='h';if(h){S.bo=Math.max(0,S.bo-12);addXP(3)}else if(Math.random()<.5){S.prom+=.2}next(h?n+' kriegt sich nicht mehr ein vor Lachen. Das erzählt '+n+' im ganzen Haus.':Math.random()<.5?n+' glaubt dir kein Wort. Strafschluck!':n+' kauft dir die Lüge ab. Glück gehabt.')},
  '[data-p]':()=>{const d=pick(WOP_P);res(`<h2>Pflicht</h2><p style="font-size:17px">${esc(n)}: „${esc(d[0])}!“</p><div class="list"><button class="btn pri" data-pd>💪 Machen</button><button class="btn" data-pn>🍺 Kneifen (zwei Strafschlucke)</button></div>`);M._d=d},
  '[data-pd]':()=>{const d=M._d;pf++;fx(d[1]);next('Du hast es wirklich gemacht. '+n+' filmt alles. Das landet in der Hausgruppe.')},
  '[data-pn]':()=>{S.prom+=.25;next('Feigling. '+n+' gackert wie ein Huhn.')},
  '[data-gd]':el=>{next(n+' '+WOP_G[+el.dataset.gd]+'. '+pick(['Und macht es tatsächlich. Unfassbar.','Und kneift. Strafschluck für '+n+'.','Und macht es halb. Zählt trotzdem.']));pf+=.5}}));
 const next=msg=>{spin++;if(spin>=4){clampAll();useDrink();const win=pf>=2;return gameEnd(g,win,win?'Du hast mehr Pflichten durchgezogen als jeder normale Mensch. Ehrenlos, aber gewonnen.':'Zu viel gekniffen. '+n+' nennt dich ab jetzt nur noch „Lusche“.',win?{xp:12,bo:-30}:{xp:4,bo:-10})}
  res(`<h2>🍾 Flaschendrehen</h2><p style="font-size:13px;color:var(--dim)">Dreh ${spin+1} von 4</p><p>${esc(msg)}</p><div class="list"><button class="btn pri" data-sp>Flasche drehen</button></div>`)};
 const go=()=>{const me=Math.random()<.55;rot+=1080+(me?180:0)+RI(-20,20)-(rot%360);snd('whoosh');
  res(`<h2>🍾 Flaschendrehen</h2><div style="height:150px;display:flex;align-items:center;justify-content:center;position:relative"><span style="position:absolute;top:0;font-weight:800">${esc(n)}</span><span style="position:absolute;bottom:0;font-weight:800">Du</span><div id="fb" style="font-size:64px;transition:transform 1.6s cubic-bezier(.2,.8,.3,1);transform:rotate(0deg)">🍾</div></div><p id="fr" style="min-height:22px"></p><div class="list" id="fl"></div>`);
  requestAnimationFrame(()=>{const b=document.getElementById('fb');if(b)b.style.transform='rotate('+(rot+(me?45:225))+'deg)'});
  setTimeout(()=>{const fr=document.getElementById('fr'),fl=document.getElementById('fl');if(!fr)return;
   if(me){fr.textContent='Die Flasche zeigt auf DICH.';fl.innerHTML='<button class="btn" data-w>Wahrheit</button><button class="btn pri" data-p>Pflicht</button>'}
   else{fr.textContent='Die Flasche zeigt auf '+n+'. Du darfst eine Pflicht aussuchen:';const o=WOP_G.map((t,i)=>[t,i]).sort(()=>Math.random()-.5).slice(0,3);fl.innerHTML=o.map(([t,i])=>`<button class="btn" data-gd="${i}">${esc(n)} ${esc(t)}</button>`).join('')}
   res(M.innerHTML)},1750)};
 res(`<h2>🍾 Flaschendrehen</h2><p>Vier Mal drehen. Zeigt die Flasche auf dich: Wahrheit oder Pflicht. Zeigt sie auf ${esc(n)}: Du denkst dir was Fieses aus.</p><div class="list"><button class="btn pri" data-sp>Flasche drehen</button></div>`)}

// ---- Gewonnen? Nicht lange. ----
function halfGone(){if(!S.started)return;if(busyUI||VISIT){setTimeout(halfGone,8000);return}const h=Math.min(50,Math.max(0,Math.floor(S.money/2)));if(h<=0)return;S.money-=h;snd('bad');vib([60,40,60]);
 const w=isW();const t=pick([['Kevin','Kevin steht vor der Tür: „Bro, du hast doch gewonnen. Ich brauch 50 für … Dinge.“ Er nimmt sie einfach aus deinem Portemonnaie und rennt.'],['Der Vermieter','Der Vermieter riecht Geld durch drei Wände: „Mietnachzahlung. Nebenkosten. Gefühlte Kosten.“ 50 Euro weg.'],['Hosentasche','Deine Jogginghose hat ein Loch. Ein großes. Die Hälfte vom Gewinn liegt jetzt irgendwo im Treppenhaus. Frau Kowalski hat sie gefunden. Und behalten.'],['Mutti','Mutti ruft an: „Ich hab gehört, du hast gewonnen? Du schuldest mir noch 50 Euro für die Zahnspange von 2004.“ Sie kommt sie gleich holen. Sie ist schon da.'],['Herr Brandt','Herr Brandt hat dich beim Jubeln gehört und sofort eine Rechnung für „Lärmbelästigung und seelische Grausamkeit“ unter der Tür durchgeschoben. Du zahlst, weil du zu besoffen zum Streiten bist.']]);
 showCard('💸 '+t[0],t[1],[{t:'Scheiße',f:()=>({say:'Minus '+eur(h)+'. Gewonnen ist eben nur geliehen.',fx:fx({bo:15})})},{t:'Heulen',f:()=>({say:'Du heulst. Die 50 Euro kommen trotzdem nicht wieder.',fx:fx({bo:10})})}])}
function jackpotStory(){busyUI=true;const w=isW(),mio='1.000.000,00 €';
 const scenes=[
  ['👊 Auf dem Weg zur Lottoannahme','Du rennst in Badelatschen zur Lottoannahme, den Schein hoch über dem Kopf, und brüllst „ICH BIN MILLIONÄR!“ durch die ganze Straße. Hinter der Ecke wartet Schläger-Ralle. Zwei Schläge, ein Tritt, der Schein ist weg. Ralle winkt noch: „Danke, Millionär!“'],
  ['🎩 Der freundliche Herr','Vor der Lottoannahme spricht dich ein Herr im Glitzeranzug an: „Lotto-Gesellschaft, Abteilung Gewinnerbetreuung. Ich bring den Schein persönlich rein, Sie müssen nur kurz hier warten.“ Du wartest. Drei Stunden. Der Glitzeranzug kommt nie wieder. Die Lottoannahme hat heute übrigens zu.'],
  w?['🔥 Der heiße Typ','Auf dem Weg sitzt ein heißer Typ mit Sixpack und Lederjacke an der Bushaltestelle. „Na, du siehst aus wie jemand, der heute Glück hat.“ Er lädt dich auf einen Sekt ein, macht dir Komplimente über deinen Damenbart und fragt ganz zufällig nach dem Schein. „Darf ich mal sehen? Ich hab noch nie einen Gewinnerschein gesehen.“ Du darfst ihn nie wieder sehen. Den Typ auch nicht.']
   :['🔥 Die heiße Dame','Auf dem Weg sitzt eine heiße Blondine mit viel Ausschnitt an der Bushaltestelle. „Na, du siehst aus wie jemand, der heute Glück hat.“ Sie streicht dir über den Bierbauch, flüstert dir was Versautes ins Ohr und fragt ganz zufällig nach dem Schein. „Darf ich mal halten? Ich mag große Zahlen.“ Du darfst ihn nie wieder halten. Sie auch nicht.']];
 const sc=pick(scenes);stat('lotto-jackpot');
 openModal(`<h2>${esc(sc[0])}</h2><p>${esc(sc[1])}</p><p style="font-weight:800;color:#e55">Lottoschein weg. ${mio} weg.</p><div class="list"><button class="btn pri" data-go>👮 Ab zu den Bullen!</button></div>`,()=>bindAll({'[data-go]':()=>{closeModal();setTimeout(jackpotPolice,1500)}}))}
function jackpotPolice(){if(VISIT){setTimeout(jackpotPolice,3000);return}setTimeout(jackpotTrost,12000);const lines=['Ein Lottoschein über eine Million? Und den haben Sie einfach so aus der Hand gegeben? HAHAHA. Kollege, komm mal her, das musst du hören!','Name? Beruf? … Ach so, gar keinen. Und Sie wollten eine Million gewonnen haben. Klar. Und ich bin der Weihnachtsmann.','Wir nehmen das auf. Unter „Dummheit, schwere“. Ist kein Straftatbestand, aber sollte einer sein.'];
 visit('police',pick(lines),[
  {t:'„Ich will mein Geld zurück!“',f:()=>({say:'Der Polizist wischt sich die Lachtränen weg: „Ihr Geld? Sie hatten nie Geld. Sie hatten einen Zettel. Jetzt haben Sie keinen Zettel. Das ist der natürliche Kreislauf.“',pose:2,stay:7000})},
  {t:'„Das war ein Profi!“',f:()=>({say:'„Ein Profi? Der Typ hat Ihnen den Schein aus der Hand genommen, während Sie „ICH BIN MILLIONÄR“ durch die Straße gebrüllt haben. Da braucht man keinen Profi, da reicht ein Kleinkind.“',pose:2,stay:7000})},
  {t:'😭 Heulen',f:()=>({say:'„Na, na. Nicht weinen. Sonst müssen wir Sie wegen Erregung öffentlichen Mitleids mitnehmen.“ Sein Kollege macht ein Foto für die Dienststelle.',pose:2,stay:7000})}],2)}
function jackpotTrost(){if(busyUI||VISIT){setTimeout(jackpotTrost,2500);return}const t=pick(['b','k','d','g'].filter(x=>x!=='g'||xSeason()));const nm=t==='b'?'assibräu':DRK[t].n;
 if(t==='b')S.beer+=6;else S[DRK[t].st]=(S[DRK[t].st]||0)+6;S.dsel=t;S.money+=50;snd('cash');
 openModal(`<h2>🎁 Trostpreis</h2><p>Am nächsten Morgen klingelt es. Vor der Tür steht ein Sixpack ${esc(nm)} und ein Umschlag mit 50 € von der Lottogesellschaft. Auf dem Zettel steht: „Als kleiner Trost. Die ganze Abteilung hat über Sie gelacht. Wirklich alle. Frohes Saufen, Herr Millionär.“</p><p style="font-size:13px;color:var(--dim)">Gegenüber hängt Herr Brandt aus dem Fenster und brüllt: „MIL-LI-O-NÄR! MIL-LI-O-NÄR!“</p><p style="color:#f2c14e;font-weight:800">Sixpack ${esc(nm)} · Geld +50,00 €</p><div class="list"><button class="btn pri" data-ok>Danke für nix</button></div>`,()=>bindAll({'[data-ok]':()=>{closeModal();toast('Millionär für einen Abend. Immerhin.','',4000)}}))}
// ================= ESSEN: Packungen, Vorrat und Kühlschrank =================
const FOOD={
 pizza:{n:'Tiefkühlpizza „Salami-Pappe“',e:'🍕',hu:-45,fr:1,t:['Pizza in den Ofen, 12 Minuten. Du wartest 8. Innen noch gefroren. Egal.','Pizza. Der Rand ist so hart, damit könnte man Herrn Brandt erschlagen.']},
 wurst:{n:'Fleischwurst-Ring',e:'🌭',hu:-30,fr:1,t:['Du beißt in den Fleischwurst-Ring wie ein Wolf. Ohne Brot. Ohne Würde.','Fleischwurst. Die Haut hängt dir noch aus dem Mundwinkel.']},
 mett:{n:'Mettbrötchen',e:'🥖',hu:-25,fr:1,t:['Mettbrötchen mit Zwiebeln. Dein Atem ist jetzt eine Waffe.','Mett. Rohes Schwein am Morgen vertreibt Kummer und Sorgen.']},
 leber:{n:'Leberkäs-Semmel',e:'🥪',hu:-30,fr:1,t:['Leberkäs-Semmel. Leber ist keine drin, Käse auch nicht. Wie dein Lebenslauf: alles gelogen.','Leberkäs mit süßem Senf. Der Senf landet auf der Jogginghose. Passt farblich zum Rest.']},
 curry:{n:'Mikrowellen-Currywurst',e:'🌭',hu:-35,fr:1,t:['Currywurst aus der Mikrowelle. Außen Lava, innen Nordpol. Du frisst sie trotzdem.','Currywurst. Die Soße sieht aus wie nach dem letzten Kneipenabend. Schmeckt auch so.']},
 fisch:{n:'Fischstäbchen „Käpt’n Kotze“',e:'🐟',hu:-30,fr:1,t:['Fischstäbchen halb roh. Riecht wie Frau Kowalski nach dem Treppenhaus-Putzen.','Fischstäbchen mit Ketchup. Zehn Stück, keine Gabel, keine Würde.']},
 pudding:{n:'Schoko-Pudding',e:'🍮',hu:-15,fr:1,t:['Pudding mit dem Finger gelöffelt. Den Deckel leckst du ab wie ein Dackel.','Schoko-Pudding. Zwei Becher auf ex. Du stöhnst lauter als beim letzten Mal mit einer Frau.']},
 salat:{n:'Kartoffelsalat aus dem Eimer',e:'🥔',hu:-25,fr:1,t:['Kartoffelsalat direkt aus dem Eimer. Mayo im Bart, Stolz im Keller.','Kartoffelsalat. Mehr Mayo als Kartoffel. Dein Arsch bedankt sich jetzt schon.']},
 doener:{n:'Döner von gestern',e:'🥙',hu:-40,fr:1,t:['Döner von gestern. Kalt, schlapp und tropft. Wie du nach dem dritten Bier.','Kalter Döner zum Frühstück. Die Knoblauchsoße hält die Nachbarn auf Abstand. Win-win.']},
 ravioli:{n:'Dosenravioli',e:'🥫',hu:-35,fr:0,t:['Ravioli kalt aus der Dose. Mit dem Löffel. Wie ein Gentleman.','Dosenravioli. Die Soße läuft dir übers Kinn auf die Brust. Abendessen und Deko.']}};
SHOP.push(
 {n:'Tiefkühlpizza 3er-Pack',p:6.5,d:'3 Pizzen für den Kühlschrank (Gefrierfach). Antippen: Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('pizza',3)},
 {n:'Fleischwurst-Ring 2er-Pack',p:4,d:'Hunger −30 pro Ring. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('wurst',2)},
 {n:'Mettbrötchen 3er „Zwiebel-Atem“',p:4.5,d:'Hunger −25 pro Brötchen. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('mett',3)},
 {n:'Leberkäs-Semmeln 2er',p:4.5,d:'Hunger −30 pro Semmel. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('leber',2)},
 {n:'Mikrowellen-Currywurst 2er',p:5,d:'Hunger −35 pro Wurst. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('curry',2)},
 {n:'Fischstäbchen „Käpt’n Kotze“ 3 Portionen',p:4,d:'Hunger −30 pro Portion. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('fisch',3)},
 {n:'Schoko-Pudding 4er',p:2.5,d:'Hunger −15 pro Becher. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('pudding',4)},
 {n:'Kartoffelsalat-Eimer',p:3.5,d:'3 Portionen, Hunger −25. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('salat',3)},
 {n:'Döner von gestern 2er (Restposten)',p:4,d:'Hunger −40 pro Döner. Kommt in den Kühlschrank',c:()=>!!S.furn.fridge,f:()=>foodAdd('doener',2)},
 {n:'Dosenravioli 4er-Pack',p:5,d:'Hunger −35 pro Dose. Braucht keinen Kühlschrank',f:()=>foodAdd('ravioli',4)});
function foodAdd(k,n){if(!S.food)S.food={};S.food[k]=(S.food[k]||0)+n;return FOOD[k].fr?n+'× '+FOOD[k].n+' liegen jetzt im Kühlschrank.':n+'× '+FOOD[k].n+' stehen im Schrank.'}
function foodCount(){return S.food?Object.values(S.food).reduce((a,b)=>a+b,0):0}
function foodEat(k){if(!(S.food&&S.food[k]>0))return;S.food[k]--;const F=FOOD[k];snd('pop');handAnim.snack=1.2;S.hang=Math.max(0,(S.hang||0)-1);toast(pick(F.t),fx({hu:F.hu,prom:-.1,xp:1}));checkAch()}
function foodMenu(){const ks=Object.keys(FOOD).filter(k=>S.food&&S.food[k]>0);
 openModal(`<h2>Was fressen?</h2><div class="list">${S.snacks>0?`<button class="btn" data-fs>🥨 Snack (${S.snacks} da)</button>`:''}${ks.map(k=>`<button class="btn pri" data-f="${k}">${FOOD[k].e} ${esc(FOOD[k].n)} (${S.food[k]} da) · Hunger ${FOOD[k].hu}</button>`).join('')}<button class="btn" data-x>Doch nicht</button></div>`,
  ()=>bindAll({'[data-f]':el=>{closeModal();foodEat(el.dataset.f)},'[data-fs]':()=>{closeModal();eatSnack(true)},'[data-x]':closeModal}))}
// Snack-Knopf: mit Vorrat erst fragen, was es sein soll
const _eatSnackF=eatSnack;eatSnack=function(direct){if(direct!==true&&foodCount()>0)return foodMenu();return _eatSnackF()};
// Kühlschrank: Getränke UND Essen
const _fridgeTapF=fridgeTap;fridgeTap=function(){const fk=Object.keys(FOOD).filter(k=>FOOD[k].fr&&S.food&&S.food[k]>0);if(!fk.length)return _fridgeTapF.apply(this,arguments);
 FX.fridgeOpen=S.tot+1.2;const cold=S.fridge>0&&S.tot>=S.fridgeColdAt,warm=S.fridge>0&&!cold;
 openModal(`<h2>🧊 Kühlschrank</h2><p style="font-size:13px;color:var(--dim)">${S.fridge>0?S.fridge+' Flaschen '+(cold?'eiskalt':'noch warm'):'Keine Flaschen drin'} · ${fk.map(k=>S.food[k]+'× '+FOOD[k].n).join(' · ')}</p><div class="list">
  ${cold?'<button class="btn pri" data-c="b">🍺 Kaltes Bier nehmen</button>':''}${S.fridge<=0&&S.beer>0?'<button class="btn" data-c="fill">🍺 Bier reinstellen</button>':''}${warm?`<button class="btn" disabled>Bier wird noch kalt (${Math.ceil(S.fridgeColdAt-S.tot)} s)</button>`:''}
  ${fk.map(k=>`<button class="btn" data-f="${k}">${FOOD[k].e} ${esc(FOOD[k].n)} essen</button>`).join('')}<button class="btn" data-x>Tür zu</button></div>`,
  ()=>bindAll({'[data-c]':el=>{closeModal();if(el.dataset.c==='b')takeBeer(true);else _fridgeTapF()},'[data-f]':el=>{closeModal();foodEat(el.dataset.f)},'[data-x]':closeModal}))};
// Kühlschrank für alle Getränke: Keilerkotze, Couchpotato, Glühkotze kaltstellen
function fcOf(t){if(!S.fc)S.fc={};if(!S.fc[t])S.fc[t]={n:0,at:0};return S.fc[t]}
function fridgeTotal(){let n=S.fridge||0;if(S.fc)for(const t in S.fc)n+=S.fc[t].n||0;return n}
function takeColdDrink(t){if(S.bottle&&S.bottle.sips>0){toast('Erst austrinken, du gieriger Saufschlauch.');return}
 const c=fcOf(t);if(c.n<=0)return;if(S.tot<c.at){toast('Noch warm. Geduld, du Schluckspecht.');return}
 if(S.bottle){if(!S.bottle.sekt){epPush(S.bottle);S.empties++;S.pfandStock++}S.bottle=null}
 c.n--;S.bottle={sips:DRK[t].sips,cold:true,opened:false,t};S.dsel=t;addXP(2);snd('pop');checkAch();
 toast(t==='g'?pick(['Eiskalte Glühkotze. Perverser geht’s nicht. Du trinkst sie trotzdem.','Kalter Glühwein. Wie Weihnachten bei deiner Ex: alles falsch, aber du bleibst.']):pick(['Eiskalt aus dem Kühlschrank. Läuft runter wie nix.','Kalt wie das Herz deiner Ex. Schmeckt aber besser.']))}
function fridgeMenu(){FX.fridgeOpen=S.tot+1.2;const fk=Object.keys(FOOD).filter(k=>FOOD[k].fr&&S.food&&S.food[k]>0);
 const cold=S.fridge>0&&S.tot>=S.fridgeColdAt,warm=S.fridge>0&&!cold;let dr='';
 if(cold)dr+='<button class="btn pri" data-c="b">🍺 Kaltes Bier nehmen ('+S.fridge+')</button>';
 else if(warm)dr+=`<button class="btn" disabled>🍺 Bier wird noch kalt (${Math.ceil(S.fridgeColdAt-S.tot)} s)</button>`;
 else if(S.beer>0)dr+='<button class="btn" data-c="fill">🍺 Bier reinstellen</button>';
 for(const t of DTYPES){const c=fcOf(t),D=DRK[t];if(c.n>0){dr+=S.tot>=c.at?`<button class="btn pri" data-d="${t}">${D.e} Kalte ${esc(D.n)} nehmen (${c.n})</button>`:`<button class="btn" disabled>${D.e} ${esc(D.n)} wird noch kalt (${Math.ceil(c.at-S.tot)} s)</button>`}
  else if(dStock(t)>0)dr+=`<button class="btn" data-p="${t}">${D.e} ${esc(D.n)} reinstellen</button>`}
 const tot=fridgeTotal();
 openModal(`<h2>🧊 Kühlschrank</h2><p style="font-size:13px;color:var(--dim)">${tot>0?tot+' Getränke drin':'Keine Getränke drin'}${fk.length?' · '+fk.map(k=>S.food[k]+'× '+esc(FOOD[k].n)).join(' · '):''}</p><div class="list">${dr||'<p style="color:var(--dim)">Nix zu saufen da. Nur ein Licht und eine Senftube.</p>'}
  ${fk.map(k=>`<button class="btn" data-f="${k}">${FOOD[k].e} ${esc(FOOD[k].n)} essen</button>`).join('')}<button class="btn" data-x>Tür zu</button></div>`,
  ()=>bindAll({'[data-c]':el=>{closeModal();if(el.dataset.c==='b')takeBeer(true);else _fridgeTapF()},
   '[data-d]':el=>{closeModal();takeColdDrink(el.dataset.d)},
   '[data-p]':el=>{const t=el.dataset.p,D=DRK[t],c=fcOf(t),n=Math.min(6,dStock(t));S[D.st]-=n;c.n+=n;c.at=S.tot+10;snd('clink');toast(n+'× '+D.n+' in den Kühlschrank gestellt.','In einer Stunde kalt');fridgeMenu()},
   '[data-f]':el=>{closeModal();foodEat(el.dataset.f)},'[data-x]':closeModal}))}
fridgeTap=function(){const fk=Object.keys(FOOD).some(k=>FOOD[k].fr&&S.food&&S.food[k]>0);const anyD=DTYPES.some(t=>fcOf(t).n>0||dStock(t)>0);
 if(!fk&&!anyD)return _fridgeTapF.apply(this,arguments);fridgeMenu()};