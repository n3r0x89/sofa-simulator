/* ===== Sprüche, Einleitung und Tipps von Moni ===== */
const SPRUCH={wach:['Nochmal verarschst du mich nicht!','Dich hab ich im Auge, Freundchen.','Ich steh vorm Klofenster. Diesmal schon vorher.'],miete:['Zahltag, du Zecke!','Her mit der Kohle, sonst wohnst du unter der Brücke.','Bar auf die Kralle. Keine Naturalien!'],kauf:['Schimmel inklusive.','Der Vormieter ist noch drin. Irgendwo.','Ein Traum. Ein feuchter.'],flucht:['Abgehauen! Durchs Klofenster, mit Hose unten.','Weg bist du. Ein Schuh ist noch da.'],erwischt:['Hängen geblieben! Mit dem Arsch im Fenster. Doppelte Miete!','Der Hund war schneller. Doppelte Miete!'],pleite:['Pleite! Du schläfst ab jetzt unter der Brücke.']};
const EINLEITUNG=[
 {p:2,t:'Willkommen im Viertel! Ich bin <b>Moni</b>. Hier geht’s um eins: <b>Hol dir alle Straßen einer Farbe, bau sie aus und kassier Miete.</b> Eine Bruchbude allein bringt nur Kleingeld.'},
 {p:0,t:'Du würfelst mit zwei Würfeln und läufst beide zusammen. Gefällt dir das Ziel nicht, <b>trink ein Bier</b>: Dann läufst du nur den höheren Würfel oder würfelst neu.'},
 {p:3,t:`Auf zwei Feldarten ziehst du eine Karte: <b>Es klingelt</b> und <b>Briefkasten</b>. Wer am Ende am meisten hat, Bargeld plus Buden, ist <b>König vom Block</b>. Den Rest erklär ich dir unterwegs.`}];
const TIPPS={
 wahl:'Auf dem Brett leuchtet, wo du landen kannst. Auf den Knöpfen steht, was dich dort erwartet. <b>Bier trinken</b> ist dein Trick, aber du hast nur wenige.',
 kauf:'Eine freie Bude! Kaufst du sie, bekommst du die <b>Straßenkarte</b>, und die <b>Bruchbude</b> darauf bringt ein bisschen Miete. Mit <b>allen Straßen einer Farbe</b> gibt’s doppelt, und du darfst bauen.',
 eigen:'Deine eigene Bruchbude! <b>Bauen</b> darfst du erst, wenn dir <b>alle Straßen dieser Farbe</b> gehören. Unter <b>Karten</b> siehst du, was dir noch fehlt.',
 auktion:'<b>Versteigerung!</b> Alle dürfen mitbieten, auch du. Steig aus, wenn’s dir zu teuer wird. Manchmal kriegst du so ein Schnäppchen.',
 bauen:'Dir gehört ein ganzes Viertel! Über <b>Bauen</b> kannst du jetzt vor jedem Wurf ausbauen, immer gleichmäßig. Erst die <b>Mietwohnung</b> in vier Stufen, dann der <b>Plattenbau</b>. Als Zusatz geht eine <b>Kneipe</b> pro Farbe.',
 handel:'Dir fehlt nur noch eine Straße zum ganzen Viertel. Versuch’s mit <b>Handeln</b>: Leg Straßen und Geld auf den Tisch, auch beides zusammen.',
 krumm:'Unter <b>Krumme Dinger</b> kannst du den anderen Ratten schicken, sie anzeigen oder Geld auf sie wetten. Alles <b>vor dem Würfeln</b>. Und Vorsicht: Die können das auch.',
 miete:'Fremde Bude. Zahl die Miete oder <b>hau ab</b>. Klappt die Flucht nicht, zahlst du das Doppelte.',
 flucht:'Fremde Bude. Zahl die Miete oder <b>hau ab</b>. Beim ersten Mal klappt das zu 60 %, danach passt der Vermieter besser auf. Wenn du einmal brav zahlst, beruhigt er sich. Ein <b>Bier</b> macht dich mutiger: 20 % mehr Chance.',
 bier:'<b>Bier</b> ist dein Joker, beim Laufen und beim Abhauen. Mehr als drei kannst du nicht schleppen.',
 gv:'Der <b>Gerichtsvollzieher</b> wandert jede Runde weiter. Wo er steht, wird keine Miete kassiert. Wer dort landet, wird um 30 € ärmer.'};
