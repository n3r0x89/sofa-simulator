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
