// ===== STORY-MODUS: „30 Tage bis zum Rauswurf“ =====
// Ein Kapitel pro echtem Kalendertag. Jedes Kapitel: eine Szene, eine Tagesaufgabe, ein Ausblick auf morgen.
// Entscheidungen landen in sto.f (Flags) und sto.r (Ruf bei Leuten) und kommen später zurück.
function stIc(k,h){return'<img src="sprites/ic_'+k+'.webp?v='+APPVER+'" alt="" style="height:'+(h||1.4)+'em;width:auto;vertical-align:middle;margin:-.25em .1em 0">'}
function stEI(id,h){return stIc('e_'+id,h)}
VIS.zocker={n:'Zocker-Erwin',c:'#c9a0d0',h:'#6b4a2a',s:1};
VIS.moni={n:'Moni',c:'#8a5a20',h:'#e8c870',s:.95};
const ST_BASE=1500,ST_RATES={7:250,14:600,21:1000,30:1500};// jeweils insgesamt bezahlt bis zu diesem Kapitel
const ST_ENDKEY='sofastory_storyends';
const ST_ENDS={
 gerettet:{e:'🏠',n:'Wohnung gerettet',t:'Du hast es geschafft. 1.500 € abgestottert, die Bude halbwegs sauber. Der Vermieter verlässt die Wohnung mit dem Gesichtsausdruck eines Mannes, der gerade erfahren hat, dass Kakerlaken Mietrecht haben. Du bleibst. Auf deinem Sofa. Für immer.'},
 knapp:{e:'😬',n:'Gerade so',t:'Das Geld stimmt, aber die Bude stinkt wie ein Dixi-Klo nach dem Dorffest. Du darfst bleiben, mit Abmahnung, Putzplan und einem Vermieter, der ab jetzt jeden Monat schnüffeln kommt. Wörtlich.'},
 moni:{e:'❤️',n:'Moni zieht ein',t:'Miete bezahlt, und Moni steht mit zwei Koffern und einem Zapfhahn vor der Tür. „Wenn ich schon jeden Abend deine Fresse sehe, dann wenigstens ohne Anfahrt.“ Romantischer wird’s bei dir nicht mehr.'},
 ex:{e:'💔',n:'Zurück zur Ex',t:'Bude gerettet und {ex} zieht wieder ein. Nach drei Tagen streitet ihr über die Fernbedienung, nach vier über das Klo. Es ist wie früher. Genau so schlimm. Du bist glücklich. Glaubst du.'},
 koenig:{e:'👑',n:'Assi-König',t:'Mit Kevins Fernseher-Kohle zahlst du nicht nur die Miete, du wedelst dem Vermieter noch mit dem Rest vor der Nase rum. Er bietet dir den Hausmeisterjob an. Du lehnst ab. Ein König arbeitet nicht.'},
 mutti:{e:'🧸',n:'Zurück zu Mutti',t:'Die Kohle hat nicht gereicht. Du ziehst ins alte Kinderzimmer, unter das Poster von 2003. Mutti weckt dich um sieben, schmiert dir Brote und fragt jeden Tag nach Bewerbungen. Die Brücke wäre gemütlicher gewesen.'},
 bruecke:{e:'🌉',n:'Unter der Brücke',t:'Raus. Schlüssel weg. Du wohnst jetzt unter der Brücke an der B300. Die Tauben sind netter als deine Nachbarn, und Leergut liegt hier überall rum. Eigentlich hat sich nicht viel geändert.'},
 knast:{e:'🚔',n:'Knast',t:'Kevins Fernseher waren nicht „gefunden“. Du wohnst jetzt bei Vater Staat: Vollpension, Zellennachbar Horst und Hofgang um zehn. Miete zahlst du keine mehr. Irgendwie hast du doch gewonnen.'}};
