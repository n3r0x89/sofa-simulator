// ================= „LETZTE RUNDE“: Würfelspiel am Stammtisch =================
// Das Spiel selbst liegt in ../stammtisch/ und läuft hier in einem Rahmen über der Kneipe.
let LR=null;
function lrGo(){if(!KN||LR)return;knMenuClose();save();
 const d=document.createElement('div');d.id='lrbox';d.style.cssText='position:fixed;inset:0;z-index:100000;background:#1f0a08;color:#f4e3c1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:800 17px Nunito,sans-serif;text-align:center;padding:20px';
 d.innerHTML='<div data-lt>Moni wischt den Tisch ab …</div><button class="btn" data-lz>Zurück an den Tresen</button><iframe title="Letzte Runde" allow="autoplay; vibrate" src="../stammtisch/?v='+APPVER+'#kneipe" style="position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden"></iframe>';
 LR={d,f:d.querySelector('iframe'),won:0,sieg:false,n:0};document.body.appendChild(d);d.querySelector('[data-lz]').onclick=lrZu;
 setTimeout(()=>{if(LR&&LR.d===d&&!LR.ok)d.querySelector('[data-lt]').textContent='Der Würfelbecher ist weg. Hast du gerade kein Netz?'},9000)}
function lrZu(){if(!LR)return;const {won,sieg,n,ok}=LR;LR.d.remove();LR=null;if(!KN)return;
 if(!ok)return knSay('Moni: „Dann halt nicht. Der Würfelbecher läuft dir nicht weg.“');
 advance(10);let t='Moni: „Na, schon fertig? Der Stammtisch hält dir den Platz warm.“',sub='';
 if(n){const x=Math.min(15,won)+(sieg?15:0);S.bo=Math.max(0,S.bo-20);if(x)addXP(x);KN.pose.moni=0;KN.mp=won?2:0;
  t=sieg?'Moni: „Du hast die ganze Nacht durchgewürfelt und stehst noch. Ich bin fast ein bisschen feucht geworden. Im Auge, du Ferkel.“':won?'Moni: „'+won+(won===1?' Tisch':' Tische')+' abgezockt. Nicht schlecht für einen, der seinen Namen nicht buchstabieren kann.“':'Moni: „Nicht einen Tisch geschafft? Selbst die Taube würfelt besser. Und die scheißt dabei.“';
  sub='Langeweile −20'+(x?' · XP +'+x:'')}
 clampAll();save();if(!knOpen())return knClose('Sperrstunde! Moni macht das Licht an und brüllt: „RAUS, IHR PENNER!“ Ihr geht. Klaus muss getragen werden.');
 knDraw();knSay(t,sub)}
window.addEventListener('message',e=>{if(!LR||e.origin!==location.origin||e.source!==LR.f.contentWindow||!e.data)return;const m=e.data.lr;
 if(m==='bereit'){LR.ok=true;LR.f.style.visibility='visible';try{LR.f.contentWindow.focus()}catch(x){}}
 else if(m==='ende'){LR.n++;LR.won+=Math.max(0,Math.min(15,+e.data.won||0));LR.sieg=LR.sieg||!!e.data.sieg}
 else if(m==='heim')lrZu()});
// Angebot: Knopf oben in der Kneipe, dazu im Menü von Moni und am Stammtisch
{const _kb=knBar;knBar=function(){_kb.apply(this,arguments);const b=document.getElementById('knbar');if(!b)return;const k=document.createElement('button');k.className='btn pri';k.dataset.lr=1;k.style.cssText='flex:0 0 auto;padding:8px 12px';k.textContent='🎲 Würfeln';k.onclick=()=>{initAudio();snd('pop');lrGo()};b.appendChild(k);
 const i=b.querySelector('div');if(i){i.style.cssText+=';font-size:12px;line-height:1.2;min-width:0;padding:5px 8px';const h=i.querySelector('span');if(h)h.textContent='Leute antippen'}}}
for(const w of['moni','tisch']){const _a=KN_ACTS[w].a;KN_ACTS[w].a=()=>[['lr','🎲 „Letzte Runde“ würfeln',true],..._a()]}
{const _knA=knAct;knAct=function(a){if(a==='lr')return lrGo();return _knA.apply(this,arguments)};try{window.knAct=knAct}catch(e){}}
// Beim ersten Mal fragt Moni von selbst (nicht, solange man sie in der Story erst kennenlernt)
{const _kg=kneipeGo;kneipeGo=function(){const r=_kg.apply(this,arguments);
 if(KN&&!S.kn.lrAsk&&!(S.sto&&!S.sto.end&&!stF().moniMet))setTimeout(()=>{const m=document.getElementById('knmenu');if(!KN||LR||S.kn.lrAsk||!m||m.style.display==='block')return;S.kn.lrAsk=1;save();
  stKnAsk('Neu bei mir: der Stammtisch würfelt um die Wette. „Letzte Runde“ heißt das. Traust du dich, oder hast du keine Eier?',[stO('🎲 Her mit dem Becher!',()=>{lrGo();return{}}),stO('Später, erst saufen',()=>({say:'Wie immer. Oben auf „Würfeln“ tippen, wenn du dich traust.',pose:0}))])},1800);
 return r};try{window.kneipeGo=kneipeGo}catch(e){}}
NEWS.unshift({v:205,t:['🎲 Neu in der Kneipe: „Letzte Runde“ – würfel dich durch die Nacht, sammel Stammgäste und kauf dir den ganzen Block']});
