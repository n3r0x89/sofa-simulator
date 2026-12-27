// ================= STREICHE gegen andere Assis =================
let RANK_LIST=[];const PRANK_CD=48*3600*1000;
const PRANKS=[
 {k:'fart',n:'💨 Anfurzen',d:'Durchs Treppenhaus direkt in seine Bude.',me:{xp:6},you:{xp:-4},sndA:'fart',msg:n=>n+' hat dich durchs Schlüsselloch angefurzt. Deine Augen tränen.'},
 {k:'beer',n:'🍺 Bier klauen',d:'Zwei Flaschen aus seinem Sixpack. Merkt der eh nicht.',me:{beer:2,xp:3},you:{beer:-2},sndA:'clink',msg:n=>n+' hat dir zwei Bier aus dem Sixpack geklaut, du Penner.'},
 {k:'puke',n:'🤮 Vor die Tür kotzen',d:'Einmal Döner von gestern auf seine Fußmatte.',me:{xp:5},you:{chaos:8},sndA:'retch',msg:n=>n+' hat dir vor die Tür gekotzt. Riecht nach Döner von vorgestern.'},
 {k:'bell',n:'🔔 Klingelstreich',d:'Dreimal klingeln, wegrennen, kichern.',me:{xp:3,bo:-10},you:{bo:12},sndA:'bell',msg:n=>n+' hat dreimal geklingelt und ist weggerannt. Kindisch. Aber es hat genervt.'},
 {k:'pizza',n:'🍕 Pizza auf seine Kosten',d:'Bestellt, gegessen, Rechnung geht an ihn.',me:{money:4,hu:-25,xp:2},you:{money:-4},sndA:'cash',msg:n=>n+' hat auf deine Kosten Pizza bestellt. 4 € weg.'},
 {k:'pigeon',n:'🐦 Taube reinschicken',d:'Mit Brotkrumen eine Taube in seine Bude locken.',me:{xp:5},you:{},sndA:'coo',msg:n=>n+' hat dir eine Taube in die Bude gelockt. Sie hat ALLES vollgekackt.'}];
function prankCdMap(){try{return JSON.parse(localStorage.getItem('sofastory_prankcd')||'{}')}catch(e){return{}}}
function prankCdLeft(id){const t=prankCdMap()[id];if(!t)return'';const left=t+PRANK_CD-Date.now();if(left<=0)return'';const h=Math.ceil(left/3600000);return h>=24?Math.ceil(h/24)+' Tagen':h+' Std.'}
function prankMenu(p,back){if(!p)return;openModal(`<h2>Streich gegen ${esc(p.n)}</h2><p>Einmal aussuchen. Danach hat ${esc(p.n)} zwei Tage Ruhe vor dir.</p><div class="list">${PRANKS.map((x,i)=>`<div class="row"><div class="t"><b>${x.n}</b><span>${esc(x.d)} · Du: ${fxStr(x.me).join?fxStr(x.me).join(', '):fxStr(x.me)}</span></div><button class="btn pri" data-pk="${i}">Los</button></div>`).join('')}</div><div class="list"><button class="btn" data-pb>Zurück</button></div>`,()=>bindAll({'[data-pk]':el=>doPrank(p,PRANKS[+el.dataset.pk],back),'[data-pb]':()=>rankMenu(back)}))}
async function doPrank(p,x,back){if(prankCdLeft(p.id)){toast('Den hast du schon geärgert. Gönn ihm eine Pause.');return}
  const m=prankCdMap();m[p.id]=Date.now();try{localStorage.setItem('sofastory_prankcd',JSON.stringify(m))}catch(e){}
  try{await fetch(RANK_URL,{method:'POST',body:JSON.stringify({v:1,type:'prank',k:x.k,from:playerId(),fn:assiName().slice(0,20),to:p.id,t:Date.now()})})}catch(e){}
  closeModal();snd(x.sndA);const sub=fx(x.me);toast(x.n.replace(/^\S+\s/,'')+' bei '+p.n+': erledigt.',sub,4000);checkAch()}
// eingehende Streiche abholen
async function prankPoll(){try{if(!S.started)return;const r=await fetch(RANK_URL+'/json?poll=1&since=12h',{cache:'no-store'});if(!r.ok)return;const tx=await r.text();const me=playerId();let done=[];try{done=JSON.parse(localStorage.getItem('sofastory_prankdone')||'[]')}catch(e){}
  for(const line of tx.split('\n')){if(!line.trim())continue;let mm;try{mm=JSON.parse(line)}catch(e){continue}if(mm.event!=='message')continue;let q;try{q=JSON.parse(mm.message)}catch(e){continue}
    if(!q||q.type!=='prank'||q.to!==me||done.includes(mm.id))continue;const x=PRANKS.find(y=>y.k===q.k);if(!x)continue;done.push(mm.id);
    const you=Object.assign({},x.you);if(you.beer)you.beer=-Math.min(S.beer,-you.beer);if(you.money)you.money=-Math.min(Math.max(0,S.money),-you.money);if(you.xp)you.xp=-Math.min(Math.floor(S.xp),-you.xp);
    if(x.k==='pigeon')pigeonPoop(RI(10,16));if(x.k==='puke'&&L.puddleZone){const z=L.puddleZone;S.puddles.push({x:R(z.x,z.x+z.w),y:R(z.y,z.y+z.h),taps:0,g:1})}
    const fn=String(q.fn||'Irgendein Assi').slice(0,20);snd(x.sndA);try{document.getElementById('bPrank').classList.add('new')}catch(e){}const sub=fx(you);toast('😈 '+x.msg(fn),sub,5000)}
  if(done.length>200)done=done.slice(-200);try{localStorage.setItem('sofastory_prankdone',JSON.stringify(done))}catch(e){}}catch(e){}}
setInterval(()=>{if(!document.hidden)prankPoll()},60000);setTimeout(prankPoll,6000);
setInterval(()=>{if(!document.hidden)rankSend(false)},60000);

