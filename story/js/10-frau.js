// ================= FRAUEN-MODUS =================
// S.sex: 'w' = Frau, sonst Mann. Als Frau: Jessica -> Ronny (Ex), Frau Kowalski -> Horst (Nachbar), Heft -> Rüttel-Rudi, Frauenhände.
function isW(){try{return S&&S.sex==='w'}catch(e){return false}}
function sprKey(k){if(!isW()||!k)return k;return String(k).replace(/^jessica_/,'ronny_').replace(/^kowalski_/,'horst_')}
const RN_W=['Chantal Chipstüte','Jacqueline Jägermeister','Gabi Gammel','Uschi Unterhemd','Doris Dosenbier','Sabine Saufnase','Biggi Bierbauch','Moni Mundgeruch','Babsi Bratwurst','Heike Hackedicht','Petra Pfandflasche','Silke Sofaschnecke'];
// Ganze Sätze zuerst, dann einzelne Namen und Wörter. Ersetzt wird überall, wo Text angezeigt wird.
const FEM=[
 // Selbstgespräche
 ['Mir ist so langweilig… der Busen-Express guckt mich schon so an.','Mir ist so langweilig… Rudi guckt mich schon so an.'],
 ['Gisela ruft. Seite 34. Ich hör sie bis hierher.','Rudi ruft. Stufe 10. Ich hör ihn bis hierher brummen.'],
 ['Langeweile. Hose. Heft. Du weißt Bescheid.','Langeweile. Rudi. Batterien. Du weißt Bescheid.'],
 ['Wenn jetzt keiner klingelt, gönn ich mir das Heft.','Wenn jetzt keiner klingelt, gönn ich mir Rudi.'],
 ['Ohne Kippe zittern mir die Wichsgriffel.','Ohne Kippe zittern mir die Krallen.'],
 ['Achseln, Sack, fertig.','Achseln, Bikinizone, fertig.'],
 ['Wenn das die Gisela wüsste…','Wenn das der Rudi wüsste…'],
 // Rüttel-Rudi-Szene
 ['Mal gucken, was der Busen-Express diesen Monat so bringt…','So, Rudi. Nur wir zwei. Wie immer.'],
 ['So. Hose auf, Hirn aus.','Batterien aus der Fernbedienung geklaut. Zappen wird überbewertet.'],
 ['Seite 34… Gisela, 71, aus Castrop-Rauxel. Ohhh Gisela…','Stufe 1… Stufe 3… ohhh, Stufe 5…'],
 ['Uiii, die Doppelseite. Mit Ausklapper.','Uiii, Turbo-Modus. Wusste gar nicht, dass er den hat.'],
 ['Die Lesebrille… wo ist die Lesebrille… egal, Fantasie reicht.','Ich denk an Ronny… nee. Doch lieber an den Pizzaboten.'],
 ['Schneller, Gerhard, schneller!','STUFE ZEHN, RUDI! STUFE ZEHN!'],
 ['Es klingelt. Hose hoch, Heft unters Kissen, Puls auf 180. Fehlalarm, Kinderstreich.','Batterie leer. Mittendrin. Wie jeder Mann, den du je hattest.'],
 ['Kowalski klopft: „Ich hör doch, dass du da bist, Schätzchen!“ Alles erschlafft.','Horst klopft: „Ich hör doch was brummen! Brauchst du Hilfe, Puppächen?“ Stimmung im Keller.'],
 ['Hach… Gisela…','OHHH RUDI!'],
 ['Kowalski klopft an die Wand: „Gesundheit!“','Herr Brandt hämmert an die Wand: „Bohren nach 22 Uhr ist verboten!“'],
 ['Gekommen, gesehen, Taschentuch verbraucht.','Gekommen, gesehen, Batterien leer.'],
 ['Fertig. Die Taschentücher kleben am Tisch fest.','Fertig. Ein paar Pfützen auf dem Boden. Du redest dir ein, es war der Sekt.'],
 ['Seite 34 klebt jetzt an Seite 35. Für immer.','Die Nachbarn denken jetzt, du renovierst.'],
 ['Schon wieder? Dein Schwanz hat Urlaub beantragt.','Schon wieder? Rudi hat Urlaub beantragt.'],
 ['Gib ihm ’ne Pause, der ist wund gescheuert.','Gib ihm ’ne Pause, der Motor glüht noch.'],
 ['Der Kleine liegt noch im Koma. Lass ihn schlafen.','Rudi lädt noch. Also, die Batterien liegen auf der Heizung.'],
 ['Das Heft ist durch. Die Seiten kleben zu einem Ziegelstein zusammen. Ab in den Müll.','Rudi ist hin. Raucht, brummt nicht mehr. Ab in den Müll.'],
 ['Busen-Express Nr. 47 hat fertig. Würdevoll im Mülleimer bestattet.','Rüttel-Rudi hat fertig. Würdevoll im Mülleimer bestattet.'],
 ['Die Gisela erkennt man nicht mehr. Heft weggeworfen, neues gibt’s am Kiosk.','Rudi ist nur noch Klebeband. Weggeworfen, einen neuen gibt’s im Shop.'],
 ['Neues Heft im Shop kaufen','Neuen Rudi im Shop kaufen'],
 ['Du hast doch schon eins, du Sammler. Geld zurück.','Du hast doch schon einen, du Sammlerin. Geld zurück.'],
 // Ronny statt Jessica
 ['Mein Neuer hat mir gezeigt, wo die Klitoris ist. Du hast drei Jahre lang an meinem Knie gesucht.','Meine Neue kocht, putzt und meckert nicht, wenn ich Fußball gucke. Du hast nur gemeckert.'],
 ['Na, Schlappschwanz? Immer noch am Sofa festgewachsen? Mein Neuer kann’s übrigens dreimal am Abend.','Na, Sofakartoffel? Immer noch am Sofa festgewachsen? Meine Neue kann übrigens kochen. Du konntest nur Pizza auftauen.'],
 ['Na, Schlappschwanz? Immer noch am Sofa festgewachsen? Mein Neuer kann’s dreimal am Abend.','Na, Sofakartoffel? Immer noch am Sofa festgewachsen? Meine Neue kann übrigens kochen.'],
 ['Ich war zufällig in der Gegend. Mit meinem Neuen. Der hat Auto, Arbeit und einen, den man ohne Lupe findet.','Ich war zufällig in der Gegend. Mit meiner Neuen. Die hat Auto, Arbeit und keinen Damenbart.'],
 ['Hast du noch mein Glätteisen? Und Bier? Bier war ja das Einzige, was bei dir je steif war. Die Flasche.','Hast du noch meine Hantel? Und Bier? Bier war ja das Einzige, was du je mit mir geteilt hast.'],
 ['Ich hab meinen Freundinnen erzählt, wie klein er war. Die haben geweint vor Lachen.','Ich hab meinen Kumpels erzählt, wie du schnarchst. Die haben geweint vor Lachen.'],
 ['Ich nehm den alten Röhrenfernseher mit. Der war das Einzige hier mit Ausdauer. Tschüssi, Minipimmel!','Ich nehm den alten Röhrenfernseher mit. Der war das Einzige hier, das ich vermisse. Tschüssi, Sofawal!'],
 ['Sie säuft zwei von deinen Bieren, erzählt im Detail, was ihr Neuer im Bett draufhat, und wirft dir zum Abschied eine mitleidige Kusshand zu.','Er säuft zwei von deinen Bieren, erzählt im Detail, was seine Neue im Bett draufhat, und wirft dir zum Abschied eine mitleidige Kusshand zu.'],
 ['Sie macht ein Selfie mit dir im Hintergrund. Bildunterschrift: „Warum ich jetzt einen Richtigen hab“.','Er macht ein Selfie mit dir im Hintergrund. Bildunterschrift: „Warum ich jetzt eine Richtige hab“.'],
 ['Leck mich, du Sofakartoffel mit Minischwanz!','Leck mich, du Sofakartoffel mit Damenbart!'],
 ['Oh nein. Nicht du. Mein Neuer liegt neben mir.','Oh nein. Nicht du. Meine Neue liegt neben mir.'],
 ['Du lallst „Ich liebe dich, Kevin“. Sie legt auf.','Du lallst „Ich liebe dich, Kevin“. Er legt auf.'],
 ['Jessica stöckelt rein, rümpft die Nase und setzt sich ganz vorne auf die Kante.','Ronny schlurft rein, rümpft die Nase und setzt sich ganz vorne auf die Kante.'],
 ['Mein Neuer hat ’nen Thermomix.','Meine Neue hat ’nen Thermomix.'],
 ['Ich bin nur hier, weil mein Neuer beim Fußball ist.','Ich bin nur hier, weil meine Neue beim Yoga ist.'],
 ['Über ihren Neuen lästern','Über seine Neue lästern'],
 ['Sie zögert … dann lacht sie dir ins Gesicht. Aber sie bleibt noch.','Er zögert … dann lacht er dir ins Gesicht. Aber er bleibt noch.'],
 ['Sie kippt dir dein Bier über die Hose und geht.','Er kippt dir dein Bier über die Hose und geht.'],
 ['Und wer zum Teufel ist MANDY?!','Und wer zum Teufel ist DENNIS?!'],
 ['Mehr als du je wert warst, du Schlaffi.','Mehr als du je wert warst, du Sofaschnecke.'],
 ['Gutschein von Jessica','Gutschein von Ronny'],
 // Horst statt Frau Kowalski
 ['Na, Sofakönig? Ich hab heute die Strapse an. Also die Stützstrümpfe. Kommt aufs Gleiche, wenn das Licht aus ist.','Na, Sofakönigin? Ich hab heute den Seidenpyjama an. Also den Feinripp. Kommt aufs Gleiche, wenn das Licht aus ist.'],
 ['Ich hab Eierlikör, Gleitgel und keine Hemmungen mehr seit dem Mauerfall.','Ich hab Kräuterlikör, Massageöl und keine Hemmungen mehr seit dem Mauerfall.'],
 ['Mein Heinz ist seit 20 Jahren tot. Untenrum bin ich aber noch voll im Saft.','Meine Gerda ist seit 20 Jahren weg. Untenrum bin ich aber noch voll im Saft.'],
 ['Du siehst aus wie einer, der seit Jahren nur seine rechte Hand kennt. Ich hab zwei.','Du siehst aus wie eine, die seit Jahren nur ihren Rudi kennt. Ich hab Puls UND Batterien.'],
 ['Ich hab mir die Haare lila gemacht. Und woanders auch, willst du gucken?','Ich hab mir den Schnauzer gefärbt. Und woanders auch, willst du gucken?'],
 ['Lust auf Kaffee und Kuchen? Oder gleich auf Omas Sahneschnitte?','Lust auf Kaffee und Mettbrötchen? Oder gleich auf Horsts Bockwurst?'],
 ['Mach auf, Bärchen. Im Dunkeln sieht man meine Krampfadern nicht.','Mach auf, Puppächen. Im Dunkeln sieht man die Haare auf meinem Rücken nicht.'],
 ['Ich hab mir die Beine rasiert, Schätzchen. Also eins. Beim zweiten ist der Rasierer stumpf geworden.','Ich hab mir den Rücken rasiert, Puppächen. Also halb. Weiter bin ich nicht gekommen.'],
 ['Na, mein Hengst? Ich hab heute nichts drunter. Also, außer der Inkontinenzeinlage.','Na, mein Täubchen? Ich hab heute nichts drunter. Also, außer dem Bruchband.'],
 ['Schätzchen, mein Heinz hat immer gesagt, ich sei eine Wildkatze. Dann ist er gestorben. Zufall.','Puppächen, meine Gerda hat immer gesagt, ich sei ein Tier im Bett. Dann ist sie ausgezogen. Zufall.'],
 ['Genau wie mein dritter Mann. Mach auf!','Genau wie meine dritte Frau. Mach auf!'],
 ['Du undankbarer Fettsack! Ich hab dir drei Jahre Kuchen gebracht.','Du undankbare Sofaschnecke! Ich hab dir drei Jahre Mettbrötchen gebracht.'],
 ['du impotenter Sofaschimmel','du frigide Sofaschnecke'],
 ['Nicht mal Blumen, du geiziger Schlappschwanz?!','Nicht mal Blumen, du geizige Schnepfe?!'],
 ['Oh… Nelken von der Tanke. Na gut, du Schlawiner.','Oh… Nelken von der Tanke. Für MICH? Na gut, du Luder.'],
 ['Selber schuld, Oma','Selber schuld, Opa'],
 ['Verpiss dich, Oma','Verpiss dich, Opa'],
 ['DU KLEINER SCHWANZ WIRST DAS BEREUEN!','DU EINGEBILDETE ZICKE WIRST DAS BEREUEN!'],
 ['Komm rein, Schätzchen','Komm rein, Horst'],
 ['Eine Stunde, eine Flasche Eierlikör und ein ausgerenktes Becken später… Sie steckt dir Geld zu wie einem Stricher und verspricht Kuchen.','Eine Stunde, eine Flasche Kräuterlikör und ein Hexenschuss später… Er steckt dir Geld in den BH und verspricht Mettbrötchen.'],
 ['Pff, du Schlappschwanz. Bei mir hätte sogar deiner noch funktioniert.','Pff, du Zicke. Bei mir hätte sogar deine Frisur gehalten.'],
 ['Hast du mal ein Bierchen für eine alte Schlampe?','Hast du mal ein Bierchen für einen alten Bock?'],
 ['Morgen gibt’s Kuchen. Und vielleicht mehr, Hengst.','Morgen gibt’s Mettbrötchen. Und vielleicht mehr, Täubchen.'],
 ['Geiziger Sack. Mit dem Ding in deiner Hose wärst du eh nicht weit gekommen.','Geizige Kuh. Mit der Laune wärst du bei mir eh nicht weit gekommen.'],
 ['Kein Danke? Typisch Kerl.','Kein Danke? Typisch Weiber.'],
 ['Schätzchen! Ich wusste, dass du anrufst. Ich hab schon die Stützstrümpfe aus.','Puppächen! Ich wusste, dass du anrufst. Ich hab den Bademantel schon offen.'],
 ['Kowalski. Wer da? Ach DU, mein Hengst.','Pieper. Wer da? Ach DU, mein Täubchen.'],
 ['Ich bring Eierlikör und schlechte Absichten.','Ich bring Kräuterlikör und schlechte Absichten.'],
 ['Frau Kowalski kommt mit Eierlikör und schlechten Absichten.','Horst kommt mit Kräuterlikör und schlechten Absichten.'],
 ['Kuchen schnorren','Mettbrötchen schnorren'],
 ['Morgen steht ein Kuchen vor deiner Tür. Mit Liebe gebacken. Und Haaren.','Morgen stehen Mettbrötchen vor deiner Tür. Mit Liebe geschmiert. Und Brusthaaren.'],
 ['Kuchen gibt’s nur gegen Gegenleistung, Bärchen.','Mettbrötchen gibt’s nur gegen Gegenleistung, Puppächen.'],
 ['Mein Heinz hatte auch so ein Sofa. Er ist drauf gestorben. Glücklich.','Meine Gerda hatte auch so ein Sofa. Sie ist drauf eingeschlafen und nie wieder aufgewacht. Glücklich.'],
 ['Schätzchen, du hast so starke Hände. Zum Bierhalten.','Puppächen, du hast so zarte Hände. Zum Bierhalten.'],
 ['Ich hab heute meine guten Stützstrümpfe an. Nur für dich.','Ich hab heute mein gutes Feinripp an. Nur für dich.'],
 ['Früher war ich Miss Castrop-Rauxel. 1971. Zweite.','Früher war ich Mister Castrop-Rauxel. 1971. Zweiter.'],
 ['Sie kuschelt sich an. Riecht nach Melissengeist und Katze.','Er kuschelt sich an. Riecht nach Kräuterlikör und Rasierwasser.'],
 ['Noch’n Eierlikör','Noch’n Kräuterlikör'],
 ['Prost, Bärchen. Auf uns. Und auf Heinz.','Prost, Puppächen. Auf uns. Und auf Gerda.'],
 ['„Ach Schätzchen, ich bleib noch ein bisschen.“ Sie bleibt einfach sitzen.','„Ach Puppächen, ich bleib noch ein bisschen.“ Er bleibt einfach sitzen.'],
 ['Diese Tattoos … da wird mir ganz warm unter der Kittelschürze.','Diese Tattoos … da wird mir ganz warm unterm Bademantel.'],
 ['Kuchen von Frau Kowalski','Mettbrötchen von Horst'],
 ['Kowalskis Gebiss auch','Horsts Toupet auch'],
 ['Frau Kowalski hat schon drei Hausmeister verschlissen.','Horst von gegenüber hat schon drei Putzfrauen vergrault.'],
 ['Tag 4: Frau Kowalski hat mir zugezwinkert. Oder sie hat was im Auge.','Tag 4: Horst von gegenüber hat mir zugezwinkert. Oder er hat was im Auge.'],
 // Spieler selbst
 ['Willst du das mit deinem Pimmel halten? Ach so, zu klein. Erst was weglegen.','Willst du das mit deinen Gelnägeln halten? Die brechen ab. Erst was weglegen.'],
 ['Deine Wichsgriffel sind voll, du Sackgesicht.','Deine Krallen sind voll, du Schnapsdrossel.'],
 ['Sixpack leer. Wie dein Sack seit Jessica.','Sixpack leer. Wie dein Bett seit Ronny.'],
 ['du verwichster Schandfleck','du verpennter Schandfleck'],
 ['außer einer Morgenlatte, und selbst die ist wieder weg.','außer einem Kissenabdruck im Gesicht, und selbst der ist wieder weg.'],
 ['Weiter, du Daumenwichser.','Weiter, du Sofaschnecke.'],
 ['du Reiherkönig','du Reiherkönigin'],
 ['Tätowiert? Jetzt siehst du aus wie ein echter Kerl. Ein versoffener, aber echt.','Tätowiert? Jetzt siehst du aus wie eine echte Rockerbraut. Eine versoffene, aber echt.'],
 ['du gieriger Sack','du gierige Schnepfe'],
 ['Ich klingel seit fünf Minuten. Wichst du wieder?','Ich klingel seit fünf Minuten. Brummt da was?'],
 ['und Ihr Gestöhne beim Pornogucken ist eine Zumutung!','und Ihr Gebrumme um Mitternacht ist eine Zumutung!'],
 ['RUHE, Sie asozialer Dreckssack! Ihre Glotze dröhnt durch die Wand, und Ihr Gestöhne beim Pornogucken auch!','RUHE, Sie asoziale Dreckschleuder! Ihre Glotze dröhnt durch die Wand, und Ihr Gebrumme um Mitternacht auch!'],
 ['und Ihr Gegrunze beim Wichsen auch!','und Ihr Gebrumme um Mitternacht auch!'],
 ['und Ihre Ex-Freundin aus dem Gedächtnis','und Ihren Ex aus dem Gedächtnis'],
 ['hier schreit nachts jemand „Gisela“','hier schreit nachts jemand „Rudi“'],
 ['Wir suchen einen Mann mit Bierbauch','Wir suchen eine Frau mit Bierbauch'],
 ['Hier gibt’s ja nix zu pfänden. Nicht mal Würde oder Eier.','Hier gibt’s ja nix zu pfänden. Nicht mal Würde oder echte Fingernägel.'],
 ['ein Foto von deinem Schwanz mit Lupe drüber','ein Foto von deinem Damenbart mit Lupe drüber'],
 ['Du langweiliger Wichser. Ich geh zu Dieter, der hat wenigstens Pornos.','Du langweilige Schnarchnase. Ich geh zu Dieter, der hat wenigstens Netflix.'],
 ['Das wirst du bereuen, du Wichser!','Das wirst du bereuen, du Schreckschraube!'],
 ['Opa? Ich bin’s!','Oma? Ich bin’s!'],
 ['Ehrenmann. Jetzt weiterglotzen.','Ehrenfrau. Jetzt weiterglotzen.'],
 ['Wie dein Bett seit Jessica.','Wie dein Bett seit Ronny.'],
 // Bilder in HTML
 ['sprites/jessica_','sprites/ronny_'],['sprites/kowalski_','sprites/horst_'],
 // Namen und einzelne Wörter zuletzt
 ['Frau Kowalskis','Horsts'],['Frau Kowalski','Horst'],['Kowalskis','Horsts'],['Kowalski','Horst'],
 ['Jessica (Ex)','Ronny (Ex)'],['Jessicas','Ronnys'],['JESSICA','RONNY'],['Jessica','Ronny'],
 ['Schätzchen','Puppächen'],['Bärchen','Puppächen'],['Hengst','Täubchen'],
 ['Schmuddelheft „Busen-Express“','„Rüttel-Rudi“ (Massagestab)'],['Busen-Express','Rüttel-Rudi'],['Schmuddelheft','Massagestab']];
