/* ===== Alle Zahlen, Figuren und Texte. Hier drehen, der Rest rechnet mit. ===== */
const REGEL={start:4,durch:4,nach:2,bier:3,kotz:21,lohn:4,bosslohn:6,bons:3,siegbons:40,snack:2,deckel:3,zinken:5,stufe:.3};

/* Kombination: Name, Punkte, Multi, Erklärung */
const KOMBI={nix:['Griff ins Klo',5,1,'nichts'],paar:['Pärchen',10,2,'2 gleiche'],zwei:['Doppeldate',20,2,'2 Paare'],drei:['Flotter Dreier',30,3,'3 gleiche'],klein:['Heimweg',30,3,'4 in Reihe'],voll:['Volle Hütte',40,4,'3 + 2 gleiche'],gross:['Schlangenlinie',40,5,'5 in Reihe'],vier:['Vier Halbe',60,7,'4 gleiche'],fuenf:['Lokalrunde',100,10,'5 gleiche']};

/* n Name, p Preis, t Wirkung, s Spruch, z Ziel zum Freischalten (fehlt = von Anfang an da), mal = gehört nach rechts */
const GAESTE={
 uwe:{n:'Uwe',p:4,t:'+15 Punkte je Bier, das du an diesem Tisch gesoffen hast.',s:'Die Pulle nehm ich, ja? Is noch Spucke drin, macht nix.'},
 kevin:{n:'Kevin',p:5,t:'+8 Multi. Klaut dir aber nach jedem Tisch 1 €.',s:'Bruder, leih mir mal … hab’s schon.'},
 kowalski:{n:'Kowalski',p:4,t:'Jedes Pärchen in deinen Würfeln: +4 Multi.',s:'Zu zweit flutscht alles besser, Schätzchen.'},
 mandy:{n:'Mandy',p:7,t:'Du darfst pro Durchgang 1× öfter nachwerfen.',s:'Bei mir darfst du öfter. Kannst du ja sonst nirgends.'},
 horst:{n:'Horst',p:4,t:'Jede 1 zählt 11 Punkte statt 1.',s:'Klein, aber oho. Unterm Bademantel auch.'},
 erwin:{n:'Erwin',p:7,mal:1,t:'Letzter Durchgang am Tisch: Multi ×3.',s:'Alles auf Rot, du Memme!'},
 klaus:{n:'Klaus',p:6,t:'+2 Multi für jeden Tisch, den ihr zusammen gewonnen habt.',s:'Ich komm langsam, aber gewaltig.'},
 ralle:{n:'Ralle',p:5,mal:1,t:'Heimweg und Schlangenlinie: Multi ×3.',s:'Geradeaus kann jeder Depp.'},
 rudi:{n:'Bier-Rudi',p:6,t:'Bier bringt doppelten Multi, haut aber mit 0,4 ‰ rein.',s:'Ich hab den Stoff, du hast den Durst.',z:['bier','Sauf insgesamt 25 Bier',25]},
 pizza:{n:'Pizzabote',p:4,t:'Nach jedem Tisch −0,6 ‰. Fett saugt auf.',s:'Extra Wurst? Hast du doch schon im Gesicht.',z:['stunde','Überleb den Frühschoppen',2]},
 mutti:{n:'Mutti',p:8,t:'Rettet dich einmal mit 2 Extra-Durchgängen. Danach geht sie heim.',s:'Kind, du stinkst. Komm, Mutti regelt das.',z:['nieder','Verlier 3 Abende',3]},
 jessica:{n:'Jessica',p:7,mal:1,t:'Deine Ex: Multi ×2, braucht aber 2 Plätze.',s:'Ich brauch Platz. Und dein Geld.',z:['stunde','Überleb den Feierabend',3]},
 toni:{n:'Toni',p:6,mal:1,t:'Kassierst du ohne Nachwerfen: Multi ×3.',s:'Einmal richtig stechen, dann sitzt’s.',z:['ohne','Kassier 10× ohne Nachwerfen',10]},
 kobold:{n:'Kobold',p:9,mal:1,t:'Kopiert die Punkte-Wirkung des Gasts links neben ihm.',s:'Hihi. Ich wohn in deiner Unterwäsche.',z:['lokal','Wirf 2 Lokalrunden (5 gleiche)',2]},
 taube:{n:'Taube',p:5,t:'Kippt ein Würfel um: +25 Multi in diesem Durchgang.',s:'Gurr. (Sie hat dir ins Bier geschissen.)',z:['kipp','Lass 10 Würfel umkippen',10]}};