/* So schimpfen Computergegner, wenn sie an einen Menschen Miete zahlen: w1 bis w3 je nach Wut, arm = kein Geld mehr, dazu Sprüche je Figur */
const SCHIMPF={
 w1:['Hier. Und jetzt verpiss dich.','Für die Bruchbude? Im Ernst?','Nimm’s. Kauf dir davon Zahnpasta.','Das ist Wucher, und das weißt du auch.','Ich zahl das nur, weil’s hier so stinkt, dass ich weg will.'],
 w2:['Schon wieder du, du Geldgeier!','Steck’s dir dahin, wo keine Sonne scheint. Da ist ja noch Platz.','Dir hat man als Kind auch zu oft die Tür zugehauen, oder?','Du Arschgeige! Das war für den Puff.','Hoffentlich schimmelt dir der Sack ab.'],
 w3:['Du mieser, fetter Miethai! Ich scheiß dir auf die Fußmatte!','Ich kenn deine Adresse, du Wichser. Ich zahl sie ja ständig.','Leck mich! Und zwar da, wo ich seit Mai nicht gewaschen hab.','Noch einmal, und ich piss dir in die Regentonne!','Das merk ich mir, du Drecksack. Schlaf nicht zu tief.'],
 arm:['Ich hab nix mehr, du Blutsauger! Willst du noch meine Unterhose?','Greif mir doch gleich in die Hose. Mehr ist da auch nicht.','Jetzt fress ich wieder Toast ohne Toast. Danke, du Arsch!'],
 guenther:['Das war mein Biergeld, du Sau!','Dafür musste ich jetzt extra vom Sofa hoch.','Ich rülps dir ins Treppenhaus. Dauerhaft.'],
 chantale:['Schätzchen, bei der Miete will ich hinterher wenigstens Frühstück.','Du geiziger Lappen! Mein Tanga hat mehr Stoff als deine Dämmung.','Von mir kriegst du sonst alles. Aber doch kein Geld!'],
 uwe:['Das sind 400 Pfandflaschen, du Unmensch!','Ich hab schon unter Brücken gepennt, die waren gemütlicher.','Der Schein ist noch warm. Frag nicht, wo er war.'],
 kevin:['Alter, das ist ja krimineller als ich!','Digga, ich klau dir heute Nacht die Klingel. Und das Klo.','Willst du die Kohle in echt oder in selbst gemacht?'],
 kowalski:['Mein Mann hat auch immer genommen und nie was gegeben.','Sie Flegel! Bei Ihnen hängt ja auch sonst alles schief.','In meinem Alter zahlt man nicht mehr. Da wird man bezahlt.'],
 mandy:['Boah, du Pisser! Das war für die Nägel!','Dich blockier ich. Überall. Auch untenrum.','So viel zahl ich nicht mal für ’nen Kerl.'],
 horst:['Früher gab’s dafür aufs Maul, nicht aufs Konto.','Ich hab Hämorrhoiden, die sind mir lieber als du.','Dreißig Jahre malocht, und dann kommst du Zecke.'],
 erwin:['Ich setz alles darauf, dass du ein Arschloch bist.','Das war mein Einsatz für das sechste Rennen, du Hund!','Die Bank gewinnt immer. Und die Bank ist ein Wichser.'],
 ruediger:['Haha! Nee. Fick dich.','Ich lach nur, weil ich sonst heul.','Prost, du Halsabschneider. Du zahlst die nächste Runde!'],
 cindy:['Ich hab Kerle gehabt, die waren billiger. Und größer.','Fass mich nicht an. Fass das Geld nicht an. Verdammt.','Karma ist ’ne Schlampe. Und eine gute Freundin von mir.'],
 toni:['Wenn ich die Lederjacke nicht anhätte, hättest du jetzt keine Zähne.','Du kriegst Geld. Und irgendwann kriegst du eine rein.','Mein Mofa hat mehr Anstand als du. Und das tropft.'],
 jessica:['Du bist ja schlimmer als mein Ex. Und der war schon ein Schlappschwanz.','Dennis! Hier will einer aufs Maul!','Klein, gierig und nie zufrieden. Typisch Vermieter.']};
