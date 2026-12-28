/* ===== Es klingelt und Briefkasten ===== */
/* Es klingelt: w Bild, t Text, a zwei Antworten [Knopf, Funktion(Spieler, H)] – gibt den Ergebnistext zurück */
const KLINGEL=[
 {w:'w_kevin',t:'Bruder, ich hab Fahrräder. Zwölf Stück. Frag nicht. Steigst du mit ein?',a:[['Klar, 30 €',(p,h)=>h.glueck(.55)?(h.geld(p,60),'Alle verkauft, sogar an den Besitzer! +60 € unterm Strich.'):(h.geld(p,-30),'Kevin ist mit den Rädern und deinen 30 € weg.')],['Verpiss dich',()=>'Er klaut dir auf dem Heimweg die Fußmatte.']]},
 {w:'w_kowalski',t:'Schätzchen, mein Rohr ist verstopft. Du hast doch so kräftige Hände …',a:[['Rohr frei machen',(p,h)=>(h.geld(p,40),'Es war ein Gebiss. Nicht ihrs. +40 € und ein feuchter Händedruck.')],['Ich hab Rücken',(p,h)=>(h.bier(p,1),'Sie stellt dir trotzdem ein Bier hin. Mit Lippenstift am Rand. +1 Bier.')]]},
 {w:'g_vermieter_0',t:'Nebenkosten! Sie haben geheizt wie ein Pornostudio!',a:[['Zahlen, 35 €',(p,h)=>(h.geld(p,-35),'−35 €. Er zählt zweimal nach und leckt dabei den Daumen an.')],['Tür zuknallen',(p,h)=>h.glueck(.5)?'Er brüllt noch eine Stunde durch den Briefschlitz. Kostet nix.':(h.geld(p,-60),'Sein Fuß war dazwischen. Schmerzensgeld: −60 €.')]]},
 {w:'w_mutti',t:'Kind, du siehst scheiße aus. Isst du überhaupt? Hier ist was für dich.',a:[['Umschlag nehmen',(p,h)=>(h.geld(p,45),'+45 € und eine Unterhose. Die Unterhose ist getragen.')],['Lieber Bier',(p,h)=>(h.bier(p,2),'Sie weint, stellt dir aber zwei hin. +2 Bier.')]]},
 {w:'w_uwe',t:'Ich hab hier ’nen Lottoschein gefunden. Im Klo. 20 €, und er gehört dir.',a:[['Kaufen, 20 €',(p,h)=>h.glueck(.35)?(h.geld(p,80),'Drei Richtige! +80 € unterm Strich. Uwe beißt sich in die Mütze.'):(h.geld(p,-20),'Niete. Und warum ist der noch warm?')],['Fass ich nicht an',()=>'Weise. Eklig, aber weise.']]},
 {w:'w_pizza',t:'Zwölfmal Salami für dich. Wer das bestellt hat? Keine Ahnung, Chef.',a:[['Zahlen, 25 €',(p,h)=>(h.geld(p,-25),h.bier(p,1),'−25 €, aber es war ein Gratis-Bier dabei. +1 Bier.')],['War ich nicht',(p,h)=>(h.anderer(p,-15),'Du schickst ihn zum Nachbarn. Einer deiner Gegner zahlt 15 €.')]]},
 {w:'w_kobold',t:'Hihihi! Ich wohn in deiner dreckigen Wäsche. Soll ich beim Nachbarn klauen?',a:[['Mach mal',(p,h)=>h.glueck(.65)?(h.klau(p,30),'Er kommt mit 30 € und einem Schlüpfer zurück.'):(h.geld(p,-20),'Er hat bei dir geklaut. −20 €, der kleine Wichser.')],['Wäsche waschen',()=>'Zum ersten Mal seit März. Der Kobold zieht aus und heult.']]},
 {w:'w_rudi',t:'Lieferung! Ist vom Laster gefallen. Mehrmals. Schäumt halt ein bisschen.',a:[['2 Bier für 15 €',(p,h)=>(h.geld(p,-15),h.bier(p,2),'+2 Bier. Eins spritzt dir direkt ins Gesicht.')],['Kein Durst',()=>'Rudi prüft deine Stirn. Hast du Fieber?']]},
 {w:'w_taube',t:'Gurr. (Sie steht auf deinem Fensterbrett und guckt dich an wie eine Ex.)',a:[['Füttern',(p,h)=>h.glueck(.5)?(h.geld(p,25),'Sie hat dir einen Ring gebracht. Pfandhaus: +25 €.'):'Sie scheißt dir aufs Sofa. Liebe tut weh.'],['Verscheuchen',(p,h)=>(h.anderer(p,-10),'Sie kackt dem Nachbarn aufs Auto. Einer deiner Gegner zahlt 10 € für die Wäsche.')]]},
 {w:'g_gericht_0',t:'Kuckuck! Kleine Kontrolle. Was besitzen Sie so an Wertsachen?',a:[['Alles zeigen',(p,h)=>{const n=Math.round(p.geld*.12/5)*5;h.geld(p,-n);return'Er nimmt 12 % vom Bargeld mit: −'+n+' €. Und deinen Toaster.'}],['Tot stellen',(p,h)=>h.glueck(.6)?'Du liegst 20 Minuten reglos im Flur. Er geht. Du bleibst noch liegen.':(h.geld(p,-50),'Du musstest furzen. −50 €.')]]},
 {w:'w_ralle',t:'Du guckst so. Willst du was auf die Fresse oder hast du ’n Zehner?',a:[['Zehner geben',(p,h)=>(h.geld(p,-10),'−10 €. Er klopft dir auf die Schulter. Die ist jetzt ausgekugelt.')],['Zurückgucken',(p,h)=>h.glueck(.5)?(h.geld(p,30),'Er lacht, umarmt dich, und du klaust ihm 30 € aus der Jogginghose.'):(h.geld(p,-40),'Zahnarzt: −40 €. Der Zahn war eh locker.')]]},
 {w:'w_jessica',t:'Ich krieg noch Unterhalt. Für die Katze. Und für meine Nerven.',a:[['Zahlen, 30 €',(p,h)=>(h.geld(p,-30),'−30 €. Sie zählt nach und nennt dich trotzdem Versager.')],['Welche Katze?',(p,h)=>h.glueck(.5)?'Sie überlegt. Es gab nie eine Katze. Sie geht.':(h.geld(p,-55),'Ihr Neuer steht hinter ihr. −55 €, und die Katze wohnt jetzt bei dir.')]]},
 {w:'g_jobcenter_0',t:'Hausbesuch! Haben Sie heute schon eine Bewerbung geschrieben?',a:[['Als Bierverkoster',(p,h)=>h.glueck(.5)?(h.geld(p,50),'Sie muss lachen. Bewerbungskosten bewilligt: +50 €.'):(h.geld(p,-20),'Sie findet’s nicht lustig. −20 €.')],['Nö',(p,h)=>(h.geld(p,-15),'Ehrlich. Kostet trotzdem 15 €.')]]},
 {w:'g_polizei_0',t:'Ruhestörung. Um elf Uhr vormittags. Mit Schlager. Schämen Sie sich nicht?',a:[['Zustecken, 25 €',(p,h)=>(h.geld(p,-25),'−25 €. Er summt beim Rausgehen mit.')],['Lauter drehen',(p,h)=>h.glueck(.5)?'Er tanzt mit. Du hast jetzt was gegen ihn in der Hand.':(h.geld(p,-60),'Anlage beschlagnahmt, −60 €. Die Nachbarn klatschen.')]]}];
