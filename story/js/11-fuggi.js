// ================= FUGGI (Dating-App im Handy, intern tinda) =================
// Mann sieht nur Frauen, Frau sieht nur Männer. v = Besucherbild (Schlüssel für VIS/Sprites), fake = Kevin steckt dahinter.
const TINDA_M=[
 {id:'m1',n:'Detlef',a:54,d:'350 m',b:'Suche Frau zum Pfandsammeln und mehr.',op:'Hallo schöne Frau. Hast du Leergut? Frag für einen Freund. Den Freund gibt’s nicht.',v:'date1'},
 {id:'m2',n:'Kevin-Pascal',a:23,d:'1,2 km',b:'Influencer. 312 Follower. Suche Content.',op:'Hey Babe, darf ich dich für meinen Kanal filmen? Wird viral. Vielleicht.',v:'date2'},
 {id:'m3',n:'Günther',a:67,d:'800 m',b:'Alter Rocker sucht Sozia. Helm hab ich.',op:'Na, Mädel? Lust auf ’ne Runde auf meiner Harley? Die springt nicht an, aber sitzen geht.',v:'date3'},
 {id:'m4',n:'Dennis',a:29,d:'90 m',b:'Hab ein Tattoo mit deinem Namen. Also fast.',op:'Hey. Wie heißt du? Ich frag wegen dem Tattoo.',v:null},
 {id:'m5',n:'Mario',a:41,d:'2,4 km',b:'Golf 3, tiefergelegt. Ich auch.',op:'Steig ein, Baby. Der Golf hat Sitzheizung. Also die Heizung geht nicht, aber der Sitz ist da.',v:'date4'},
 {id:'m6',n:'Bernd',a:58,d:'600 m',b:'Kleingarten, Grill, Bierbauch. Komplettpaket.',op:'Moin. Ich hab Würstchen. Und einen Grill. Mehr muss man nicht wissen.',v:'date5'},
 {id:'m7',n:'Sascha',a:35,d:'1,8 km',b:'Türsteher. Du kommst hier nicht rein. In mein Herz schon.',op:'Ausweis bitte. Spaß. Wie alt bist du? Kein Spaß.',v:'date6'},
 {id:'m8',n:'Justin',a:19,d:'40 m',b:'Mama sagt, ich bin hübsch.',op:'Hallo. Meine Mama fragt, ob du Abitur hast.',v:null},
 {id:'m9',n:'Ralf',a:49,d:'312 km',b:'Trucker. Bin selten da. Ist ein Vorteil.',op:'Bin grad auf der A2 bei Bielefeld. Was hast du an? Ich: Jogginghose, seit Dienstag.',v:null},
 {id:'m10',n:'Achim',a:63,d:'1,1 km',b:'Schützenkönig 2009. Suche Frau zum Bügeln.',op:'Guten Tag, werte Dame. Bügeln Sie? Ich hätte da drei Uniformen.',v:null}];
const TINDA_W=[
 {id:'w1',n:'Chantal',a:26,d:'400 m',b:'Netto-Kasse 3. Wer mich anschreibt, kriegt Rabatt. Nicht.',op:'Ey, du warst doch der mit den 40 Pfandflaschen gestern! Respekt.',v:'wdate1'},
 {id:'w2',n:'Sandy',a:44,d:'1,5 km',b:'Prosecco ist auch ein Hobby.',op:'Hallo du. Bringst du Prosecco mit, oder muss ich wieder alles selber machen?',v:null},
 {id:'w3',n:'Gabi',a:61,d:'700 m',b:'Witwe. Bingo dienstags. Keine Spinner.',op:'Guten Tag. Sie sind hoffentlich kein Spinner. Der letzte war ein Spinner.',v:'wdate3'},
 {id:'w4',n:'Jacqueline',a:31,d:'2,2 km',b:'Wenn du kein Auto hast, wisch gar nicht erst.',op:'Haste Auto? Nein? Warum hab ich dann gewischt? Egal, was haste sonst?',v:null},
 {id:'w5',n:'Tanja',a:38,d:'900 m',b:'Fitness ist mein Leben.',op:'Hi! Wie viel stemmst du? Ich: zwei Stunden Turbo-Solarium am Stück.',v:'wdate2'},
 {id:'w6',n:'Biggi',a:52,d:'1,3 km',b:'Schichtarbeit, Schlager, schlechte Laune.',op:'Hab Spätschicht. Schreib schnell, ich hab nur Zigarettenpause.',v:null},
 {id:'w7',n:'Nadine',a:28,d:'3 km',b:'Schreib mir auf Telegram, Schatz.',op:'Hallo Schatz 😘 Du bist so hübsch. Kannst du mir 20 € für den Bus schicken? Dann komm ich sofort.',v:null,fake:1},
 {id:'w8',n:'Moni',a:47,d:'500 m',b:'Hab drei Katzen und null Geduld.',op:'Wenn meine Katzen dich nicht mögen, kannst du gleich gehen. Magst du Katzen? Falsche Antwort.',v:null},
 {id:'w9',n:'Kerstin',a:35,d:'250 m',b:'Vier Kinder, kein Mann, keine Zeit. Mach hin.',op:'Hast du Samstag Zeit? Ich bring die Kinder mit. Alle vier. Kannst du babysitten?',v:null},
 {id:'w10',n:'Elke',a:70,d:'60 m',b:'Ich bin nicht alt, ich bin erfahren.',op:'Na, mein Junge? Ich hab Eierlikör und keine Termine mehr bis zum Tod.',v:'wdate4'}];
const TDATE={
 date1:{g:'Hallo, ich bin der Detlef. Ich hab dir ein Bier mitgebracht. Das Pfand behalt ich aber.',ok:{say:'Detlef ist eigentlich ganz süß. Er erzählt von seiner Pfandroute und lässt dir am Ende sein Bier da.',fx:{beer:1,bo:-25,xp:4}},bad:{say:'Detlef erzählt zwei Stunden von seiner Pfandroute. Beim Gehen nimmt er dein ganzes Leergut mit.',fx:{bo:-10},run:()=>{S.empties=0}},away:'Dann geh ich halt zu der vom Aldi-Parkplatz. Die hat wenigstens Kisten!'},
 date2:{g:'Hey Babe! Ich mach Content. Darf ich dich filmen? Für meine 312 Follower.',ok:{say:'Das Video geht viral! 40.000 Klicks, Titel: „Krasseste Assi-Bude Deutschlands“. Du kriegst 10 € vom Werbedeal.',fx:{money:10,bo:-25,xp:5}},bad:{say:'Er filmt dich ungeschminkt im Jogginganzug und lädt es hoch. Die ganze Hausgruppe hat’s gesehen.',fx:{bo:5,neighbor:1}},away:'Cringe! Ich mach ein Video über dich! Mit Clickbait!'},
 date3:{g:'Grüß dich, Mädel. Günther. Ich hab dir ’ne Rose mitgebracht. Vom Friedhof.',ok:{say:'Günther erzählt Geschichten von 1983, ihr lacht euch kaputt, und er lässt dir zwei Bier da. Gentleman.',fx:{beer:2,bo:-30,xp:4}},bad:{say:'Günther trinkt dein Bier, schläft auf dem Sofa ein und schnarcht wie seine Harley. Dann haut er ab.',fx:{bo:-5},run:()=>{S.beer=Math.max(0,S.beer-1)}},away:'Pff. Früher war ich Rocker. Heute bin ich nur noch alt.'},
 date4:{g:'Na, Prinzessin? Steig ein. Also, komm runter. Der Golf steht im Halteverbot.',ok:{say:'Mario fährt mit dir zur Tanke, ihr esst Currywurst auf der Motorhaube. Romantischer wird’s nicht.',fx:{hu:-40,bo:-25,xp:4}},bad:{say:'Mario redet zwei Stunden nur über Felgen. Dann will er Spritgeld.',fx:{bo:5},run:()=>{S.money=Math.max(0,S.money-5)}},away:'Dein Pech. Der Beifahrersitz bleibt frei. Für meine Bierkiste.'},
 date5:{g:'Moin. Ich hab Würstchen dabei. Haste ’nen Grill? Egal, geht auch auf der Heizung.',ok:{say:'Bernd brät Würstchen auf deiner Heizung. Die Bude riecht wie ein Volksfest. Herrlich.',fx:{hu:-45,bo:-20,xp:4}},bad:{say:'Bernd grillt auf dem Balkon, der Rauchmelder geht los, und Herr Brandt ruft die Feuerwehr.',fx:{neighbor:2,bo:-10}},away:'Dann ess ich die Würstchen eben allein. Wie immer.'},
 date6:{g:'Ausweis. Spaß. Ich bin Sascha. Darf ich reinkommen? Hab ich noch nie gefragt.',ok:{say:'Sascha trägt dir den vollen Pfandkorb runter, und als es klingelt, guckt er nur böse durch den Spion. Keiner traut sich mehr. Held.',fx:{bo:-25,xp:5}},bad:{say:'Sascha guckt dich die ganze Zeit an wie einen Gast ohne Einlass. Dann geht er wortlos.',fx:{bo:5}},away:'Du kommst hier nicht rein. Ach nee, falsch rum. Tschüss.'},
 wdate1:{g:'Hi! Ich hab Chips mitgebracht. Von der Arbeit. Frag nicht.',ok:{say:'Chantal ist witzig, frech und hat geklaute Chips dabei. Perfekt. Sie lässt dir zwei Tüten da.',fx:{snacks:2,bo:-25,xp:4}},bad:{say:'Chantal scannt deine Bude mit einem Blick und sagt: „Nee.“ Dann geht sie. Die Chips nimmt sie wieder mit.',fx:{bo:5}},away:'Dann eben nicht. An Kasse 3 bediene ich dich nie wieder!'},
 wdate2:{g:'Hi! Ich hab dir einen Proteinshake mitgebracht. Du siehst aus, als bräuchtest du einen. Oder zehn.',ok:{say:'Tanja macht mit dir Liegestütze. Du schaffst einen. Sie ist trotzdem stolz und teilt ihren Shake.',fx:{hu:-20,bo:-20,xp:5}},bad:{say:'Tanja findet deine Bude zu dunkel. „Hier wird man ja blass!“ Sie geht ins Solarium.',fx:{bo:5}},away:'Pff. Bleib halt käsig.'},
 wdate3:{g:'Guten Tag. Ich bin die Gabi. Ich hab eine Bingokarte mitgebracht. Haben Sie einen Kugelschreiber?',ok:{say:'Ihr spielt drei Stunden Bingo. Du gewinnst 5 € und einen Eierlikör.',fx:{money:5,prom:.2,bo:-25,xp:4}},bad:{say:'Gabi putzt ungefragt deine Küche und schimpft dabei ohne Pause. Sauber ist es trotzdem.',fx:{bo:5},run:()=>{S.dirt=Math.max(0,(S.dirt||0)-20)}},away:'Sie sind ein Spinner. Wie der letzte.'},
 wdate4:{g:'Na, mein Junge? Ich hab Eierlikör dabei und keine Termine mehr bis zum Tod.',ok:{say:'Elke erzählt Geschichten aus den 70ern, bei denen sogar du rot wirst. Eierlikör für alle.',fx:{prom:.3,bo:-30,xp:4}},bad:{say:'Elke kneift dir in den Hintern und klaut beim Gehen die Batterien aus deiner Fernbedienung.',fx:{bo:5}},away:'Unverschämt! Ich hab schon Jüngere als dich abblitzen lassen!'}};
Object.assign(VIS,{date4:{n:'Mario (41)',c:'#222',h:'#111',s:1},date5:{n:'Bernd (58)',c:'#eee',h:'#999',s:1},date6:{n:'Sascha (35)',c:'#111',h:'#d9b38c',s:1},
 wdate1:{n:'Chantal (26)',c:'#2a3aa8',h:'#f1d27a',s:1},wdate2:{n:'Tanja (38)',c:'#e8417a',h:'#f1d27a',s:1},wdate3:{n:'Gabi (61)',c:'#c9b28f',h:'#aaa',s:1},wdate4:{n:'Elke (70)',c:'#b0306a',h:'#b9a0e0',s:1}});