function fem(s){if(s==null||!isW())return s;s=String(s);for(const p of FEM)if(s.indexOf(p[0])>=0)s=s.split(p[0]).join(p[1]);return s}

// ---- Rüttel-Rudi (Bilder: toy, toy_on, toy_worn, toy_dead) ----
function toyKey(){const n=S.magUses||0;return n>=3&&SP.toy_dead&&SP.toy_dead.naturalWidth?'toy_dead':n>=2&&SP.toy_worn&&SP.toy_worn.naturalWidth?'toy_worn':'toy'}
function drawToyFallback(w,h){cx.fillStyle='#e8417a';cx.beginPath();cx.roundRect?cx.roundRect(-w*.12,-h*.15,w*.24,h*.6,w*.1):cx.rect(-w*.12,-h*.15,w*.24,h*.6);cx.fill();cx.beginPath();cx.arc(0,-h*.27,w*.2,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(0,h*.05,w*.05,0,7);cx.fill()}

// ================= EXTRAS FÜR SIE =================
Object.assign(VIS,{mandy:{n:'Mandy',c:'#e8417a',h:'#a3122a',s:1},natascha:{n:'Nagel-Natascha',c:'#e86aa8',h:'#f1d27a',s:1},
 date1:{n:'Detlef (54)',c:'#5a7aa8',h:'#777',s:1},date2:{n:'Kevin-Pascal (23)',c:'#b8e04a',h:'#e8c25a',s:1},date3:{n:'Günther (67)',c:'#222',h:'#ccc',s:1}});
const wDays=k=>S[k]==null?99:S.day-S[k];
// ---- Läden ----
SHOP.push(
 {w:1,n:'Sekt-Piccolo „Rotkäppchen für Arme“ (4 Stück)',p:3,d:'Steht auf dem Tisch. Antippen = einen in die Hand nehmen',f:()=>{S.sekt=(S.sekt||0)+4;return'Steht auf dem Tisch. Prickelt wie dein Leben. Also gar nicht.'}},
 {w:1,n:'Solarium-Gutschein „Turbo-Bräune“',p:6,d:'20 Minuten Turbo. Danach ein paar Tage orange',f:()=>{S.tan=S.day;return'Du leuchtest jetzt orange. Herr Brandt hält dich für eine Warnweste. '+fx({bo:-20,xp:3})}},
 {w:1,n:'Blondierung „Blond Extrem“',p:5,d:'Selber färben am Tisch. Stinkt, hilft gegen Langeweile',f:()=>{S.hair=S.day;S.dirt=clamp((S.dirt||0)+15,0,100);return'Eine Stunde später: Platinblond. Also eher Zitronengelb. Die Bude riecht nach Chemieunfall. '+fx({bo:-30,xp:3})}});
// ---- Sekt auf dem Tisch ----
function drawSekt(){if(!isW()||!L.roomMode||!(S.sekt>0))return;const p=L.mm(575,1050),w=L.bottleH*1.05,k=S.sekt>=3?'sekt_full':'sekt_low';const im=SP[k];if(!(im&&im.naturalWidth))return;const h=w*im.naturalHeight/im.naturalWidth;cx.drawImage(im,p.x-w/2,p.y-h,w,h);hit('sekt',{x:p.x-w/2,y:p.y-h,w,h})}
function sektTap(){if(!(S.sekt>0))return;if(S.bottle&&S.bottle.sips>0){toast(pick(['Erst das andere austrinken, du Schluckspecht.','Zwei Flaschen gleichzeitig? Du hast nur eine Hand frei, du Saufnase.']));return}
 if(S.bottle){if(!S.bottle.sekt){epPush(S.bottle);S.empties++;S.pfandStock++}S.bottle=null}
 S.sekt--;S.bottle={sips:3,cold:false,opened:false,sekt:1};snd('pop');addXP(1);if(!S.sekt)setTimeout(()=>toast('Das war der letzte Piccolo. Neue im Späti-Shop.'),1500)}
const SEKT_K={lh_full:'sekt_hold_w',lh_open:'sekt_open_w',lh_empty:'sekt_open_w',drink_1:'sekt_drink_1_w',drink_2:'sekt_drink_2_w',drink_3:'sekt_drink_2_w'};
const _bareKeyM=bareKey;bareKey=function(arm,key){if(arm==='l'&&S.bottle&&S.bottle.sekt&&SEKT_K[key]){const k=SEKT_K[key];if(SP[k]&&SP[k].naturalWidth)return k}return _bareKeyM(arm,key)};
// ---- Rot gefärbte Hände nach dem Solarium ----
const _drawHandsM=drawHands;drawHands=function(t){if(isW()&&wDays('tan')<=3){cx.save();cx.filter='sepia(.35) saturate(1.7) hue-rotate(-10deg)';try{_drawHandsM(t)}finally{cx.restore()}}else _drawHandsM(t)};
// ---- Besucher sagen was zu Bräune, Haaren, Nägeln ----
const _tatLineM=tatLine;tatLine=function(who,text){text=_tatLineM(who,text);if(!isW()||who==='parcel'||who==='salesman'||Math.random()>.35)return text;
 const L2=[];if(wDays('tan')<=3)L2.push('Boah, bist du in die Fanta gefallen?','Orange steht dir. Also so wie einer Mülltonne.','Warst du im Solarium oder im Backofen?');
 const hd=wDays('hair');if(hd<=2)L2.push('Neue Haare? Sieht aus wie Stroh nach’m Gewitter.','Blond? Eher Eierlikör-gelb.');else if(hd>=6&&hd<40)L2.push('Dein Ansatz ist so dunkel, der hat seine eigene Postleitzahl.','Der Ansatz! Zweifarbig wie ein Dalmatiner.');
 if(wDays('nails')<=3)L2.push('Uiii, Glitzernägel. Wer hat die bezahlt, das Jobcenter?');
 return L2.length?pick(L2)+' '+text:text};
// ---- Nägel brechen beim Bieraufmachen ----
const _openBottleM=openBottle;openBottle=function(){const was=S.bottle&&S.bottle.opened===false;_openBottleM();if(was&&isW()&&wDays('nails')<=3&&Math.random()<.25){S.nails=null;setTimeout(()=>{snd('bad');toast(pick(['KNACK! Nagel abgebrochen. Der hat 15 Euro gekostet!','AAAH! Der Nagel! Mit dem Bier war’s das wert. Fast.']),'Neue Nägel bei Nagel-Natascha')},900)}};
// ---- Handy: Nagel-Natascha, Mandy, Tinda ----
const DATE_PROF={date1:'Detlef, 54: „Suche Frau zum Pfandflaschen-Sammeln und mehr.“',date2:'Kevin-Pascal, 23: „Influencer. 312 Follower. Suche Content.“',date3:'Günther, 67: „Alter Rocker sucht Sozius. Helm hab ich.“'};
CONTACTS.push(
 {k:'natascha',w:1,n:'Nagel-Natascha',img:'natascha_0',hi:['Natascha, Nägel und Wimpern. Hausbesuche. Bar, Süße.','Hallöchen! Wenn’s wegen dem abgebrochenen Nagel ist: Garantie gibt’s keine.'],a:[
  {t:'Komm vorbei, Nägel machen',f:()=>{callVisit('natascha',30);return{say:'Bin gleich da, Süße. Ich bring die Glitzer-Edition mit. Hält drei Tage oder ein Bier.'}}},
  {t:'Was kostet’s?',f:()=>({say:'Glitzer komplett 15 Öcken. Und ich will ’n Sekt.',fx:{bo:-3}})}]},
 {k:'mandy',w:1,n:'Mandy (beste Freundin)',img:'mandy_0',hi:['MAUSI! Ich wollt dich grad anrufen! Du glaubst nicht, was die Müller gemacht hat!','Mandy. Wenn’s um Ronny geht: Der ist ein Arsch. Hab ich immer gesagt.'],a:[
  {t:'Komm rüber',f:()=>{callVisit('mandy',30);return{say:'Bin unterwegs! Ich bring Klatsch mit. Und ’nen Strohhalm.'}}},
  {t:'Über Ronny lästern',f:()=>({say:'Ihr lästert eine Stunde über Ronny. Fazit: Er ist ein Lauch mit Bauchtasche.',fx:{bo:-20,xp:2}})}]});
// ---- Besuche ----
EVENTS.push(
 {id:'mandy',c:()=>isW()&&S.day>=2&&S.day-(S.h.mandyLast||-9)>=3,run:()=>{S.h.mandyLast=S.day;visit('mandy',pick(['MAUSI! Mach auf! Ich hab Klatsch, der ist so heiß, der verbrennt mir den Mund!','Ich bin’s! Hast du Sekt? Egal, ich hab ’nen Strohhalm dabei.','Du glaubst nicht, wen ich mit Ronny beim Döner gesehen hab! Mach auf!']),[
   {t:'Reinlassen',f:()=>{if(S.sekt>0){const n=Math.min(2,S.sekt);S.sekt-=n;return{say:'Mandy säuft '+n+' von deinen Piccolos und lästert über das ganze Haus. Beste Unterhaltung seit Jahren.',fx:fx({bo:-35,prom:.2,xp:3}),pose:2}}return{say:'Kein Sekt?! Na gut. Mandy lästert trotzdem eine Stunde über das ganze Haus.',fx:fx({bo:-25,xp:2}),pose:1}}},
   {t:'Nur kurz Klatsch',f:()=>({say:pick(GOSSIP),fx:fx({bo:-10}),pose:1})},
   {t:'Keine Zeit',f:()=>({say:'Keine Zeit?! Dann lästere ich eben über DICH. Bei allen.',fx:fx({bo:5}),pose:3})}],0)}},
 {id:'natascha',c:()=>false,run:()=>visit('natascha','Hallöchen! Hände her! Und mach mal Licht an, ich seh ja deine Hornhaut nicht.',[
   {t:'Glitzer-Nägel (15 €)',f:()=>{if(!canPay(15))return{say:'Kein Geld? Dann feil ich nur. Mit dem Brotmesser.',pose:3};S.nails=S.day;return{say:'Fertig! Pink mit Glitzer. Du siehst aus wie ’ne Discokugel mit Schulden.',fx:fx({money:-15,bo:-35,xp:5}),pose:1}}},
   {t:'Nur quatschen',f:()=>({say:'Natascha erzählt, wer im Block mit wem. Du weißt jetzt mehr als die Polizei.',fx:fx({bo:-15}),pose:2})},
   {t:'Rausschmeißen',f:()=>{rude();return{say:'Dann kau doch weiter an deinen Krallen, du Waldschrat!',pose:3}}}],0)},
 {id:'date1',c:()=>false,run:()=>visit('date1','Hallo, ich bin der Detlef. Ich hab dir ein Bier mitgebracht. Das Pfand behalt ich aber.',[
   {t:'Reinlassen',f:()=>{const e=Math.min(S.empties||0,4);S.empties-=e;return{say:'Detlef erzählt zwei Stunden von seiner Pfandroute. Beim Gehen nimmt er dein Leergut mit. Romantisch.',fx:fx({beer:1,bo:-20}),pose:1}}},
   {t:'Abservieren',f:()=>({say:'Dann geh ich halt zu der vom Aldi-Parkplatz. Die hat wenigstens Kisten!',pose:1})}],0)},
 {id:'date2',c:()=>false,run:()=>visit('date2','Hey Babe! Ich mach Content. Darf ich dich filmen? Für meine 312 Follower.',[
   {t:'Reinlassen',f:()=>({say:'Er filmt dich 40 Minuten. Titel: „Krasse Assi-Bude – ihr glaubt nicht, was dann passiert“. 12 Likes. Dann geht er.',fx:fx({bo:-25,xp:4}),pose:1})},
   {t:'Abservieren',f:()=>({say:'Cringe! Ich mach ein Video über dich! Mit Clickbait!',pose:1})}],0)},
 {id:'date3',c:()=>false,run:()=>visit('date3','Grüß dich, Mädel. Günther. Ich hab dir ’ne Rose mitgebracht. Vom Friedhof.',[
   {t:'Reinlassen',f:()=>{const b=Math.min(1,S.beer);S.beer-=b;return{say:'Günther trinkt dein Bier, erzählt von 1983 und schläft auf dem Sofa ein. Schnarcht wie seine Harley. Dann haut er ab.',fx:fx({bo:-15,xp:2}),pose:1}}},
   {t:'Abservieren',f:()=>({say:'Pff. Früher war ich Rocker. Heute bin ich nur noch alt.',pose:1})}],0)},
 {id:'shoptv',c:()=>isW()&&isNight()&&S.lvl>=2&&!S.tvOrder&&!S.tvDeliver&&S.day-(S.h.tvLast||-9)>=4,run:()=>{S.h.tvLast=S.day;const it=TVSHOP;showCard('Shop-TV, 3 Uhr nachts','Eine Moderatorin mit Zähnen wie Kloschüsseln brüllt: „Nur heute! Nur für Sie! Rufen Sie JETZT an!“',[
   ...it.map(x=>({t:x.n+' ('+eur(x.p)+')',f:()=>{if(!canPay(x.p))return{say:'Karte abgelehnt. Die Moderatorin lacht dich durch den Bildschirm aus.',fx:fx({bo:5})};S.tvOrder=x.k;return{say:'Bestellt! Kommt morgen. Du fühlst dich reich. Kurz.',fx:fx({money:-x.p,bo:-10})}}})),
   {t:'Umschalten',f:()=>({say:'Du schaltest um. Auf den anderen Shop-Kanal. Gleiche Moderatorin.',fx:fx({bo:3})})}])}},
 {id:'tvparcel',prio:1,c:()=>isW()&&!!S.tvDeliver,run:()=>{const x=TVSHOP.find(y=>y.k===S.tvDeliver)||TVSHOP[0];S.tvDeliver=null;BUBBLE_IMG='sprites/'+x.k+'.webp';visit('parcel','Paket von Shop-TV. Ich hab’s geschüttelt. Klingt nach Enttäuschung.',[
   {t:'Auspacken',f:()=>({say:x.say,fx:fx(x.fx)})}],0)}},
 {id:'tage',prio:1,c:()=>isW()&&S.tageUntil>=S.day&&S.tageCard!==S.tageUntil&&!isNight(),run:()=>{S.tageCard=S.tageUntil;showCard('Die Tage sind da','Krämpfe, Laune im Keller, Heißhunger auf alles mit Zucker. Wer jetzt klingelt, stirbt.',[
   {t:'Schokolade XXL (2 €)',f:()=>canPay(2)?{say:'Eine ganze Tafel in vier Minuten. Persönlicher Rekord. Laune: gerettet.',fx:fx({money:-2,hu:-30,bo:-15})}:{say:'Kein Geld für Schoki. Du isst den Kakaostaub aus der Schublade.',fx:fx({bo:5})}},
   {t:'Wärmflasche drauf',f:()=>({say:'Wärmflasche auf den Bauch, Decke drüber, Welt aus. Herrlich.',fx:fx({bo:-10})})},
   {t:'Zähne zusammenbeißen',f:()=>({say:'Du beißt die Zähne zusammen. Und Herrn Brandt den Kopf ab, als er klopft.',fx:fx({bo:10,neighbor:1})})}])}});
const TVSHOP=[
 {k:'tv_ring',n:'Diamantring',p:4.99,say:'Der Stein ist aus Plastik, der Ring färbt den Finger grün. Du trägst ihn trotzdem. Wie eine Königin.',fx:{bo:-20,xp:5}},
 {k:'tv_belt',n:'Bauch-weg-Gürtel',p:7.99,say:'Passt nicht. Der Bauch bleibt. Der Gürtel wird Topfuntersetzer.',fx:{bo:-10,xp:3}},
 {k:'tv_chopper',n:'Zwiebel-Blitz',p:5.99,say:'Du hast keine Zwiebeln. Du hackst Chips. Chipsstaub überall, aber geil.',fx:{bo:-15,xp:3}}];
// ---- Neuer Tag ----
const _newDayM=newDay;newDay=function(){_newDayM();if(!isW())return;const l=Array.isArray(S.pendingDay)?S.pendingDay:null;
 if(S.tvOrder){S.tvDeliver=S.tvOrder;S.tvOrder=null}
 if(S.tageNext==null)S.tageNext=S.day+RI(4,18);
 if(S.day>=S.tageNext){S.tageUntil=S.day+2;S.tageNext=S.day+28;l&&l.push('Die Tage sind da')}};
// ---- Wasserpfützen nach Rüttel-Rudi (Bilder wet_0 … wet_6), auf Boden oder Tisch ----
function wetSize(p){const k=p.z==='f'?[1.7,1.7,1.4,1.3,1.2,1,.9][p.v]:[1.15,1.15,1,.95,.9,.8,.7][p.v];return L.bottleH*(k||1)*p.s}
function addWet(n){if(!Array.isArray(S.wet))S.wet=[];const m=L.mm,sc=m(100,0).x-m(0,0).x;
 for(let i=0;i<n&&S.wet.length<8;i++){const fl=Math.random()<.55;let p=null;
  for(let tr=0;tr<20&&!p;tr++){const c=fl?{x:R(340,840),y:R(918,948),z:'f',v:RI(0,6),s:R(.85,1.1),taps:0}:{x:R(130,690),y:R(1015,1140),z:'t',v:RI(2,6),s:R(.8,1),taps:0};
   const im=SP['wet_'+c.v];const w=wetSize(c)/sc*100,h=im&&im.naturalWidth?w*im.naturalHeight/im.naturalWidth*.8:w*.4;
   const pts=[[c.x,c.y],[c.x-w/2,c.y-h/2],[c.x+w/2,c.y-h/2],[c.x-w/2,c.y+h/2],[c.x+w/2,c.y+h/2]];
   if(c.z==='t'&&pts.some(q=>poopBlocked(q[0],q[1])))continue;if(c.z==='f'&&c.x>390&&c.x<670)continue;
   if(S.wet.some(o=>Math.abs(o.x-c.x)<w*.9&&Math.abs(o.y-c.y)<h*1.2))continue;p=c}
  if(p)S.wet.push(p)}S.dirt=clamp((S.dirt||0)+n,0,100)}
function drawWet(z){if(S.wetV!==2){S.wet=[];S.wetV=2}if(!L.roomMode||!Array.isArray(S.wet)||!S.wet.length)return;const m=L.mm;
 S.wet.forEach((p,i)=>{if((p.z==='f')!==(z==='f'))return;const im=SP['wet_'+p.v];if(!(im&&im.naturalWidth))return;const q=m(p.x,p.y),w=wetSize(p)*(1-p.taps*.3),h=w*im.naturalHeight/im.naturalWidth*(p.z==='f'?.6:.8);
  cx.save();if(p.z==='f'){cx.beginPath();cx.rect(0,0,W,L.table.y0+2);cx.clip()}cx.globalAlpha=.82;cx.drawImage(im,q.x-w/2,q.y-h/2,w,h);cx.restore();HITS.push({id:'wet',x:q.x-w/2,y:q.y-h/2-6,w,h:h+12,wi:i})})}
function wetTap(i){const p=S.wet&&S.wet[i];if(!p)return;p.taps++;snd('wipe');vib(15);if(p.taps>=2){S.wet.splice(i,1);S.st.clean=(S.st.clean||0)+1;cleanDone(['Weggewischt. Wo das herkam, weiß nur Rudi.','Pfütze weg. Das Sofa bleibt aber feucht. Für immer.','Trockengelegt. Mit dem Ärmel. Sehr damenhaft.'],{chaos:-2,xp:1})}}
const _poopBlockedM=poopBlocked;poopBlocked=function(x,y){if(_poopBlockedM(x,y))return true;const B=[];if(isW()&&S.sekt>0)B.push([515,950,640,1065]);if(S.mag)B.push([690,1030,870,1190]);return B.some(b=>x>b[0]-18&&x<b[2]+18&&y>b[1]-12&&y<b[3]+12)};

// Sekt-Hände haben einen langen Unterarm: größer zeichnen, damit die Hand so groß ist wie die rechte. Der Arm läuft unten aus dem Bild.
function sektBox(b,k){const dr=/drink/.test(k),F=dr?1.25:1.42;return{x:b.x+b.w/2-b.w*F/2+b.w*.06,y:b.y-b.h*(dr?.08:.32),w:b.w*F,h:b.h*F}}

// ---- Mann/Frau im Pausenmenü wechseln (mit Spott von Kevin) ----
function sexSwitchMenu(){const to=isW()?'m':'w';openModal(`<h2>Mann/Frau wechseln</h2><p>Du spielst gerade als <b>${isW()?'Frau':'Mann'}</b>. Wechseln zu <b>${to==='w'?'Frau':'Mann'}</b>? Dein Spielstand bleibt, nur Hände, Ex, Nachbar und Sprüche ändern sich. Und das ganze Haus kriegt’s mit.</p><div class="list"><button class="btn pri" data-sw>Ja, wechseln</button><button class="btn" data-sn>Nein</button></div>`,()=>bindAll({'[data-sw]':()=>{S.sex=to;S.tinda=null;layout();save();closeModal();stat('wechsel-'+to);
  const M=['Oha! Gestern noch Bierbauch, heute Gelnägel. Du bleibst trotzdem derselbe Versager, nur mit Glitzer.','Neue Nägel, alte Jogginghose. Respekt, du Wrack.','Ich hab’s dem ganzen Haus erzählt. Herr Brandt hat vor Lachen seinen Tee verschüttet.'];
  const F=['Oha! Gestern noch Glitzernägel, heute Brusthaar. Du bleibst trotzdem dieselbe Versagerin, nur mit Bart.','Neuer Name auf dem Klingelschild, gleicher Gestank in der Bude. Respekt.','Ich hab’s dem ganzen Haus erzählt. Frau Kowalski will jetzt deine Nummer.'];
  setTimeout(()=>{if(VISIT||CARD||busyUI){toast(pick(to==='w'?M:F),'',4500);return}visit('kevin',pick(to==='w'?M:F),[{t:'Halt die Fresse, Kevin',f:()=>{rude();return{say:'HAHAHA. Ich hab schon ein Foto gemacht. Geht in die Hausgruppe!',pose:3}}},{t:'Ich bin immer noch ich',f:()=>({say:'Eben. Und genau das ist das Problem. Bier?',fx:fx({bo:-10}),pose:2})}],2)},900)},
 '[data-sn]':pauseMenu}))}