/* Briefkasten: t Text, f Wirkung (Spieler, H), z = danach auf dem neuen Feld weiterspielen */
const BRIEF=[
 {t:'Das Amt hat sich verrechnet. Zu deinen Gunsten. Nichts sagen! +60 €',f:(p,h)=>h.geld(p,60)},
 {t:'Rundfunkbeitrag für sechs Fernseher. Vier davon laufen gleichzeitig. −50 €',f:(p,h)=>h.geld(p,-50)},
 {t:'Handyrechnung: 40 Minuten Sonderrufnummer. Nachts um drei. −45 €',f:(p,h)=>h.geld(p,-45)},
 {t:'Du gewinnst den Wettbewerb „Schönster Bierbauch im Block“. +50 €',f:(p,h)=>h.geld(p,50)},
 {t:'Onkel Detlef ist tot. Er vermacht dir sein gesamtes Leergut. +90 €',f:(p,h)=>h.geld(p,90)},
 {t:'Du hast Geburtstag! Alle vergessen ihn, zahlen aber. 15 € von jedem.',f:(p,h)=>h.alle(p,15)},
 {t:'Große Klappe gehabt: Du schmeißt eine Runde Kurze. 15 € an jeden.',f:(p,h)=>h.alle(p,-15)},
 {t:'Schornsteinfeger, Kammerjäger, Exorzist: 10 € je Bude und 10 € je Ausbau.',f:(p,h)=>h.geld(p,-buden(p).reduce((a,i)=>a+10+10*besitz(i).l,0))},
 {t:'Vorladung! Geh sofort zum Jobcenter und hol dir die volle Stütze.',f:(p,h)=>h.gehe(p,0),z:1},
 {t:'Haftbefehl wegen Wildpinkeln am Rathaus. Ab in die Zelle, ohne Stütze.',f:(p,h)=>inZelle(p)},
 {t:'Freilassungsschein, unterschrieben von einem Polizisten, der dir was schuldet. Aufheben!',f:(p,h)=>{p.schein=(p.schein||0)+1}},
 {t:'Gutschein vom Späti, leicht feucht. +2 Bier.',f:(p,h)=>h.bier(p,2)},
 {t:'Strafzettel: Pennen auf der Parkbank ohne Parkschein. −30 €',f:(p,h)=>h.geld(p,-30)},
 {t:'Du bist so besoffen, dass du rückwärts läufst. 3 Felder zurück.',f:(p,h)=>h.gehe(p,(p.pos+N-3)%N,1),z:1},
 {t:'Sammelklage gegen die Brauerei gewonnen: Das Bier war zu dünn. +70 €',f:(p,h)=>h.geld(p,70)},
 {t:'Mahnung vom Versandhaus: ein Massagegerät „für den Rücken“. −40 €',f:(p,h)=>h.geld(p,-40)},
 {t:'Schwarzarbeiter gesucht, du hast „hier“ geschrien. +55 €',f:(p,h)=>h.geld(p,55)}];