const T_INS_HIM=['Du hast geschrieben, als hättest du noch nie eine Frau gesehen. Hast du auch nicht, oder?','Bei deinem Profilbild dachte ich kurz, mein Handy ist kaputt.','Nicht mal mit Fuggi Gold, du Lauch.','Mein Ex war ein Totalausfall. Du bist ein Downgrade.'];
const T_INS_HER=['Dein Ansatz hat mehr Charakter als du.','Ich hab nur nach rechts gewischt, weil mein Daumen abgerutscht ist.','Du siehst aus wie meine Ex. Und die war schon ein Fehler.','Bei dir hilft nicht mal ein Filter, Schätzchen.'];
const T_EXCUSE=['Sorry, meine Mutter braucht das Auto.','Ich hab mir beim Wischen den Daumen verstaucht.','Mein Ex steht vor der Tür. Mit Hund.','Hab grad gemerkt, wir wohnen im selben Haus. Nee.'];
function tPool(){return isW()?TINDA_M:TINDA_W}
function tProf(id){return TINDA_M.concat(TINDA_W).find(p=>p.id===id)}
function tImg(p){return 'sprites/tinda_'+p.id+'.webp'}
function tInit(){const g=isW()?'w':'m';if(!S.tinda||S.tinda.g!==g)S.tinda={g,day:-1,left:10,deck:[],bl:{},gold:false};const t=S.tinda;if(t.day!==S.day){t.day=S.day;t.left=t.gold?15:10}}
function tNext(){const t=S.tinda;t.deck=t.deck.filter(id=>!t.bl[id]);if(!t.deck.length){let ids=tPool().map(p=>p.id).filter(id=>!t.bl[id]);if(!ids.length){t.bl={};ids=tPool().map(p=>p.id)}for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}t.deck=ids}return tProf(t.deck[0])}
const T_HEAD='<div style="text-align:center;margin-top:-4px"><div style="font:400 30px \'Assi Schild\',sans-serif;color:#ff5a6e;letter-spacing:.5px">🔥 Fuggi</div></div>';
function tBtns(){return'<div class="list" style="margin-top:8px"><button class="btn" data-tback>Zurück zum Handy</button></div>'}
function tindaOpen(){tInit();stat('fuggi');tShow()}
function tShow(){const t=S.tinda;
 if(t.left<=0){openModal(T_HEAD+`<p style="text-align:center">Keine Wischer mehr für heute. Morgen gibt’s neue.</p><div class="list">${t.gold?'':'<button class="btn pri" data-tgold>Fuggi Gold kaufen (4,99 €)</button>'}</div>`+tBtns(),()=>bindAll({'[data-tgold]':()=>{if(S.money<4.99){snd('bad');toast('Nicht mal Geld für Fuggi Gold. Das sagt eigentlich alles.');return}S.money-=4.99;t.gold=true;t.left+=5;snd('cash');toast('Fuggi Gold! Jetzt kriegst du deine Absagen schneller.','',3500);tShow()},'[data-tback]':()=>openPhone()}));return}
 const p=tNext();
 openModal(T_HEAD+`<div style="text-align:center;font-size:12px;color:var(--dim)">noch ${t.left} Wischer heute${t.gold?' · Gold':''}</div>
 <div id="tcard" style="position:relative;margin:8px auto;width:min(74vw,290px);aspect-ratio:2/3;border-radius:18px;overflow:hidden;background:#222 url(${tImg(p)}) center/cover;box-shadow:0 8px 24px #000a;touch-action:none;user-select:none;-webkit-user-select:none">
  <div id="tstamp" style="position:absolute;top:16px;left:14px;padding:4px 10px;border:4px solid #3c3;color:#3c3;font:900 26px Nunito,sans-serif;border-radius:8px;transform:rotate(-14deg);opacity:0">LIKE</div>
  <div style="position:absolute;left:0;right:0;bottom:0;padding:46px 12px 12px;background:linear-gradient(transparent,#000d);color:#fff;text-align:left"><b style="font-size:22px">${esc(p.n)}, ${p.a}</b><div style="font-size:12px;opacity:.85">📍 ${p.d} entfernt</div><div style="font-size:14px;margin-top:4px">„${esc(p.b)}“</div></div></div>
 <div style="display:flex;justify-content:center;gap:34px;margin-top:6px"><button class="btn" data-tn="0" style="width:68px;height:68px;border-radius:50%;font-size:30px;padding:0">❌</button><button class="btn pri" data-tn="1" style="width:68px;height:68px;border-radius:50%;font-size:30px;padding:0">❤️</button></div>`+tBtns(),
 ()=>{bindAll({'[data-tn]':el=>tDecide(p,el.dataset.tn==='1'),'[data-tback]':()=>openPhone()});tSwipe(p)})}
