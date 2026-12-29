/* ===== Töne: Geräusche aus ton/, Musik im Hintergrund =====
   klang('wuerfel') spielt eine zufällige Fassung aus der Liste. Neue Geräusche: Datei in ton/ legen und unten eintragen */
const KLANG={/* Name: [Lautstärke, Dateien …] */
 tick:[.35,'tick'],wuerfel:[.9,'wuerfel1','wuerfel2','wuerfel3'],schritt:[.5,'schritt1','schritt2','schritt3','schritt4'],karte:[.7,'karte1','karte2'],
 brief:[.8,'brief'],klingel:[.7,'klingel1','klingel2','klopf1'],klopf:[.8,'klopf1'],stempel:[.8,'stempel'],kasse:[.7,'kasse'],geld:[.6,'geld1','geld2'],muenzen:[.55,'muenzen','muenzen2'],
 bau:[.7,'bau1','bau2'],hammer:[.9,'hammer'],auf:[.8,'auf1','auf2'],schluck:[.8,'schluck1','schluck2'],ruelps:[.75,'ruelps1','ruelps2','ruelps3'],prost:[.6,'prost1','prost2'],
 gitter:[.8,'gitter1','gitter2'],sirene:[.4,'sirene'],bus:[.6,'bus','bus2'],kuckuck:[.6,'kuckuck'],flucht:[.8,'flucht'],klatsch:[.8,'klatsch'],kaputt:[.7,'kaputt'],
 pech:[.6,'pech'],jubel:[.6,'jubel'],lachen:[.6,'lachen1','lachen2','lachen3'],heulen:[.7,'heulen'],pfand:[.7,'pfand1','pfand2'],spaeti:[.7,'spaeti'],sperrmuell:[.6,'sperrmuell'],tusch:[.7,'tusch'],taube:[.7,'taube'],kichern:[.6,'kichern'],handy:[.6,'handy'],furz:[.8,'furz1','furz2','furz3']};
const PUFFER={},LETZT={};let tonLaedt=false,musikE=null,musikV=null;
const still=()=>SIM||!M.ton;
/* Töne dürfen am Handy erst nach dem ersten Antippen starten */
function tonAn(){if(SIM)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running'&&!document.hidden)ac.resume();
 if(!tonLaedt){tonLaedt=true;const hol=n=>fetch('ton/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((j,n)=>ac.decodeAudioData(b,j,n))).then(b=>{PUFFER[n]=b}).catch(()=>{});
  Promise.all([...new Set(Object.values(KLANG).flatMap(k=>k.slice(1)))].map(hol))}
 musik_()}catch(e){}}
function spiele(n,v,ab){const b=PUFFER[n];if(!b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=n==='tick'||/^schritt/.test(n)?.94+Math.random()*.12:1;g.gain.value=v;s.connect(g).connect(ac.destination);s.start(ac.currentTime+ab/1000)}
/* klang('bau',200): erst nach 200 Millisekunden */
function klang(n,ab=0,v=1){if(still()||!ac)return;try{const k=KLANG[n],L=k.slice(1);const zz=()=>L[Math.floor(Math.random()*L.length)];let d=zz();if(L.length>1)while(d===LETZT[n])d=zz();LETZT[n]=d;spiele(d,k[0]*v,ab)}catch(e){}}
/* Musik: läuft als Audio-Datei, damit das Handy sie nicht komplett in den Speicher laden muss */
function musik_(){if(!ac||SIM)return;try{const an=M.ton&&M.musik!==0&&!document.hidden;if(an&&!musikE){musikE=new Audio('ton/musik.mp3');musikE.loop=true;musikV=ac.createGain();musikV.gain.value=0;ac.createMediaElementSource(musikE).connect(musikV).connect(ac.destination)}
 if(!musikE)return;musikV.gain.setTargetAtTime(an?.2:0,ac.currentTime,.4);if(an&&musikE.paused)musikE.play().catch(()=>{});if(!an)musikE.pause()}catch(e){}}
/* Prost: Flasche auf, Schluck, manchmal ein Rülpser */
function prost(){klang('auf');klang('schluck',380);if(Math.random()<.5)klang('ruelps',1050)}
/* Wer oder was gerade auf der Karte ist, macht sein eigenes Geräusch */
const BESUCH={w_taube:'taube',w_kobold:'kichern',w_ralle:'ruelps',w_uwe:'furz',w_rudi:'prost',g_polizei_0:'sirene',g_gericht_0:'kuckuck'};
function neuTon(mehr,bild){if(!mehr.neu)return;if(mehr.karte==='kl'){klang('klingel');if(BESUCH[bild])klang(BESUCH[bild],1000)}else if(mehr.karte==='br')klang('brief');else klang('karte')}