// ================= GAST IN DER WOHNUNG (Kopf-Blase) =================
const GUESTS={
 kevin:{n:'Kevin',img:'kevin_0',arrive:()=>{S.beer+=2;return{t:'Kevin kommt rein, wirft dir zwei Bier hin und fläzt sich neben dich.',fx:'Bier +2'}},
  talk:['Digga, ich hab grad ’nen Hund gesehen, der sah aus wie du.','Weißt du, was geil wär? Ein Sofa mit Klo drin.','Ich hab heute schon drei Sachen geklaut. Und eine bezahlt. Aus Versehen.','Bruder, deine Bude riecht wie mein Leben.'],
  own:[{t:'🎮 Zocken',c:()=>S.furn.console,f:()=>{advance(8);S.st.games++;return{say:'Kevin verliert, schmeißt den Controller und behauptet, du hast gecheatet.',fx:{bo:-25,xp:4}}}},
       {t:'🤝 Krummes Ding planen',f:()=>Math.random()<.5?{say:'Ihr klaut zusammen Pfand vom Netto. 8 Euro für jeden. Ehrenmann.',fx:{money:8,police:1,xp:5}}:{say:'Ihr werdet beim Planen schon erwischt. Vom Hausmeister. Kevin rennt weg.',fx:{police:1}}}],
  tick:()=>{if(Math.random()<.12&&S.beer>0){S.beer--;toast('Kevin hat sich heimlich ein Bier genommen. Natürlich.','Bier −1')}}},
 uwe:{n:'Uwe',img:'uwe_0',arrive:()=>{const n=S.basket||0;if(n>0){const m=Math.round(n*.12*100)/100;S.basket=0;S.money+=m;snd('clink');return{t:'Uwe kommt mit Einkaufswagen und lädt dein Leergut ein. Du kriegst die Hälfte vom Pfand.',fx:'Geld +'+eur(m)}}return{t:'Uwe kommt rein, findet kein Leergut und guckt dich enttäuscht an.'}},
  talk:['Weißt du, was die Leute alles wegschmeißen? Gestern: ein ganzes Toastbrot. Halb.','Ich hab mal ’ne Pfandflasche aus der Donau gefischt. Österreichisch. Gilt nicht.','Mein Einkaufswagen heißt Gisela.'],
  own:[{t:'🧾 Pfand-Tipps holen',f:()=>({say:'„Hinterm Bahnhof, Mülleimer drei. Montags.“ Du fühlst dich weiser.',fx:{xp:5,bo:-10}})}],
  tick:()=>{S.dirt=clamp((S.dirt||0)+1.5,0,100)}},
 kowalski:{n:'Frau Kowalski',img:'kowalski_0',arrive:()=>{S.prom+=.25;return{t:'Frau Kowalski kommt mit Eierlikör und schlechten Absichten. Ihr kippt direkt einen.',fx:'Promille +0,25'}},
  talk:['Mein Heinz hatte auch so ein Sofa. Er ist drauf gestorben. Glücklich.','Schätzchen, du hast so starke Hände. Zum Bierhalten.','Ich hab heute meine guten Stützstrümpfe an. Nur für dich.','Früher war ich Miss Castrop-Rauxel. 1971. Zweite.'],
  own:[{t:'🫂 Kuscheln',f:()=>{S.dirt=clamp((S.dirt||0)+8,0,100);return{say:'Sie kuschelt sich an. Riecht nach Melissengeist und Katze. Jetzt riechst du auch so.',fx:{bo:-25,nice:1}}}},
       {t:'🥃 Noch’n Eierlikör',f:()=>({say:'Prost, Bärchen. Auf uns. Und auf Heinz.',fx:{prom:.2,bo:-10}})}],
  sticky:true},
 landlord:{n:'Vermieter',img:'landlord_0',arrive:()=>{if(S.beer>0)S.beer--;return{t:'Der Vermieter kommt rein, schnappt sich sein Gratis-Bier und setzt sich in deinen Sessel.',fx:'Bier −1'}},
  talk:['Ich sag’s ehrlich: Ich vermiete nur an Leute wie Sie, weil keiner sonst einzieht.','Wenn Sie wüssten, was ich in anderen Wohnungen gesehen habe. Ach, Sie wissen es.','Der Schimmel ist eigentlich denkmalgeschützt.'],
  own:[{t:'🍄 Schimmel ansprechen',c:()=>S.mold>0,f:()=>Math.random()<.6?(S.mold=Math.max(0,S.mold-1),{say:'Mit Bier im Bauch ist er großzügig: Er schickt morgen den Hausmeister.',fx:{xp:3}}):{say:'Schimmel? Das ist Patina.',fx:{bo:3}}},
       {t:'💶 Strafen erlassen (1 Bier)',c:()=>S.beer>0,f:()=>{S.beer--;S.empties++;S.epend=(S.epend||[]).concat('b');return{say:'Na gut. Mit noch ’nem Bier überhör ich die nächste Beschwerde. Vielleicht.',fx:{lf:-1,neighbor:-1,xp:3}}}}]},
 jessica:{n:'Jessica',img:'jessica_0',arrive:()=>(S.bo=Math.max(0,S.bo-10),{t:'Jessica stöckelt rein, rümpft die Nase und setzt sich ganz vorne auf die Kante.',fx:'Langeweile −10'}),
  talk:['Mein Neuer hat ’nen Thermomix.','Hast du die Tapete immer noch nicht gewechselt? Ich hab sie 2019 schon gehasst.','Ich bin nur hier, weil mein Neuer beim Fußball ist.'],
  own:[{t:'🗯️ Über ihren Neuen lästern',f:()=>({say:'Ihr lästert eine halbe Stunde. Es fühlt sich fast an wie früher. Fast.',fx:{bo:-20,xp:4}})},
       {t:'💋 Alte Zeiten?',f:()=>Math.random()<.15?{say:'Sie zögert … dann lacht sie dir ins Gesicht. Aber sie bleibt noch.',fx:{bo:-10}}:{say:'Sie kippt dir dein Bier über die Hose und geht.',fx:{bo:5},leave:true}}]}};
const GUEST_COMMON=[
 {t:'🍺 Zusammen ein Bier',c:()=>S.beer>=2,f:g=>{S.beer-=2;S.empties+=2;S.epend=(S.epend||[]).concat(['b','b']);S.pfandStock=(S.pfandStock||0)+2;S.st.beers++;S.lastBeer=S.tot;g.mood++;return{say:pick(['Prost! Auf nix!','Endlich jemand mit Manieren.','Ex und hopp.']),fx:{bo:-10,th:-20,prom:.19,chaos:2,xp:3,nice:1}}}},
 {t:'🍺 Ihm ein Bier geben',c:()=>S.beer>0,f:g=>{S.beer--;S.empties++;S.epend=(S.epend||[]).concat('b');S.pfandStock=(S.pfandStock||0)+1;g.mood++;return{say:pick(['Danke, Kollege. Du bist ein Guter.','Kalt wär besser gewesen. Egal.']),fx:{bo:-6,xp:2,nice:1}}}},
 {t:'🚬 Zusammen eine rauchen',c:()=>S.cigs>=2,f:g=>{S.cigs-=2;S.butts+=2;S.ash+=2;S.lastCig=S.tot;smokeLevel=Math.min(2,smokeLevel+.8);g.mood++;if(Math.random()<.35)setTimeout(()=>snd('cough'),600);return{say:pick(['Gelbe Lunge? Edel.','Danke. Meine Lunge sagt nein, ich sag ja.','Die Bude wird zur Räucherkammer. Gemütlich.']),fx:{bo:-8,xp:2,chaos:1}}}},
 {t:'💬 Quatschen',f:g=>{advance(4);return{say:pick(GUESTS[g.who].talk),fx:{bo:-12,xp:1}}}},
 {t:'📺 Zusammen glotzen',c:()=>S.tvOn&&!powerOut(),f:g=>{advance(10);S.st.tvH+=1;return{say:'Ihr glotzt eine Stunde zusammen Fernsehen und lästert über alle. Durst und Hunger steigen trotzdem.',fx:{bo:-18,xp:2}}}},
 {t:'🍻 Wettsaufen (4 Bier)',c:()=>S.beer>=4,f:g=>{S.beer-=4;S.empties+=4;S.epend=(S.epend||[]).concat(['b','b','b','b']);S.pfandStock=(S.pfandStock||0)+4;S.st.beers+=2;S.lastBeer=S.tot;setTimeout(()=>snd('burp'),500);const win=Math.random()<Math.max(.15,.6-S.prom*.15);return win?{say:'Du kippst zwei Flaschen auf Ex und gewinnst! Er rülpst, gibt auf und zahlt die Wettschulden.',fx:{prom:.45,th:-40,chaos:4,money:3,xp:8,bo:-15}}:{say:'Du verschluckst dich, verlierst und musst eine Runde schmeißen. Dir ist leicht schlecht.',fx:{prom:.45,th:-40,chaos:4,money:-2,bo:-8,xp:2}}}},
 {t:'🚪 Rausschmeißen',f:g=>GUESTS[g.who].sticky&&Math.random()<.5?{say:'„Ach Schätzchen, ich bleib noch ein bisschen.“ Sie bleibt einfach sitzen.',fx:{}}:{say:'Raus mit dir! Tür zu.',fx:{},leave:true}}];