function tSwipe(p){const c=document.getElementById('tcard'),st=document.getElementById('tstamp');if(!c)return;let x0=null,dx=0;
 c.addEventListener('pointerdown',e=>{x0=e.clientX;dx=0;c.style.transition='none';try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;st.textContent=dx>0?'LIKE':'NOPE';st.style.borderColor=st.style.color=dx>0?'#3c3':'#e44';st.style.left=dx>0?'14px':'';st.style.right=dx>0?'':'14px';st.style.opacity=Math.min(1,Math.abs(dx)/90)});
 const up=()=>{if(x0===null)return;x0=null;if(Math.abs(dx)>90)tDecide(p,dx>0);else{c.style.transition='transform .2s';c.style.transform='';st.style.opacity=0}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
function tDecide(p,like){const t=S.tinda;if(t.busy)return;t.busy=1;const c=document.getElementById('tcard');if(c){c.style.transition='transform .3s, opacity .3s';c.style.transform=`translateX(${like?420:-420}px) rotate(${like?24:-24}deg)`;c.style.opacity=0}
 snd('swipe');setTimeout(()=>{t.busy=0;t.left--;t.deck.shift();addXP(like?1:0);if(like&&Math.random()<(p.fake?.75:.3))tMatch(p);else tShow()},320)}
function tChat(p,lines,opts){const bub=(who,txt)=>who==='me'?`<div style="margin:6px 0 6px 40px;padding:8px 12px;border-radius:14px 14px 2px 14px;background:#ff5a6e;color:#fff;text-align:left">${esc(txt)}</div>`:`<div style="margin:6px 40px 6px 0;padding:8px 12px;border-radius:14px 14px 14px 2px;background:#3a2e27;color:#f4e9dc;text-align:left">${esc(txt)}</div>`;
 openModal(`<div style="display:flex;align-items:center;gap:10px"><img src="${tImg(p)}" alt="" style="width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:top"><div><b>${esc(p.n)}, ${p.a}</b><div style="font-size:12px;color:var(--dim)">Match auf Fuggi</div></div></div><div style="margin-top:8px">${lines.map(l=>bub(l[0],l[1])).join('')}</div><div class="list">${opts.map((o,i)=>`<button class="btn${i===0?' pri':''}" data-to="${i}">${esc(o.t)}</button>`).join('')}</div>`,()=>bindAll({'[data-to]':el=>opts[+el.dataset.to].f()}))}
function tMatch(p){snd('lvl');vib([40,40,80]);stat('fuggi-match');
 openModal(`<div style="text-align:center"><div style="font:400 34px 'Assi Schild',sans-serif;color:#ff5a6e;margin:6px 0">It’s a Match!</div><img src="${tImg(p)}" alt="" style="width:150px;height:200px;object-fit:cover;border-radius:16px;box-shadow:0 6px 18px #000a"><p>Du und ${esc(p.n)} habt euch gegenseitig gelikt. Gott steh euch bei.</p></div><div class="list"><button class="btn pri" data-tm>Nachricht lesen</button></div>`,()=>bindAll({'[data-tm]':()=>tOpener(p)}))}
function tOpener(p){const w=isW();const L0=[['you',p.op]];
 const mine={nett:'Hey, du siehst nett aus. Lust auf ein Bier bei mir?',plump:w?'Na, Großer? Auf meinem Sofa ist noch Platz. Neben mir.':'Na, Schnecke? Auf meinem Sofa ist noch Platz. Neben mir.',ins:'Dein Profilbild ist das Schönste an dir. Und das ist schon hässlich.'};
 tChat(p,L0,[{t:'😊 Nett antworten',f:()=>tOut(p,'nett',L0.concat([['me',mine.nett]]))},{t:'😏 Plump anmachen',f:()=>tOut(p,'plump',L0.concat([['me',mine.plump]]))},{t:'🤬 Beleidigen',f:()=>tOut(p,'ins',L0.concat([['me',mine.ins]]))}])}
function tEnd(p,lines,msg,o,block){if(block)S.tinda.bl[p.id]=1;const r=o?fx(o):'';tChat(p,lines,[{t:'Weiter wischen',f:()=>{tShow();toast(msg,r)}},{t:'Handy weglegen',f:()=>{closeModal();toast(msg,r)}}])}
function tOut(p,kind,lines){const r=Math.random(),w=isW(),nm=p.n;
 if(p.fake){const L2=lines.concat([['you','Schick mir einfach 20 €, Schatz. Dann bin ich in 1 Stunde bei dir 😘']]);
  return tChat(p,L2,[{t:'20 € schicken',f:()=>{if(S.money<20){return tEnd(p,L2.concat([['you','Du hast keine 20 €? Dann bist du nichts für mich.']]),'Nadine hat dich blockiert. Sie war eh zu schön, um wahr zu sein.',{bo:5},true)}S.money-=20;S.tdate='w7';callVisit('tfake',40);tEnd(p,L2.concat([['me','Hab dir 20 € geschickt ❤️'],['you','Danke Schatz, ich komme 😘']]),'Nadine ist unterwegs. Sagt sie.',{},true)}},
   {t:'Nö',f:()=>tEnd(p,L2.concat([['me','Nö.'],['you','Dann eben nicht, du Geizhals.']]),'Nadine hat dich blockiert. Ihr Profil heißt jetzt „Kevin_2009“.',{bo:3},true)}])}
 let out;if(kind==='nett')out=r<.5?'date':r<.7?'ghost':r<.85?'scam':'ins';else if(kind==='plump')out=r<.3?'date':r<.6?'ins':r<.8?'ghost':'hot';else out=r<.7?'ins':'honest';
 if(out==='date'||out==='hot'||out==='honest'){const say=out==='hot'?'Uh, direkt. Gefällt mir. Ich komm vorbei!':out==='honest'?'Endlich mal jemand Ehrliches. Ich komm vorbei!':'Klingt gut. Ich komm vorbei!';
  if(p.v){S.tdate=p.id;callVisit('tdate',45);return tEnd(p,lines.concat([['you',say]]),nm+' kommt vorbei! In etwa einer Stunde klingelt’s.',{bo:-10,xp:3})}
  return tEnd(p,lines.concat([['you',say],['you','… '+pick(T_EXCUSE)]]),nm+' hat abgesagt, bevor es losging. Ihr schreibt trotzdem noch eine Stunde.',{bo:-15,xp:2})}
 if(out==='ghost')return tEnd(p,lines.concat([['you','✓✓ Gelesen']]),nm+' hat dich geghostet. Gelesen und nix.',{bo:5})
 if(out==='scam'){const L2=lines.concat([['you','Gern! Kannst du mir vorher 10 € schicken? Für den Bus.']]);return tChat(p,L2,[{t:'10 € schicken',f:()=>{const g=Math.min(10,S.money);S.money-=g;tEnd(p,L2.concat([['me','Hab’s geschickt.'],['you','✓✓ Gelesen']]),'Geld weg, '+nm+' auch. Profil gelöscht.',{bo:5},true)}},{t:'Nö',f:()=>tEnd(p,L2.concat([['me','Nö.'],['you','Dann eben nicht, du Geizkragen.']]),nm+' hat dich blockiert.',{bo:3},true)}])}
 const ins=pick(w?T_INS_HER:T_INS_HIM),L2=lines.concat([['you',ins]]);
 tChat(p,L2,[{t:'🔥 Zurückbeleidigen',f:()=>tEnd(p,L2.concat([['me',pick(['Sagt die Richtige. Bzw. der Richtige. Egal, du halt.','Dein Profil hat mehr Filter als die Zigarette in meiner Hand.','Ich hab schon Schimmel gesehen, der mehr Ausstrahlung hatte.'])],['you','BLOCKIERT!']]),'Beleidigungs-Duell gewonnen. '+nm+' hat dich blockiert, aber du fühlst dich großartig.',{bo:-20,xp:4},true)},
  {t:'😢 Heulen',f:()=>tEnd(p,L2.concat([['me','😢'],['you','HAHA. Screenshot geht in die Hausgruppe.']]),nm+' hat den Chat in die Hausgruppe gepostet.',{bo:10},true)}])}
EVENTS.push(
 {id:'tdate',c:()=>false,run:()=>{const p=tProf(S.tdate),D=p&&TDATE[p.v];if(!D)return;const who=p.v;visit(who,D.g,[
   {t:'Reinlassen',f:()=>{const o=Math.random()<(D.okP||.55)?D.ok:D.bad;if(o.run)o.run();if(o===D.ok)try{relGood(p.id)}catch(e){}return{say:o.say,fx:fx(o.fx),pose:o===D.ok?0:1}}},
   {t:'Abservieren',f:()=>({say:D.away,pose:1})}],0)}},
 {id:'tfake',c:()=>false,run:()=>visit('kevin','Überraschung! Ich bin Nadine. Also, ich hab das Profil gemacht. Danke für die 20 €, '+(isW()?'Süße':'Digga')+'!',[
   {t:'Geld zurück!',f:()=>({say:'Welches Geld? Ich seh kein Geld. Tschüss!',fx:fx({bo:5}),pose:3})},
   {t:'Lachen',f:()=>({say:'Ihr lacht beide. Kevin gibt dir ein Bier aus. Von deinem Geld.',fx:fx({beer:1,bo:-15}),pose:2})}],0)});
// ================= DRECKSKOBOLD (für Mann und Frau) =================
// Kommt bei Dreck (öfter) und bei zu sauberer Bude (selten), kackt 1–3 Haufen auf Boden oder Tisch (gleiche Regeln wie die Wasserpfützen).
VIS.kobold={n:'Dreckskobold',c:'#8a9a4a',h:'#555',s:1};
try{EV_WHO.kobold='kobold'}catch(e){}
function kpSize(p){const k=[1,.72,1.05][p.v]||1;return L.bottleH*k*p.s*(p.z==='t'?.85:1)}
function addKpoop(n){if(!Array.isArray(S.kp))S.kp=[];const m=L.mm,sc=m(100,0).x-m(0,0).x;let made=0;
 for(let i=0;i<n&&S.kp.length<10;i++){const fl=Math.random()<.55;let p=null;
  for(let tr=0;tr<24&&!p;tr++){const c=fl?{x:R(340,840),y:R(920,948),z:'f',v:Math.random()<.5?0:1,s:R(.85,1.1),taps:0}:{x:R(130,690),y:R(1030,1140),z:'t',v:1,s:R(.8,1),taps:0};
   const im=SP['kpoop_'+c.v];const w=kpSize(c)/sc*100,h=im&&im.naturalWidth?w*im.naturalHeight/im.naturalWidth:w;
   if(c.z==='f'&&c.x>390&&c.x<670)continue;
   const pts=[[c.x,c.y],[c.x-w/2,c.y],[c.x+w/2,c.y],[c.x-w/2,c.y-h*.5],[c.x+w/2,c.y-h*.5],[c.x,c.y-h*.8]];
   if(c.z==='t'&&pts.some(q=>poopBlocked(q[0],q[1])))continue;
   if(S.kp.some(o=>Math.abs(o.x-c.x)<w*.9&&Math.abs(o.y-c.y)<h*.6))continue;
   if(Array.isArray(S.wet)&&S.wet.some(o=>Math.abs(o.x-c.x)<w&&Math.abs(o.y-c.y)<40))continue;p=c}
  if(p){S.kp.push(p);made++}}
 S.dirt=clamp((S.dirt||0)+made*8,0,100);S.chaos=clamp((S.chaos||0)+made*3,0,100);return made}
function drawKpoop(z){if(!L.roomMode||!Array.isArray(S.kp)||!S.kp.length)return;const m=L.mm,t=performance.now()/1000;
 S.kp.forEach((p,i)=>{if((p.z==='f')!==(z==='f'))return;const im=SP['kpoop_'+p.v];if(!(im&&im.naturalWidth))return;const q=m(p.x,p.y),w=kpSize(p),h=w*im.naturalHeight/im.naturalWidth;
  cx.save();if(p.z==='f'){cx.beginPath();cx.rect(0,0,W,L.table.y0+2);cx.clip()}cx.drawImage(im,q.x-w/2,q.y-h*.92+Math.sin(t*2+i)*.6,w,h);cx.restore();HITS.push({id:'kp',x:q.x-w/2,y:q.y-h*.75,w,h:h*.8,ki:i})})}
function kpTap(i){const p=S.kp&&S.kp[i];if(!p)return;p.taps++;snd('wipe');vib(15);
 if(p.taps===1&&p.v!==2){p.v=2;toast(pick(['Igitt! Jetzt ist es verschmiert. Nochmal wischen.','Halb weg, halb überall. Weiter!']));return}
 S.kp.splice(i,1);S.st.clean=(S.st.clean||0)+1;cleanDone(['Koboldkacke weg. Deine Hand riecht jetzt nach Kobold.','Weggewischt. Mit dem Ärmel. Der Ärmel ist jetzt Sondermüll.','Sauber. Bis der kleine Drecksack wiederkommt.'],{chaos:-3,xp:2})}
const KOB={
 greet:['Hihihi. Hier stinkt’s ja wie bei mir zu Hause. Da fühl ich mich gleich wohl.','So eine Drecksbude! Die schreit ja nach mir.'],
 greetClean:['Igitt, hier ist es ja SAUBER! Das halt ich nicht aus.','Wer hat hier geputzt? Das mach ich sofort wieder gut!'],
 kackM:['Du bist eine alte Drecksau. Hier hast du noch mehr zum Wegwischen!','Da! Ein Geschenk. Passt farblich zu deinem Sofa.','Noch einer, weil du’s bist, du Ferkel!'],
 kackW:['Du bist eine alte Drecksau. Hier hast du noch mehr zum Wegwischen!','Da, ein Geschenk für die Schlampe vom Sofa. Passt farblich zum Teppich.','Noch einer, weil du’s bist, du Stinkemaus!'],
 kackClean:['So, jetzt sieht’s wieder aus wie bei normalen Leuten.','Ein bisschen Müll hier, ein Häufchen da. Schon viel gemütlicher!'],
 laugh:['HAHAHA! Merkt eh keiner. Riecht hier sowieso schon so.','Putzen? Kennst du nicht, oder? Ich auch nicht!'],
 laughClean:['HAHAHA! Viel besser so. Jetzt kann man hier wohnen!'],
 byeM:['Bis nächste Woche, du Schweinestall-Bewohner!','Erst wenn’s hier sauber ist, lass ich dich in Ruhe. Also nie!'],
 byeW:['Bis nächste Woche, du Stinkemaus!','Erst wenn’s hier sauber ist, lass ich dich in Ruhe. Also nie!'],
 byeClean:['Und wehe, du putzt wieder!']};
function kobDo(n,clean){snd('fart');vib([60,40,120]);setTimeout(()=>snd('koblaugh'),900);const made=addKpoop(n);
 if(clean){S.chaos=clamp((S.chaos||0)+15,0,100);try{const z=L.stainZone;if(z)for(let i=0;i<2;i++)S.stains.push({x:R(z.x,z.x+z.w),y:R(z.y,z.y+z.h)})}catch(e){}try{addTissues(2)}catch(e){}}
 return made}
function kobVisit(clean){S.h.kobT=S.tot;const w=isW();
 const kack=()=>pick(clean?KOB.kackClean:(w?KOB.kackW:KOB.kackM)),laugh=()=>pick(clean?KOB.laughClean:KOB.laugh),bye=()=>pick(clean?KOB.byeClean:(w?KOB.byeW:KOB.byeM));
 const base=clean?RI(2,3):RI(1,2);
 const seq=(say,n)=>({say,pose:1,after:{in:2400,pose:2,run:()=>kobDo(n,clean),text:laugh(),opts:[{t:'Raus, du Mistvieh!',f:()=>({say:bye(),pose:3})}]}});
 setTimeout(()=>snd('kobold'),350);visit('kobold',pick(clean?KOB.greetClean:KOB.greet),[
  {t:'Verpiss dich!',f:()=>(snd('kobwhine'),seq('Verpissen? Erst nach dem Geschäft! Und aus Trotz gibt’s einen extra! '+kack(),base+1))},
  {t:'Schuh werfen',f:()=>{snd('slap');setTimeout(()=>snd('kobwhine'),250);return seq('AUA! Mein Kopf! Na warte, einen lass ich trotzdem da! '+kack(),1)}},
  {t:'Ignorieren',f:()=>seq(kack(),base)}],0)}
// Wie vermüllt ist die Bude? (Chaos, Flaschen, Flecken, Pfützen, Kacke, Taschentücher, Kippen, Körpergeruch)
function kobMess(){const L2=a=>Array.isArray(a)?a.length:0;return (S.chaos||0)*.5+(S.empties||0)*4+L2(S.stains)*5+L2(S.puddles)*8+L2(S.wet)*5+L2(S.kp)*8+L2(S.poop)*2+(S.tissues||0)*3+Math.min(S.butts||0,10)*1.5+(S.dirt||0)*.3}
EVENTS.push(
 {id:'kobold',prio:1,c:()=>S.lvl>=2&&kobMess()>=32&&S.tot-(S.h.kobT||-9999)>240&&Math.random()<.3,run:()=>kobVisit(false)},
 {id:'koboldclean',prio:1,c:()=>S.lvl>=2&&kobMess()<10&&S.tot-(S.h.kobT||-9999)>720&&Math.random()<.15,run:()=>kobVisit(true)});
// ================= FUGGI 2: längere, gemeinere Chats, Sonder-Ereignisse, Ex-Eifersucht =================
// Themenfrage pro Profil (2. Runde)
const F_TOPIC={m1:'Wie viele Pfandflaschen hast du gerade zu Hause? Ehrlich jetzt.',m2:'Wie viele Follower hast du? Unter 300 red ich nicht mit Leuten.',m3:'Kannst du hinten auf ’ner Harley sitzen, ohne zu kotzen?',m4:'Welchen Namen soll ich mir als Nächstes stechen lassen? Deinen?',m5:'Was hältst du von tiefergelegten Autos? Falsche Antwort und ich blockier dich.',m6:'Magst du Würstchen? Ich mein vom Grill. Oder auch nicht.',m7:'Warst du schon mal im „Club Exzess“? Ich hab dich da nämlich rausgeschmissen, glaub ich.',m8:'Meine Mama fragt, ob du kochen kannst. Und ob du rauchst. Und warum.',m9:'Ich bin drei Wochen weg, dann zwei Tage da. Passt das?',m10:'Können Sie Uniformen stärken? Mit Wäschestärke, nicht mit Bier.',
 w1:'Kaufst du bei Netto? An Kasse 3? Dann kenn ich deinen Einkauf. Bier und Klopapier, oder?',w2:'Wie viel Prosecco verträgst du? Unter zwei Flaschen ist für mich kein Mann.',w3:'Spielen Sie Bingo? Wer nicht Bingo spielt, hat kein Herz.',w4:'Was fährst du für ein Auto? Und sag nicht Bus.',w5:'Wie oft gehst du ins Solarium? Du siehst aus wie Quark.',w6:'Magst du Schlager? Andrea Berg oder Helene? Falsche Antwort und Tschüss.',w7:'Hast du schon Telegram? Da kann ich dir Fotos schicken. Für 20 € Guthaben.',w8:'Bist du allergisch gegen Katzen? Ich hab drei. Und eine im Kühlschrank. Spaß. Oder?',w9:'Kannst du Windeln wechseln? Frag für vier Freunde.',w10:'Hast du ein gutes Herz? Und ein noch besseres Testament?'};
const F_INS_HIM=['Ich hab schon Würstchen gesehen, die mehr hermachen als du. Im Glas. Abgelaufen.','Dein Bauch ist das Einzige an dir, das steht.','Mit dir im Bett ist wie beim Jobcenter: ewig warten, und am Ende kommt nix.','Bei deinem Profilbild hat sich sogar mein Vibrator von selbst ausgeschaltet.','Du schreibst wie einer, der beim Sex „Sorry“ sagt. Zweimal. In zwei Minuten.','Du bist der Grund, warum Frauen lieber Katzen haben.','Deine Mutter hätte dich beim Pfandautomaten abgeben sollen. 25 Cent wärst du wert gewesen.','Du riechst sogar durchs Handy nach Fußpilz und Verzweiflung.','Minischwanz-Energie mit Bierbauch-Garantie.','Wenn Hässlichkeit wehtun würde, würdest du den ganzen Tag schreien.'];
const F_INS_HER=['Du hast mehr Ansatz als Persönlichkeit.','Dein Profilbild hat mehr Filter als eine Kläranlage.','Mit dir ins Bett? Da schlaf ich lieber im Altglascontainer.','Du bist wie Tiefkühlpizza: billig, aufgetaut, und keiner will das letzte Stück.','Selbst dein Rüttel-Rudi kriegt Kopfschmerzen, wenn er dich sieht.','Dein Damenbart hat mehr Follower als du.','Du hast die Ausstrahlung von einem nassen Aschenbecher.','Bei dir wird sogar der Pizzabote impotent.','Du siehst aus, als würdest du Prosecco aus dem Tetrapack saufen. Tust du, oder?','Wenn Hässlichkeit wehtun würde, würdest du den ganzen Tag schreien.'];
const F_ME_HARD={m:['Du bist so hässlich, dein Spiegel hat gekündigt.','Ich hab mehr Grips in meiner Achselhöhle als du im Kopf.','Dein Gesicht sieht aus, als hätte ein Döner es gemalt.','Bei dir würde sogar Frau Kowalski Nein sagen. Und die sagt nie Nein.'],w:['Du bist so hässlich, dein Spiegel hat gekündigt.','Mit dem Ding in deiner Hose kann man nicht mal ’ne Bierflasche aufmachen.','Dein Gesicht sieht aus, als hätte ein Döner es gemalt.','Ich hab Rudi. Der hat mehr Ausdauer als du, und der läuft auf zwei AA-Batterien.']};
const F_SEXY={m:'Na, was hast du gerade an? Ich: nur Jogginghose. Und Bierflecken.',w:'Na, was hast du gerade an? Ich: nur Jogginghose. Und Chipskrümel.'};
const F_PHOTO={m1:'📷 Foto: Detlefs Pfandbon über 14,75 €. Er ist sehr stolz.',m2:'📷 Foto: Kevin-Pascal oben ohne vor dem Ringlicht. Mit Filter. Viel Filter.',m3:'📷 Foto: Günthers Harley. Sie hat einen Platten.',m4:'📷 Foto: Dennis’ frisches Tattoo. Da steht „CHANTEL“. Falsch geschrieben.',m5:'📷 Foto: Marios Auspuff. Ganz nah. Sehr ganz nah.',m6:'📷 Foto: Bernds Bratwurst. Ganz nah. Du hoffst, es ist die Bratwurst.',m7:'📷 Foto: Sascha flexend im Spiegel. Im Hintergrund seine Mutter.',m8:'📷 Foto: Justins Zeugnis. Mathe: 5.',m9:'📷 Foto: Ralfs Fuß auf dem Armaturenbrett. Dreckig.',m10:'📷 Foto: Achim in Unterhose und Schützenhut. Mehr will man nicht sehen.',
 w1:'📷 Foto: Chantal an der Kasse, Mittelfinger in die Kamera.',w2:'📷 Foto: Sandys Kühlschrank. Nur Prosecco und ein Senf.',w3:'📷 Foto: Gabis Bingokarte. Fast voll. Sie ist sehr aufgeregt.',w4:'📷 Foto: Jacqueline vor einem fremden Porsche.',w5:'📷 Foto: Tanja im Solarium. Man sieht nur Zähne.',w6:'📷 Foto: Biggis Aschenbecher. Randvoll. „Mein Zuhause“.',w7:'📷 Foto: ein Model am Strand. Unten klein: © Stockfoto.',w8:'📷 Foto: drei Katzen auf einem Mann, der um Hilfe zu rufen scheint.',w9:'📷 Foto: vier schreiende Kinder. Kein Mann zu sehen. Nur Chaos.',w10:'📷 Foto: Elke im Spitzennachthemd. Mit Gebiss im Glas daneben.'};
const F_MYPHOTO={m:'📷 Du schickst ein Foto: dein Bierbauch mit Chipskrümeln drauf.',w:'📷 Du schickst ein Foto: deine Füße mit abgeblättertem Nagellack auf dem Couchtisch.'};
function fp(arr,lines){const u=new Set((lines||[]).map(l=>l[1]));const a=arr.filter(x=>!u.has(x));return pick(a.length?a:arr)}
// Ablauf eines Matches
function tOpener(p){const g=isW()?'w':'m';const L0=[['you',p.op]];
 // Sonder-Ereignisse gleich am Anfang (ca. 30 %)
 const r=Math.random();
 if(!p.fake&&r<.07)return fEx(p);
 if(!p.fake&&r<.12)return fBrandt(p);
 if(!p.fake&&r<.17&&p.id==='m8')return fMama(p,L0);
 if(!p.fake&&r<.22)return fVoice(p,L0);
 tChat(p,L0,[
  {t:'😊 Nett antworten',f:()=>fRound2(p,L0.concat([['me','Hey, du siehst nett aus. Lust auf ein Bier bei mir?']]),1)},
  {t:'😏 Anbaggern',f:()=>fRound2(p,L0.concat([['me',F_SEXY[g]]]),2)},
  {t:'💰 Angeben',f:()=>{S.tLie=p.id;return fRound2(p,L0.concat([['me',g==='w'?'Ich bin eigentlich Model. Gerade nur Pause. Seit 2014.':'Ich hab ’nen Porsche. Der ist gerade in der Werkstatt. Seit 2014.']]),1)}},
  {t:'🤬 Beleidigen',f:()=>fFight(p,L0.concat([['me',pick(F_ME_HARD[g])]]),true)}])}
function fRound2(p,lines,heat){const r=Math.random();
 if(p.fake)return tOut(p,'nett',lines);
 if(r<.18)return fFight(p,lines.concat([['you',pick(isW()?F_INS_HER:F_INS_HIM)]]),false);
 if(r<.26)return tEnd(p,lines.concat([['you','✓✓ Gelesen']]),p.n+' hat dich geghostet. Gelesen und nix.',{bo:5});
 if(r<.33)return fMarried(p,lines);
 if(r<.38&&(p.id==='m10'||p.id==='w10'||Math.random()<.3))return fProposal(p,lines);
 if(r<.44&&(p.id==='w5'||p.id==='m2'))return fMlm(p,lines);
 const L2=lines.concat([['you',heat>1?'Uh, direkt. '+F_TOPIC[p.id]:F_TOPIC[p.id]]]);const g=isW()?'w':'m';
 tChat(p,L2,[
  {t:'🙂 Ehrlich antworten',f:()=>fFinal(p,L2.concat([['me',g==='w'?'Ehrlich? Ich lieg seit Jahren auf dem Sofa und sauf. Aber mit Stil.':'Ehrlich? Ich lieg seit Jahren auf dem Sofa und sauf. Aber mit Würde.']]),.55)},
  {t:'📷 Foto schicken',f:()=>fPhoto(p,L2.concat([['me',F_MYPHOTO[g]]]))},
  {t:'🍆 Schweinkram schreiben',f:()=>{const ok=Math.random()<.4;return ok?fFinal(p,L2.concat([['me',g==='w'?'Komm vorbei, dann zeig ich dir, wo Rudi wohnt.':'Komm vorbei, dann zeig ich dir meine Fernbedienung. Die große.'],['you','Du Ferkel. Gefällt mir.']]),.85):fFight(p,L2.concat([['me',g==='w'?'Komm vorbei, dann zeig ich dir, wo Rudi wohnt.':'Komm vorbei, dann zeig ich dir meine Fernbedienung. Die große.'],['you',pick(isW()?F_INS_HER:F_INS_HIM)]]),false)}}])}
function fPhoto(p,lines){const L2=lines.concat([['you',F_PHOTO[p.id]||'📷 Foto: unscharf. Zum Glück.']]);
 tChat(p,L2,[{t:'😍 Geil',f:()=>fFinal(p,L2.concat([['me','Geil. Komm vorbei.']]),.75)},{t:'🤮 Igitt',f:()=>fFight(p,L2.concat([['me','Igitt. Das hab ich jetzt für immer im Kopf.'],['you',pick(isW()?F_INS_HER:F_INS_HIM)]]),false)}])}
function fFinal(p,lines,chance){if(Math.random()<chance){const say=pick(['Klingt gut. Ich komm vorbei!','Bin in einer Stunde da. Halt das Bier kalt.','Okay. Aber wenn’s stinkt, geh ich wieder.']);
  if(p.v){S.tdate=p.id;callVisit('tdate',45);return tEnd(p,lines.concat([['you',say]]),p.n+' kommt vorbei! In etwa einer Stunde klingelt’s.',{bo:-10,xp:3})}
  return tEnd(p,lines.concat([['you',say],['you','… '+pick(T_EXCUSE)]]),p.n+' hat in letzter Sekunde abgesagt. Typisch.',{bo:-10,xp:2})}
 return tEnd(p,lines.concat([['you',pick(['Ne, doch nicht. Du bist mir zu assi. Und ich bin schon assi.','Hab’s mir anders überlegt. Meine Mutter sagt Nein.','Sorry, ich hab grad einen Besseren gefunden. Also, irgendwen.'])]]),p.n+' hat abgesagt.',{bo:5},true)}
function fFight(p,lines,iStarted){const ins=fp(isW()?F_INS_HER:F_INS_HIM,lines),L2=iStarted?lines.concat([['you',ins]]):lines;const g=isW()?'w':'m';
 tChat(p,L2,[
  {t:'🔥 Härter zurück',f:()=>{const L3=L2.concat([['me',fp(F_ME_HARD[g],L2)]]);if(Math.random()<.5)return tEnd(p,L3.concat([['you','…'],['you','BLOCKIERT. Und gemeldet. Und ich erzähl’s meiner Mutter!']]),'Beleidigungs-Duell gewonnen! '+p.n+' heult jetzt irgendwo.',{bo:-25,xp:5},true);
   const L4=L3.concat([['you',fp(isW()?F_INS_HER:F_INS_HIM,L3)]]);tChat(p,L4,[{t:'🔥🔥 Noch härter',f:()=>tEnd(p,L4.concat([['me',fp(F_ME_HARD[g],L4)],['you','Okay, du hast gewonnen. Du bist trotzdem ein Wrack.']]),'Drei Runden Beleidigungen, du gewinnst knapp. Ehrensache.',{bo:-30,xp:6},true)},{t:'😢 Aufgeben',f:()=>tEnd(p,L4.concat([['me','😢'],['you','HAHA. Screenshot geht in die Hausgruppe.']]),p.n+' hat den Chat in die Hausgruppe gepostet. Herr Brandt hat gelacht.',{bo:10,neighbor:1},true)}])}},
  {t:'📸 Screenshot an die Hausgruppe',f:()=>tEnd(p,L2.concat([['me','Screenshot ist in der Hausgruppe. Viel Spaß, du Wrack.'],['you','DU MISTSTÜCK!']]),'Das ganze Haus lacht über '+p.n+'. Du auch.',{bo:-20,xp:3},true)},
  {t:'😢 Heulen',f:()=>tEnd(p,L2.concat([['me','😢'],['you','HAHA. Heulsuse. Blockiert.']]),p.n+' hat dich blockiert und lacht dich aus.',{bo:10},true)}])}
function fMarried(p,lines){const g=isW();const L2=lines.concat([['you',g?'HIER IST SEINE FRAU! WER BIST DU, DU SOFASCHLAMPE?! Ich weiß, wo du wohnst!':'HIER IST IHR MANN! WER BIST DU, DU SOFAWICHSER?! Ich weiß, wo du wohnst!']]);
 tChat(p,L2,[{t:'😬 Entschuldigen',f:()=>tEnd(p,L2.concat([['me','Sorry, wusste ich nicht!'],['you','Zu spät. Ich hab deinen Namen bei Facebook gepostet.']]),'Erwischt. Jetzt kennt dich die ganze Stadt.',{bo:10,neighbor:1},true)},
  {t:'🔥 Zurückpöbeln',f:()=>{S.h.police=(S.h.police||0)+1;return tEnd(p,L2.concat([['me',g?'Dann pass halt besser auf deinen Lauch auf!':'Dann pass halt besser auf deine Alte auf!'],['you','Ich ruf die Polizei!!!']]),'Eifersuchtsdrama. Die Polizei hat jetzt deine Nummer.',{bo:-15,xp:3},true)}}])}
function fProposal(p,lines){const L2=lines.concat([['you','Ich spür das. Willst du mich heiraten? Ich mein es ernst. Ich hab schon einen Ring. Aus dem Kaugummiautomaten.']]);
 tChat(p,L2,[{t:'💍 Ja!',f:()=>tEnd(p,L2.concat([['me','JA! Warum nicht.'],['you','Super! Ich schick dir meine Mutter vorbei. Die zieht bei dir ein.']]),'Verlobt nach drei Nachrichten. Rekord. Dann hat '+p.n+' es sich anders überlegt.',{bo:-20,xp:5},true)},
  {t:'🏃 Nein!',f:()=>tEnd(p,L2.concat([['me','Bist du bescheuert?'],['you','Dann stirb halt allein auf deinem Sofa!']]),p.n+' hat dich blockiert. Mit gebrochenem Herzen.',{bo:-5},true)}])}
function fMlm(p,lines){const L2=lines.concat([['you','Hey! Hast du schon mal von Power-Shake Gold gehört? Du kaufst 10 Dosen, verkaufst sie an 10 Freunde und wirst reich!']]);
 tChat(p,L2,[{t:'💸 Mitmachen (10 €)',f:()=>{const g=Math.min(10,S.money);S.money-=g;return tEnd(p,L2.concat([['me','Okay, ich bin dabei.'],['you','Super! Deine Dosen kommen nie. Danke!']]),'10 € weg. Du hast keine Freunde, an die du verkaufen könntest. Und jetzt auch kein Geld.',{bo:5},true)}},
  {t:'🙅 Verpiss dich',f:()=>tEnd(p,L2.concat([['me','Verpiss dich mit deinem Pulver.'],['you','Dann bleib halt arm und fett!']]),p.n+' hat dich blockiert. Und dir ein Werbe-Video geschickt.',{bo:3},true)}])}
function fVoice(p,L0){const L2=L0.concat([['you','🎤 Sprachnachricht (4:12): … 4 Minuten Rülpsen …']]);
 tChat(p,L2,[{t:'🎤 Zurückrülpsen',f:()=>{snd('burp');return tEnd(p,L2.concat([['me','🎤 Sprachnachricht (4:30): … dein bester Rülpser …'],['you','Wow. Respekt. Ich glaub, ich hab mich verliebt.']]),'Rülps-Battle gewonnen! '+p.n+' ist beeindruckt.',{bo:-25,xp:4})}},
  {t:'🤢 Blockieren',f:()=>tEnd(p,L2.concat([['me','Ekelhaft.'],['you','Du hast keine Kultur.']]),'Blockiert. Die Sprachnachricht hörst du trotzdem im Traum.',{bo:3},true)}])}
function fMama(p,L0){const L2=L0.concat([['you','Hier ist Justins Mutter. Wer sind Sie? Justin muss um 8 ins Bett. Und Sie sind zu alt. Und Sie rauchen, das seh ich am Foto.']]);
 tEnd(p,L2,'Justins Mutter hat dich blockiert. Und angezeigt. Wegen Rauchen.',{bo:5},true)}
function fEx(p){const w=isW();const L2=[['you',p.op],['you',w?'Haha, reingefallen! Hier ist Ronny, du dumme Kuh. Fake-Profil. Ich wollte nur sehen, wie verzweifelt du bist. SEHR verzweifelt.':'Haha, reingefallen! Hier ist Jessica, du Lauch. Fake-Profil. Ich wollte nur sehen, wie verzweifelt du bist. SEHR verzweifelt.']];
 tChat(p,L2,[{t:'🔥 Zurückbeleidigen',f:()=>tEnd(p,L2.concat([['me',w?'Und du hast einen Fake-Account gemacht, um mich zu stalken. Wer ist jetzt verzweifelt, du Lauch mit Bauchtasche?':'Und du hast einen Fake-Account gemacht, um mich zu stalken. Wer ist jetzt verzweifelt, du Solariumsleiche?'],['you','…'],['you','Halt die Fresse!!!']]),'Punkt für dich. '+(w?'Ronny':'Jessica')+' hat beleidigt den Account gelöscht.',{bo:-25,xp:5},true)},
  {t:'😢 Heulen',f:()=>{S.h.exTaunt=S.day;return tEnd(p,L2.concat([['me','😢'],['you','HAHAHA. Screenshot geht an alle.']]),(w?'Ronny':'Jessica')+' hat dich reingelegt und lacht sich kaputt.',{bo:15},true)}}])}
function fBrandt(p){const L2=[['you',p.op],['you','Moment. Sind Sie nicht der aus dem 3. Stock? Hier ist Herr Brandt. Das Profil gehört mir. Ich zeige Sie an. Wegen Unzucht. Und Ruhestörung. Vorsorglich.']];
 tChat(p,L2,[{t:'🤬 Brandt beleidigen',f:()=>{S.h.neighbor=(S.h.neighbor||0)+1;return tEnd(p,L2.concat([['me','Herr Brandt, Sie alter Spanner! Sie sind auf Fuggi?!'],['you','Das bleibt unter uns. Sonst sag ich allen, dass Sie Rudi heißen. Äh. Gute Nacht.']]),'Herr Brandt ist auf Fuggi. Das wird er nie wieder los.',{bo:-25,xp:4},true)}},
  {t:'🙊 Unter uns',f:()=>{S.h.neighbor=Math.max(0,(S.h.neighbor||0)-1);return tEnd(p,L2.concat([['me','Ich sag nix. Sie sagen nix.'],['you','Abgemacht. Und machen Sie leiser.']]),'Stillhalteabkommen mit Herrn Brandt. Nachbar-Stress −1.',{bo:-10,xp:2},true)}}])}
// Ex wird eifersüchtig, wenn ein Date gut lief
EVENTS.push({id:'exjealous',prio:1,c:()=>S.h.exJ&&S.day>=S.h.exJ,run:()=>{S.h.exJ=0;const w=isW();visit('jessica',w?'WER WAR DIE LUSCHE GESTERN?! Ich hab ihn auf Fuggi gesehen! Mit DEM gehst du aus? Der hat ja noch weniger als ich!':'WER WAR DIE SCHLAMPE GESTERN?! Ich hab sie auf Fuggi gesehen! Mit DER gehst du aus? Die hat ja noch weniger Niveau als dein Sofa!',[
  {t:'Angeben',f:()=>({say:w?'Er ist besser als du? DER? Pff. Ich hab dir die besten drei Jahre deines Lebens geschenkt! Also, die einzigen guten.':'Sie ist besser als ich? DIE? Pff. Ich hab dir die besten drei Jahre deines Lebens geschenkt! Also, die einzigen guten.',fx:fx({bo:-20,xp:3}),pose:1})},
  {t:'Eifersüchtig, hä?',f:()=>({say:w?'Ich? Eifersüchtig? Auf DICH? … Ja. Ein bisschen. Halt die Fresse.':'Ich? Eifersüchtig? Auf DICH? … Ja. Ein bisschen. Halt die Fresse.',fx:fx({bo:-25,xp:4}),pose:'laugh'})},
  {t:'Verpiss dich',f:()=>{rude();return{say:w?'Ihr zwei Verlierer passt super zusammen! Ich wünsch euch Fußpilz!':'Ihr zwei Verlierer passt super zusammen! Ich wünsch euch Filzläuse!',pose:3}}}],1)}});
// Nach einem guten Date: Ex erfährt davon (am nächsten Tag)
const _tdateEv=EVENTS.find(e=>e.id==='tdate');if(_tdateEv){const _r=_tdateEv.run;_tdateEv.run=function(){_r();try{if(Math.random()<.45)S.h.exJ=S.day+1}catch(e){}}}
// ================= FUGGI: versaut schreiben und Telefonsex (nur angedeutet, wie beim Heft/Rudi) =================
const F_HOT=['m3','m5','m6','m7','w2','w4','w5','w10','w17'];
const F_HOTLINE={m3:'Ich hab die alte Lederkluft an. Die knarzt bei jeder Bewegung. Und ich bewege mich gerade viel.',m5:'Ich sitz im Golf. Die Scheiben beschlagen schon. Und der Motor ist aus.',m6:'Ich hab die Grillzange in der Hand und denk an dich, Puppe. Es wird heiß hier.',m7:'Ich bin Türsteher. Bei dir mach ich heute mal eine Ausnahme und lass alles rein.',
 w2:'Ich hab zwei Flaschen Prosecco intus. Ich bin zu allem bereit. Auch zu Fehlern.',w4:'Ich sitz in einem fremden Porsche. Schreib schnell, bevor der Besitzer kommt.',w5:'Ich lieg grad im Solarium. Es ist sehr, sehr heiß hier drin.',w10:'Schätzchen, mein Gebiss liegt im Glas. Das heißt, ich bin bereit.',w17:'Ich hab überall Tattoos. Wirklich überall. Willst du raten, wo das schönste ist?'};
const F_WEAR={w:['Nur meinen schwarzen Bademantel. Mit Kaffeefleck. Sehr sexy.','Nur meine Jogginghose. Und ein Lächeln. Und Chipskrümel an Stellen, die du nicht wissen willst.','Spitze. Also, die Spitze von meinem Fingernagel. Sonst nix Besonderes.'],m:['Nur Feinripp. Und Hoffnung.','Meine gute Jogginghose. Die mit nur einem Loch.','Socken. Und ein Lächeln. Die Socken sind von Dienstag.']};
const F_HEAT={w:['Hör auf, sonst muss ich das Handy mit einer Hand halten.','Mir wird so warm. Oder das ist die Heizung. Nein, du bist es.','Ich hab gerade aus Versehen „ohhh“ in die Familiengruppe geschickt.'],m:['Puh. Mir rutscht gleich die Bauchtasche runter.','Ich muss mich kurz hinlegen. Mach weiter.','Ich hab gerade aus Versehen „ohhh“ in die Familiengruppe geschickt.']};
const F_PEAK={w:['OHHH JA … Moment, mir ist das Handy in den Sekt gefallen. Egal. JAAA!','JAAA … oh nein, die Nachbarin klopft. Egal. JAAAAA!'],m:['OHHH … Mist, der Rauchmelder geht an. Egal. JAAA!','JAAA … oh nein, meine Mutter klopft. Egal. JAAAAA!']};
const F_AFTER={w:['Wow. Das war … kurz. Aber laut.','Ich muss jetzt das Handy abwischen. Und meinen Ruf.','Mach das nochmal, und ich heirate dich. Oder zeig dich an.'],m:['Wow. Ich muss mir jetzt ein neues Unterhemd anziehen.','Das war besser als Fußball. Fast.','Erzähl das keinem. Ich hab einen Ruf. Also, keinen guten, aber trotzdem.']};
function fIsHot(p){return F_HOT.includes(p.id)}
function fPartner(p){return p.id[0]==='w'?'w':'m'}
// Climax-Szene im Raum (Bild wackelt, Blitz, „Eine Viertelstunde später …“)
function fPeakScene(p,after){closeModal();busyUI=true;const cv=document.getElementById('cv'),st=document.getElementById('stage');
 cv.classList.add('jig');vib([30,60,30,60]);if(isW())snd('vibe');
 setTimeout(()=>{cv.classList.remove('jig');cv.classList.add('jig2');vib([20,30,20,30,20,30])},1200);
 setTimeout(()=>{cv.classList.remove('jig2');snd('groan');vib([250]);const fl=document.createElement('div');fl.className='flash';st.appendChild(fl);setTimeout(()=>fl.remove(),700)},2400);
 setTimeout(()=>{const f=document.createElement('div');f.className='fade';f.innerHTML='<div>Eine Viertelstunde später …</div>';st.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));
  setTimeout(()=>{advance(1.5);if(isW()){try{addWet(RI(1,2))}catch(e){}}else{try{addTissues(RI(2,3))}catch(e){}}f.classList.remove('on');setTimeout(()=>f.remove(),600);busyUI=false;
   toast(p.n+': „'+pick(F_AFTER[fPartner(p)])+'“',fx({bo:-55,xp:5}),5000);stat('fuggi-hot');after&&after()},1700)},3600)}