function stToday(){const d=xNow();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function stFresh(){return{d:1,last:stToday(),done:false,end:null,endShown:true,paid:0,extra:0,strikes:0,r:{},f:{},log:[],task:null,tease:'',teaseShown:true,kv:0,round:((S.sto&&S.sto.round)||0)+1}}
function sto(){if(!S.sto)S.sto=stFresh();return S.sto}
function stDebt(){return ST_BASE+sto().extra}
function stDue(d){return ST_RATES[d]+sto().extra}
function stNextRate(){const o=sto();for(const d of[7,14,21,30]){if(d>o.d||(d===o.d&&!o.done))return d}return 30}
function stEnds(){try{return JSON.parse(localStorage.getItem(ST_ENDKEY)||'[]')}catch(e){return[]}}
const stR=(k,v)=>{const r=sto().r;r[k]=(r[k]||0)+v};
const stRv=k=>sto().r[k]||0;
const stF=()=>sto().f;
const stL=t=>{const o=sto();o.log.push('Kap. '+o.d+': '+t);if(o.log.length>40)o.log.shift()};
const stO=(t,f,x)=>Object.assign({t,f},x||{});
function stV(who,text,opts,pose){CUR_EV='story';lastEv='story';visit(who,text,opts,pose||0)}
function stCI(img,title,text,opts){stC(title,text,opts);try{const h=card.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<img src="sprites/'+img+'.webp?v='+APPVER+'" alt="" style="display:block;max-height:120px;max-width:70%;margin:4px auto 6px">')}catch(e){}}
function stCP(img,title,text,opts){stC(title,text,opts);try{const h=card.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<img src="sprites/'+img+'.webp?v='+APPVER+'" alt="" style="display:block;height:190px;width:auto;margin:6px auto 8px;border-radius:14px;box-shadow:0 0 0 3px #ff5a6e">')}catch(e){}}
function stC(title,text,opts){CUR_EV='story';lastEv='story';showCard(title,text,opts)}
function stP(who,say,eff){return{t:'Auf die Fresse hauen',punch:1,f:()=>{FIST={t:0,who};snd('slap');setTimeout(()=>{snd('knock');vib([80,40,160])},230);S.punches=(S.punches||0)+1;try{eff&&eff()}catch(e){}stL('Hat '+(VIS[who]?VIS[who].n:who)+' geschlagen');return{say,pose:'hurt'}}}}
const stEx=()=>exName();
const exNew=()=>isW()?'meine Neue, Sandra. Sandra macht Kickboxen':'mein Neuer, Dennis. Dennis macht Kampfsport';
// ---------- Tagesaufgaben ----------
const ST_TK={pfand:{n:'Bring {n} {Pfandflasche|Pfandflaschen} weg',g:()=>S.st.pfandBottles},clean:{n:'Putz {n} {Sauerei|Sauereien} weg',g:()=>S.st.clean||0},job:{n:'Mach {n} {ehrlichen Job|ehrliche Jobs} (Handy → Jobs)',g:()=>S.h.legal},
 cig:{n:'Rauch {n} {Kippe|Kippen}',g:()=>S.butts||0},beer:{n:'Trink {n} Bier',g:()=>S.st.beers},kneipe:{n:'Geh {n}× in die Kneipe',g:()=>sto().kv},pay:{n:'Zahl heute {n} € an den Vermieter',g:()=>sto().paid},
 cash:{n:'Hab {n} € in der Tasche',g:()=>S.money,abs:1}};
function stTask(k,n,rew){const T=ST_TK[k];sto().task={k,n,base:T.abs?0:T.g(),rew:rew||{xp:12},done:false}}
function stTaskTxt(t){return ST_TK[t.k].n.replace('{n}',t.n).replace(/\{([^|}]*)\|([^}]*)\}/g,(m,a,b)=>t.n===1?a:b).replace('1 ehrlichen','einen ehrlichen').replace('1× in','in')}
function stTaskProg(t){const v=ST_TK[t.k].g()-t.base;return Math.max(0,Math.min(t.n,ST_TK[t.k].abs?Math.floor(v):v))}
// ---------- Die 30 Kapitel ----------
const BEATS={
1:{task:['pfand',5,{money:3,xp:10}],tease:'Der Vermieter kommt persönlich vorbei.',run:()=>stCI('st_brief','📬 Einschreiben','RÄUMUNGSANDROHUNG. Mietrückstand: 1.500 €. Sie haben 30 Tage. Raten: bis Kapitel 7 insgesamt 250 €, bis Kapitel 14 insgesamt 600 €, bis Kapitel 21 insgesamt 1.000 €, bis Kapitel 30 alles. Sonst Räumung. Mit freundlichen Grüßen, Ihr Vermieter. PS: Sie stinken bis ins Erdgeschoss.',[
 stO('Scheiße.',()=>({say:'Scheiße trifft es. 30 Tage. Danach pennst du unterm Brückenpfeiler bei den Tauben. Zahlen kannst du oben über die Story-Leiste.'})),
 stO('Brief als Bierdeckel benutzen',()=>{stF().ignored=1;S.chaos+=3;stL('Brief als Bierdeckel benutzt');return{say:'Der Brief saugt dein Bier auf. Das ist mehr Arbeit, als du je geleistet hast. Zahlen kannst du trotzdem oben über die Story-Leiste.'}})])},
2:{task:['pay',20,{xp:15}],tease:'Kevin hat gehört, dass du im Arsch bist.',run:()=>stV('landlord','So, Sie Mietnomade. Brief bekommen? Ich will mein Geld. Jeden Cent. Und wenn ich Sie noch einmal auf den Balkon pissen sehe, zieh ich’s Ihnen vom Pfand ab.',[
 stO('Bitte, ich mach alles!',()=>{stR('landlord',1);stL('Beim Vermieter gebettelt');return{say:'Alles? Dann waschen Sie sich mal. Und zahlen Sie. Betteln können Sie bei der Tafel.',pose:0}}),
 stO('Leck mich, du Kapitalistensau',()=>{stR('landlord',-1);sto().extra+=20;rude();stL('Vermieter beleidigt: +20 € Mahngebühr');return{say:'Frech auch noch? 20 € Mahngebühr. Kommt auf die Rechnung, du Pissnelke.',pose:1}}),
 stO('Bier, Chef? Zur Versöhnung.',()=>{if(S.beer<=0)return{say:'Sie bieten mir Bier an und haben keins? Das ist das Traurigste, was ich je gesehen hab.',pose:1};S.beer--;stR('landlord',1);stL('Vermieter ein Bier gegeben');return{say:'Warmes Billigbier. Wie Ihr Mietvertrag: wertlos. Ich nehm’s trotzdem.',pose:2}}),
 stP('landlord','AUA! 50 € Schmerzensgeld auf die Schulden, und die Polizei weiß Bescheid, Sie Schläger!',()=>{stR('landlord',-3);sto().extra+=50;S.h.police++})])},
3:{task:['job',1,{money:5,xp:15}],tease:'Frau Kowalski braucht Hilfe. Ob sie zahlt?',run:()=>stV('kevin','Ey Alter, das ganze Haus weiß, dass du rausfliegst. Brandt hat’s im Treppenhaus rumposaunt. Ich hätt da vielleicht was. Großes Ding. Mehr sag ich noch nicht.',[
 stO('Erzähl!',()=>{stF().kevinInt=1;stR('kevin',1);return{say:'Nicht so gierig, Schatzi. Nächste Woche. Halt bis dahin dein Maul und deine Bude frei.',pose:2}}),
 stO('Ich mach nix Illegales',()=>{stF().kevinNo=1;return{say:'Du? Du klaust jeden Tag dem Staat die Stütze. Überleg’s dir.',pose:0}}),
 stO('Verpiss dich, Kevin',()=>{stR('kevin',-1);rude();return{say:'Okay, Opfer. Wenn du unter der Brücke pennst, bring ich dir keinen Schlafsack.',pose:3}}),
 stP('kevin','Alter! Spinnst du?! Das merk ich mir, du Psycho!',()=>{stR('kevin',-2)})])},
4:{task:['clean',2,{xp:15}],tease:'Post vom Jobcenter. Riecht nach Ärger.',run:()=>stV('kowalski','Na du. Ich hab gehört, du brauchst Geld. Ich brauch jemanden, der mir die Wasserkästen in den vierten Stock trägt. Und vielleicht … noch was anderes hochträgt.',[
 stO('Ich trag dir alles hoch',()=>{stR('kowalski',1);stF().kowHelp=1;stL('Kowalski geholfen');return{say:'Oh, so kräftig! Hier 15 €. Und ein Küsschen. Auf die Wange. Diesmal.',fx:fx({money:15}),pose:2}}),
 stO('Nur die Kästen, nix anderes!',()=>({say:'Schade. Hier 10 €. Die anderen 5 hättest du dir verdienen können, du Feigling.',fx:fx({money:10}),pose:0})),
 stO('Trag sie doch selber, alte Schachtel',()=>{stR('kowalski',-2);rude();stL('Kowalski beleidigt');return{say:'Na warte. Ich hab den Vermieter auf Kurzwahl, du Rotzlöffel.',pose:1}})])},
5:{task:['kneipe',1,{xp:15}],tease:'Dein Handy klingelt. Die Nummer kennst du. Leider.',run:()=>stCI('st_jc','📬 Jobcenter','Einladung zum Pflichttermin: Hausbesuch in Kapitel 9. Erscheinen Sie nüchtern, gewaschen und mit Bewerbungen. Bei Nichterscheinen oder Fahne: Kürzung.',[
 stO('Nüchtern? Ich?',()=>({say:'Das wird die härteste Prüfung seit deiner Führerscheinprüfung. Die du auch verkackt hast. Tipp: In Kapitel 9 lieber kein Bier vorher. Jetzt brauchst du erstmal einen Schnaps: ab in die Kneipe an der Ecke.'})),
 stO('Ich schreib schon mal Bewerbungen',()=>{stF().jcPrep=1;stL('Bewerbungen geschrieben');return{say:'Du schreibst eine Bewerbung als Bierverkoster. Mit Fettflecken. Immerhin, das zählt. Darauf erstmal ein Bier in der Kneipe an der Ecke.'}})])},
6:{task:['pfand',8,{money:4,xp:12}],tease:()=>'⚠️ Morgen ist Rate 1 fällig: insgesamt '+eur(stDue(7))+'! Zahl heute noch über die Story-Leiste oben.',run:()=>stC('📞 '+stEx(),'Ich hab gehört, du fliegst raus. HAHAHA. Geschieht dir recht. Übrigens: Du schuldest mir noch 200 € für den Fernseher, den du bei der Trennung rausgetragen hast.',[
 stO('Ich zahl’s dir irgendwann',()=>{stF().exDebt=1;return{say:'Irgendwann heißt bei dir nie. Ich komm vorbei. Mit Verstärkung.'}}),
 stO('Leck mich, du warst eh schlecht im Bett',()=>{stF().exAngry=1;stR('ex',-2);rude();stL(stEx()+' beleidigt');return{say:'Sagt der Richtige, der nach drei Minuten schnarcht! Warte nur …'}}),
 stO('Ich vermiss dich manchmal …',()=>{stF().exSoft=1;stR('ex',1);stL(stEx()+' gesagt, dass du sie vermisst'.replace('sie',isW()?'ihn':'sie'));return{say:'… ich dich auch. Manchmal. Wenn ich besoffen bin. Wir reden.'}})])},
7:{task:['job',2,{money:6,xp:15}],tease:'Moni aus der Kneipe will dich sehen. Allein.',run:()=>stRateScene(7)},
8:{task:['kneipe',1,{xp:12}],tease:'Das Jobcenter kommt. Bist du nüchtern?',run:()=>stV('moni',(stF().moniMet?'Hey, du Suffnase, ich war grad in der Gegend. ':'Ich bin Moni, die Wirtin aus der Kneipe an der Ecke. Wir kennen uns noch nicht, aber dein Ruf ist schon bis zu mir durchgedrungen. ')+'Ich hab gehört, du steckst in der Scheiße. Ich brauch eine Aushilfe am Tresen: Gläser spülen, Besoffene rausschmeißen. Ist ja quasi dein Fachgebiet. Komm heute in die Kneipe.',[
 stO('Für dich spül ich alles',()=>{stR('moni',1);stF().moniJob=1;stTask('kneipe',1,{money:20,xp:15});stL('Aushilfe bei Moni');return{say:'Alles? Wir fangen mit Gläsern an. Komm heute vorbei, dann gibt’s 20 € auf die Hand.',pose:2}}),
 stO('Ich trink lieber vor der Theke als dahinter',()=>({say:'Dann trink halt. Aber Anschreiben ist ab jetzt gedeckelt, Schätzchen.',pose:3})),
 stO('Bist du scharf auf mich?',()=>{stR('moni',1);stF().moniFlirt=1;return{say:'Träum weiter. Aber träum leise, ich hab gleich Schicht.',pose:2}})])},
9:{task:['clean',3,{xp:15}],tease:'Kevin ist zurück. Mit dem großen Ding.',run:()=>{const sober=S.prom<.5;stV('jobcenter','Pflichttermin. Hausbesuch. Ich riech schon an der Tür, wie’s hier steht.',[
 stO('Ich bin bereit!',()=>{if(sober&&S.dirt<70){stF().jcGood=1;stL('Jobcenter-Termin bestanden');return{say:'Nüchtern?! Ich bin schockiert. Ich vermittle Sie in eine Maßnahme: Pfandautomaten-Pfleger. 50 € Prämie in Kapitel 20, wenn Sie durchhalten.',pose:2}}
  stF().jcBad=1;S.h.cutDays=(S.h.cutDays||0)+5;stL('Jobcenter: Kürzung');return{say:sober?'Nüchtern, aber Ihre Bude sieht aus wie ein Tatort. Kürzung, fünf Tage.':'Sie haben eine Fahne wie ein Brauereipferd. Kürzung. Fünf Tage.',pose:1}}),
 stO('Ich hab 37 Bewerbungen geschrieben',()=>{if(stF().jcPrep&&sober){stF().jcGood=1;stL('Jobcenter-Termin bestanden');return{say:'Eine Bewerbung als Bierverkoster. Kreativ. Na gut: Maßnahme, Pfandautomaten-Pfleger, 50 € Prämie in Kapitel 20.',pose:2}}
  stF().jcBad=1;S.h.cutDays=(S.h.cutDays||0)+5;stL('Jobcenter angelogen: Kürzung');return{say:'Siebenunddreißig? Ich seh hier null. Und eine Fahne. Lügen und saufen: Kürzung, fünf Tage.',pose:1}}),
 stP('jobcenter','Sie schlagen eine Beamtin?! Kürzung zehn Tage und eine Anzeige, Sie Primat!',()=>{stF().jcBad=1;S.h.cutDays=(S.h.cutDays||0)+10;S.h.police+=2})])}},
10:{task:['cig',3,{xp:10}],tease:()=>stF().deal?'Die Nachbarn wundern sich über die Kartons in deinem Flur.':stF().snitch?'Es klingelt. Uniform. Diesmal für dich?':'Kevin ist sauer. Das spricht sich rum.',run:()=>stV('kevin','So. Pass auf. Ich hab einen Transporter voller Fernseher. Gefunden. Auf der Autobahn. Die müssen zwölf Tage irgendwo hin, wo keiner guckt. Deine Bude ist so ekelhaft, da sucht nicht mal die Polizei. 300 € für dich, wenn die Dinger weg sind.',[
 stO('Deal. Stell sie rein.',()=>{stF().deal=1;stR('kevin',2);S.chaos+=10;stL('Kevins Fernseher eingelagert');return{say:'Mein Mann! In Kapitel 22 hol ich sie ab. Kein Wort zu niemandem, sonst gibt’s Schellen.',pose:2}}),
 stO('Nee, zu heiß.',()=>{stF().dealNo=1;stR('kevin',-1);stL('Kevins Deal abgelehnt');return{say:'Pussy. Dann halt ich dich nicht mehr warm, wenn du draußen pennst.',pose:1}}),
 stO('Ich ruf die Bullen',()=>{stF().snitch=1;stR('kevin',-3);stL('Kevin verpfiffen');return{say:'Du … RATTE! Das merk ich mir. Und das ganze Haus wird’s erfahren.',pose:3}})])},
11:{task:['pfand',10,{money:5,xp:12}],tease:'Mutti hat sich angekündigt.',run:()=>{const f=stF();
 if(f.deal)return stV('kowalski','Was sind das für Kartons in deinem Flur? Da steht Samsung drauf. Seit wann hast du Geld für Samsung?',[
  stO('Umzugskartons. Ich pack schon mal.',()=>({say:'Optimist. Na, ich sag nix. Noch nicht.',pose:0})),
  stO('Willst du einen? Für dein Schweigen.',()=>{f.kowBribed=1;stR('kowalski',2);stL('Kowalski mit einem Fernseher bestochen');return{say:'Einen 55-Zoll für mich? Ich hab nix gesehen. Und du hast was gut bei mir.',pose:2}}),
  stO('Geht dich ’n Scheiß an',()=>{f.kowSuspect=1;stR('kowalski',-2);rude();stL('Kowalski angepampt – sie ist misstrauisch');return{say:'Na dann frag ich mal die Polizei, ob die’s was angeht.',pose:1}})]);
 if(f.snitch)return stV('police','Wir haben einen anonymen Tipp bekommen. Danke. Kevin ist uns schon lange ein Dorn im Auge. Ihre Akte wird dafür etwas … dünner.',[
  stO('Gern geschehen',()=>{S.h.police=0;stR('brandt',2);return{say:'Herr Brandt aus dem Erdgeschoss lässt übrigens ausrichten, Sie seien ein vorbildlicher Bürger. Gruselig, oder?',pose:2}}),
  stO('Ich bin keine Ratte!',()=>{S.h.police=0;return{say:'Natürlich nicht. Sie sind ein Hinweisgeber. Klingt fast seriös. Schönen Tag noch.',pose:0}}),
  stP('police','Sie schlagen einen Polizisten, der Ihnen dankt?! Akte wieder dick, Sie Genie!',()=>{S.h.police+=3})]);
 stCI('st_handy','📱 Hausgruppe','Kevin: „Der Typ aus dem Zweiten pisst ins Treppenhaus. Hab Fotos.“ · Brandt: „Ich wusste es!!!“ · Kowalski: „🙈“',[
  stO('Stimmt doch gar nicht!',()=>{stR('brandt',-1);return{say:'Keiner glaubt dir. Das Foto zeigt eindeutig deine Jogginghose.'}}),
  stO('Stimmt, aber nur einmal',()=>{stR('brandt',-2);stR('kevin',1);return{say:'Ehrlichkeit. Kevin schickt ein 😂. Brandt schickt eine Sprachnachricht von vier Minuten.'}})])}},
12:{task:['job',1,{money:5,xp:15}],tease:'Bier-Rudi hat Neuigkeiten.',run:()=>stV('mutti','Kind! Ich hab gehört, du fliegst raus! Warum sagst du nichts? Ich hab dir Frikadellen mitgebracht. Und hier … 100 €. Aber dafür rufst du jeden Tag an und gehst zum Friseur!',[
 stO('Danke, Mutti!',()=>{stF().muttiMoney=1;stR('mutti',1);S.snacks+=3;stL('100 € von Mutti genommen');return{say:'Und zieh dir was Ordentliches an. Du siehst aus wie dein Vater. Der Säufer.',fx:fx({money:100}),pose:2}}),
 stO('Behalt dein Geld, ich schaff das allein',()=>{stF().muttiProud=1;stR('mutti',2);S.snacks+=3;stL('Muttis Geld abgelehnt');return{say:'Mein Kind wird erwachsen! Endlich! Ich wein gleich. Die Frikadellen nimmst du trotzdem.',pose:2}}),
 stO('Mutti, du nervst',()=>{stR('mutti',-2);rude();stL('Mutti angeblafft');return{say:'Na schön. Dann verhungere halt. Aber verhungere wenigstens sauber.',pose:1}})])},
13:{task:['beer',3,{xp:10}],tease:()=>'⚠️ Morgen ist Rate 2 fällig: insgesamt '+eur(stDue(14))+'! Zahl heute noch über die Story-Leiste oben.',run:()=>stV('beer','Moin! Hab gehört, du sollst raus. Weißt du was: Wenn du am Ende noch drin wohnst, schmeiß ich dir eine Rettungsparty. Freibier für die ganze Bude. Und wenn du rausfliegst … nehm ich dein Leergut.',[
 stO('Abgemacht, Rudi!',()=>{stF().rudiDeal=1;stR('rudi',1);stL('Rudi verspricht eine Rettungsparty');return{say:'Handschlag. Igitt, deine Hand klebt. Egal, Deal ist Deal.',pose:2}}),
 stO('Gib mir lieber jetzt einen Sixpack auf Pump',()=>{S.bp=(S.bp||0)+6;S.dsel='d';S.h.rudiDebt=(S.h.rudiDebt||0)+2.5;return{say:'Auf Pump. Na gut. Steht mit Edding an deiner Tür. Neben den anderen Schulden. Ist ja eh schon voll.',pose:0}}),
 stP('beer','Du schlägst den Bierfahrer?! Eine Woche kein Bier von mir! EINE WOCHE!',()=>{stR('rudi',-3);stF().rudiBan=20})])},
14:{task:['pfand',10,{money:5,xp:12}],tease:()=>stF().exSoft?stEx()+' steht vor der Tür. Mit Blumen?':stEx()+' steht vor der Tür. Mit Verstärkung.',run:()=>stRateScene(14)},
15:{task:['clean',3,{xp:15}],tease:'Moni hat Spätschicht. Und Langeweile.',run:()=>{const f=stF();
 if(f.exSoft&&!f.exAngry)return stV('jessica','Hey … ich wollt nur mal sehen, wie’s dir geht. Du siehst schlimm aus. Fast süß. Wie ein Hund, den keiner will.',[
  stO('Bleib doch heute Nacht',()=>{f.exBack=1;stR('ex',2);stL(stEx()+' will’s nochmal versuchen');return{say:'Vielleicht. Aber erst, wenn hier weniger Schimmel wohnt als Mensch.',pose:2}}),
  stO('Wir sind Geschichte',()=>{f.exClosed=1;return{say:'Stimmt. Schlechte Geschichte. Mit miesem Ende. Tschüss.',pose:0}})]);
 (BUBBLE_IMG='sprites/'+(isW()?'sandra_0':'dennis_0')+'.webp?v='+APPVER),stV('jessica','Da bin ich. Und das ist '+exNew()+'. Wo ist mein Geld?',[
  stO('Hier sind 50 €, mehr hab ich nicht',()=>{if(S.money<50)return{say:'Du hast nicht mal 50 €? '+(isW()?'Sandra':'Dennis')+', nimm ihm/ihr den Fernseher.'.replace(' ihm/ihr',isW()?' ihr':' ihm'),fx:fx({chaos:10}),pose:1};stR('ex',1);f.exPaid=1;stL(stEx()+' 50 € gezahlt');return{say:'50. Für einen Fernseher. Du bist echt das Letzte. Ich nehm sie trotzdem.',fx:fx({money:-50}),pose:0}}),
  stO('Raus hier!',()=>{const m=Math.min(30,Math.max(0,S.money));stR('ex',-1);stL(stEx()+' rausgeworfen – der neue Partner hat aufgeräumt');return{say:(isW()?'Sandra! Zeig ihr':'Dennis! Zeig ihm')+', wo der Hammer hängt!',fx:fx({money:-m,chaos:15}),pose:3,after:{in:2000,snd:'slap',run:()=>{BUBBLE_IMG='sprites/'+(isW()?'sandra_1':'dennis_1')+'.webp?v='+APPVER;vib([80,40,160])},text:(isW()?'Sandra':'Dennis')+' tritt dir die Tür ein und nimmt sich '+eur(m)+' aus deiner Hose. Und den Rest Würde, der eh nicht da war.',opts:[stO('Aua …',()=>({say:'Das war’s. Die Tür hängt schief, dein Stolz auch.',pose:3}))]}}}),
  stO('Ist '+(isW()?'die':'der')+' dein Bodyguard oder dein Therapeut?',()=>{rude();stR('ex',-1);return{say:'Lach nur. Wir sehen uns, wenn du unter der Brücke pennst. Ich spuck dann runter.',pose:3}})])}},
16:{task:['kneipe',1,{xp:12}],tease:()=>stF().deal&&!stF().dealBust?'Es klingelt. Uniform. Scheiße.':stF().snitch?'Kevin ist wieder draußen. Und stinksauer.':'Kevin braucht dich. Dringend.',run:()=>{const f=stF();
 if((S.kn&&S.kn.ban>=S.day)||stRv('moni')<=-2){f.moniCold=1;stR('moni',-1);return stC('🍺 Moni','Du hast Hausverbot, du Kotzbrocken. Ich red nicht mit dir. Komm wieder, wenn du gelernt hast, auf die Toilette zu kotzen statt auf meinen Tresen.',[stO('Okay …',()=>({say:'Moni legt auf. Du hörst noch, wie sie „Penner“ sagt.'}))])}
 if(f.moniJob)stTask('kneipe',1,{money:25,xp:15});
 stV('moni','Ich hab heute Spätschicht. Komm vorbei und bleib nach Feierabend noch. Ich mach uns einen Kurzen. Nur einen. Vielleicht zwei. Und dann reden wir darüber, wie du deine Miete zahlst.',[
  stO('Ich bleib',()=>{f.moniDate=1;stR('moni',2);stL('Nach Feierabend bei Moni geblieben');return{say:'Gut. Und die Hände bleiben über dem Tresen. Erstmal.',pose:2}}),
  stO(f.exBack?'Ich bin wieder mit '+stEx()+' zusammen':'Ich bin vergeben',()=>{stR('moni',-1);return{say:'Vergeben? An wen, an dein Sofa? Na dann, Prost.',pose:1}}),
  stO('Nur wenn’s gratis ist',()=>({say:'Für dich ist nix gratis. Aber vieles ziemlich billig.',pose:3}))])}},
17:{task:['cig',3,{xp:10}],tease:'Herr Brandt sammelt Unterschriften. Gegen dich.',run:()=>{const f=stF();
 if(f.deal&&!f.dealBust)return stV('police','Guten Tag. Uns wurde gemeldet, dass hier verdächtige Kartons lagern.'+(f.kowSuspect?' Ihre Nachbarin hat angerufen. Sehr gesprächige Frau.':''),[
  stO('Das sind meine Umzugskartons',()=>{if(S.h.police<3&&!f.kowSuspect&&Math.random()<.7){f.policeFooled=1;stL('Polizei mit Umzugskartons angelogen – geklappt');return{say:'Umzugskartons mit Samsung-Logo? … Ich hab heute keinen Bock auf Papierkram. Aber ich hab Sie im Auge.',pose:0}}
   f.dealBust=1;stR('kevin',-3);S.h.police+=3;stL('Fernseher beschlagnahmt');return{say:'Umzugskartons mit Seriennummer. Die nehmen wir mit. Kevin holen wir auch ab. Und Sie kriegen Post, Sie Hehler.',pose:1}}),
  stO('Die gehören Kevin!',()=>{f.dealBust=1;f.snitchLate=1;stR('kevin',-4);stL('Kevin bei der Polizei verraten');return{say:'Danke für die Kooperation. Ihr Freund Kevin wird sich bestimmt bedanken. Persönlich.',pose:2}}),
  stO('Haben Sie einen Durchsuchungsbefehl?',()=>{f.policeBack=1;stL('Polizei ohne Durchsuchungsbefehl weggeschickt');return{say:'Nein. Aber ich komm wieder. Mit einem. Und mit Hund.',pose:1}}),
  stP('police','Angriff auf einen Beamten! Sie haben gerade alles schlimmer gemacht!',()=>{f.dealBust=1;S.h.police+=4})]);
 if(f.snitch)return stV('kevin','DU hast mich verpfiffen, du Ratte! Drei Tage hab ich gesessen! Drei Tage ohne Handy!',[
  stO('Tut mir leid, Kevin',()=>{stR('kevin',1);return{say:'Leid? Steck’s dir sonstwo hin. Aber ich bin zu faul für Rache. Gib mir ein Bier und wir sind … weniger quitt.',pose:1}}),
  stO('Selber schuld, du Hehler',()=>{stR('kevin',-1);return{say:'Kevin tritt dir zum Abschied den Mülleimer um. Quer durch die Bude.',fx:fx({chaos:12}),pose:3}}),
  stP('kevin','Jetzt reicht’s! Ich erzähl im ganzen Viertel, dass du ins Bett machst!',()=>{stR('kevin',-2);stR('moni',-1)})]);
 stV('kevin','Alter, die Bullen sind hinter mir her. Kann ich mich heute Nacht bei dir verstecken? Nur heute. Ich bring auch Bier mit.',[
  stO('Komm rein',()=>{f.hidKevin=1;stR('kevin',2);S.h.police++;S.beer+=4;stL('Kevin versteckt');return{say:'Du bist ein Ehrenmann. Hier, vier Bier. Und wenn wer fragt: Ich bin dein Cousin aus Polen.',pose:2}}),
  stO('Nö, ich hab genug eigene Probleme',()=>{stR('kevin',-1);return{say:'Freundschaft endet, wo die Bullen anfangen. Merk ich mir.',pose:1}})])}},
18:{task:['clean',3,{xp:15}],tease:'Frau Kowalski muss sich entscheiden: Unterschreibt sie?',run:()=>stV('brandt','Ich sammle Unterschriften für Ihre Räumung. 14 hab ich schon. Ich brauch nur noch drei, dann geht die Liste zum Vermieter.',[
 stO('Was muss ich tun, damit Sie aufhören?',()=>{stF().brandtQuiet=1;stF().brandtThrows=S.st.throws;stL('Brandt Ruhe versprochen');return{say:'Ruhe. Bis Kapitel 26: kein Flaschenwerfen, keine Party, kein Gegröle. Dann überleg ich’s mir.',pose:0}}),
 stO('Hier, ein Bier für Ihre Liste',()=>{if(S.beer<=0)return{say:'Sie haben kein Bier? Das unterschreib ich gleich zweimal.',pose:1};S.beer--;stF().brandtBeer=1;stR('brandt',1);return{say:'Bestechung? Mit warmem Bier? … Na gut. Ich bin auch nur ein Mensch. Ein durstiger.',pose:2}}),
 stO('Stecken Sie sich die Liste in den Arsch',()=>{stF().petition=1;stR('brandt',-2);rude();stL('Brandts Liste beleidigt');return{say:'Gerne. Nachdem ich sie dem Vermieter gegeben hab.',pose:1}}),
 stP('brandt','Körperverletzung! Das kommt mit auf die Liste! Und ins Protokoll!',()=>{stF().petition=1;S.h.police+=2;stR('brandt',-3)})])},
19:{task:['job',1,{money:5,xp:15}],tease:()=>stF().jcGood?'Das Jobcenter meldet sich wegen deiner Prämie.':'Das Jobcenter meldet sich. Schon wieder.',run:()=>{const f=stF(),k=stRv('kowalski');
 if(k>=1&&!f.kowSuspect){f.kowOnSide=1;S.snacks+=2;stL('Kowalski unterschreibt nicht gegen dich');return stV('kowalski','Der Brandt wollte meine Unterschrift. Ich hab gesagt, er soll sich seine Liste sonstwohin stecken. Du schuldest mir was. Und hier: Kuchen.',[stO('Du bist die Beste!',()=>({say:'Ich weiß. Sag’s öfter. Am besten mit Blumen. Oder Bier.',pose:2}))],2)}
 if(k<=-1||f.kowSuspect){f.kowSigned=1;stL('Kowalski hat gegen dich unterschrieben');return stV('kowalski','Ich hab unterschrieben. Mit Schnörkel. Und es tut mir kein bisschen leid.',[stO('Alte Schachtel',()=>{rude();return{say:'Sag ich doch. Tschüssi.',pose:3}}),stO('Verdient hab ich’s wohl',()=>({say:'Allerdings.',pose:0}))],1)}
 stV('kowalski','Ich hab noch nicht unterschrieben. Überzeug mich.',[
  stO('Ich reparier dir den tropfenden Wasserhahn',()=>{f.kowOnSide=1;stR('kowalski',1);return{say:'Du kannst das? … Du kannst das nicht. Aber der Versuch zählt. Ich unterschreib nicht.',pose:2}}),
  stO('Ich hab dich immer schon heiß gefunden',()=>{if(Math.random()<.5){f.kowOnSide=1;stR('kowalski',2);return{say:'Endlich sagt’s mal einer! Die Liste kann Brandt sich an den Hut stecken.',pose:2}}f.kowSigned=1;return{say:'Lügner. Ich unterschreib. Aber danke für das Kompliment.',pose:1}}),
  stO('Mach doch, was du willst',()=>{f.kowSigned=1;return{say:'Mach ich. Ich unterschreib.',pose:1}})])}},
20:{task:['cash',50,{xp:15}],tease:()=>'⚠️ Morgen ist Rate 3 fällig: insgesamt '+eur(stDue(21))+'! Zahl heute noch über die Story-Leiste oben.',run:()=>{const f=stF();if(f.rudiBan&&sto().d>=f.rudiBan)f.rudiBan=0;
 if(f.jcGood)return stCI('st_jc','📬 Jobcenter','Sie haben die Maßnahme nicht abgebrochen. Wir sind genauso überrascht wie Sie. Prämie: 50 €.',[stO('Geld! Echtes Geld!',()=>{stL('50 € Prämie vom Jobcenter');return{say:'Die Pfandautomaten vermissen dich jetzt schon.',fx:fx({money:50})}})]);
 stCI('st_jc','📬 Jobcenter','Ihre Kürzung läuft weiter. Wir empfehlen Sozialstunden, Bewerbungen und eine Dusche. In dieser Reihenfolge.',[stO('Fickt euch',()=>{rude();return{say:'Brief zerknüllt. Danach fühlst du dich drei Sekunden lang wie ein Rebell.'}}),stO('Okay …',()=>({say:'Du legst den Brief zu den anderen. Der Stapel ist inzwischen höher als dein Sofa.'}))])}},
21:{task:['pfand',12,{money:6,xp:12}],tease:()=>stF().deal&&!stF().dealBust?'Kevin holt morgen die Fernseher ab. Zahltag?':'Kevin hat einen letzten Job für dich.',run:()=>stRateScene(21)},
22:{task:['cig',3,{xp:10}],tease:'Mutti ruft an. Sie hat einen Plan.',run:()=>{const f=stF();
 if(f.deal&&!f.dealBust){const risk=.12+S.h.police*.05+(f.policeBack?.25:0)+(f.kowSuspect?.15:0)-(f.kowBribed?.1:0)-(f.policeFooled?.05:0);
  if(Math.random()<risk){stL('Bei der Übergabe von Kevins Fernsehern erwischt');return stV('police','Zugriff! Hände hoch! Wir haben den Transporter beobachtet. Sie sind festgenommen wegen Hehlerei, Sie Fernsehhändler des Grauens.',[stO('Ich will meinen Anwalt!',()=>({say:'Ihr Anwalt ist Kevin. Der sitzt schon im Wagen.',pose:1,after:{in:2600,run:()=>stEnd('knast'),text:'Abführen!',opts:[stO('…',()=>({say:'Handschellen klicken.'}))]}})),stP('police','Widerstand! Das gibt nochmal zwei Jahre oben drauf!',()=>{setTimeout(()=>stEnd('knast'),2500)})],1)}
  f.dealPaid=1;stR('kevin',2);stL('Zahltag: 300 € von Kevin');return stV('kevin','Zahltag, Baby! Die Kisten sind weg und keiner hat was gemerkt. Hier: 300 €. Du bist ein Naturtalent.',[stO('Ich lieb dich, Kevin',()=>({say:'Ich weiß. Alle lieben mich. Bis die Bullen kommen.',fx:fx({money:300}),pose:2}))],2)}
 if(f.snitch||f.snitchLate)return stC('📱 Kevin','„Ich hätt da noch einen Job gehabt. Aber nicht für Ratten.“',[stO('Auch gut',()=>({say:'Wenigstens kannst du heute ruhig schlafen. Halbwegs.'}))]);
 stV('kevin','Letzte Chance, Alter: Kupferkabel. Heute Nacht. 150 € für dich. Rein, raus, reich.',[
  stO('Bin dabei',()=>{if(Math.random()<.3+S.h.police*.05){S.h.police+=3;const m=Math.min(60,Math.max(0,S.money));stL('Beim Kupferkabel-Klau erwischt');return{say:'Die Bullen warten schon am Bahndamm. Kevin rennt, du stolperst. Anzeige und '+eur(m)+' Strafe.',fx:fx({money:-m}),pose:1}}
   f.copper=1;stR('kevin',1);stL('Kupferkabel-Job: 150 €');return{say:'Läuft! Halb Bayern hat heute Nacht kein Internet, aber du hast 150 €.',fx:fx({money:150}),pose:2}}),
  stO('Nein danke',()=>({say:'Langweiler. Aber ein freier Langweiler. Noch.',pose:0}))])}},
23:{task:['clean',3,{xp:15}],tease:()=>{const f=stF();return f.moniDate&&f.exBack?'Moni und '+stEx()+' wollen eine Antwort. Beide.':f.moniDate?'Moni will wissen, was das mit euch ist.':f.exBack?stEx()+' will wissen, ob ihr’s nochmal versucht.':'Ein ruhiger Tag. Angeblich.'},run:()=>{const f=stF();
 if(stRv('mutti')>=1){f.muttiRoom=1;return stC('📞 Mutti','Kind, wenn das mit der Wohnung schiefgeht: Dein altes Kinderzimmer ist noch frei. Mit den Postern. Nur als Notlösung. Ich wasch dir auch die Wäsche.',[stO('Danke, Mutti',()=>{stL('Notfall-Kinderzimmer bei Mutti gesichert');return{say:'Es ist das Peinlichste und Schönste, was dir diese Woche passiert ist.'}})])}
 stC('📞 Mutti','Du warst gemein zu mir. Ruf an, wenn du dich entschuldigen willst. Ich warte. Wie immer.',[
  stO('Entschuldigung, Mutti',()=>{stR('mutti',2);f.muttiRoom=1;stL('Bei Mutti entschuldigt');return{say:'Na also. Dein Kinderzimmer ist frei, falls was schiefgeht. Und zieh dir eine Jacke an!'}}),
  stO('Ich hab keine Zeit',()=>({say:'Mutti legt auf. Das Kinderzimmer bleibt zu.'}))])}},
24:{task:['job',1,{money:5,xp:15}],tease:()=>stF().rudiDeal?'Rudi plant schon die Party. Ist das nicht zu früh?':'Im Haus wird gefeiert. Mit oder ohne dich?',run:()=>{const f=stF();
 const pickP=(p,t)=>{f.partner=p;stL(t);};
 if(f.moniDate&&f.exBack)return stC('💔 Entscheidung','Moni hat dir geschrieben. '+stEx()+' hat dir geschrieben. Beide wollen wissen, woran sie sind. Du kannst nicht beide haben. Glaubst du zumindest.',[
  stO('Moni',()=>{pickP('moni','Für Moni entschieden');stR('moni',2);stR('ex',-2);return{say:'Moni schickt ein Herz. '+stEx()+' schickt einen Mittelfinger und ein Foto von deinem alten Fernseher.'}}),
  stO(stEx(),()=>{pickP('ex','Für '+stEx()+' entschieden');stR('ex',2);stR('moni',-2);return{say:stEx()+' schickt ein Herz. Moni erhöht deinen Deckel um 20 Prozent. Aus Prinzip.'}}),
  stO('Keine von beiden',()=>{pickP('none','Allein geblieben');stR('moni',-1);stR('ex',-1);return{say:'Du bleibst allein mit deinem Sofa. Das Sofa hat dich nie betrogen.'}})]);
 if(f.moniDate)return stV('moni','Also … was ist das mit uns? Und sag jetzt nicht „Bier“.',[
  stO('Ich mag dich. Echt.',()=>{pickP('moni','Moni gesagt, dass du sie magst');stR('moni',2);return{say:'… Okay. Ich dich auch, du Idiot. Sag’s keinem.',pose:2}}),
  stO('Bier.',()=>{stR('moni',-1);return{say:'Ich wusste es. Prost, du emotionaler Kronkorken.',pose:3}})]);
 if(f.exBack)return stV('jessica','Und? Versuchen wir’s nochmal? Ich frag nur einmal.',[
  stO('Ja. Versuchen wir’s.',()=>{pickP('ex','Wieder mit '+stEx()+' zusammen');stR('ex',2);return{say:'Gut. Aber diesmal räumst du deine Socken weg. Und den Rest deines Lebens.',pose:2}}),
  stO('Lieber nicht',()=>({say:'Auch gut. Dann bleib bei deinem Schimmel.',pose:1}))]);
 S.empties+=3;S.pfandStock=(S.pfandStock||0)+3;stC('🛋️ Ruhiger Tag','Niemand will was von dir. Du hörst den Schimmel wachsen. Unterm Sofa findest du drei Pfandflaschen. Ein guter Tag.',[stO('Läuft',()=>({say:'+3 Pfandflaschen. Mehr Glück hattest du diesen Monat noch nicht.'}))])}},
25:{task:['clean',4,{xp:15}],tease:'Herr Brandt geht zum Vermieter. Mit oder ohne Liste?',run:()=>stC('🎉 Hausparty?','Du könntest heute eine Hausparty schmeißen. 5 € Eintritt pro Nase. Das bringt Kohle. Und Ärger mit Brandt.'+(stF().brandtQuiet?' Du hast ihm allerdings Ruhe versprochen …':''),[
 stO('PARTY!',()=>{const m=RI(60,90);stF().party=1;S.chaos+=25;S.h.neighbor+=2;stR('brandt',-2);stL('Hausparty geschmissen (+'+eur(m)+')');return{say:'Die halbe Straße kommt. Einer kotzt in den Briefkasten, einer schläft in der Badewanne. Du kassierst '+eur(m)+'.',fx:fx({money:m})}}),
 stO('Lieber nicht',()=>{stR('brandt',1);return{say:'Du bleibst brav. Irgendwo im Haus feiert Brandt das mit einem Kamillentee.'}})])},
26:{task:['pfand',10,{money:5,xp:12}],tease:'Der Vermieter kündigt die Besichtigung an.',run:()=>{const f=stF();
 let go=!!f.petition;if(!go&&f.brandtQuiet)go=!!f.party||S.st.throws-(f.brandtThrows||0)>2;if(!go&&!f.brandtQuiet&&!f.brandtBeer)go=stRv('brandt')<1;if(go&&f.kowOnSide&&!f.petition)go=false;
 if(go){f.petitionGo=1;stR('landlord',-2);stL('Brandts Liste ist beim Vermieter');return stV('brandt','Die Liste ist abgegeben. 17 Unterschriften. Der Vermieter hat sie sich eingerahmt. Einen schönen Tag noch, Sie Asozialer.',[stO('Du Spießer!',()=>{rude();return{say:'Danke. Ich hab’s mir auf eine Tasse drucken lassen.',pose:2}}),stO('Wichser',()=>{rude();return{say:'Steht schon im Protokoll, Seite 15.',pose:2}})],2)}
 stL('Brandt hat die Liste zerrissen');stV('brandt','Ich hab die Liste zerrissen. Weil’s eh keinen Sinn hat. Und weil … na ja. Sie waren ruhig. Und '+(f.kowOnSide?'Frau Kowalski hat mir gedroht.':'Sie haben mir ein Bier gegeben.'),[stO('Danke, Herr Brandt',()=>({say:'Nichts zu danken. Ich behalte die Kopie.',pose:0}))])}},
27:{task:['clean',5,{xp:20}],tease:'Zocker-Erwin hat ein Angebot. Alles oder nichts.',run:()=>stV('landlord','In Kapitel 30 komm ich zur Abnahme. Dann will ich mein Geld. ALLES. Und eine Bude, die nicht aussieht wie das Innere Ihres Darms. Kein Schimmel, kein Dreck.',[
 stO('Wird blitzblank!',()=>({say:'Blitzblank. Bei Ihnen. Ich lach mich tot. Bis Kapitel 30.',pose:0})),
 stO('Der Schimmel ist mein Haustier',()=>{rude();return{say:'Dann nehmen Sie ihn mit, wenn Sie ausziehen.',pose:1}}),
 stP('landlord','Noch einmal, und ich bring die Abrissbirne mit!',()=>{stR('landlord',-3);sto().extra+=50;S.h.police++})])},
28:{task:['cash',100,{xp:15}],tease:()=>'⚠️ Morgen kommen alle vorbei. Übermorgen ist Abrechnung: '+eur(stDebt())+'!',run:()=>stV('zocker','Ich hab gehört, dir fehlt Kohle. Eine Runde Würfeln. Setzt du 50 € und gewinnst, kriegst du 100. Verlierst du … hast du halt Pech gehabt. Wie immer.',[
 stO('Ich setz 50 €',()=>{if(S.money<50)return{say:'Du hast keine 50 €? Ich lach mich tot. Mein Gebiss fällt gleich raus.',pose:3};const w=Math.random()<.5;stL(w?'Bei Erwin 50 € gewonnen':'Bei Erwin 50 € verloren');return{say:w?'SECHS?! Verdammte Scheiße! Hier, deine 100. Ich geh mich jetzt besaufen.':'EINS! Hahaha! Danke für die Spende, du Würfelwurst!',fx:fx({money:w?50:-50}),pose:w?1:2}}),
 stO('Ich setz 20 €',()=>{if(S.money<20)return{say:'Nicht mal 20 €? Du bist ja noch ärmer als ich. Hier, ein Kurzer aus Mitleid.',pose:3};const w=Math.random()<.5;return{say:w?'Gewonnen?! Pfui Teufel. Nimm deine 20 und verschwinde.':'Verloren! Plus 20 für Onkel Erwin. Danke schön!',fx:fx({money:w?20:-20}),pose:w?1:2}}),
 stO('Nein, ich bin nicht blöd',()=>({say:'Schisser. Aber das Klügste, was du diesen Monat gesagt hast.',pose:3}))])},
29:{task:['clean',3,{xp:15}],tease:'Morgen ist Abrechnung. Alles oder Brücke.',run:()=>{const f=stF();const L=[];
 if(stRv('kowalski')>=1){S.snacks+=2;S.money+=10;L.push('Kowalski: Kuchen und 10 € („Für die Miete, nicht für Bier!“)')}
 if(f.rudiDeal&&stRv('rudi')>=0){S.bp=(S.bp||0)+6;L.push('Rudi: ein Sixpack Couchpotato „zum Mutantrinken“')}
 if(f.partner==='moni'){S.money+=20;L.push('Moni: 20 € aus der Trinkgeldkasse')}
 if(f.partner==='ex'){S.chaos=Math.max(0,S.chaos-15);L.push(stEx()+': hat bei dir aufgeräumt. Freiwillig.')}
 if(f.dealPaid||f.hidKevin){S.money+=30;L.push('Kevin: 30 €. „Frag nicht, woher.“')}
 if(stRv('mutti')>=1){S.snacks+=3;L.push('Mutti: Frikadellen. Schon wieder.')}
 if(!L.length)L.push('Niemand. Nicht mal Spam. Du hast dir echt Mühe gegeben, alle zu vergraulen.');
 stCI('st_handy','📬 Vor dem großen Tag',L.join(' · '),[stO('Morgen wird’s ernst',()=>({say:'Zahl über die Story-Leiste alles ein, was du hast. Und putz. Um Himmels willen, putz.'}))])}},
30:{task:null,tease:'',run:()=>stFinale()}};
// ---------- Raten ----------
function stRateScene(d){const o=sto(),due=stDue(d),ok=o.paid>=due;
 if(ok){stL('Rate '+(d/7)+' pünktlich bezahlt');return stV('landlord',d===7?'Tatsächlich. '+eur(o.paid)+'. Haben Sie eine Oma ausgeraubt?':d===14?'Schon wieder gezahlt. Langsam werden Sie mir unheimlich.':'Ich muss zugeben, ich bin beeindruckt. Und ein bisschen enttäuscht. Ich hatte schon einen Nachmieter.',[
  stO('Ehrliche Arbeit!',()=>{stR('landlord',1);return{say:'Ehrlich. Bei Ihnen. Ich glaub’s erst, wenn ich die Quittung vom Pfandautomaten sehe.',pose:0}}),
  stO('Halt die Fresse und nimm das Geld',()=>{stR('landlord',-1);rude();return{say:'Charmant wie immer. Bis zur nächsten Rate, Sie Prolet.',pose:1}})],2)}
 o.strikes++;stL('Rate '+(d/7)+' verpasst ('+o.strikes+'. Verwarnung)');
 if(o.strikes>=3)return stV('landlord','Drei Raten geplatzt. Das war’s. Räumung. Heute. Die Möbelpacker stehen unten.',[stO('Bitte nicht!',()=>({say:'Zu spät. Schlüssel her.',pose:1,after:{in:2400,run:()=>stEnd(stF().muttiRoom?'mutti':'bruecke'),text:'Raus.',opts:[stO('…',()=>({say:'Die Tür fällt hinter dir ins Schloss.'}))]}})),stP('landlord','Das war’s endgültig!',()=>{setTimeout(()=>stEnd(stF().muttiRoom?'mutti':'bruecke'),2500)})],1);
 if(d===7){S.powerOutUntil=S.tot+600;return stV('landlord','Sie haben nicht gezahlt. Ich hab Ihnen den Strom abgestellt. Viel Spaß im Dunkeln, Sie Höhlenmensch. Bis Kapitel 14 will ich insgesamt '+eur(stDue(14))+'.',[
  stO('Bitte nicht!',()=>({say:'Betteln macht Sie nicht reicher. Nur noch peinlicher.',pose:1})),stO('Ich hab Kerzen',()=>({say:'Dann zünden Sie sich damit mal an.',pose:1})),stP('landlord','Das kostet extra! 30 €!',()=>{sto().extra+=30;stR('landlord',-2)})],1)}
 if(d===14){const m=Math.min(60,Math.max(0,S.money)),b=Math.min(6,S.beer);S.money-=m;S.beer-=b;BUBBLE_IMG='sprites/st_kuckuck.webp?v='+APPVER;return stV('bailiff','Gerichtsvollzieher. Rate nicht bezahlt. Ich pfände jetzt. Was ist hier was wert? … Nichts. Dann nehm ich Bargeld und Bier.',[
  stO('Nicht das Bier!',()=>({say:'Doch. Gerade das Bier. '+eur(m)+' und '+b+' Bier gehören jetzt dem Staat.',pose:1})),stP('bailiff','Widerstand gegen die Vollstreckung! Das kommt alles auf Ihre Rechnung!',()=>{sto().extra+=40;S.h.police++})],1)}
 return stV('landlord','Rate verpasst. Räumungsklage ist eingereicht. Ab jetzt hilft nur noch eins: Bis Kapitel 30 alles. '+eur(stDebt())+'. Sonst stehen Sie auf der Straße.',[stO('Ich schaff das!',()=>({say:'Sie schaffen nicht mal den Weg zum Altglas.',pose:1})),stP('landlord','Das wird teuer! 30 € extra!',()=>{sto().extra+=30})],1)}
function stFinale(){const o=sto(),f=stF(),paid=o.paid>=stDebt(),clean=(S.dirt||0)<55&&(S.mold||0)<2&&S.chaos<60;
 let id;if(paid){if(f.dealPaid&&S.money+(S.stash||0)>=300)id='koenig';else if(f.partner==='moni')id='moni';else if(f.partner==='ex')id='ex';else if(!clean||f.petitionGo)id='knapp';else id='gerettet'}else id=f.muttiRoom?'mutti':'bruecke';
 const txt=paid?(clean?'Abnahme. Ich zähl nach: '+eur(o.paid)+'. Alles da. Und die Bude … ist erstaunlich sauber. Ich bin sprachlos.':'Abnahme. Das Geld ist da, '+eur(o.paid)+'. Aber hier stinkt’s wie im Affenhaus. Ich werd Sie im Auge behalten.'):'Abnahme. Bezahlt: '+eur(o.paid)+' von '+eur(stDebt())+'. Das reicht nicht. Schlüssel her.';
 stV('landlord',txt,[stO(paid?'Und jetzt?':'Bitte …',()=>({say:paid?'Jetzt verschwinde ich. Bevor Sie mir noch ein Bier anbieten.':'Kein Bitte. Raus.',pose:paid?0:1,after:{in:2400,run:()=>stEnd(id),text:paid?'Tschüss.':'Raus jetzt.',opts:[stO('…',()=>({say:'Die Geschichte ist vorbei.'}))]}}))],paid?0:1)}
// ---------- Ende ----------
function stEnd(id){const o=sto();if(o.end)return;o.end=id;o.endShown=false;o.task=null;const e=stEnds();if(!e.includes(id)){e.push(id);try{localStorage.setItem(ST_ENDKEY,JSON.stringify(e))}catch(x){}}stat('story-ende-'+id);save()}
function stEndModal(){const o=sto(),E=ST_ENDS[o.end],got=stEnds();o.endShown=true;save();
 openModal(`${`<img src="sprites/end_${o.end}${o.end==='ex'&&isW()?'_w':''}.webp?v=${APPVER}" alt="" style="width:100%;border-radius:12px;display:block;margin:0 0 6px">`}<h2 style="text-align:center">${stEI(o.end,1.5)} ${E.n}</h2><p>${E.t.replace('{ex}',stEx())}</p><p style="text-align:center;font-weight:800">Enden gefunden: ${got.length} / ${Object.keys(ST_ENDS).length}</p>
 <div class="list">${Object.keys(ST_ENDS).map(k=>`<div class="row${got.includes(k)?'':' off'}"><div class="t"><b>${got.includes(k)?stEI(k)+' '+ST_ENDS[k].n:'❓ ???'}</b></div></div>`).join('')}</div>
 <p style="font-size:12px;color:var(--dim)">Andere Entscheidungen führen zu anderen Enden. Dein Spielstand bleibt, nur die Geschichte fängt von vorne an.</p>
 <div class="list"><button class="btn pri" data-new>Neue Runde starten</button><button class="btn close" data-x>Später</button></div>`,()=>bindAll({'[data-new]':()=>{S.sto=stFresh();S.sto.done=false;closeModal();save()},'[data-x]':closeModal}))}
// ---------- Menü ----------
function stLeft(){const n=new Date(xNow());const now=new Date();const m=new Date(now);m.setHours(24,0,0,0);const s=Math.max(0,(m-now)/1000|0);return Math.floor(s/3600)+' Std. '+Math.floor(s%3600/60)+' Min.'}
function storyMenu(){const o=sto();if(o.end&&!o.endShown)return stEndModal();
 const nr=stNextRate(),due=stDue(nr),miss=Math.max(0,due-o.paid),t=o.task;
 const face=v=>v>=3?'❤️':v>=1?'🙂':v<=-3?'🤬':v<=-1?'😠':'😐';
 const PPL=[['landlord','Vermieter'],['kevin','Kevin'],['kowalski','Frau Kowalski'],['brandt','Herr Brandt'],['moni','Moni'],['ex',stEx()],['mutti','Mutti'],['rudi','Bier-Rudi']].filter(p=>o.r[p[0]]!==undefined);
 openModal(`<h2>${stIc('kal',1.3)} 30 Tage bis zum Rauswurf</h2>
 ${o.end?`<p><b>Ende erreicht: ${stEI(o.end)} ${ST_ENDS[o.end].n}</b></p><div class="list"><button class="btn pri" data-end>Ende ansehen / neue Runde</button></div>`:
 `<p><b>Kapitel ${o.d} / 30</b>${o.done?` · nächstes Kapitel in ${stLeft()}`:' · heute passiert noch was'}</p>
 <p>${stIc('miete')} Bezahlt: <b>${eur(o.paid)}</b> von ${eur(stDebt())}<br>Nächste Rate: bis Kapitel ${nr} insgesamt ${eur(due)}${miss>0?` – <b style="color:#e55">es fehlen ${eur(miss)}</b>`:' – <b style="color:#5c5">erledigt</b>'}${o.strikes?`<br>⚠️ Verpasste Raten: ${o.strikes} von 3`:''}</p>
 <div class="grid"><button class="btn pri" data-pay="5" ${S.money<5?'disabled':''}>5 € zahlen</button><button class="btn pri" data-pay="20" ${S.money<20?'disabled':''}>20 € zahlen</button><button class="btn pri" data-pay="50" ${S.money<50?'disabled':''}>50 € zahlen</button><button class="btn pri" data-pay="all" ${S.money<1||o.paid>=stDebt()?'disabled':''}>Alles (${eur(Math.min(Math.floor(S.money),stDebt()-o.paid))})</button></div>
 ${t?`<h4>${stIc('task')} Aufgabe heute</h4><p>${stTaskTxt(t)}: ${t.done?'✅ erledigt':stTaskProg(t)+' / '+t.n}${t.rew.money?' · Belohnung '+eur(t.rew.money):''}</p>`:''}
 ${o.done&&o.tease?`<h4>🔜 Morgen</h4><p>${typeof o.tease==='string'?o.tease:''}</p>`:''}`}
 ${PPL.length?`<h4>Leute</h4><p>${PPL.map(p=>face(o.r[p[0]])+' '+p[1]).join(' · ')}</p>`:''}
 ${o.log.length?`<h4>Was bisher geschah</h4><p style="font-size:13px">${o.log.slice(-8).reverse().join('<br>')}</p>`:''}
 <p style="font-size:12px;color:var(--dim)">Jeden Tag gibt es ein neues Kapitel. Deine Entscheidungen kommen später zurück. Enden gefunden: ${stEnds().length} / ${Object.keys(ST_ENDS).length}</p>
 ${closeBtn}`,()=>bindAll({'[data-pay]':el=>{const v=el.dataset.pay==='all'?Math.min(Math.floor(S.money),stDebt()-o.paid):Math.min(+el.dataset.pay,stDebt()-o.paid);if(v<=0||S.money<v)return;S.money-=v;o.paid+=v;snd('cash');if(o.paid>=stDebt())toast('Alles abbezahlt!','Jetzt nur noch die Bude sauber kriegen.',4000);storyMenu()},'[data-end]':stEndModal,'[data-x]':closeModal}))}
// ---------- Anzeige oben ----------
const stPill=document.createElement('div');stPill.id='stPill';
stPill.style.cssText='background:#3a2414;color:#ffe8b0;font:800 12px Nunito,sans-serif;padding:5px 10px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;border-bottom:1px solid #ffcf5a55;display:none;flex:0 0 auto';
try{const sg=document.getElementById('stage');sg.parentNode.insertBefore(stPill,sg)}catch(e){}
stPill.onclick=()=>{initAudio();snd('pop');storyMenu()};
function stPillUpd(){const o=S.sto;const vis=!!(o&&S.started);if((stPill.style.display!=='none')!==vis){stPill.style.display=vis?'block':'none';try{layout()}catch(e){}}if(!vis)return;
 let h;if(o.end)h=stEI(o.end)+' '+ST_ENDS[o.end].n+' · Tippen für neue Runde';else{const nr=stNextRate(),miss=Math.max(0,stDue(nr)-o.paid);h=stIc('kal')+' Kapitel '+o.d+'/30 · '+stIc('miete')+' '+(miss>0?'noch '+eur(miss)+' bis Kap. '+nr:'Rate bezahlt ✅')+(o.task&&!o.task.done?' · '+stIc('task')+' '+stTaskProg(o.task)+'/'+o.task.n:'')}
 if(stPill._h!==h){stPill._h=h;stPill.innerHTML=h}}
// ---------- Takt ----------
let stIdle=0;
function stIsIdle(){try{return !VISIT&&!CARD&&!CALL&&!busyUI&&!PUKE&&!toastBusy&&!toastQ.length&&!S.guest&&M.style.display!=='flex'}catch(e){return false}}
setInterval(()=>{try{if(!S||!S.started)return stPillUpd();if(!S.sto){stGate();return stPillUpd()}const o=S.sto;
 if(o.bonus===1.5&&!window.__stBon)o.bonus=1;if(o.bonus===1&&stIsIdle()){o.bonus=1.5;window.__stBon=1;stBonusIntro();return}if(o.bonus===2&&stIsIdle()&&!document.getElementById('stChat')){if(o.scamLost!=null){o.bonus=3;save()}else stScamMatch()}if(o.bonus&&o.bonus<3)return;
 if(!o.end&&o.done&&o.d<30&&o.last!==stToday()){o.d++;o.last=stToday();o.done=false;o.task=null;save()}
 if(o.f.rudiBan&&o.d>=o.f.rudiBan)o.f.rudiBan=0;
 const t=o.task;if(t&&!t.done&&!o.end&&stTaskProg(t)>=t.n){t.done=true;if(t.rew.money)S.money+=t.rew.money;if(t.rew.xp)addXP(t.rew.xp);snd('cash');toast('Aufgabe geschafft: '+stTaskTxt(t),[t.rew.money?'+'+eur(t.rew.money):'',t.rew.xp?'+'+t.rew.xp+' XP':''].filter(Boolean).join(' · '),3500)}
 stPillUpd();
 const tut=typeof tutDone!=='function'||tutDone();
 if(!stIsIdle()){stIdle=0;return}stIdle++;
 if(o.end&&!o.endShown&&stIdle>=2){stIdle=0;return stEndModal()}
 if(!o.end&&!o.done&&tut&&stIdle>=3){stIdle=0;const B=BEATS[o.d];o.done=true;o.teaseShown=false;o.tease='';o.task=null;if(B.task)stTask(...B.task);o.beat=o.d;evTimer=Math.max(evTimer,45);stat('story-kap-'+o.d);save();B.run();return}
 if(!o.end&&o.done&&!o.teaseShown&&stIdle>=2){o.teaseShown=true;const B=BEATS[o.beat||o.d];let tz=B&&B.tease;try{if(typeof tz==='function')tz=tz()}catch(e){tz=''}o.tease=tz||'';save();
  if(tz)toast('🔜 Morgen: '+tz,'Nächstes Kapitel ab Mitternacht · Tipp oben auf die Story-Leiste',5000)}
}catch(e){}},1500);
// Kneipen-Besuche zählen
{const _kg=kneipeGo;kneipeGo=function(){const ban=S.kn&&S.kn.ban>=S.day;const r=_kg.apply(this,arguments);if(!ban&&document.getElementById('kneipe')){if(S.sto){S.sto.kv++;if(!stF().moniMet&&!S.sto.end)setTimeout(stMoniIntro,1300)}}return r}}
// ---------- Moni kennenlernen (erster Kneipenbesuch in der Story) ----------
function stKnAsk(text,opts){const M2=document.getElementById('knmenu');if(!M2)return;knSay('Moni: „'+text+'“');
 M2.innerHTML='<div style="margin-bottom:6px"><b style="color:#f2c14e">Wirtin Moni</b></div><div class="list" style="display:flex;flex-direction:column;gap:6px">'+opts.map((o,i)=>'<button class="btn" data-si="'+i+'" style="text-align:left">'+esc(o.t)+'</button>').join('')+'</div>';
 M2.style.display='block';M2.querySelectorAll('[data-si]').forEach(el=>el.onclick=()=>{initAudio();snd('pop');knMenuClose();const r=opts[+el.dataset.si].f()||{};if(r.pose!==undefined&&KN){KN.pose.moni=r.pose;try{knDraw()}catch(e){}}if(r.say)knSay('Moni: „'+r.say+'“');if(r.next)setTimeout(r.next,2600)})}
function stMoniIntro(){const f=stF();if(f.moniMet||!document.getElementById('kneipe'))return;f.moniMet=1;stL('Moni kennengelernt');save();
 const step2=()=>stKnAsk('Und? Was treibt dich in meinen Laden?',[
  stO('Ich brauch Kohle für die Miete',()=>{f.moniHint=1;stR('moni',1);return{say:'Dann trink weniger. Spaß. Wenn du dich benimmst, hab ich vielleicht mal Arbeit für dich. Gläser spülen kann sogar ein Affe.',pose:0}}),
  stO('Dein Lächeln',()=>{f.moniFlirt=1;stR('moni',1);return{say:'Mein Lächeln kostet extra. Und du bist pleite. Aber netter Versuch, du Schleimbeutel.',pose:2}}),
  stO('Bier. Nur Bier.',()=>({say:'Ehrliche Antwort. Gefällt mir. Hier wird nicht gelabert, hier wird gesoffen.',pose:0}))]);
 if(KN){KN.pose.moni=0;try{knDraw()}catch(e){}}
 stKnAsk('Na? Neu hier? Du siehst aus wie einer, der Mietschulden hat und es dem Vermieter noch nicht gesagt hat.'.replace('einer, der','jemand, der'),[
  stO('Woher weißt du das?',()=>{stR('moni',1);return{say:'Schätzchen, ich steh seit 22 Jahren hinter diesem Tresen. Ich riech Pleite schon an der Tür. Ich bin Moni. Das erste Bier geht aufs Haus, das zweite auf deinen Deckel.',pose:2,next:step2}}),
  stO('Ich hab Geld wie Heu!',()=>({say:'Klar. Und ich bin noch Jungfrau. Ich bin Moni. Hier zahlt man bar oder mit Würde, und du hast beides nicht.',pose:0,next:step2})),
  stO('Zeig mal, was du unterm Tresen hast',()=>{f.moniCheeky=1;stR('moni',-1);return{say:'Einen Baseballschläger. Willst du ihn kennenlernen? Ich bin Moni. Benimm dich, dann kriegst du Bier.',pose:1,next:step2}})])}
// Rudi kommt nicht, solange er sauer ist
{const e=EVENTS.find(x=>x.id==='beer');if(e){const c=e.c;e.c=()=>!(S.sto&&S.sto.f.rudiBan)&&c()}}
// Rudi schlagen außerhalb der Story: auch Folgen
{const pf=PUNCH_FX.beer;if(pf)PUNCH_FX.beer=function(){try{if(S.sto){stR('rudi',-2);stF().rudiBan=S.sto.d+3}}catch(e){}return pf.apply(this,arguments)}}
// Pause-Menü: Story-Eintrag ganz oben
{const _pmS=pauseMenu;pauseMenu=function(){_pmS.apply(this,arguments);try{const ref=M.querySelector('[data-a="go"]');if(!ref)return;const b=document.createElement('button');b.className='btn';b.innerHTML=stIc('kal')+' Story: 30 Tage bis zum Rauswurf';b.onclick=()=>S.sto?storyMenu():stOffer();ref.after(b)}catch(e){}}}
// Hauptmenü: Ziel statt „Ziel? Gibt’s nicht.“
{const _mmS=mainMenu;mainMenu=function(){_mmS.apply(this,arguments);try{const el=M.querySelector('.menuS');if(el&&(S.sto||!S.started))el.textContent='Ziel: 1.500 € in 30 Tagen. Oder Brücke.'}catch(e){}}}
// Im Story-Test keine „Neu im Spiel“-Liste, die Geschichte erklärt sich selbst
newsCheck=function(){try{localStorage.setItem(NEWS_KEY,String(APPVER))}catch(e){}return false};
// ---------- Story zuerst: Brief vor dem Tutorial ----------
var stTutOrig=startTut;
startTut=function(force){try{if(!force&&!tutDone()&&(S.sto||stNewPlayer())){const o=sto();o.np=1;if(o.d===1&&!o.done&&!o.end){o.done=true;o.teaseShown=true;o.beat=1;o.tutAfter=1;stTask(...BEATS[1].task);stat('story-kap-1');save();setTimeout(()=>BEATS[1].run(),400);return}}}catch(e){}return stTutOrig.apply(this,arguments)};
setInterval(()=>{try{const o=S.sto;if(o&&o.tutAfter&&!CARD&&!VISIT&&M.style.display!=='flex'){o.tutAfter=0;o.teaseShown=false;save();setTimeout(()=>stTutOrig(),600)}}catch(e){}},700);
try{TUT[0].d='Dein Ziel: 1.500 € Mietschulden in 30 Tagen auftreiben, sonst fliegst du raus. Ich zeig dir kurz, wie du hier überlebst und an Kohle kommst.';
 TUT.splice(1,0,{t:stIc('kal')+' Deine Geschichte',d:'Hier siehst du dein Kapitel, wie viel Miete bis zur nächsten Rate fehlt und deine Tagesaufgabe. Antippen = Miete zahlen. Jeden Tag gibt’s ein neues Kapitel.',r:()=>elRect(['stPill'])})}catch(e){}
// ---------- Kriminelle Jobs haben Folgen: Razzia ----------
{const _dj=doJob;doJob=function(j){const p0=S.h.police,c0=S.h.caught;const r=_dj.apply(this,arguments);try{if(S.sto&&!S.sto.end&&j.risk&&S.h.caught===c0){const f=S.sto.f;f.heat=(f.heat||0)+(j.k==='kabel'?3:j.k==='rad'?2:1)}}catch(e){}return r}}
EVENTS.unshift({id:'stRazzia',prio:1,c:()=>!!(S.sto&&!S.sto.end&&(S.sto.f.heat||0)>=5&&S.money>=20),run:()=>{const f=S.sto.f;f.heat=0;const m=Math.floor(S.money*.5);
 stV('police','RAZZIA! Im Viertel verschwinden Kupferkabel und Fahrräder, und alle Spuren führen zu Ihrer stinkenden Bude. Das Bargeld beschlagnahmen wir als Beweismittel.',[
  stO('Das ist alles ehrlich verdient!',()=>{S.money-=m;stR('landlord',-1);stL('Razzia: '+eur(m)+' beschlagnahmt');return{say:'Ehrlich verdient? Mit Kupferresten unter den Fingernägeln? '+eur(m)+' sind weg. Und Ihr Vermieter hat zugeguckt.',pose:1}}),
  stO('Nehmt das Geld, aber nicht das Bier!',()=>{S.money-=m;stR('landlord',-1);stL('Razzia: '+eur(m)+' beschlagnahmt');return{say:'Das Bier dürfen Sie behalten. Als Beweis, dass Sie eh nix mehr hinkriegen. '+eur(m)+' sind beschlagnahmt.',pose:0}}),
  stP('police','Angriff auf Beamte bei einer Razzia! Das Geld ist weg UND Sie haben eine Anzeige!',()=>{S.money-=m;S.h.police+=3;stR('landlord',-2)})],1)}});
// Wrapper auch global setzen, damit ältere Programmteile sie benutzen
try{window.startTut=startTut;window.mainMenu=mainMenu;window.pauseMenu=pauseMenu;window.doJob=doJob;window.kneipeGo=kneipeGo;window.newsCheck=newsCheck}catch(e){}

// ---------- Bestehende Spieler: Umstieg auf die Story mit Bonus (und Fuggi-Scam) ----------
function stNewPlayer(){return (S.day||1)<=1&&(S.lvl||1)<=1&&(S.st.beers||0)<5}
function stGate(){if(S.storyAsk)return;if(stNewPlayer()){S.sto=stFresh();S.sto.np=1;save();return}
 if(typeof tutDone==='function'&&!tutDone())return;if(!stIsIdle())return;S.storyAsk='gezeigt';save();stOffer()}
function stOffer(){openModal(`<img src="sprites/end_gerettet.webp?v=${APPVER}" alt="" style="width:100%;border-radius:12px;display:block;margin:0 0 8px">
 <h2 style="text-align:center">🎄 Neu: Story-Modus!</h2>
 <p style="text-align:center"><b>„30 Tage bis zum Rauswurf“</b></p>
 <p>Dein Vermieter will 1.500 € Mietschulden, und du hast 30 Tage. Jeden Tag ein neues Kapitel, Entscheidungen mit Folgen und 8 verschiedene Enden.</p>
 <p>Als Dankeschön für deine Treue gibt’s einen <b>fetten Startbonus</b>: 1.000 €, 24 Bier, 2 Sixpacks Couchpotato und 40 Kippen.</p>
 <p style="font-size:13px;color:var(--dim)">Achtung: Dafür startest du ein neues Spiel, dein bisheriger Spielstand wird ersetzt. Name, Mann/Frau und alles, was du gekauft hast (Möbel, Deko, Tattoos, Haustiere), bleiben. Du kannst die Story auch später über das Pause-Menü starten.</p>
 <div class="list"><button class="btn pri" data-go>Neues Spiel mit Story starten</button><button class="btn" data-x>Mit meinem alten Spielstand weiterspielen</button></div>`,
 ()=>bindAll({'[data-go]':()=>confirmBox('Wirklich neu starten? Level und Geld sind dann weg. Deine gekauften Sachen bleiben.',stUmstieg,stOffer),'[data-x]':()=>{S.storyAsk='nein';save();closeModal()}}))}
function stUmstieg(){try{localStorage.setItem(SAVE+'_alt',JSON.stringify(S))}catch(e){}
 const sx=S.sex,keep={};for(const k of ['furn','bude','tat','pets','petfood','lampType','lampOn'])if(S[k]!==undefined)keep[k]=JSON.parse(JSON.stringify(S[k]));S=fresh();S.sex=sx;Object.assign(S,keep);if(S.pets)for(const k in S.pets)if(S.pets[k])S.pets[k].fed=1;S.started=true;S.storyAsk='ja';S.sto=stFresh();S.sto.bonus=1;S.sto.itemsBack=1;
 S.money+=1000;S.beer+=24;S.bp=(S.bp||0)+12;S.dsel='b';S.cigs+=40;stat('story-umstieg');
 try{layout()}catch(e){}save();closeModal()}
function stBonusIntro(){snd('cash');toast('🎁 Weihnachtsbonus: 1.000 €, 24 Bier, 2 Sixpacks und 40 Kippen!','Danke für deine Treue, du Suffkopf',4500);
 setTimeout(()=>{if(!S.sto)return;S.sto.bonus=2;stScamMatch()},5200)}
function stScamMatch(){const w=isW(),n=w?'Dr. Brad':'Angelique',a=w?41:23,img='sprites/'+(w?'fug_brad':'fug_angelique')+'.webp?v='+APPVER;snd('lvl');vib([40,40,80]);
 openModal(`<div style="text-align:center"><div style="font:400 30px 'Lilita One',sans-serif;color:#ff5a6e;margin:4px 0">🔥 Fuggi</div><div style="font:400 34px 'Lilita One',sans-serif;color:#ff5a6e;margin:2px 0 8px">It’s a Match!</div><img src="${img}" alt="" style="width:170px;height:255px;object-fit:cover;border-radius:16px;box-shadow:0 0 0 3px #ff5a6e,0 6px 18px #000a"><p><b>${n}, ${a}</b>${w?' · US-Army-Chirurg':' · 2 km entfernt'}</p><p>${w?'Ein echter Doktor hat dich gelikt. Dich! Mit deinem Profilbild!':'So eine Frau hat dich gelikt. Dich! Mit deinem Profilbild!'}</p></div><div class="list"><button class="btn pri" data-tm>Nachricht lesen</button></div>`,()=>bindAll({'[data-tm]':()=>stScamChat(n,a,img)}))}
function stScamChat(n,a,img){const w=isW();
 const L=w?[['you','Hello my queen 🌹 Dein Lächeln ist wie die Sonne über Syrien.'],['me','Häh? Kannst du auch normal reden? Aber dein Hund ist süß 🐶'],['you','Sorry, mein Deutsch ist von Google 😅 Ich bin Arzt bei der Army. Ich rette Leben. Und Welpen.'],['you','Ich will dich heiraten. Ich habe 2 Kilo Gold für uns. Aber der Zoll will 950 € 😢'],['you','Bitte, meine Königin. Nur einmal. Dann bin ich in 3 Tagen bei dir und wir kaufen ein Haus mit Pool 🏡'],['me','Ich hab grad eh 1.000 € Weihnachtsbonus gekriegt … Okay, überwiesen! 💸❤️'],['pay'],['you','Nicht traurig sein, das wird schon wieder, Schnuckelchen 😘']]
  :[['you','Hey Süßer 😘 Hab dein Profil gesehen und konnte nicht anders. Du hast so ehrliche Augen.'],['me','Ähm … ich? Echt jetzt? 🍺'],['you','Ich steh total auf Männer, die wissen, was sie wollen. Und auf Bierbäuche 💕'],['you','Ich will dich SO gern treffen. Aber ich häng grad am Flughafen in Lagos fest 😢'],['you','Mein Ticket kostet 950 €. Du bist doch ein Ehrenmann, oder? Ich zahl’s dir doppelt zurück. Mit Küssen 😘'],['me','Ich hab grad eh 1.000 € Weihnachtsbonus gekriegt … Okay, überwiesen! 💸❤️'],['pay'],['you','Nicht traurig sein, das wird schon wieder, Schnuckelchen 😘']];
 const bub=(who,t)=>who==='me'?`<div style="margin:6px 0 6px 40px;padding:8px 12px;border-radius:14px 14px 2px 14px;background:#ff5a6e;color:#fff;text-align:left;animation:knBub .25s ease-out">${esc(t)}</div>`:who==='sys'?`<div style="margin:8px 0;text-align:center;font-size:12px;color:var(--dim);animation:knBub .25s ease-out">${esc(t)}</div>`:`<div style="margin:6px 40px 6px 0;padding:8px 12px;border-radius:14px 14px 14px 2px;background:#3a2e27;color:#f4e9dc;text-align:left;animation:knBub .25s ease-out">${esc(t)}</div>`;
 openModal(`<div style="display:flex;align-items:center;gap:10px"><img src="${img}" alt="" style="width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:top"><div><b>${esc(n)}, ${a}</b><div style="font-size:12px;color:var(--dim)" id="stTyp">online</div></div></div><div id="stChat" style="margin-top:8px"></div><div class="list" id="stChatBtn" style="display:none"><button class="btn pri" data-sx>Moment mal …?!</button></div>`);
 const box=document.getElementById('stChat'),typ=document.getElementById('stTyp');let k=0;
 const step=()=>{if(!document.getElementById('stChat'))return;if(k>=L.length){const lost=S.sto?S.sto.scamLost||0:0;box.insertAdjacentHTML('beforeend',bub('sys','🚫 '+n+' hat dich blockiert. Profil gelöscht.'));snd('fail');typ.textContent='nicht mehr verfügbar';document.getElementById('stChatBtn').style.display='';
   M.querySelector('[data-sx]').onclick=()=>{closeModal();if(S.sto)S.sto.bonus=3;save();toast('Von deinen 1.000 € Weihnachtsbonus sind noch '+eur(S.money)+' übrig.','Frohe Weihnachten, du Opfer',4500)};M.scrollTop=M.scrollHeight;return}
  const l=L[k++];
  if(l[0]==='pay'){const lost=Math.min(950,Math.max(0,S.money));S.money-=lost;if(S.sto){S.sto.scamLost=lost;stL('Weihnachtsbonus an Fuggi-Betrüger'+(w?'':'in')+' verloren ('+eur(lost)+')')}save();snd('cash');box.insertAdjacentHTML('beforeend',bub('sys','💸 '+eur(lost)+' an '+n+' überwiesen'));M.scrollTop=M.scrollHeight;return setTimeout(step,1400)}
  if(l[0]==='you'){typ.textContent='schreibt …';setTimeout(()=>{if(!document.getElementById('stChat'))return;typ.textContent='online';box.insertAdjacentHTML('beforeend',bub('you',l[1]));snd('pop');vib(30);M.scrollTop=M.scrollHeight;setTimeout(step,1300)},1100+l[1].length*12)}
  else{box.insertAdjacentHTML('beforeend',bub('me',l[1]));snd('pop');M.scrollTop=M.scrollHeight;setTimeout(step,1200)}};
 setTimeout(step,500)}

// ---------- Horoskop und Medaillen mit eigenen Bildern ----------
const HORO_MOOD={geld:2,bier:2,kippen:1,xp:2,pech:1,glueck:2,nix:3,liebe:2};
function zodIc(i,h){return'<img src="sprites/zod_'+i+'.webp?v='+APPVER+'" alt="" style="height:'+(h||1.6)+'em;width:auto;vertical-align:middle;margin:-.2em .15em 0 0">'}
function kotzImg(p){return'<img src="sprites/kotz_'+p+'.webp?v='+APPVER+'" alt="" style="display:block;height:170px;width:auto;margin:0 auto 4px">'}
horoMenu=function(){if(S.sign==null){openModal(`${kotzImg(0)}<h2 style="text-align:center">🔮 Madame Kotzowa</h2><p>„Sag mir dein Sternzeichen, Schätzchen. Ich sehe sowieso nur Elend, aber ich muss es wissen.“</p><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">${SIGNS.map((n,i)=>`<button class="btn" data-sg="${i}" style="padding:6px 2px;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:2px"><img src="sprites/zod_${i}.webp?v=${APPVER}" alt="" style="height:44px;width:44px">${n}</button>`).join('')}</div><button class="btn close" data-x>Später</button>`,()=>bindAll({'[data-sg]':el=>{S.sign=+el.dataset.sg;snd('pop');horoApply();horoMenu()},'[data-x]':closeModal}));return}
 const h=horoToday();if(!h.applied)horoApply();const mood=HORO_MOOD[h.k]!=null?HORO_MOOD[h.k]:0;
 openModal(`${kotzImg(mood)}<h2 style="text-align:center">${zodIc(S.sign,1.5)}${SIGNS[S.sign]} – Tag ${S.day}</h2><p style="font-size:13px;color:var(--dim);margin-top:-6px;text-align:center">Madame Kotzowa sagt, du ${SIGN_INSULT[S.sign]}:</p><p style="font-size:17px;line-height:1.4">„${esc(h.t)}“</p>${h.fx?`<p style="color:#f2c14e;font-weight:800">Heute: ${esc(h.fx)}</p>`:''}<p style="font-size:12px;color:var(--dim)">Morgen gibt’s ein neues Horoskop. Die Sterne kennen kein Erbarmen.</p><div class="list"><button class="btn" data-ch>Sternzeichen ändern</button><button class="btn pri close" data-x>Danke, Madame</button></div>`,
  ()=>bindAll({'[data-ch]':()=>{S.sign=null;horoMenu()},'[data-x]':closeModal}))};
try{window.horoMenu=horoMenu}catch(e){}
{const _dc2=drawTVContent;drawTVContent=function(s,t){_dc2.apply(this,arguments);try{if(S.ch!==HORO_CH||tvState.zapFx>S.tot||tvState.film||(tvState.adUntil||0)>S.tot)return;const im=SP.tv_astro;if(!im||!im.naturalWidth)return;
 cx.save();cx.beginPath();cx.rect(s.x,s.y,s.w,s.h);cx.clip();const f=Math.max(s.w/im.naturalWidth,s.h/im.naturalHeight),w=im.naturalWidth*f,hh=im.naturalHeight*f;cx.drawImage(im,s.x+(s.w-w)/2,s.y+(s.h-hh)/2,w,hh);
 const a=.55+.45*Math.sin(t*3);cx.globalAlpha=a;cx.fillStyle='rgba(20,0,40,.75)';const bh=s.h*.17;cx.fillRect(s.x,s.y+s.h*.06,s.w,bh);cx.globalAlpha=1;cx.fillStyle='#ffe14d';cx.font='900 '+Math.round(bh*.55)+'px Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('Antippen für dein Horoskop!',s.x+s.w/2,s.y+s.h*.06+bh/2);cx.restore()}catch(e){}};try{window.drawTVContent=drawTVContent}catch(e){}}
// Medaillen: Bilder statt gemalter Kreise, gut sichtbar über dem Fernseher
{const _ms=medalsShown;window.__medOn=0;medalsShown=function(){return window.__medOn?_ms.apply(this,arguments):[]};try{window.medalsShown=medalsShown}catch(e){}
 const _dw3=drawWallpaper;drawWallpaper=function(){const r=_dw3.apply(this,arguments);try{window.__medOn=1;const ms=medalsShown();window.__medOn=0;if(ms.length){const box=mmR([300,-10,640,170]);const t=performance.now()/1000;const n=ms.length;
  const nx=box.x+box.w/2,ny=box.y+3;const hh=box.h*.7;const sp=box.w/n;
  ms.forEach((m,i)=>{const im=SP['med_'+m.k];if(!im||!im.naturalWidth)return;const w=hh*im.naturalWidth/im.naturalHeight;const x=box.x+sp*(i+.5),y=box.y+10+Math.abs(i-(n-1)/2)*4;
   cx.strokeStyle='rgba(60,40,20,.85)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(nx,ny);cx.lineTo(x,y+2);cx.stroke();
   cx.save();cx.translate(x,y);cx.rotate(Math.sin(t*1.3+i*1.7)*.06);cx.shadowColor='rgba(0,0,0,.35)';cx.shadowBlur=4;cx.shadowOffsetY=2;cx.drawImage(im,-w/2,0,w,hh);cx.restore()});
  cx.fillStyle='#555';cx.beginPath();cx.arc(nx,ny,3,0,7);cx.fill();hit('medals',box)}}catch(e){window.__medOn=0}return r};try{window.drawWallpaper=drawWallpaper}catch(e){}}
// ===== STORY-ENDE