/* b = Bossregel */
const STUNDEN=[
 {n:'Frühschoppen',u:'11 Uhr',f:'#ffd98a22',z:[500,1000,1800],g:[
  {b:'brandt',n:'Herr Brandt',s:['RUHE! Und würfeln Sie gefälligst leiser, Sie Subjekt!','Ich schreib alles auf. Auch Ihren Mundgeruch.']},
  {b:'oma',n:'Rollator-Erna',s:['Ich hab schon Männer unter den Tisch gesoffen, da warst du noch Flüssigkeit.','Beeil dich, Bub, ich leb nicht ewig.']},
  {b:'vermieter',n:'Der Vermieter',boss:'verm',r:'Pärchen und Doppeldate zählen nichts.',s:['Pärchen? In MEINEM Haus? Nicht ohne Mietvertrag!','Du bist mit allem im Rückstand, auch im Kopf.']}]},
 {n:'Feierabend',u:'17 Uhr',f:'#ff9a3c22',z:[2600,3600,5200],g:[
  {b:'dennis',n:'Dennis',s:['Was guckst du? Würfel oder Fresse, such’s dir aus.','Ich hab Oberarme, da passt dein IQ dreimal rein. Also gar nicht.']},
  {b:'grill',n:'Grill-Günther',s:['Meine Würste sind größer als dein Selbstwertgefühl.','Schön langsam wenden, du Anfänger.']},
  {b:'polizei',n:'Der Polizist',boss:'poli',r:'Über 0,9 ‰ wird dein Multi halbiert.',s:['Einmal blasen, bitte. In das RÖHRCHEN, Sie Ferkel.','Haben Sie getrunken? Dumme Frage, ich steh ja im Dunst.']}]},
 {n:'Stammtisch',u:'20 Uhr',f:'#ff5a3c22',z:[6500,8500,11000],g:[
  {b:'sandra',n:'Sandra',s:['Ich leg dich flach, und zwar anders, als du hoffst.','Na, Schlappschwanz, zittert die Hand?']},
  {b:'biker',n:'Biker-Bernd',s:['Die Rose ist für dich. Zum Draufbeißen.','Ich hatte schon mehr zwischen den Beinen als du PS.']},
  {b:'jobcenter',n:'Frau vom Jobcenter',boss:'jobc',r:'Du hast einen Durchgang weniger.',s:['Ich kürze Ihnen was. Viel ist da ja nicht.','Würfeln ist keine Eigenbemühung, Sie Leistungsverweigerer.']}]},
 {n:'Geisterstunde',u:'0 Uhr',f:'#5a3cff2e',z:[13500,17000,21000],g:[
  {b:'nikolaus',n:'Der Nikolaus',s:['Hohoho, du warst dieses Jahr eine Riesensau.','Willst du mal in meinen Sack greifen? Da ist Leergut drin.']},
  {b:'kotz',n:'Wahrsagerin Kotzmina',s:['Ich sehe … ich sehe … einen Versager. Ach nee, das ist dein Spiegelbild.','Die Kugel sagt: Du gehst heute allein ins Bett.']},
  {b:'gericht',n:'Gerichtsvollzieher',boss:'geri',r:'Pfändet an diesem Tisch einen deiner Gäste.',s:['Der da gehört jetzt dem Staat.','Bei Ihnen gibt es sonst ja nur Schimmel zu holen.']}]},
 {n:'Letzte Runde',u:'4 Uhr',f:'#ff2a5a30',z:[25000,30000,37000],g:[
  {b:'influ',n:'Influencer Justin',s:['Sag mal was Peinliches in die Kamera. Ach, du atmest ja schon.','Werbung: Dieser Verlierer wird präsentiert von Couchpotato.']},
  {b:'ronny',n:'Ronny',s:['Deine Ex lässt grüßen. Aus meinem Bett.','Ich mach dich nass, Alter. Und nein, nicht so.']},
  {b:'moni',n:'Wirtin Moni',boss:'moni',r:'Jede Kombination zählt nur einmal.',s:['LETZTE RUNDE! Zahlen, knutschen oder verpissen!','Doppelt gibt’s bei mir nur den Korn.']}]}];