// Versaut schreiben (3 Runden)
function fSext(p,lines){const g=fPartner(p),me=isW()?'w':'m';
 const L1=lines.concat([['me','Was hast du gerade an? 😏'],['you',pick(F_WEAR[g])]]);
 tChat(p,L1,[
  {t:'🔥 Weiter',f:()=>{const L2=L1.concat([['me',me==='w'?'Ich stell mir gerade Sachen vor, die man auf Fuggi nicht schreiben darf.':'Ich stell mir gerade Sachen vor, die man auf Fuggi nicht schreiben darf.'],['you',F_HOTLINE[p.id]||pick(F_HEAT[g])]]);
    if(Math.random()<.15)return tEnd(p,L2.concat([['you','HAHAHA. Reingefallen. Screenshot geht in die Hausgruppe!']]),p.n+' hat dich verarscht. Die ganze Hausgruppe liest mit.',{bo:10,neighbor:1},true);
    tChat(p,L2,[{t:'🥵 Nicht aufhören!',f:()=>{const L3=L2.concat([['me','Nicht aufhören!'],['you',pick(F_HEAT[g])],['you',pick(F_PEAK[g])]]);tChat(p,L3,[{t:'🥵 …',f:()=>fPeakScene(p)}])}},
     {t:'📞 Lieber anrufen',f:()=>fCall(p)},{t:'😬 Abbrechen',f:()=>tEnd(p,L2.concat([['me','Sorry, meine Mutter ruft.'],['you','Du bist so ein Schlappi.']]),p.n+' ist enttäuscht. Und du auch ein bisschen.',{bo:5})}])}},
  {t:'😬 Doch nicht',f:()=>tEnd(p,L1.concat([['me','Ich glaub, ich hab mich verschrieben.'],['you','Langweiler.']]),p.n+' findet dich langweilig.',{bo:5})}])}