const gEl=document.createElement('div');gEl.id='guestB';document.getElementById('stage').appendChild(gEl);
function startGuest(who){const G=GUESTS[who];if(!G)return;snd(Math.random()<.5?'knock':'bell');S.guest={who,until:S.tot+45,mood:0,talkAt:S.tot+R(6,10)};const r=G.arrive();clampAll();toast(r.t,r.fx||'',5000);addXP(2);guestDraw();setTimeout(()=>{try{promCheck()}catch(e){}},2500)}
function guestLeave(msg){if(!S.guest)return;const n=GUESTS[S.guest.who].n;S.guest=null;guestDraw();toast(msg||n+' geht wieder. Die Tür knallt.','',3500)}
function guestDraw(){const g=S.guest;if(!g||!GUESTS[g.who]){gEl.style.display='none';return}const G=GUESTS[g.who];gEl.style.display='block';gEl.innerHTML=`<div class="gh" style="background-image:url(sprites/${sprKey(G.img)}.webp)"></div><div class="gn">${esc(G.n)}</div>`}
gEl.onclick=()=>{initAudio();snd('pop');guestMenu()};
function guestMenu(){const g=S.guest;if(!g)return;const G=GUESTS[g.who];const acts=[...(G.own||[]),...GUEST_COMMON].filter(a=>!a.c||a.c());
  openModal(`<div style="text-align:center"><img src="sprites/${sprKey(G.img)}.webp" alt="" style="height:140px;display:block;margin:4px auto"><h2 style="margin:4px 0">${esc(G.n)} ist zu Besuch</h2><p style="color:var(--dim);font-size:13px">bleibt noch etwa ${Math.max(1,Math.round((g.until-S.tot)/10))} Std.</p></div><div class="list">${acts.map((a,i)=>`<button class="btn${i<(G.own||[]).filter(x=>!x.c||x.c()).length?' pri':''}" data-g="${i}">${esc(a.t)}</button>`).join('')}<button class="btn" data-gx>Zurück</button></div>`,()=>bindAll({'[data-g]':el=>{const a=acts[+el.dataset.g];const r=a.f(g)||{};const sub=r.fx?fx(r.fx):'';checkAch();
    M.innerHTML=`<div style="text-align:center"><img src="sprites/${sprKey(G.img)}.webp" alt="" style="height:140px;display:block;margin:4px auto"><h2 style="margin:4px 0">${esc(G.n)}</h2><p>„${esc(r.say||'…')}“</p>${sub?'<p style="color:#f2c14e;font-weight:800">'+esc(sub)+'</p>':''}</div><div class="list"><button class="btn" data-gx>Weiter</button></div>`;
    if(r.leave){S.guest=null;guestDraw()}else g.until=Math.min(g.until+6,S.tot+60);
    bindAll({'[data-gx]':()=>{closeModal();clampAll();if(r.leave)toast(G.n+' ist weg.');setTimeout(()=>{try{promCheck()}catch(e){}},400)}})},'[data-gx]':()=>closeModal()}))}
setInterval(()=>{try{const g=S.guest;if(!g){if(gEl.style.display!=='none')guestDraw();return}if(gEl.style.display==='none')guestDraw();if(!S.started||busyUI)return;
  if(S.tot>=g.until){guestLeave();return}const G=GUESTS[g.who];if(S.tot>=g.talkAt){g.talkAt=S.tot+R(9,15);if(!toastBusy&&!VISIT&&!CARD)toast(G.n+': „'+pick(G.talk)+'“','',4500);G.tick&&G.tick()}}catch(e){}},1000);

// ================= TATTOOS (Tattoo-Toni) =================
// Motive liegen als flache Stempel auf Weiß vor und werden per "multiply" auf alle Handbilder gelegt.
const TATS=[
 {id:'l1',arm:'l',n:'„PROST“-Bierflasche',w:'Handrücken links',p:25,txt:'PROST'},
 {id:'l2',arm:'l',n:'Herz mit „MAMA“',w:'Daumen links',p:15,txt:'MAMA'},
 {id:'l3',arm:'l',n:'Pfand-Strichcode',w:'Handgelenk links',p:10,txt:'0,25'},
 {id:'r1',arm:'r',n:'„ZAPPKÖNIG“-Fernbedienung',w:'Handrücken rechts',p:25,txt:'ZAPP'},
 {id:'r2',arm:'r',n:'Totenkopf mit Kippe',w:'Daumen rechts',p:15,txt:'☠'},
 {id:'r3',arm:'r',n:'„JESSICA“ durchgestrichen',w:'Handgelenk rechts',p:20,txt:'JESSICA'}];
// Ankerpunkte pro Handbild: [x, y, Größe] jeweils als Anteil der Bildbreite/-höhe, plus Drehung in Rad.
// Reihenfolge: Slot 1 Handrücken, Slot 2 Daumen/Knöchel, Slot 3 Handgelenk. null = Pose ohne sichtbare Haut.
const TAT_ANCHOR={
 lh_none:[[.52,.34,.26,-.35],[.68,.19,.13,-.35],[.43,.56,.17,-.5]],
 lh_empty:[[.33,.57,.24,-.15],[.49,.41,.13,-.2],[.37,.72,.17,-.35]],
 drink_1:[[.45,.55,.24,-.1],[.6,.38,.13,-.1],[.38,.7,.17,-.3]],
 drink_3:[[.33,.42,.22,-.6],[.38,.2,.12,-.6],[.35,.62,.16,-.6]],
 rh_empty:[[.45,.38,.26,.55],[.22,.24,.13,.55],[.57,.58,.17,.7]],
 rh_cig:[[.55,.45,.24,.6],[.42,.25,.13,.6],[.63,.68,.17,.75]],
 rh_ctrl:[[.6,.36,.22,.45],[.53,.14,.12,.45],[.68,.63,.16,.6]],
 rh_phone:[[.55,.45,.24,.55],[.42,.27,.13,.55],[.61,.69,.17,.7]],
 rh_remote:[[.58,.43,.24,.5],[.43,.27,.12,.5],[.63,.67,.17,.65]],
 rh_snack:[[.5,.43,.24,.55],[.35,.26,.13,.55],[.6,.63,.17,.7]]};
