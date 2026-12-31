/* ===== Spielstand, Geld, Miete, Schulden ===== */
const KEY='assi_block_p1',$=s=>document.querySelector(s),app=$('#app'),N=FELDER.length;
let M={ton:1,musik:1,sp:0,sieg:0,tipp:{},intro:0,wahl:'guenther',geg:2,mod:'bot',dauer:1,karten:1,erh:1,verst:1,tut:1,mak:1,sab:1,wet:1,hyp:1,z:{},mk:''},SIM=false,scr='menu',warten=null,schnell=false,lauf=0,ac=null,pan={},sheet='';
/* Gespeichert wird immer der Stand vom Zuganfang (GS), nie mitten im Zug */
let GS='null';const merk=()=>{if(!SIM&&!ON)GS=JSON.stringify(G||null)},save=()=>{if(!SIM)try{localStorage.setItem(KEY,`{"M":${JSON.stringify(M)},"G":${GS}}`)}catch(e){}};
/* In der Kneipe des Assi Simulators läuft das Spiel in einem Rahmen (Adresse endet auf #kneipe) und meldet sich dort */
const EB=window.parent!==window&&location.hash==='#kneipe',melde=(ab,x)=>{if(EB)try{parent.postMessage({ab,...x},location.origin)}catch(e){}};
/* Zufall der Spielregeln. Online rechnet jedes Handy mit derselben Zahlenfolge, deshalb hier nie Math.random nehmen */
let ZUF=Math.random;const rnd=n=>Math.floor(ZUF()*n),misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},pick=a=>a[rnd(a.length)],glueck=p=>ZUF()<p,eu=n=>n.toLocaleString('de-DE')+'\u00a0€',warte=ms=>new Promise(r=>setTimeout(r,ms));
/* Pause zwischen Schritten. Hält an, solange ein Fenster offen ist, und bricht ab, wenn das Spiel verlassen wurde */
async function z(ms){if(SIM)return;const l=lauf;await warte(schnell?ms/5:ms);while(sheet&&!SIM&&l===lauf)await warte(120);if(l!==lauf)throw'ende'}
const da=()=>G.sp.filter(p=>!p.raus),besitz=i=>G.bes[i],name=p=>p.du?'Du':p.n;
const buden=p=>Object.keys(G.bes).filter(i=>G.bes[i].o===p.id).map(Number);
const satz=(p,g)=>FELDER.every((f,i)=>f.g!==g||(besitz(i)&&besitz(i).o===p.id));
/* Länge: kurz, normal, oder bis nur einer übrig ist */
const DAUER=[['Kurz',15,10],['Normal',25,16],['Bis alle pleite',0,12]],mal=()=>G.erh===0?1:G.max?(G.r>=G.hoch?2:1):Math.pow(2,Math.floor((G.r-1)/G.hoch));
const aus0=i=>Math.round(FELDER[i].p*REGEL.ausbau/5)*5,auskost=i=>{const b=besitz(i);return b&&mk(G.sp.find(x=>x.id===b.o),'pfusch')?Math.round(aus0(i)*.8/5)*5:aus0(i)};
function miete(i){const b=besitz(i),f=FELDER[i];return stufenMiete(i,b.l,satz(G.sp.find(x=>x.id===b.o),f.g))}
const wert=i=>besitz(i).h?FELDER[i].p-loesegeld(i):FELDER[i].p+besitz(i).l*aus0(i),reich=p=>p.geld+buden(p).reduce((a,i)=>a+wert(i),0);
function geld(p,n){if(!n)return;p.geld+=n;flieg(p,n)}
const H={glueck,geld,bier:(p,n)=>{p.bier=Math.min(bierMax(p),p.bier+n)},anderer:(p,n)=>{const o=pick(da().filter(x=>x!==p));if(o)geld(o,-Math.min(-n,Math.max(0,o.geld)))},klau:(p,n)=>{const o=misch(da().filter(x=>x!==p)).sort((a,b)=>b.geld-a.geld)[0];if(o){n=Math.min(n,Math.max(0,o.geld));geld(o,-n);geld(p,n)}},
 alle(p,n){for(const o of da().filter(x=>x!==p)){const b=n>0?Math.min(n,Math.max(0,o.geld)):n;geld(o,-b);geld(p,b)}},
 async gehe(p,i,rueck){while(p.pos!==i){p.pos=(p.pos+(rueck?N-1:1))%N;if(!SIM){geh(schnell?40:110);await z(130)}}}};
/* Schulden: erst mit Straßen bezahlen oder selbst aussuchen (22c), dann Notverkauf zum halben Preis, sonst raus */
async function kasse(p,an){if(p.geld>=0)return;const vk=[],an2=mk(p,'hehl')?.8:.5;if(buden(p).length)await begleichen(p,an,an2);if(p.geld>=0)return;
 for(const i of buden(p).sort((a,b)=>besitz(b).l-besitz(a).l))while(p.geld<0&&besitz(i).l>0){p.geld+=Math.round(aus0(i)*an2/5)*5;vk.push(AUSBAU[besitz(i).l]+' '+FELDER[i].n);besitz(i).l--}
 for(const i of buden(p).filter(i=>!besitz(i).h).sort((a,b)=>wert(a)-wert(b))){if(p.geld>=0)break;const w=Math.round(wert(i)*an2/5)*5;p.geld+=w;delete G.bes[i];vk.push(FELDER[i].n)}
 if(p.geld<0){buden(p).forEach(i=>delete G.bes[i]);if(an)an.geld=Math.max(0,an.geld+p.geld);p.raus=true;p.ra=G.ra=(G.ra||0)+1;p.geld=0;klang('kaputt');klang('heulen',500);await sag(p,'e_0','Pleite!',(p.du?'Du bist':p.n+' ist')+' raus und schläft ab jetzt unter der Brücke.'.replace('schläft',p.du?'schläfst':'schläft'));if(an)zaehl(an,'pleite');await wetteAus('pleite',p);return}
 if(vk.length)await sag(p,'e_2','Notverkauf',`${name(p)} ${p.du?'musst':'muss'} verscherbeln: ${vk.join(', ')}. ${an2>.5?'Der Hehler zahlt gut.':'Halber Preis, volle Schande.'}`)}
async function zahl(p,n,an){geld(p,-n);if(an)geld(an,n);klang('geld');await z(500);await kasse(p,an)}