// Telefonsex als Anruf
function fCall(p){const g=fPartner(p);let step=0;
 const lines=[pick(['Hallo? … Ach du bist’s. Na, du Ferkel?','Ja? … Oh, hallo. Ich hab schon auf deinen Anruf gewartet.']),pick(F_WEAR[g]),F_HOTLINE[p.id]||pick(F_HEAT[g]),pick(F_HEAT[g]),pick(F_PEAK[g])];
 const opts=[['😏 Was hast du an?','😬 Auflegen'],['🔥 Erzähl mehr','😬 Auflegen'],['🥵 Weiter','😂 Lachen'],['🥵 Nicht aufhören!','📵 Akku leer'],['🥵 …']];
 const show=()=>{snd('pop');openModal(`<div style="text-align:center"><img src="${tImg(p)}" alt="" style="width:110px;height:110px;border-radius:50%;object-fit:cover;object-position:top;box-shadow:0 0 0 4px #ff5a6e"><h2 style="margin:6px 0 0">${esc(p.n)}</h2><div style="font-size:12px;color:var(--dim)">📞 Fuggi-Anruf · 0${Math.floor((17+step*47)/60)}:${String((17+step*47)%60).padStart(2,'0')}</div><p style="font-size:17px;margin:12px 4px">„${esc(lines[step])}“</p></div><div class="list">${opts[step].map((o,i)=>`<button class="btn${i===0?' pri':''}" data-c="${i}">${esc(o)}</button>`).join('')}</div>`,()=>bindAll({'[data-c]':el=>{const i=+el.dataset.c,t=opts[step][i];
  if(t.includes('Auflegen')){closeModal();toast(p.n+': „Feigling!“','Aufgelegt',3000);return}
  if(t.includes('Lachen')){closeModal();toast(p.n+': „Lachst du mich aus?! Tschüss, du Lauch!“',fx({bo:5}),4000);S.tinda&&(S.tinda.bl[p.id]=1);return}
  if(t.includes('Akku')){closeModal();toast('Akku leer. Mitten drin. Typisch.',fx({bo:10}),4000);return}
  if(step>=4)return fPeakScene(p);step++;show()}}))};
 snd('ring');setTimeout(show,700)}
// Knöpfe in die zweite Chatrunde einhängen
const _fRound2Hot=fRound2;fRound2=function(p,lines,heat){if(!fIsHot(p)||p.fake||Math.random()<.35)return _fRound2Hot(p,lines,heat);
 const L2=lines.concat([['you',heat>1?'Uh, direkt. Gefällt mir. Und jetzt?':pick(['Du gefällst mir. Und jetzt?','Schreib weiter. Ich bin ganz Ohr. Und ganz allein.'])]]);
 tChat(p,L2,[{t:'🔥 Versaut schreiben',f:()=>fSext(p,L2)},{t:'📞 Anrufen',f:()=>fCall(p)},{t:'🍺 Lieber treffen',f:()=>fFinal(p,L2.concat([['me','Komm doch einfach vorbei.']]),.7)}])};