const ZINKEN={gerade:{n:'Gerader Bernd',t:'Zeigt nur 2, 4 oder 6.',a:[2,4,6],c:'#7fc4d8'},hoch:{n:'Hochstapler',t:'Zeigt nur 4, 5 oder 6.',a:[4,5,6],c:'#e88b7c'},gold:{n:'Goldzahn',t:'Bringt 1 €, wenn er beim Kassieren eine 6 zeigt.',a:[1,2,3,4,5,6],c:'#f0c94a'},kleb:{n:'Klebriger',t:'Kippt nie um. Frag nicht, warum er klebt.',a:[1,2,3,4,5,6],c:'#b9a3d6'}};

const WOHNUNGEN=[
 {n:'Deine Bude',w:'ich',p:0,t:'Hier fing der Abstieg an.'},
 {n:'Kowalskis Bude',w:'kowalski',p:10,t:'Start mit 3 € mehr.'},
 {n:'Mandys Zimmer',w:'mandy',p:20,t:'3 Gäste an der Theke statt 2.'},
 {n:'Hausmeister',w:'hausmeister',p:35,t:'5 Durchgänge beim Boss.'},
 {n:'Klaus und Ralle',w:'klaus',p:55,t:'Ein Gast kommt gleich mit.'},
 {n:'Tonis Dachbude',w:'toni',p:80,t:'Platz für 6 Stammgäste.'},
 {n:'Uwes Keller',w:'uwe',p:110,t:'1 € mehr pro Tisch.'},
 {n:'Bei Herrn Brandt',w:'brandt',p:150,t:'Würfel kippen seltener um.'},
 {n:'Muttis Gästezimmer',w:'mutti',p:200,t:'Döner ist gratis.'},
 {n:'Horsts Penthouse',w:'horst',p:260,t:'Start mit einem gezinkten Würfel.'}];