TAT_ANCHOR.lh_full=TAT_ANCHOR.lh_empty;TAT_ANCHOR.lh_open=TAT_ANCHOR.lh_empty;
// Nackte Unterarme: Slot 1 groß auf dem Unterarm, Slot 2 Handrücken, Slot 3 am Handgelenk
Object.assign(TAT_ANCHOR,{
 lh_none_bare:[[.3,.7,.3,-.5],[.65,.28,.16,-.4],[.45,.5,.16,-.5]],
 lh_open_bare:[[.27,.75,.28,-.6],[.47,.42,.14,-.4],[.38,.58,.16,-.6]],
 drink_2_bare:[[.13,.85,.2,-.4],[.35,.28,.14,-.2],[.25,.6,.13,-.4]],
 drink_3_bare:[[.27,.75,.26,-.3],[.33,.25,.14,-.3],[.36,.55,.16,-.3]],
 throw_1_bare:[[.27,.72,.26,-.6],[.6,.2,.14,-.5],[.42,.5,.15,-.6]],
 throw_2_bare:[[.15,.8,.24,-.5],[.38,.4,.14,-.3],[.27,.6,.15,-.5]],
 rh_empty_bare:[[.72,.72,.26,.6],[.32,.25,.14,.3],[.55,.5,.15,.6]],
 rh_remote_bare:[[.72,.78,.26,.55],[.45,.32,.13,.3],[.58,.58,.15,.55]],
 rh_phone_bare:[[.75,.78,.26,.6],[.45,.33,.13,.3],[.6,.58,.15,.6]],
 rh_cig_bare:[[.77,.75,.26,.6],[.45,.25,.13,.4],[.62,.52,.15,.6]]});
['lh_full_bare','lh_empty_bare','drink_1_bare'].forEach(k=>TAT_ANCHOR[k]=TAT_ANCHOR.lh_open_bare);
// Ab dem ersten Tattoo auf einem Arm: Ärmel weg, nackter Unterarm (Bild <name>_bare), sobald vorhanden
function armTat(arm){const tt=S.tat;return!!tt&&TATS.some(T=>T.arm===arm&&tt[T.id])}
function bareKey(arm,key){if(isW()){const w=key+'_w',iw=SP[w];if(iw&&iw.naturalWidth)return w}if(!armTat(arm))return key;const b=key+'_bare',i=SP[b];return i&&i.naturalWidth?b:key}
let tatOC=null;
function drawTattoos(arm,key,b){const tt=S.tat;if(!tt)return;const kb=key.replace(/_w$/,''),an=TAT_ANCHOR[key]||TAT_ANCHOR[kb+'_bare']||TAT_ANCHOR[kb.replace('_bare','')];if(!an)return;const r=sprRect(key,b);if(!r)return;
  const list=TATS.filter(T=>T.arm===arm&&tt[T.id]&&an[+T.id[1]-1]);if(!list.length)return;
  // Tattoos erst auf eine eigene Fläche malen und auf die Hand zuschneiden, damit nichts in die Luft ragt
  const w=Math.ceil(r.w),h=Math.ceil(r.h);if(!tatOC)tatOC=document.createElement('canvas');tatOC.width=w;tatOC.height=h;const o=tatOC.getContext('2d');o.clearRect(0,0,w,h);
  for(const T of list){const a=an[+T.id[1]-1],x=w*a[0],y=h*a[1],sz=w*a[2];o.save();o.translate(x,y);o.rotate(a[3]);const im=(isW()&&T.id==='r3'&&SP.tat_r3_w&&SP.tat_r3_w.naturalWidth)?SP.tat_r3_w:SP['tat_'+T.id];
    if(im&&im.naturalWidth){const ih=sz*im.naturalHeight/im.naturalWidth;o.drawImage(im,-sz/2,-ih/2,sz,ih)}
    else{o.fillStyle='#24406e';o.font='900 '+Math.max(7,sz*(T.txt.length>4?.22:.34))+'px Nunito,sans-serif';o.textAlign='center';o.textBaseline='middle';o.fillText(T.txt,0,0)}o.restore()}
  o.globalCompositeOperation='destination-in';o.drawImage(SP[key],0,0,w,h);o.globalCompositeOperation='source-over';
  cx.save();cx.globalCompositeOperation='multiply';cx.globalAlpha=.85;cx.drawImage(tatOC,r.x,r.y,r.w,r.h);cx.restore()}
function tattooMenu(visit){const tt=S.tat||(S.tat={});const rows=TATS.map(T=>{const has=tt[T.id];return`<div class="row${has?' off':''}"><img src="sprites/tat_${T.id}.webp" alt="" onerror="this.style.visibility='hidden'" style="width:44px;height:44px;object-fit:contain;background:#fff;border-radius:8px;margin-right:8px"><div class="t"><b>${T.n}</b><span>${has?'hast du schon':T.w+' · '+eur(T.p)}</span></div>${has?'':`<button class="btn pri" data-t="${T.id}" ${S.money<T.p?'disabled':''}>Stechen</button>`}</div>`}).join('');
  openModal(`<div style="text-align:center"><img src="sprites/toni_0.webp" alt="" onerror="this.style.display='none'" style="height:140px;margin:0 auto 4px;display:block"><h2 style="margin:4px 0">🖋️ Tattoo-Toni</h2><p>${visit?'„So, Meister. Wo soll’s hin? Ich hab ’ne ruhige Hand. Meistens.“':'„Was darf’s sein?“'}</p></div><div class="list">${rows}</div><div class="list"><button class="btn" data-t="x">Lieber doch nicht</button></div>`,()=>bindAll({'[data-t]':el=>{const id=el.dataset.t;
    if(id==='x'){closeModal();return toast(visit?'Toni packt beleidigt seine Maschine ein. „Weichei.“':'Toni legt auf.')}
    const T=TATS.find(x=>x.id===id);if(!T||tt[id])return;if(S.money<T.p){snd('bad');return toast('Zu wenig Kohle. Toni sticht nicht auf Pump.')}
    S.money-=T.p;tt[id]=1;stat('tattoo');closeModal();snd('groan');vib([80,60,80,60,200]);fx({bo:-25,xp:8});
    const drunk=S.prom>=1.5;toast(drunk?'Aua! Toni sticht. Du hast so gezittert, dass es etwas schief geworden ist. Merkt keiner.':pick(['Aua! Zwei Stunden Gesumme, dann ist es drin. Für immer. Wie deine Schulden.','Toni sticht, du beißt ins Sofakissen. Fertig. Sieht aus wie gekauft.','„Nicht wackeln!“ – Du wackelst. Toni flucht. Aber es ist drin.']),T.n+' · Geld −'+eur(T.p),5000);
    if(Object.keys(tt).length===TATS.length)setTimeout(()=>toast('Beide Hände voll! Du bist jetzt offiziell ein Kunstwerk. Ein schlechtes.','XP +20',4500),5200),fx({xp:20});save()}}))}