// ================= FUGGI 3: 20 neue Gesichter, Fotos im Chat, neue Besucher, Cindy =================
TINDA_M.push(
 {id:'m11',n:'Heiko',a:45,d:'200 m',b:'Ordnungsamt. Ich hab dich schon mal aufgeschrieben.',op:'Guten Tag. Ich hab Sie schon dreimal falsch parken sehen. Und jedes Mal dachte ich: Die würd ich gern mal kontrollieren.',v:'date7'},
 {id:'m12',n:'Klaus-Dieter',a:72,d:'5 km',b:'Witwer mit Wohnmobil. Platz für eine.',op:'Hallo junge Frau. Mein Wohnmobil hat ein Doppelbett. Und eine Chemietoilette. Romantisch, oder?',v:null},
 {id:'m13',n:'Marvin',a:22,d:'800 m',b:'Brust, Bizeps, Bier. In der Reihenfolge.',op:'Na? Ich hab heute Beine trainiert. Willst du sehen, was ich sonst noch so stemmen kann?',v:null},
 {id:'m14',n:'Olaf',a:50,d:'350 m',b:'Imbiss-Chef. Ich riech immer nach Fritte.',op:'Moin! Bei mir gibt’s die größte Wurst im ganzen Viertel. Also, am Imbiss. Komm vorbei.',v:'date8'},
 {id:'m15',n:'Enrico',a:33,d:'1 km',b:'Rapper. Bald berühmt. Noch Muttis Keller.',op:'Yo Baby, ich hab einen Track über dich geschrieben. Reimt sich auf „Sofa“. Also auf nix.',v:null},
 {id:'m16',n:'Wolfgang',a:66,d:'900 m',b:'FKK-Fan. Handtuch hab ich trotzdem.',op:'Hallo! Ich sitz grad im Garten. Nackig. Also, fast. Das Handtuch rutscht schon.',v:'date9'},
 {id:'m17',n:'Pascal',a:27,d:'30 m',b:'Gamer. Komm vorbei, aber nicht während dem Raid.',op:'hi. kurz afk. bin wieder da. hast du Bock auf Koop? Also, Zocken. Oder auch nicht Zocken.',v:null},
 {id:'m18',n:'Ingo',a:52,d:'1,4 km',b:'Briefträger. Ich klingel immer zweimal. Dann trink ich.',op:'Hallo! Ich hab ein Päckchen für dich. Ein großes. Musst du persönlich annehmen.',v:null},
 {id:'m19',n:'Rüdiger',a:61,d:'10 m',b:'Hausmeister. Ich hab Schlüssel zu allem.',op:'Ich bin der Hausmeister. Ich hab einen Schlüssel zu deiner Wohnung. Und ich weiß, wie man Rohre reinigt.',v:'date10'},
 {id:'m20',n:'Jannik',a:25,d:'2 km',b:'Hipster, vegan, verlaufen. Wo bin ich hier?',op:'Hi! Ich bin ganz neu hier im Viertel. Ist das normal, dass man hier angeschrien wird?',v:null});
TINDA_W.push(
 {id:'w11',n:'Peggy',a:49,d:'300 m',b:'Pommesbude. Wer mich datet, kriegt Mayo umsonst.',op:'Na, Hungerhaken? Bei mir gibt’s alles mit extra viel Soße. Wirklich alles.',v:'wdate5'},
 {id:'w12',n:'Silke',a:42,d:'1,2 km',b:'Hundefriseurin. Mein Chihuahua entscheidet.',op:'Mein Chihuahua hat dein Foto angeknurrt. Das ist bei ihm ein Kompliment. Glaub ich.',v:null},
 {id:'w13',n:'Jenny',a:24,d:'2,5 km',b:'Lippen gemacht, Herz nicht.',op:'Hey 💋 Wie viele Follower hast du? Unter 1.000 küss ich nicht. Also, nur mit Filter.',v:null},
 {id:'w14',n:'Ute',a:66,d:'150 m',b:'Rollator mit Bierhalter. Wer hält mit?',op:'Na, junger Mann? Mein Rollator hat zwei Getränkehalter. Einer ist für dich.',v:'wdate6'},
 {id:'w15',n:'Sabrina',a:33,d:'3 km',b:'Schichtleiterin im Paketzentrum. Ich werf auch dich.',op:'Ich trag jeden Tag 2 Tonnen Pakete. Dich trag ich nebenbei ins Bett. Und wieder raus.',v:null},
 {id:'w16',n:'Doreen',a:39,d:'700 m',b:'Karaoke-Queen. Atemlos bis zum Morgengrauen.',op:'Ich hab ein Mikro und eine Stimme, bei der Gläser platzen. Und Männer. Komm vorbei.',v:'wdate8'},
 {id:'w17',n:'Cindy',a:29,d:'400 m',b:'Mehr Tattoos als Zähne.',op:'Na, du. Ich hab gesehen, du hast nach rechts gewischt. Mutig. Ich beiße. Manchmal.',v:'wdate9'},
 {id:'w18',n:'Marlies',a:58,d:'80 m',b:'Kittelschürze, Lockenwickler, Teppichklopfer. Komm her.',op:'Ich klopf jeden Samstag Teppiche aus. Kräftig. Willst du der nächste sein?',v:'wdate7'},
 {id:'w19',n:'Vanessa',a:36,d:'1,8 km',b:'Die Karten sagen, du schreibst mir. Tust du ja.',op:'Die Karten haben mir gesagt, dass du kommst. Also, im Sinne von vorbeikommen. Hoffentlich.',v:null},
 {id:'w20',n:'Renate',a:75,d:'600 m',b:'Kegelclub-Königin. Alle neune.',op:'Ich hab beim Kegeln schon alle neune umgehauen. Bei dir reicht einer, Bürschchen.',v:null});
Object.assign(F_TOPIC,{m11:'Haben Sie eigentlich einen Anwohnerparkausweis? Sonst muss ich Sie leider abschleppen. Mit Vergnügen.',m12:'Kannst du rückwärts einparken? Mit einem Wohnmobil? Mit mir drin?',m13:'Wie viel drückst du auf der Bank? Unter einer Kiste Bier zählt nicht.',m14:'Currywurst mit oder ohne Darm? Frag für einen Freund. Den Darm.',m15:'Was reimt sich auf „Sofa-Assi“? Ich brauch das für meinen Track.',m16:'Hast du was gegen Sonnenbrand an Stellen, wo keine Sonne hinkommen sollte?',m17:'Welchen Rang hast du in Counter-Strike? Unter Gold ist für mich keine Frau.',m18:'Wohnst du im Erdgeschoss? Ich hasse Treppen. Und ich hab Pakete. Große.',m19:'Tropft bei dir was? Ich frag beruflich. Und privat.',m20:'Gibt’s hier irgendwo Hafermilch? Oder Hilfe? Hilfe wäre gut.',
 w11:'Ketchup oder Mayo? Falsche Antwort und du kriegst beides ins Gesicht.',w12:'Magst du Hunde? Mein Chihuahua mag keine Männer. Er hat Gründe.',w13:'Kannst du Fotos machen? Von hinten? Für Insta, du Ferkel.',w14:'Kannst du einen Rollator schieben, ohne dass das Bier umkippt?',w15:'Wie schnell kannst du rennen? Ich frag, weil ich manchmal werfe.',w16:'Welches Lied singst du im Karaoke? „Atemlos“ ist schon meins.',w17:'Was für ein Tattoo hast du? Keins? Dann stech ich dir eins. Meinen Namen. Auf den Hintern.',w18:'Kannst du Teppiche klopfen? Oder lässt du dich lieber klopfen?',w19:'Welches Sternzeichen bist du? Bei Skorpion lauf ich weg. Bei Steinbock lauf ich hin.',w20:'Kannst du kegeln? Oder kannst du nur die Kugeln schieben?'});
Object.assign(F_PHOTO,{m11:'📷 Foto: ein Strafzettel. Hinten drauf ein Herz und „Für dich, 15 €“.',m12:'📷 Foto: das Doppelbett im Wohnmobil. Mit Rüschendecke. Und Kukident auf dem Kissen.',m13:'📷 Foto: Marvin oben ohne im Gym-Spiegel. Der Spiegel hat einen Sprung.',m14:'📷 Foto: eine riesige Bockwurst. „Meine ist größer“ steht drunter.',m15:'📷 Foto: Enricos Goldzähne. Einer ist aus Alufolie.',m16:'📷 Foto: Wolfgang im Garten. Strategisch hinter einer Sonnenblume.',m17:'📷 Foto: ein Bildschirm mit „GAME OVER“. Er wollte dir nur seinen Rang zeigen.',m18:'📷 Foto: ein Paket mit „Vorsicht, zerbrechlich“. Er hat draufgesessen.',m19:'📷 Foto: ein Pümpel mit roter Schleife. „Für unser erstes Date“.',m20:'📷 Foto: ein Hafer-Latte vor einem Plattenbau. Er sieht sehr verängstigt aus.',
 w11:'📷 Foto: Pommes mit so viel Mayo, dass man die Pommes nicht mehr sieht.',w12:'📷 Foto: der Chihuahua, wie er deinen Bildschirm anknurrt.',w13:'📷 Foto: Jennys Lippen. Nur die Lippen. Sehr viele Lippen.',w14:'📷 Foto: Utes Rollator mit zwei Dosenbier im Halter. „Ich bin bereit.“',w15:'📷 Foto: ein Paket, das sie durch die halbe Halle geworfen hat.',w16:'📷 Foto: Doreen mit Mikro und Diskokugel. Der Mund ist sehr weit offen.',w17:'📷 Foto: Cindys Tattoo am Schlüsselbein. „Das ist nur das, was ich zeigen darf.“',w18:'📷 Foto: ein Teppichklopfer. Daneben eine Bratpfanne. „Such dir was aus.“',w19:'📷 Foto: eine Kristallkugel. Drin ist ganz unscharf dein Sofa zu sehen.',w20:'📷 Foto: ein Kegel. „Mein Ex. Jetzt Trophäe.“'});
F_HOT.push('m13','m14','m16','w11','w16','w18');
Object.assign(F_HOTLINE,{m13:'Ich hab gerade 100 Liegestütze gemacht. Jetzt bin ich warm. Überall.',m14:'Ich steh an der Fritteuse. Es ist heiß, es ist fettig, und ich denk nur an dich.',m16:'Das Handtuch ist gerade runtergerutscht. Ganz zufällig. Der Nachbar guckt.',w11:'Ich hab noch Mayo an den Fingern. Willst du ablecken? Die Finger, du Ferkel.',w16:'Ich sing gerade „Atemlos“. Aber ganz leise. Nur für dich. Und atemlos.',w18:'Ich hab den Teppichklopfer in der Hand. Sag mir, wo ich klopfen soll.',w17:'Ich hab überall Tattoos. Wirklich überall. Willst du raten, wo das schönste ist? Kleiner Tipp: nicht am Ellenbogen.'});
F_INS_HIM.push('Mit deinem Gesicht würdest du sogar im Darkroom abgewiesen werden.','Du siehst aus wie der Typ, der beim Pornogucken einschläft. Bei den Vorspann-Credits.','Selbst mein Chihuahua hat mehr Eier als du.','Du hast die Ausdauer einer Wunderkerze. Kurz, laut, und danach stinkt’s.');
F_INS_HER.push('Du siehst aus wie die, die auf der Ü40-Party als Letzte gehen muss. Mit dem Hausmeister.','Bei dir hat sogar Wolfgang das Handtuch wieder hochgezogen.','Du hast so viel Sexappeal wie ein vollgeschissener Dixi-Klo-Deckel.','Mit dir im Bett ist wie Lotto: Man hofft auf sechs Richtige und kriegt null.');
Object.assign(VIS,{date7:{n:'Heiko (45)',c:'#223',h:'#743',s:1},date8:{n:'Olaf (50)',c:'#eee',h:'#321',s:1},date9:{n:'Wolfgang (66)',c:'#d9a777',h:'#ddd',s:1},date10:{n:'Rüdiger (61)',c:'#346',h:'#ccc',s:1},
 wdate5:{n:'Peggy (49)',c:'#8a2233',h:'#7a4a2a',s:1},wdate6:{n:'Ute (66)',c:'#a77',h:'#ccc',s:1},wdate7:{n:'Marlies (58)',c:'#e8a',h:'#a55',s:1},wdate8:{n:'Doreen (39)',c:'#a7a',h:'#e8c35a',s:1},wdate9:{n:'Cindy (29)',c:'#111',h:'#111',s:1}});