/* Ereignis zwischen den Stunden: zwei Antworten, jede gibt einen Text zurück und ändert den Abend */
const EREIGNISSE=[
 {w:'kevin',t:'Bruder, hinterm Netto liegt ein Kabel. Kupfer. Quasi herrenlos. Bist dabei?',a:[
  ['Kabel klauen',e=>Math.random()<.55?(e.geld+=9,'Keiner hat was gesehen. +9 €, du Verbrecher.'):(e.geld=Math.max(0,e.geld-4),'Es war Strom drauf. Kevin raucht noch. −4 € für den Taxifahrer.')],
  ['Verpiss dich',e=>'Kevin zieht allein los. Man hört eine Sirene.']]},
 {w:'kowalski',t:'Schätzchen, bei mir tropft das Rohr. Kommst du kurz hoch und guckst mal drunter?',a:[
  ['Rohr verlegen',e=>(e.geld+=6,e.p=Math.min(20,e.p+6),'Es war wirklich das Rohr. Dazu drei Eierlikör: +6 €, +0,6 ‰.')],
  ['Hab Rücken',e=>(e.p=Math.max(0,e.p-3),'Du bleibst an der frischen Luft. −0,3 ‰, und sie redet im Treppenhaus über dich.')]]},
 {w:'rudi',t:'Selbstgebrannter. Mein Schwager ist davon blind, aber glücklich. Auch einen?',a:[
  ['Runter damit',e=>{e.p=Math.min(20,e.p+6);const k=['drei','vier','voll','klein'][Math.floor(Math.random()*4)];e.dk[k]=(e.dk[k]||0)+2;return'+0,6 ‰. Du siehst doppelt: '+KOMBI[k][0]+' ist heute zwei Stufen besser.'}],
  ['Ich häng am Augenlicht',e=>'Feigling. Rudi trinkt beide und singt.']]},
 {w:'uwe',t:'Ich hab ein Los gefunden. In einem Mülleimer. Für 3 € gehört’s dir, der Fleck ist von mir.',a:[
  ['Los kaufen, 3 €',e=>e.geld<3?'Du hast nicht mal 3 €. Uwe hat Mitleid. UWE.':(e.geld-=3,Math.random()<.35?(e.geld+=14,'GEWONNEN! 14 € auf die Kralle. Uwe weint.'):'Niete. Und der Fleck war noch feucht.')],
  ['Fass ich nicht an',e=>'Vernünftig. Ekelhaft, aber vernünftig.']]},
 {w:'pizza',t:'Einmal Salami extra fettig, keiner hat bezahlt. 2 €, und sie gehört dir.',a:[
  ['Reinziehen, 2 €',e=>e.geld<2?'Ohne Geld nur mal riechen. Trauriger Moment.':(e.geld-=2,e.p=Math.max(0,e.p-9),'Das Fett saugt alles auf. −0,9 ‰.')],
  ['Kein Hunger',e=>'Eine Taube holt sich das Ding. Mit Karton.']]},
 {w:'kobold',t:'Hihi. Gib mir 5 €, dann zaubere ich dir einen Würfel. Gib mir nix, dann klau ich dir was.',a:[
  ['5 € geben',e=>{if(e.geld<5)return'Du bist ärmer als ein Kobold. Er geht beleidigt.';e.geld-=5;const z=['gerade','hoch','gold'][Math.floor(Math.random()*3)];const i=e.wt.findIndex(x=>!x);if(i>=0)e.wt[i]=z;return'Plopp! Ein gezinkter Würfel: '+ZINKEN[z].n+'. '+ZINKEN[z].t}],
  ['Tritt in den Arsch',e=>Math.random()<.5?(e.geld=Math.max(0,e.geld-3),'Er war schneller. −3 € und ein Schuh.'):(e.geld+=4,'Volltreffer. Ihm fallen 4 € aus der Hose.')]]},
 {w:'jessica',t:'Na, Versager? Ich hab noch deinen Pulli. Und dein Sparbuch. Kriegst du beides nicht.',a:[
  ['Heulen',e=>(e.geld+=3,'Die halbe Kneipe hat Mitleid und wirft Kleingeld. +3 €.')],
  ['Frustsaufen',e=>{e.p=Math.min(20,e.p+3);e.dk.paar=(e.dk.paar||0)+2;return'+0,3 ‰. Pärchen kannst du nicht mehr sehen, aber sie sind heute zwei Stufen besser.'}]]}];

const VERLOREN=['Ausgezählt, du Pfeife. Der Hocker hatte mehr Talent.','So peinlich, dass selbst Uwe weggeschaut hat.','Rausgeflogen. Mit dem Gesicht zuerst.','Du verlierst so oft, die Kneipe will dich absetzen.','Sogar der Spielautomat lacht. Und der ist kaputt.'];
const WUETEND=['Du dreckiger Glückspilz!','Das war doch gezinkt, du Sau!','Halt die Fresse und trink!','Leck mich am Deckel!'];

/* ===== Tutorial mit Wirtin Moni =====
   t Text, z worauf gezeigt wird, k welcher Knopf gedrückt werden muss (fehlt = „Weiter“), i welcher davon, w fester Wurf, p Pose von Moni */