CONTACTS.push({k:'toni',n:'Tattoo-Toni',img:'toni_0',hi:['Toni, Tattoo und Piercing. Hausbesuche, keine Fragen.','Jo, Toni. Wenn’s wegen dem Totenkopf von letztem Mal ist: Das ist ein Hase.'],a:[
  {t:'Komm vorbei, ich will ’n Tattoo',c:()=>TATS.some(T=>!(S.tat||{})[T.id]),f:()=>{later(20,()=>{snd('knock');tattooMenu(true)});return{say:'Bin in zwanzig Minuten da. Hab noch Farbe von letzter Woche übrig.'}}},
  {t:'Was kostet’n so was?',f:()=>({say:'Herz mit MAMA 15 Öcken. Groß auf’m Handrücken 25. Bar. Und ich will ’n Bier.',fx:{bo:-3}})}]});

// ================= WEIHNACHTEN (nach echtem Datum) =================
// Nur in der Testversion: ?datum=2026-12-15 spielt ein anderes Datum vor, ?datum=heute schaltet zurück
try{const q=new URLSearchParams(location.search).get('datum');if(q&&/\/test\//.test(location.pathname)){if(q==='heute')localStorage.removeItem('sofastory_fakedate');else if(/^\d{4}-\d\d-\d\d$/.test(q))localStorage.setItem('sofastory_fakedate',q)}}catch(e){}
function xNow(){let f=null;try{f=localStorage.getItem('sofastory_fakedate')}catch(e){}const d=f?new Date(f+'T12:00:00'):new Date();d.setHours(12,0,0,0);return d}
function xAdvent1(y){const d=new Date(y,11,24,12);while(d.getDay()!==0)d.setDate(d.getDate()-1);d.setDate(d.getDate()-21);return d}
function xSeason(){const d=xNow(),y=d.getMonth()===0?d.getFullYear()-1:d.getFullYear(),a1=xAdvent1(y),end=new Date(y+1,0,7,0);
  if(d<a1||d>=end)return null;const wk=Math.min(4,1+Math.floor((d-a1)/(7*864e5)));const mo=d.getMonth(),dec=mo===11?d.getDate():mo===0?31+d.getDate():0;
  return{y,d,a1,candles:wk,day:dec,after:dec>=27,xmasDone:dec>=25,cal:dec>=1,tree:d>=new Date(a1.getTime()+14*864e5)}}
const XCAL=[
 ['Ein Schokotaler. Schon angelutscht. Egal.',{hu:-10,xp:5}],
 ['Zwei krumme Kippen, zusammengeklebt mit Kaugummi.',{cigs:2}],
 ['Ein Pfandbon über 1,25 €. Leicht feucht.',{money:1.25}],
 ['Gutschein von Jessica: „1× Fresse halten“.',{bo:-15}],
 ['Ein Kronkorken mit „Niete“ drauf. Wie dein Leben.',{xp:3}],
 ['Nikolaus! Ein Stiefel vor der Tür, voll mit Bier. Riecht trotzdem nach Fuß.',{beer:3,xp:10}],
 ['Eine Mahnung vom Jobcenter. Wer hat die da reingesteckt?!',{money:-2,bo:5}],
 ['Ein Feigling. Klein, aber gemein.',{th:-10,prom:.3}],
 ['Ein Lottoschein mit 3 Richtigen!',{money:4.2}],
 ['Leer. Kevin war schneller.',{xp:2}],
 ['Eine einzelne Socke. Gewaschen? Eher nicht.',{chaos:3}],
 ['Glückskeks: „Morgen wird’s auch nicht besser.“',{xp:5}],
 ['Ein Pizza-Gutschein vom Lieferdienst. Sofort eingelöst.',{hu:-30}],
 ['Ein Rubbellos. Verloren. Natürlich.',{xp:3}],
 ['Ein Schoko-Weihnachtsmann ohne Kopf.',{hu:-15}],
 ['Zettel vom Vermieter: „Heizung läuft zu hoch!“',{neighbor:1}],
 ['Eine Kassette „Schlager-Weihnacht“.',{bo:-20}],
 ['Ein Tetrapack Glühwein, lauwarm.',{th:-20,prom:.4}],
 ['Ein Teelicht. Romantik pur.',{xp:5}],
 ['Eine Tüte Chips, zerbröselt.',{snacks:2}],
 ['5 € von Oma im Umschlag: „Kauf dir was Vernünftiges.“',{money:5}],
 ['Ein Duftbaum „Tannenfrische“. Hilft gegen nix.',{chaos:-3}],
 ['Eine Schachtel Kippen mit Weihnachtsmann-Aufkleber.',{cigs:5}],
 ['Großes Türchen: ZWEI Sixpacks Assibräu und zwei Schachteln Kippen, mit Schleife drum. Frohe Weihnachten, du versoffene Lametta-Leiche! Sauf nicht alles auf einmal. Oder doch, ist eh egal.',{beer:12,cigs:40,xp:50}]];
function xcalState(z){if(!S.xcal||S.xcal.y!==z.y)S.xcal={y:z.y,open:[]};return S.xcal}
function xcalDue(){const z=xSeason();if(!z||!z.cal||z.after)return 0;const c=xcalState(z);let n=0;for(let i=1;i<=Math.min(24,z.day);i++)if(!c.open.includes(i))n++;return n}
function xcalMenu(){const z=xSeason();if(!z||!z.cal)return;if(z.after)return toast('Alle Türchen leer gefressen. Nächstes Jahr wieder, du Vielfraß.');const c=xcalState(z);const last=Math.min(24,z.day);
  const cells=Array.from({length:24},(_,k)=>{const n=k+1,o=c.open.includes(n),can=!o&&n<=last;return`<button class="btn${can?' pri':''}" data-d="${n}" ${can?'':'disabled'} style="padding:10px 0;font-weight:900;${o?'opacity:.45':''}">${o?'✓':n<=last?n:'🔒'}</button>`}).join('');
  openModal(`<div class="sugg" style="text-align:center"><h2>🎄 Adventskalender</h2><p>${last>=24&&!c.open.length?'Du hast alles verpennt. Mach halt jetzt alle auf.':'Ein Türchen pro Tag. Vorausspicken gibt’s nicht, du Lauch.'}</p>
   <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:10px 0">${cells}</div><div class="list"><button class="btn" data-d="x">Zurück</button></div></div>`,()=>bindAll({'[data-d]':el=>{const v=el.dataset.d;if(v==='x')return closeModal();const n=+v;
    if(c.open.includes(n)||n>last)return;c.open.push(n);stat('tuerchen');const [txt,f]=XCAL[n-1];fx(f);snd(n===24||n===6?'lvl':'pop');save();
    openModal(`<div class="sugg" style="text-align:center"><h2>Türchen ${n}</h2><p style="font-size:17px">${txt}</p><p style="color:var(--dim)">${fxStr(f)||'Sonst nix.'}</p><div class="list"><button class="btn pri" data-q="more">${xcalDue()?'Noch eins aufmachen':'Zum Kalender'}</button><button class="btn" data-q="x">Weiterglotzen</button></div></div>`,()=>bindAll({'[data-q]':e2=>{if(e2.dataset.q==='more')xcalMenu();else closeModal()}}))}}))}
function xLayout(){const m=L.mm;if(!m)return null;const r=(x0,y0,x1,y1)=>{const a=m(x0,y0),b=m(x1,y1);return{x:a.x,y:a.y,w:b.x-a.x,h:b.y-a.y}};
  return{lights:r(272,86,668,162),cal:r(292,196,408,372),wreath:r(425,872,605,1042),tree:r(645,415,895,945)}}
// Solange der Baum steht, räumt der Assi Stehlampe und Sessel (Massage/Gold) weg
function xTreeUp(){const z=xSeason();return!!(z&&z.tree)}
function xFit(key,b){const i=SP[key];if(!i||!i.naturalWidth)return false;return spr(key,b)}
function drawXmasBack(t){if(!L.roomMode)return;const z=xSeason();if(!z)return;const X=xLayout();if(!X)return;L.xmas=X;
  // Weihnachtsbaum (ab 3. Advent)
  if(z.tree){const b=X.tree,k=z.after?'xtree_2':(S.xtreeOff?'xtree_0':'xtree_1');
    if(!xFit(k,b)){const cxm=b.x+b.w/2;rr(cxm-b.w*.22,b.y+b.h*.82,b.w*.44,b.h*.18,6,'#2d5d2a');for(let i=0;i<4;i++){const yy=b.y+b.h*(.08+i*.19),ww=b.w*(.25+i*.17);cx.fillStyle=z.after?'#7a6a3a':'#1f5a2e';cx.beginPath();cx.moveTo(cxm,yy);cx.lineTo(cxm-ww,yy+b.h*.26);cx.lineTo(cxm+ww,yy+b.h*.26);cx.fill()}
      if(!S.xtreeOff&&!z.after)for(let i=0;i<14;i++){const a=i*2.4,yy=b.y+b.h*(.2+(i%7)*.09),xx=cxm+Math.sin(a)*b.w*(.08+(i%7)*.045);ell(xx,yy,3,3,(Math.sin(t*4+i)>0)?['#ff4040','#ffd23a','#4aa3ff'][i%3]:'#553')}}
    hit('xtree',b)}
  // Lichterkette oben an der Wand (ab 1. Advent bis 6.1.), blinkt abwechselnd
  if(S.xlightsY===z.y){const b=X.lights,on=!S.xlightsOff&&!powerOut(),k=on?(Math.floor(t*1.6)%2?'lights_1':'lights_2'):'lights_0';
    if(!xFit(k,b)){cx.strokeStyle='#1f3a22';cx.lineWidth=2;cx.beginPath();cx.moveTo(b.x,b.y+b.h*.2);cx.quadraticCurveTo(b.x+b.w*.25,b.y+b.h*.9,b.x+b.w*.5,b.y+b.h*.3);cx.quadraticCurveTo(b.x+b.w*.75,b.y+b.h*.9,b.x+b.w,b.y+b.h*.2);cx.stroke()}
    hit('xlights',b)}
  // Adventskalender (1.–24.12., danach leer bis 6.1.)
  if(z.cal){const b=X.cal,k=z.after?'advent_cal_done':'advent_cal';
    if(!xFit(k,b)){rr(b.x,b.y,b.w,b.h,4,'#b3262b','#5a1414');for(let i=0;i<24;i++){const cxx=b.x+b.w*(.12+(i%4)*.22),cyy=b.y+b.h*(.12+Math.floor(i/4)*.14);rr(cxx,cyy,b.w*.14,b.h*.1,2,z.after||(S.xcal&&S.xcal.open.includes(i+1))?'#3a0d0f':'#f4e3c1')}}
    const due=xcalDue();if(due){const p=0.5+0.5*Math.sin(t*5);cx.fillStyle='#d33';cx.beginPath();cx.arc(b.x+b.w-4,b.y+4,9+p*2,0,7);cx.fill();cx.fillStyle='#fff';cx.font='900 11px Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(due,b.x+b.w-4,b.y+4.5)}
    hit('xcal',b)}
  // Adventskranz (ab 1. Advent)
  {const b=X.wreath,k=z.after?'wreath_out':'wreath_'+z.candles;
    if(!xFit(k,b)){ell(b.x+b.w/2,b.y+b.h*.78,b.w*.48,b.h*.2,'#1f4d2b');ell(b.x+b.w/2,b.y+b.h*.78,b.w*.3,b.h*.1,'#3b2a1a');
      for(let i=0;i<4;i++){const bx=b.x+b.w*(.18+i*.21),by=b.y+b.h*.38;rr(bx,by,b.w*.08,b.h*.42,3,'#6b3a12');rr(bx+b.w*.01,by-b.h*.2,b.w*.06,b.h*.22,2,'#c4262b');
        if(!z.after&&i<z.candles){const fl=1+Math.sin(t*13+i)*.15;cx.fillStyle='#ffcf4a';cx.beginPath();cx.ellipse(bx+b.w*.04,by-b.h*.26,b.w*.02,b.h*.07*fl,0,0,7);cx.fill()}}}
    hit('wreath',b)}}
function drawXmasGlow(dark,t){const z=xSeason(),X=L.xmas;if(!z||!X||dark<=0||powerOut())return;cx.save();cx.globalCompositeOperation='lighter';
  if(!z.after&&z.candles){const b=X.wreath,cxm=b.x+b.w/2,cym=b.y+b.h*.3,fl=.85+.15*Math.sin(t*11);const g=cx.createRadialGradient(cxm,cym,2,cxm,cym,b.w*1.4);g.addColorStop(0,'rgba(255,170,60,'+(dark*.45*fl*z.candles/4+dark*.12)+')');g.addColorStop(1,'rgba(255,150,50,0)');cx.fillStyle=g;cx.fillRect(cxm-b.w*1.5,cym-b.w*1.5,b.w*3,b.w*3)}
  if(!S.xlightsOff&&S.xlightsY===z.y){const b=X.lights,fl=.75+.25*Math.sin(t*2.1),lk=Math.floor(t*1.6)%2?'lights_1':'lights_2';if(SP[lk]&&SP[lk].naturalWidth){cx.save();cx.globalCompositeOperation='source-over';cx.globalAlpha=Math.min(.9,dark*1.3);spr(lk,b);cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(.45,dark*.6);spr(lk,b);cx.restore();cx.globalCompositeOperation='lighter'}for(let i=0;i<5;i++){const gx=b.x+b.w*(.1+i*.2),gy=b.y+b.h*.6,rad=b.w*.16;const g=cx.createRadialGradient(gx,gy,2,gx,gy,rad);g.addColorStop(0,'rgba(255,170,110,'+(dark*.2*fl)+')');g.addColorStop(1,'rgba(255,120,80,0)');cx.fillStyle=g;cx.fillRect(gx-rad,gy-rad,rad*2,rad*2)}}
  if(z.tree&&!z.after&&!S.xtreeOff){const b=X.tree,cxm=b.x+b.w/2,cym=b.y+b.h*.45,fl=.8+.2*Math.sin(t*3.3);const g=cx.createRadialGradient(cxm,cym,4,cxm,cym,b.h*.6);g.addColorStop(0,'rgba(255,120,160,'+(dark*.3*fl)+')');g.addColorStop(.5,'rgba(120,170,255,'+(dark*.12*fl)+')');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(cxm-b.h*.6,cym-b.h*.6,b.h*1.2,b.h*1.2)}
  cx.restore()}
function wreathTap(){const z=xSeason();if(!z)return;if(z.after)return toast(pick(['Die Kerzen sind runter. Wie du nach Silvester.','Der Kranz nadelt. Riecht nach Wachs und Kippe.']));
  toast(z.candles>=4?'Alle vier Kerzen brennen. Gleich ist Weihnachten, du Glückspilz.':pick(['Advent, Advent, ein Lichtlein brennt. Erst eins, dann zwei, dann brennt die Bude.','Die Kerzen stecken in leeren Flaschen. Recycling, Baby.']),z.candles+'. Advent');snd('pop')}
function xlightsTap(){S.xlightsOff=!S.xlightsOff;snd('pop');toast(S.xlightsOff?'Lichterkette aus. Der Stromzähler atmet auf.':'Lichterkette an. Die Hälfte blinkt, der Rest ist seit 1998 kaputt.')}
function xtreeTap(){const z=xSeason();if(!z)return;if(z.after)return toast('Der Baum nadelt. Am 6. Januar fliegt er aus dem Fenster.');S.xtreeOff=!S.xtreeOff;snd('pop');toast(S.xtreeOff?'Lichterkette aus. Strom ist teuer.':'Lichterkette an. Die Hälfte blinkt, der Rest ist kaputt.')}
// Baum taucht am 3. Advent einmal mit Meldung auf
setInterval(()=>{try{const z=xSeason();if(!z||!S.started||busyUI)return;if(z.tree&&S.xtreeNote!==z.y){S.xtreeNote=z.y;toast('Kevin hat dir einen Weihnachtsbaum vom Baumarkt-Parkplatz mitgebracht. Steht jetzt im Bierkasten.','Fröhliche Weihnachten, oder so',5500);save()}
  else if(z.cal&&S.xcalNote!==z.y+'-'+z.day&&xcalDue()&&!VISIT){S.xcalNote=z.y+'-'+z.day;toast('🎄 Ein neues Türchen im Adventskalender!','Tipp auf den Kalender an der Wand',4000)}}catch(e){}},15000);

// ================= NIKOLAUS (6.12., einmal pro Jahr) =================
VIS.nikolaus={n:'Nikolaus',c:'#c3262b',h:'#f4f1e8',s:1.05};
function nikoDue(){const d=xNow();return d.getMonth()===11&&d.getDate()===6&&S.nikoY!==d.getFullYear()&&S.started&&S.hour>=8&&S.hour<23}
EVENTS.unshift({id:'nikolaus',prio:1,c:nikoDue,run:()=>{S.nikoY=xNow().getFullYear();save();
 visit('nikolaus',pick(['HO HO HO! Der Nikolaus ist da! Und er hat Durst. Warst du brav, du Sofaleiche?','Ho ho … hicks. Nikolaus hier. Ich hab den Schlitten im Halteverbot. Mach schnell, du Penner.']),[
  {t:'Gedicht aufsagen',f:()=>{snd('lvl');return{say:'„Lieber, guter Nikolaus, ich sauf dir deinen Glühwein aus.“ – HOHOHO! Schlecht, aber ehrlich. Darauf muss ich erst mal einen heben!',pose:2,
    after:{in:5000,pose:3,snd:'gulp',text:'*Gluck gluck* … *gluck gluck* … Ahhh. Zwei aus meinem Sixpack sind schon weg. Den Rest kriegst du. Und ’n Fünfer, weil Weihnachten ist und ich besoffen bin.',opts:[
     {t:'Danke, Nikolaus!',f:()=>({say:'HOHOHO … hicks. Ich muss weiter. Die Kinder im dritten Stock warten. Oder die Kneipe. Eher die Kneipe.',fx:fx({beer:4,money:5,xp:15}),pose:2,stay:7000})},
     {t:'Und die anderen zwei?',f:()=>({say:'Die sind schon in mir drin, du gieriger Sack. Nimm, was du kriegst, sonst gibt’s nächstes Jahr nur Kohle.',fx:fx({beer:4,money:5,xp:10}),pose:1,stay:7000})}]}}}},
  {t:'Bier anbieten',f:()=>{if(S.beer<1)return{say:'Kein Bier im Haus? Und du willst Weihnachten feiern? Schäm dich, du Trockenpflaume.',pose:1,stay:6000};const n=Math.min(3,S.beer);
    return{say:'Na endlich mal einer mit Manieren! *gluck gluck* … Noch eins! … *gluck gluck* … Und noch eins für den Weg!',fx:fx({beer:-n}),pose:3,
    after:{in:5000,pose:3,run:()=>{snd('retch');vib([100,60,200]);const z=L.puddleZone;if(z)S.puddles.push({x:R(z.x,z.x+z.w),y:R(z.y,z.y+z.h),taps:0,g:1});S.dirt=Math.min(100,S.dirt+10)},
     text:'*BLÖÖÄÄÄRGH* … So. Jetzt ist wieder Platz. Fällt in deiner Bude eh nicht auf, sieht hier aus wie bei Hempels unterm Sofa. Hier, 20 Kippen. Frohe Weihnachten, du Schnorrer.',opts:[
     {t:'Du Sau!',f:()=>({say:'Selber Sau. Ich bin der Nikolaus, ich darf das. Einmal im Jahr. HOHOHO … hicks.',fx:fx({cigs:20,xp:12}),pose:2,stay:7000})},
     {t:'Danke für die Kippen',f:()=>({say:'Bitte. Und wisch das weg, bevor’s anfängt zu leben. Tschüssi!',fx:fx({cigs:20,xp:12}),pose:2,stay:7000})}]}}}},
  {t:'Ich war brav!',f:()=>{const bad=(S.h.police||0)>2||(S.h.neighbor||0)>3;if(bad){snd('slap');return{say:'BRAV?! Ich hab hier ’ne Akte so dick wie dein Bauch. Polizei, Nachbarn, alles drin. Rute! Und der Knecht Ruprecht kassiert 5 €.',fx:fx({money:-Math.min(5,Math.max(0,S.money)),bo:10}),pose:1,stay:7000}}return{say:'Hm. Steht nix Schlimmes drin. Komisch. Hier, ein Schoko-Nikolaus. Halb gegessen, ich hatte Hunger.',fx:fx({hu:-20,xp:8}),pose:2,stay:7000}}},
  {t:'Verpiss dich, Fake-Bart!',f:()=>{rude();return{say:'Fake-Bart?! Das ist ECHT, du undankbares Ferkel! Dafür kriegst du nächstes Jahr Kohle. Also die zum Heizen. Nein, gar nix!',pose:1}}}],0)}});

// ================= LICHTERKETTE: Uwe bringt sie vorbei (ab 1. Advent, einmal pro Saison) =================
function xlightsDue(){const z=xSeason();return!!(z&&!z.after&&S.started&&S.xlightsY!==z.y&&S.hour>=10&&S.hour<22&&(!S.xlightsNo||S.day>S.xlightsNo))}
EVENTS.unshift({id:'xlights',prio:1,c:xlightsDue,run:()=>{const z=xSeason();
 visit('uwe','Moin. Uwe hier. Ich hab beim Sperrmüll ’ne Lichterkette gefunden. Funktioniert. Also halb. Soll ich dir die aufhängen? Kost’ nix. Fast nix.',[
  {t:'Klar, häng auf',f:()=>{const n=Math.min(S.beer,Math.random()<.5?1:2);S.xlightsY=z.y;S.xlightsOff=false;save();
    return{say:n>0?'*nagelt die Kette schief an die Wand* … Fertig. Das Werkzeug hat Durst gemacht. *greift sich '+(n===1?'ein Bier':'zwei Bier')+' und leert sie in einem Zug* Ahhh. Frohe Weihnachten, Nachbar.':'*nagelt die Kette schief an die Wand* … Fertig. Kein Bier im Haus? Du bist echt der traurigste Mensch, den ich kenne.',
      fx:fx(n>0?{beer:-n,xp:6}:{xp:6}),pose:2,stay:7000}}},
  {t:'Nee, lass mal',f:()=>{S.xlightsNo=S.day;return{say:'Dann sitz halt im Dunkeln wie ’n Maulwurf. Ich komm morgen nochmal, vielleicht bist du dann nüchtern.',pose:1,stay:6000}}}],0)}});

// ================= TATTOOS: Besucher reagieren drauf (die einen feiern es, die anderen finden es scheiße) =================
const TAT_FANS={
 kevin:['Ey, geile Tattoos, Digga! Sieht aus wie frisch aus’m Knast. Respekt, Bruder.','Boah, zeig mal her! Das ist ja Kunst. Also fast.'],
 uwe:['Schöne Bilder auf’m Arm. Hatte ich auch mal, die sind aber eingeschrumpelt.','Tätowiert? Jetzt siehst du aus wie ein echter Kerl. Ein versoffener, aber echt.'],
 kowalski:['Oh, mein Hengst hat sich bemalen lassen! Ich werd ganz schwach, Schätzchen.','Diese Tattoos … da wird mir ganz warm unter der Kittelschürze.'],
 pizza:['Cooles Tattoo, Bruder. Gibt trotzdem keinen Rabatt.','Nice Tinte! Mein Cousin sticht auch, im Hinterzimmer vom Döner.'],
 parcel:['Krasse Tattoos. Unterschreiben Sie trotzdem hier. Mit der unbemalten Hand.']};
const TAT_HATERS={
 brandt:['Und jetzt auch noch Schmierereien auf der Haut. Der Verfall dieses Hauses hat ein Gesicht. Ihres.','Tätowiert. Natürlich. Als Nächstes kommt ein Kampfhund.'],
 landlord:['Tattoos? Davon wird die Miete auch nicht bezahlt, Sie bemalter Höhlenmensch.','Neue Tattoos, aber die Nebenkosten sind offen. Prioritäten, ja?'],
 jobcenter:['Mit den Tattoos vermittel ich Sie höchstens noch in die Geisterbahn.','Tattoos an den Händen. Das schreib ich mal unter „Vermittlungshemmnisse“.'],
 police:['Tattoos, Kippe, Bier … Sie sehen aus wie auf unserem Fahndungsplakat.','Ah, frisch tätowiert. Wir nehmen die Motive mal in die Akte auf.'],
 salesman:['Huch, Tattoos. Dann zeig ich Ihnen lieber nicht unsere Premium-Staubsauger.'],
 bailiff:['Die Farbe unter Ihrer Haut kann ich leider nicht pfänden. Leider.']};
function tatLine(who,text){const tt=S.tat;if(!tt||!TATS.some(T=>tt[T.id]))return text;if(!S.tatSaid)S.tatSaid={};if(S.tatSaid[who]===S.day||Math.random()<.45)return text;
  let line=null,fan=false;
  if(who==='jessica'){line=tt.r3?'Du hast meinen Namen DURCHGESTRICHEN?! Auf der HAND?! Und wer zum Teufel ist MANDY?!':'Tattoos? Du? Hat’s für Geld zum Duschen nicht gereicht?'}
  else if(TAT_FANS[who]){line=pick(TAT_FANS[who]);fan=true}else if(TAT_HATERS[who])line=pick(TAT_HATERS[who]);
  if(!line)return text;S.tatSaid[who]=S.day;if(fan)fx({bo:-3,xp:2});else fx({bo:3});return line+' '+text}

// ================= BESUCHERZÄHLER (GoatCounter: ohne Cookies, ohne persönliche Daten) =================
// Zählt nur im öffentlichen Spiel auf assi-simulator.de/v2/, nicht in der Testversion.
const GOAT_CODE='assisimulator';
function stat(name){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'ev/'+name,title:name,event:true})}catch(e){}}
(function(){try{if(!GOAT_CODE||location.hostname!=='assi-simulator.de'||!/^\/v2\//.test(location.pathname))return;
  window.goatcounter={path:'/spiel',allow_local:false};const sc=document.createElement('script');sc.async=true;sc.src='https://gc.zgo.at/count.js';
  sc.dataset.goatcounter='https://'+GOAT_CODE+'.goatcounter.com/count';document.head.appendChild(sc)}catch(e){}})();