Object.assign(TDATE,{
 date7:{g:'Guten Tag. Personenkontrolle. Spaß. Ich hab Ihnen einen Strafzettel mitgebracht. Mit Herz drauf.',ok:{say:'Heiko zerreißt deine drei offenen Strafzettel vor deinen Augen. Danach durchsucht er dich. Sehr gründlich. Du beschwerst dich nicht.',fx:{bo:-30,xp:5}},bad:{say:'Heiko notiert 14 Ordnungswidrigkeiten in deiner Wohnung und lässt dir die Rechnung da: 25 €. Romantik auf Amtsdeutsch.',fx:{bo:5},run:()=>{S.money=Math.max(0,S.money-5)}},away:'Das hat ein Nachspiel! Ich parke ab jetzt jeden Tag vor deinem Fenster. Falsch!'},
 date8:{g:'Moin! Ich hab dir Currywurst mitgebracht. Die Wurst ist groß, die Soße ist scharf, und ich bin beides.',ok:{say:'Olaf füttert dich mit Currywurst. Die Soße tropft überall hin. Er leckt sie dir vom Kinn. Du lässt es zu. Der Hunger ist weg. Die Würde auch.',fx:{hu:-50,bo:-25,xp:4}},bad:{say:'Olaf fritiert aus Versehen deine Fernbedienung. Die Bude riecht drei Tage nach Frittenfett und Plastik.',fx:{bo:5},run:()=>{S.dirt=Math.min(100,(S.dirt||0)+20)}},away:'Dann frisst du eben Dosenravioli, du undankbares Weib!'},
 date9:{g:'Hallo! Ich bin der Wolfgang. Ich hab Blumen mitgebracht. Vom Straßenrand. Das Handtuch hält. Noch.',ok:{say:'Wolfgang setzt sich nur im Handtuch auf dein Sofa und erzählt von 40 Jahren FKK. Irgendwann rutscht das Handtuch. Ihr lacht beide. Ganz befreiend. Das Sofa muss trotzdem in die Reinigung.',fx:{bo:-30,xp:5},run:()=>{S.dirt=Math.min(100,(S.dirt||0)+8)}},bad:{say:'Das Handtuch rutscht genau, als Herr Brandt durch den Spion guckt. Er ruft die Polizei. Wegen „Erregung öffentlichen Ärgernisses“. Und „Erregung“.',fx:{bo:-5,police:1}},away:'Prüde Kuh! Dann geh ich halt wieder in meinen Garten. Nackig!'},
 date10:{g:'Ich bin’s, der Hausmeister. Ich hab einen Pümpel mitgebracht. Mit Schleife. Bei dir ist doch bestimmt was verstopft.',ok:{say:'Rüdiger repariert dein Klo, deine Heizung und dein Selbstwertgefühl. In der Reihenfolge. Er geht mit einem Augenzwinkern und lässt den Pümpel da.',fx:{bo:-25,xp:5},run:()=>{S.mold=Math.max(0,(S.mold||0)-1)}},bad:{say:'Rüdiger schließt sich aus Versehen bei dir im Klo ein und kommt drei Stunden nicht raus. Er hat dabei dein ganzes Klopapier verbraucht. Wofür, willst du nicht wissen.',fx:{bo:5}},away:'Dann leck mich doch am Siphon!'},
 wdate5:{g:'Hi! Ich hab Pommes Mayo mitgebracht. Extra viel Mayo. Ich mach immer extra viel. Bei allem.',ok:{say:'Peggy und du esst Pommes auf dem Sofa. Die Mayo landet überall. Peggy sagt, das ist das Beste, was ihr seit Jahren auf dem Sofa passiert ist. Du glaubst ihr.',fx:{hu:-45,bo:-25,xp:4}},bad:{say:'Peggy schaut sich deine Bude an und sagt: „Hier ist es ja dreckiger als in meiner Fritteuse.“ Sie nimmt die Pommes wieder mit.',fx:{bo:5}},away:'Dann frittier ich dich eben in Gedanken, du Kartoffel!'},
 wdate6:{g:'Na, junger Mann? Ich hab Bier mitgebracht. Auf dem Rollator. Ich bin schneller hier gewesen als der Pizzabote.',ok:{say:'Ute trinkt dich unter den Tisch. Mit 66. Sie erzählt Geschichten aus den 70ern, bei denen sogar du rot wirst, und lässt dir zwei Bier da.',fx:{beer:2,prom:.3,bo:-30,xp:5}},bad:{say:'Ute fährt dir mit dem Rollator über den Fuß, säuft deine letzten Bier und schläft auf dem Sofa ein. Schnarcht wie ein Presslufthammer.',fx:{bo:-5},run:()=>{S.beer=Math.max(0,S.beer-2)}},away:'Frechheit! Ich hab schon Jüngere als dich überlebt!'},
 wdate7:{g:'Guten Tag. Ich hab Kuchen gebacken. Und den Teppichklopfer dabei. Für alle Fälle.',ok:{say:'Marlies putzt deine Bude, backt dir noch einen Kuchen und klopft dir zum Abschied ganz zärtlich mit dem Teppichklopfer auf den Hintern. Du fühlst dich seltsam geborgen.',fx:{snacks:2,bo:-25,xp:5},run:()=>{S.dirt=Math.max(0,(S.dirt||0)-15)}},bad:{say:'Marlies sieht deine Wohnung und klopft dich mit dem Teppichklopfer bis in den Flur. Dann klopft sie die Matratze aus. Mit dir drauf.',fx:{bo:10}},away:'Du Schwein! Ich klopf dich weich wie einen Perserteppich!'},
 wdate8:{g:'Hallooo! Ich hab mein Mikro und meine Karaoke-CD dabei. Heute wird gesungen. Und dann sehen wir weiter, du Hengst.',ok:{say:'Doreen singt „Atemlos“ auf deinem Couchtisch. Ihr grölt drei Stunden. Herr Brandt klopft, aber das ist euch egal. Am Ende seid ihr wirklich atemlos.',fx:{bo:-40,xp:5,neighbor:1}},bad:{say:'Doreen singt so schief, dass deine Gläser platzen. Und dein Trommelfell. Und deine Lust auf Frauen.',fx:{bo:5,neighbor:1}},away:'Du hast keine Ahnung von Musik! Und von Frauen!'},
 wdate9:{okP:.8,g:'Na, du. Ich hab ’nen Sixpack dabei. Und wenn du nett bist, zeig ich dir das Tattoo, das sonst keiner sieht.',ok:{say:'Cindy kippt mit dir den ganzen Sixpack, zeigt dir sämtliche Tattoos, auch die geheimen, und geht am Morgen mit deinem Feuerzeug und einem Grinsen. Bestes Date deines Lebens. Dein Rücken sieht aus wie nach einem Katzenangriff.',fx:{beer:3,bo:-60,xp:10}},bad:{say:'Cindy findet deine Bude zu assi, sogar für sie. Sie trinkt ein Bier, lacht dich aus und geht. Aber sie zwinkert beim Gehen.',fx:{bo:-10,xp:2}},away:'Pff. Du verpasst das Beste, was dir je passiert wäre, du Lauch.'}});
// Cindy: gutes Date ist wahrscheinlicher, und der Ex wird garantiert eifersüchtig
const _tdate3=EVENTS.find(e=>e.id==='tdate');if(_tdate3){const _r3=_tdate3.run;_tdate3.run=function(){const id=S.tdate;_r3();if(id==='w17')S.h.exJ=S.day+1}}
// Chat-Blase mit Foto
const _tChatImg=tChat;tChat=function(p,lines,opts){_tChatImg(p,lines,opts);try{const bs=M.querySelectorAll('div[style*="border-radius:14px 14px"]');lines.forEach((l,i)=>{if(l[2]&&bs[i]){const im=document.createElement('img');im.src=l[2];im.alt='';im.style.cssText='display:block;width:100%;max-width:200px;border-radius:10px;margin-top:6px';bs[i].appendChild(im)}})}catch(e){}};
const F_HAS_IMG=id=>/^(m|w)([1-9]|10)$/.test(id);
fPhoto=function(p,lines){const g=isW()?'w':'m';const me=lines[lines.length-1];if(me&&me[0]==='me')me[2]='sprites/foto_me_'+g+'.webp';
 const L2=lines.concat([['you',F_PHOTO[p.id]||'📷 Foto: unscharf. Zum Glück.',F_HAS_IMG(p.id)?'sprites/foto_'+p.id+'.webp':null]]);
 tChat(p,L2,[{t:'😍 Geil',f:()=>fFinal(p,L2.concat([['me','Geil. Komm vorbei.']]),.75)},{t:'🍆 Versaut antworten',f:()=>fIsHot(p)?fSext(p,L2):fFinal(p,L2.concat([['me','Davon will ich mehr sehen. In echt.']]),.6)},{t:'🤮 Igitt',f:()=>fFight(p,L2.concat([['me','Igitt. Das hab ich jetzt für immer im Kopf.'],['you',pick(isW()?F_INS_HER:F_INS_HIM)]]),false)}])};
// ================= „Was ist neu?“ nach einem Update (kurz) =================
const NEWS=[
 {v:183,t:['🔧 Fix: Ist der Sixpack leer, gibt’s auch keine Dose mehr. Schluss mit Freibier aus dem Nichts']},
 {v:182,t:['🚚 Neuer Besucher: Bier-Rudi von Klopa Bier – bringt zum Einstand zwei Sixpack Couchpotato und verkauft danach Bier an der Tür']},
 {v:181,t:['🥔 BilloPisse ist raus – neu im Späti: Couchpotato, das Kartoffel-Lager von Klopa Bier']},
 {v:180,t:['📲 Anleitung: Assi als App auf den Handy-Bildschirm holen – im Pause-Menü unter „Als App installieren“']},
 {v:179,t:['🔮 Neu: Das Assi-Horoskop mit Madame Kotzowa auf dem Sender „Astro-Assi“ – jeden Tag Glück, Pech oder Freibier','🏅 Neu: Wochen-Medaillen für die Top 10 der Rangliste – gammeliges Blech für deine Wand']},
 {v:178,t:['🧊 Kühlschrank: Keilerkotze, BilloPisse und Glühkotze kaltstellen, 6 neue Fressalien im Späti','🍺 Leergut auf dem Tisch passt jetzt zu dem, was du gesoffen hast','📺 Katalog zeigt, wie viele Taten bis zum neuen Fernseher fehlen','🍺 Kneipe: Trinken läuft jetzt flüssig wie zuhause']},
 {v:177,t:['🏆 Neue Rangliste: Alle Assis werden dauerhaft gespeichert, keiner fliegt mehr raus']},
 {v:175,t:['🔧 Fehler aus dem Testdurchlauf behoben: Armdrücken und Automat nach dem Quatschen, Besuch über Nacht, Anzeige auf kleinen Handys']},
 {v:173,t:['🛋️ Massagesessel und Goldthron stehen jetzt passend klein rechts in der Ecke']},
 {v:172,t:['🐱 Nach Weihnachten zieht Fettsack vorne an den Tisch – Pfützen und Kotze landen nicht mehr bei ihm']},
 {v:171,t:['💬 Kneipe: Beim Quatschen reden die Leute jetzt in Sprechblasen über ihrem Kopf']},
 {v:170,t:['🍺 Monis Arm beim Bierhinstellen geht jetzt sauber über die Theke']},
 {v:169,t:['🍺 Moni stellt dir das Bier kurz hin und macht dann weiter mit Gläserpolieren']},
 {v:168,t:['🔧 Bilder werden nach Updates zuverlässig neu geladen']},
 {v:167,t:['🍺 Kneipe: Kippen liegen gut sichtbar auf der Theke, Klaus und Ralle haben wieder Beine']},
 {v:166,t:['🚬 Kippen alle in der Kneipe? Moni verkauft dir eine Schachtel unterm Tresen – bar oder auf Deckel']},
 {v:165,t:['🍺 Kneipe aufgeräumt: keine Wohnungs-Statusleiste mehr, Monis Arm beim Bierreichen sitzt jetzt']},
 {v:163,t:['🍺 Kneipe komplett neu gezeichnet: Moni, Rüdiger, Erwin, Klaus und Ralle im Wohnungs-Look mit neuen Posen']},
 {v:162,t:['🎲 Trinkspiele mit Gästen: „Ich hab noch nie …“ und Flaschendrehen','🍄 Rubbellos mit Gutscheinen und Lotto 6 aus 49 im Shop','🎯 Neue Tagesaufgaben und eine Wochen-Challenge mit Pokal fürs Regal','🏠 Bude einrichten: Tapeten, Poster, Dartscheibe mit Ex-Foto','🐾 Haustiere: Katze Fettsack, Hamster Rambo, Wellensittich Hansi','🍺 Ab in die Kneipe „Zum feuchten Furz“: Saufen, Zocken, Dart und Prügeln. Stammgast Rüdiger ist immer da']},
 {v:154,t:['🍕 Essen im Vorratspack: Pizza, Fleischwurst und Mett für den Kühlschrank, Ravioli für den Schrank','🧊 Kühlschrank-Menü: kaltes Bier oder was zu fressen','🛒 Späti-Shop nach Saufen, Fressen, Kippen und Zocken sortiert']},
 {v:153,t:['💔 Dein Ex meldet sich: fiese Nachrichten und besoffene Anrufe','🥊 Ex trifft Date: Prügelei im Treppenhaus','💕 Fuggi: Feste Beziehung nach zwei guten Dates, bis es kracht','🐗 Neu im Shop: Keilerkotze (Kräuterschnaps) und BilloPisse-Dosen, wechselbar am Sixpack','🎄 Ab dem 1. Advent: Glühkotze im Shop, und an Heiligabend steht Mutti vor der Tür']},
 {v:152,t:['👫 Spiel als Mann oder Frau, jederzeit im Pausenmenü wechselbar','🔥 Fuggi: Dating-App mit 40 Profilen, fiesen Chats, Fotos, Dates und heißen Anrufen','👺 Der Dreckskobold kommt, wenn die Bude vermüllt ist','🥂 Sekt für die Damen, neue Startbilder','🍺 Leere Flaschen: genau die angetippte wird weggeräumt']}];
const NEWS_KEY='sofastory_newsv';
function newsCheck(){let seen=0;try{seen=+localStorage.getItem(NEWS_KEY)||0}catch(e){}
 const old=!!assiName()||S.day>1;try{localStorage.setItem(NEWS_KEY,String(APPVER))}catch(e){}
 if(!old)return false;const items=NEWS.filter(n=>n.v>seen&&n.v<=APPVER).sort((a,b)=>b.v-a.v).slice(0,2);if(!items.length)return false;
 setTimeout(()=>openModal(`<h2>Neu im Spiel 🎉</h2>${items.map(n=>`<p style="margin:6px 0 2px;color:var(--dim);font-size:12px">Version ${n.v}</p><div style="text-align:left;line-height:1.45">${n.t.map(x=>'<div style="margin:5px 0">'+esc(x)+'</div>').join('')}</div>`).join('')}<div class="list" style="margin-top:12px"><button class="btn pri" data-nx>Geil, weiter saufen</button></div>`,()=>bindAll({'[data-nx]':closeModal})),600);
 stat('news-'+APPVER);return true}