const TUTORIAL=[
 {p:2,t:'Na, Frischfleisch? Ich bin <b>Moni</b>, mir gehört der Laden. Ich zeig dir in einer Minute, wie man hier zockt.',los:'Zeig’s mir'},
 {p:0,z:'.hd',t:'Das ist dein <b>Ziel</b>: 300 Punkte an diesem Tisch. Schaffst du’s, geht’s zum nächsten. Wenn nicht, fliegst du raus.'},
 {p:0,z:'[data-a="wurf"]',k:'wurf',w:[4,2,4,6,1],t:'Pack die Würfel und <b>schüttel ordentlich</b>. Kannst du ja sonst auch.'},
 {p:0,z:'.ds',t:'Zwei Vierer! <b>Gelb</b> behältst du, weil’s zusammenpasst. <b>Weiß</b> darfst du neu werfen. Je mehr gleiche, desto besser.'},
 {p:0,z:'[data-a="nach"]',k:'nach',w:[4,3,4,4,1],t:'Drück <b>Nachwerfen</b>. Das geht zweimal.'},
 {p:2,z:'[data-a="nach"]',k:'nach',w:[4,4,4,4,2],t:'Drei Vierer, ein flotter Dreier! Da geht noch mehr. <b>Nochmal!</b>'},
 {p:2,z:'.sc',t:'Vier gleiche, du Glücksschwein! Gerechnet wird <b>links mal rechts</b>: Punkte mal Multi. Bessere Würfel machen beide Zahlen größer.'},
 {p:0,z:'[data-a="wert"]',k:'wert',t:'Jetzt <b>Kassieren</b>, dann gehören die Punkte dir.'},
 {p:2,z:'[data-a="gkauf"][data-i="kevin"]',k:'gkauf',i:'kevin',t:'Ziel geschafft! Vom Gewinn holst du dir <b>Stammgäste</b>. Die helfen dir den ganzen Abend. Nimm Kevin, der ist billig.'},
 {p:0,z:'.gs',t:'Da sitzt er. Kevin gibt bei jedem Kassieren <b>+8 Multi</b>, klaut dir aber 1 € pro Tisch. Tipp Gäste an, wenn du wissen willst, was sie können.'},
 {p:0,z:'[data-a="weiter"]',k:'weiter',t:'Genug gequatscht. <b>Ab an den nächsten Tisch!</b>'},
 {p:2,z:'[data-a="bier"]',k:'bier',t:'Jetzt das Wichtigste: <b>Bier</b>. Jedes Bier macht deinen Multi größer. Runter damit!'},
 {p:3,z:'.hd',t:'Oben rechts steht dein Pegel. Ab <b>0,9 ‰</b> kippen dir Würfel um. Bei <b>2,1 ‰</b> kotzt du, und der Durchgang ist futsch.'},
 {p:0,z:'[data-a="wurf"]',k:'wurf',w:[5,2,5,3,5],t:'So, angeschickert und mit Kevin. <b>Würfeln!</b>'},
 {p:0,z:'.ds',t:'Drei Fünfer. Du kannst Würfel auch <b>selbst antippen</b>, wenn du was anderes behalten willst. Zum Beispiel für eine Reihe wie 2-3-4-5.'},
 {p:0,z:'[data-a="wert"]',k:'wert',t:'Du musst nicht alles nachwerfen. Kassier jetzt und guck, was <b>Bier und Kevin</b> draus machen.'},
 {p:2,z:'.cb',t:'600 Punkte aus drei Fünfern! Ohne Bier und Kevin wären’s 150. Pro Tisch hast du <b>4 Durchgänge</b>, hier steht, wie viele noch bleiben.'},
 {p:3,t:'Drei Tische sind eine Stunde, der dritte ist immer ein <b>Boss</b>. Fliegst du raus, gibt’s trotzdem <b>Pfandbons</b>. Damit kaufst du dir Wohnungen, die dir dauerhaft helfen.<br><br>Den Rest schaffst du allein, du Held.',los:'Los geht’s'}];
/* Einmalige Hinweise, wenn etwas zum ersten Mal vorkommt */
const TIPPS={
 boss:{p:1,z:'.rg',t:'Achtung, dein erster <b>Boss</b>! Jeder hat eine fiese Regel, die steht im roten Kasten. Hier zählen Paare nichts, du brauchst drei gleiche oder eine Reihe.'},
 kipp:{p:3,z:'.hd',t:'Du hast <b>0,9 ‰</b>. Ab jetzt kippt dir beim Kassieren manchmal ein Würfel um. An der Theke gibt’s was zu fressen, das saugt auf.'},
 zink:{p:0,z:'[data-a="zkauf"]',t:'Neu an der Theke: <b>Gezinkte Würfel</b> ersetzen einen normalen. <b>Bierdeckel</b> machen eine Kombination stärker. Beides gilt nur heute Abend.'},
 haus:{p:2,z:'.fl:nth-child(2)',t:'Das ist dein <b>Block</b>. Mit Pfandbons kaufst du Wohnungen. Jede hilft dir ab dann an jedem Abend. Fang mit der billigsten an.'}};
