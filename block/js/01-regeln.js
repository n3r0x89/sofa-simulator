/* ===== Zahlen, Viertel, Felder, Figuren ===== */
const REGEL={start:650,startkarten:{2:5,3:3,4:3},stuetze:150,stuetzeVoll:200,bier:15,bierMax:3,miete:[.2,.8,1.5,2.3,3,4,5],satz:2,ausbau:.5,flucht:.6,wachsam:.15,fluchtMin:.15,fluchtBier:.2,kuckuck:30,zelle:50};
const VIERTEL=[{n:'Am Bahndamm',c:'#b5522c'},{n:'Containerplatz',c:'#1f8a86'},{n:'Ravioli-Siedlung',c:'#7f9a2c'},{n:'Schimmelhof',c:'#3f7cc0'},{n:'Suffviertel',c:'#8b4fa3'},{n:'Rotlichtecke',c:'#d64f86'},{n:'Zockermeile',c:'#e08a1e'},{n:'Protzhügel',c:'#a3262f'}];
/* Ausbaustufen: 0 Bruchbude (Grundmiete), 1–4 Mietwohnung, 5 Plattenbau, 6 Kneipe als Zusatz (einmal je Farbe) */
const AUSBAU=['Bruchbude','Mietwohnung Stufe 1','Mietwohnung Stufe 2','Mietwohnung Stufe 3','Mietwohnung Stufe 4','Plattenbau','Plattenbau mit Kneipe'];
const BAUTEXT=['','Runtergekommene Mietwohnung: Schimmel an drei von vier Wänden.','Es gibt jetzt Strom. In einem Zimmer. Meistens.','Warmwasser! Und der Nachbar hat endlich ein eigenes Klo.','Balkon dran, Satellitenschüssel drauf: Luxus nach Blockmaßstab.','Plattenbau: 40 Parteien, ein funktionierender Aufzug. Fast.','Kneipe im Erdgeschoss: Die Mieter versaufen die Miete gleich bei dir.'];
/* 40 Felder: 22 Straßen in 8 Vierteln. Jede Seite des Achtecks: Ecke + 4 Felder, ein Viertel je Seite. Ecken: 0, 5, 10 … 35 */
const FELDER=[
 {t:'jc',n:'Jobcenter',i:'g_jobcenter_0',h:'amt'},
 {t:'b',g:0,n:'Kippenweg',p:50},
 {t:'wp',n:'Wildpinkeln',i:'f_pipi',s:'s_pipi'},
 {t:'b',g:0,n:'Pfandgasse',p:50},
 {t:'kl',n:'Es klingelt',i:'klingel'},
 {t:'sp',n:'Späti',i:'ico_shop',h:'spaeti'},
 {t:'b',g:1,n:'Dixiweg',p:70},
 {t:'b',g:1,n:'Tonnenhof',p:70},
 {t:'bu',n:'Linie 13',i:'bus'},
 {t:'b',g:1,n:'Rattenweg',p:80},
 {t:'pf',n:'Pfandautomat',i:'basket_3',h:'platteA'},
 {t:'b',g:2,n:'Dosenweg',p:100},
 {t:'b',g:2,n:'Ravioliring',p:100},
 {t:'br',n:'Briefkasten',i:'brief'},
 {t:'b',g:2,n:'Fusselgasse',p:120},
 {t:'kn',n:'Kneipe',i:'g_moni_0',h:'kneipe'},
 {t:'b',g:3,n:'Schimmelweg',p:140},
 {t:'dx',n:'Dixi-Klo',i:'f_dixi',s:'s_dixi'},
 {t:'b',g:3,n:'Stinkgasse',p:140},
 {t:'b',g:3,n:'Muffplatz',p:150},
 {t:'fu',n:'Fuggi-Date',i:'ico_fuggi',h:'platteB'},
 {t:'b',g:4,n:'Promilleweg',p:170},
 {t:'b',g:4,n:'Korngasse',p:170},
 {t:'kl',n:'Es klingelt',i:'klingel'},
 {t:'b',g:4,n:'Kotzbogen',p:180},
 {t:'sp',n:'Späti',i:'ico_shop',h:'spaeti'},
 {t:'b',g:5,n:'Strapsgasse',p:200},
 {t:'b',g:5,n:'Fummelweg',p:200},
 {t:'bu',n:'Linie 13',i:'bus'},
 {t:'b',g:5,n:'Lustallee',p:220},
 {t:'po',n:'Polizei',i:'g_polizei_0',h:'wache'},
 {t:'b',g:6,n:'Würfelweg',p:240},
 {t:'b',g:6,n:'Pokerplatz',p:240},
 {t:'br',n:'Briefkasten',i:'brief'},
 {t:'b',g:6,n:'Jackpotring',p:260},
 {t:'sm',n:'Sperrmüll',i:'trash',h:'platteC'},
 {t:'b',g:7,n:'Solariumweg',p:300},
 {t:'gz',n:'GEZ',i:'f_gez',s:'s_gez'},
 {t:'b',g:7,n:'Schuldenberg',p:350},
 {t:'sl',n:'Schlägerei',i:'f_faust',s:'s_haue'}];
const LEUTE={guenther:'Günther',chantale:'Chantale',uwe:'Uwe',kevin:'Kevin',kowalski:'Kowalski',mandy:'Mandy',horst:'Horst',erwin:'Erwin',ruediger:'Rüdiger',cindy:'Cindy',toni:'Toni',jessica:'Jessica'};
const FARBEN=['#ffc02e','#4fb3e8','#ff6f91','#7ddb6b'];
/* Würfelaugen und der laufende Spielstand */
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};let G=null;