// ================= EX AUSGEBAUT + FESTE BEZIEHUNG ÜBER FUGGI =================
function exName(){return isW()?'Ronny':'Jessica'}
const EX_INS={m:['Ich hab grad an dich gedacht. Dann musste ich kotzen.','Mein Neuer hat einen, den man ohne Lupe findet. Wollt ich nur mal sagen.','Hast du die Jogginghose schon gewechselt? Oder klebt die inzwischen fest?','Weißt du, was ich an dir vermisse? Nichts. Absolut gar nichts.','Ich hab deinen Namen in mein Tagebuch geschrieben. Unter „Fehler“.','Selbst meine Katze hat mehr Ausdauer im Bett als du. Und die pennt 20 Stunden am Tag.','Ich hab unser altes Bett verbrannt. Es war das erste Mal, dass es darin heiß wurde.'],
 w:['Ich hab grad an dich gedacht. Dann musste ich kotzen.','Meine Neue hat keinen Damenbart. Wollt ich nur mal sagen.','Hast du Rüttel-Rudi schon ersetzt? Oder hat der auch Schluss gemacht?','Weißt du, was ich an dir vermisse? Nichts. Absolut gar nichts.','Ich hab deinen Namen in mein Tagebuch geschrieben. Unter „Fehler“.','Meine Neue kocht, putzt und sabbert nicht beim Schlafen. Unglaublich, oder?','Ich hab unser altes Bett verbrannt. Es war das erste Mal, dass es darin heiß wurde.']};
const EX_BACK={m:['Ach, Jessica. Dein Neuer tut mir leid. Er weiß noch nicht, worauf er sich eingelassen hat.','Dein Gesicht war das Einzige an dir, das ich nie vermisst hab. Und der Rest auch nicht.','Du warst wie mein Sofa: durchgesessen, fleckig und keiner will dich geschenkt.'],
 w:['Ach, Ronny. Deine Neue tut mir leid. Sie weiß noch nicht, worauf sie sich eingelassen hat.','Du warst so schlecht im Bett, dass Rudi bei dir Mitleid hatte.','Du warst wie dein Bizeps: viel Gerede, nix dahinter.']};
// SMS vom Ex
EVENTS.push({id:'exsms',c:()=>S.day>=3&&S.day-(S.h.exsms||-9)>=2&&!((S.h.exBlock||0)>S.day)&&!isNight()&&Math.random()<.5,run:()=>{S.h.exsms=S.day;const g=isW()?'w':'m';const ins=pick(EX_INS[g]);
 showCard('📱 Nachricht von '+exName()+' (Ex)','„'+ins+'“',[
  {t:'🔥 Zurückbeleidigen',f:()=>({say:'Du schreibst: „'+pick(EX_BACK[g])+'“ – Drei Minuten später: „Halt die Fresse!!!“ Punkt für dich.',fx:fx({bo:-20,xp:3})})},
  {t:'😢 Heulen',f:()=>({say:'Du heulst in dein Bier. Das Bier wird dadurch nicht besser.',fx:fx({bo:10})})},
  {t:'🚫 Blockieren',f:()=>{S.h.exBlock=S.day+5;return{say:'Blockiert. Fünf Tage Ruhe. Dann macht '+exName()+' sich eine neue Nummer.',fx:fx({bo:-5})}}}])}});
// Anruf vom Ex
EVENTS.push({id:'excall',c:()=>S.day>=4&&S.day-(S.h.excall||-9)>=4&&!((S.h.exBlock||0)>S.day)&&Math.random()<.4,run:()=>{S.h.excall=S.day;const g=isW()?'w':'m',n=exName(),img='sprites/'+sprKey('jessica_0')+'.webp';
 snd('ring');vib([200,100,200]);const head=t=>`<div style="text-align:center"><img src="${img}" alt="" style="height:140px;margin:4px auto;display:block"><h2 style="margin:4px 0">${n} (Ex)</h2><div style="font-size:12px;color:var(--dim)">${t}</div></div>`;
 openModal(head('📞 ruft an …')+`<div class="list"><button class="btn pri" data-e="1">Rangehen</button><button class="btn" data-e="0">Wegdrücken</button></div>`,()=>bindAll({'[data-e]':el=>{
  if(el.dataset.e==='0'){closeModal();setTimeout(()=>toast(n+' schreibt: „Wegdrücken? Wie früher im Bett. Nach zwei Minuten war Schluss.“','',4500),1500);return}
  const say=pick([g==='w'?'Na, Sofawal? Ich wollt nur hören, ob du noch lebst. Schade eigentlich.':'Na, Sofakartoffel? Ich wollt nur hören, ob du noch lebst. Schade eigentlich.','Ich bin besoffen und hab mich verwählt. Wollte eigentlich den Pizzaservice. Ist auch billiger als du.','Mein Neuer ist grad nicht da. Ich wollt nur sagen: Er ist trotzdem besser als du.']);
  openModal(head('📞 00:12')+`<p style="text-align:center;font-size:17px">„${esc(say)}“</p><div class="list"><button class="btn pri" data-f="0">🔥 Zurückpöbeln</button><button class="btn" data-f="1">🍑 Telefonsex anbieten</button><button class="btn" data-f="2">📵 Auflegen</button></div>`,()=>bindAll({'[data-f]':e2=>{const k=+e2.dataset.f;closeModal();
   if(k===0)toast('Du: „'+pick(EX_BACK[g])+'“ – '+n+' legt heulend auf.',fx({bo:-20,xp:4}),5000);
   else if(k===1){if(Math.random()<.35){toast(n+': „… Okay. Aber nur dieses eine Mal. Und du erzählst das NIEMANDEM.“','',3500);setTimeout(()=>fPeakScene({n,id:isW()?'mex':'wex'},()=>toast(n+': „Das war ein Fehler. Ein geiler Fehler. Aber ein Fehler.“','',4500)),1800)}else toast(n+': „HAHAHA. Lieber ruf ich bei der Telefonseelsorge an. Die sind wenigstens nicht so verzweifelt.“',fx({bo:10}),5000)}
   else toast('Aufgelegt. Endlich Ruhe. Bis zum nächsten Suff.',fx({bo:-5}),3500)}}))}}))}});
// Ex prügelt sich mit deinem Date
EVENTS.push({id:'exbrawl',prio:1,c:()=>!!S.h.brawl,run:()=>{const p=tProf(S.h.brawl);S.h.brawl=null;if(!p)return;const w=isW(),n=exName();
 visit('jessica',w?'ACH, DAS ist also der Neue?! Dieser '+p.n+'? Der sieht aus wie ich nach drei Tagen Saufen!':'ACH, DAS ist also die Neue?! Diese '+p.n+'? Die sieht aus wie ich nach drei Tagen Saufen!',[
  {t:'🍿 Popcorn holen',f:()=>{const win=Math.random()<.5;return{say:win?p.n+' haut '+n+' eine rein, '+n+' fliegt heulend durchs Treppenhaus. Bestes Fernsehprogramm seit Jahren.':n+' zieht '+p.n+' an den Haaren durchs Treppenhaus. '+p.n+' blockiert dich auf Fuggi. Herr Brandt hat alles gefilmt.',fx:fx(win?{bo:-40,xp:6,neighbor:1}:{bo:-25,neighbor:2}),pose:win?3:'laugh'}}},
  {t:'🙅 Dazwischengehen',f:()=>({say:'Du gehst dazwischen und kriegst von beiden eine gescheuert. Gleichzeitig. Das nennt man Teamwork.',fx:fx({bo:-10,xp:3}),pose:1})},
  {t:'👋 '+n+' rausschmeißen',f:()=>{rude();return{say:w?'Viel Spaß mit dem Lauch! Ihr passt zusammen wie Fußpilz und Badelatschen!':'Viel Spaß mit der Schlampe! Ihr passt zusammen wie Fußpilz und Badelatschen!',pose:3}}}],1)}});
// ---- Feste Beziehung: nach zwei guten Dates mit derselben Person ----
function relGood(id){if(!S.rel)S.rel={};S.rel[id]=(S.rel[id]||0)+1;
 if(Math.random()<.35)S.h.brawl=id;
 if(S.rel[id]>=2&&!S.partner){const p=tProf(id);if(!p)return;S.partner=id;S.partnerEnd=S.day+RI(6,10);setTimeout(()=>{snd('lvl');toast('💕 Du und '+p.n+' seid jetzt fest zusammen!','Bis einer von euch es versaut',5000)},3500);stat('beziehung')}}
const P_LINES={m:['Hallo Schatz! Ich hab Bier mitgebracht. Und schlechte Laune. Was davon willst du zuerst?','Na, mein Sofaschnecke? Ich bin’s. Ich hab dich vermisst. Also, ein bisschen. Beim Fernsehen.','Schatz, ich bleib heute Nacht. Und morgen. Und vielleicht für immer. Oder bis das Bier alle ist.'],
 w:['Hallo Schatz! Ich hab Bier mitgebracht. Und schlechte Laune. Was davon willst du zuerst?','Na, mein Sofaprinz? Ich bin’s. Ich hab dich vermisst. Also, ein bisschen. Beim Fernsehen.','Schatz, ich bleib heute Nacht. Und morgen. Und vielleicht für immer. Oder bis das Bier alle ist.']};
EVENTS.push(
 {id:'partner',c:()=>!!S.partner&&S.day<S.partnerEnd&&S.day-(S.h.pv||-9)>=2,run:()=>{S.h.pv=S.day;const p=tProf(S.partner);if(!p||!p.v)return;
  visit(p.v,pick(P_LINES[p.id[0]==='w'?'w':'m']),[
   {t:'💋 Kuscheln',f:()=>({say:pick(['Ihr kuschelt auf dem Sofa. Es knarzt. Ihr knarzt. Alles knarzt.','Kuscheln vorm Fernseher. '+p.n+' schläft nach zwei Minuten ein und furzt. Liebe ist schön.']),fx:fx({bo:-35,xp:3}),pose:0})},
   {t:'🍺 Zusammen saufen',f:()=>({say:p.n+' hat zwei Bier dabei. Ihr sauft zusammen und lästert über alle im Haus. Fast wie eine Ehe.',fx:fx({beer:2,bo:-25,xp:3}),pose:0})},
   {t:'🔥 Streit anfangen',f:()=>{S.partnerEnd=S.day;return{say:'Du fängst Streit an, weil '+p.n+' falsch atmet. '+p.n+' knallt die Tür. Das wird nix mehr.',fx:fx({bo:-10}),pose:1}}}],0)}},
 {id:'partnerend',prio:1,c:()=>!!S.partner&&S.day>=S.partnerEnd,run:()=>{const p=tProf(S.partner);S.partner=null;if(!p||!p.v)return;
  if(!S.tinda)tInit();S.tinda.bl[p.id]=1;S.h.exList=(S.h.exList||[]).concat(p.id);
  visit(p.v,pick(['Es ist aus! Ich hab dein Fuggi-Profil gesehen. Du hast WEITERGEWISCHT, du Schwein!','Ich mach Schluss. Du stinkst, du säufst, und du hast mir nie Platz auf dem Sofa gemacht!','Weißt du was? Ich geh zurück zu meinem Ex. Der war wenigstens nur halb so peinlich wie du.']),[
   {t:'😭 Betteln',f:()=>{if(Math.random()<.4){S.partner=p.id;S.partnerEnd=S.day+RI(3,5);return{say:'… Na gut. Eine Chance noch. Aber nur, weil du so jämmerlich aussiehst.',fx:fx({bo:-10}),pose:0}}return{say:'Betteln steht dir nicht. Nichts steht dir. Tschüss!',fx:fx({bo:15}),pose:1}}},
   {t:'💔 Selber Schluss machen',f:()=>({say:'Du machst Schluss, bevor '+p.n+' fertig reden kann. '+p.n+' wirft dir einen Schuh an den Kopf und geht.',fx:fx({bo:-10,xp:3}),pose:1})},
   {t:'🪟 Sachen aus dem Fenster werfen',f:()=>({say:'Du wirfst '+p.n+'s Zahnbürste und eine Socke aus dem Fenster. Mehr Sachen hatte '+p.n+' hier nicht. Herr Brandt kriegt die Socke ab.',fx:fx({bo:-25,xp:4,neighbor:1}),pose:3})}],1)}});
// Ex-Partner aus Fuggi schicken auch mal fiese Nachrichten
EVENTS.push({id:'ex2sms',c:()=>(S.h.exList||[]).length>0&&S.day-(S.h.ex2sms||-9)>=3&&Math.random()<.5,run:()=>{S.h.ex2sms=S.day;const p=tProf(pick(S.h.exList));if(!p)return;
 showCard('📱 Nachricht von '+p.n+' (Ex)','„'+pick(['Ich hab deine Socke noch. Ich benutz sie jetzt zum Klo putzen.','Mein neuer Fuggi-Match hat mehr Haare auf dem Kopf als du am Arsch.','Ich hab allen erzählt, wie du im Bett bist. Die lachen heute noch.','Vermisst du mich? Ich dich nicht. Nur dein Bier.'])+'“',[
  {t:'🔥 Zurück',f:()=>({say:'Du antwortest: „Und ich hab dein Profilbild als Zielscheibe beim Dartspielen.“ Blockiert. Gewonnen.',fx:fx({bo:-15,xp:2})})},{t:'Ignorieren',f:()=>({say:'Gelesen. Nicht geantwortet. Wie früher.',fx:fx({bo:3})})}])}});