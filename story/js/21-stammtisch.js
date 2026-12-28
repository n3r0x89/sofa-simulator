// ================= „LETZTE RUNDE“: Würfelspiel am Stammtisch =================
// Das Spiel selbst liegt in ../stammtisch/ und läuft hier in einem Rahmen über der Kneipe.
let LR=null;
function lrGo(){if(LR)return;if(KN)knMenuClose();save();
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
// „Neu im Spiel“: Letzte Runde steht in der Start-Ankündigung unten, hier nur das Übrige
NEWS.unshift({v:207,t:['🍺 Neue Schrift: Alles steht jetzt da wie auf einem runtergekommenen Kneipenschild']},{v:206,t:['📣 „Neu im Spiel“ ist wieder da: Ab jetzt siehst du nach jedem Update, was es Neues gibt','💬 Weniger Gelaber: Sprüche kommen nur noch bei Ereignissen, umschaltbar im Menü']},
 {v:198,t:['🏠 Story-Modus: 30 Tage bis zum Rauswurf – 1.500 € Mietschulden, jeden Tag ein Kapitel, 8 Enden','🦝 Waschbär auf Beutezug, Sammelalbum, Kneipenquiz, Pfand-Rallye und Botengänge']});
// ---------- Ankündigung beim Start (einmal, nur für Leute, die schon gespielt haben) ----------
const LR_NEWS='sofastory_lrnews';
function lrNews(){let seen=1;try{seen=localStorage.getItem(LR_NEWS)}catch(e){}if(seen||LR||!(assiName()||S.day>1))return;
 const d=document.createElement('div');d.id='lrnews';d.style.cssText='position:fixed;inset:0;z-index:99990;background:#0d0403d9;display:flex;align-items:center;justify-content:center;padding:16px';
 d.innerHTML='<div role="dialog" aria-label="Neues Update" style="width:100%;max-width:400px;max-height:94vh;overflow:auto;background:#2b1710;border:2px solid #f2c14e;border-radius:20px;color:#f4e3c1;font:700 16px/1.4 Nunito,sans-serif;text-align:center"><div style="position:relative;height:min(25vh,200px);background:url(../stammtisch/img/kneipe.webp) center 45%/cover;border-radius:18px 18px 0 0;overflow:hidden"><img src="../stammtisch/img/g_moni_2.webp" alt="" style="position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);height:94%"></div><div style="padding:14px 18px 18px"><div style="color:#f2c14e;font-weight:900">Neues Update</div><h2 style="font:400 34px/1.05 \'Assi Schild Kaputt\',\'Assi Schild\',sans-serif;margin:2px 0 8px;color:#fff1d6">Letzte Runde</h2><p style="margin:0 0 14px">Moni hat den Würfelbecher ausgepackt! Zock dich in der Kneipe durch die Nacht, sammel schräge Stammgäste, sauf dir Punkte dazu und kauf dir den ganzen Block.</p><div style="display:grid;gap:10px"><button class="btn pri" data-lj>🎲 Sofort ausprobieren</button><button class="btn" data-ls>Später, ich geh in die Kneipe</button></div><div style="display:grid;grid-template-columns:84px 1fr;gap:12px;align-items:center;text-align:left;margin-top:16px;padding-top:14px;border-top:1px solid #f2c14e55"><img src="sprites/end_gerettet.webp?v='+APPVER+'" alt="" style="width:84px;height:84px;object-fit:cover;border-radius:12px"><div style="font-size:14px;line-height:1.35"><b style="color:#f2c14e;font-size:16px">Auch neu: Story-Modus</b><br>30 Tage bis zum Rauswurf. Jeden Tag ein Kapitel, 8 Enden.</div></div>'+(S.sto?'':'<button class="btn" data-lst style="width:100%;margin-top:10px">🏠 Story ansehen</button>')+'</div></div>';
 document.body.appendChild(d);const zu=()=>{try{localStorage.setItem(LR_NEWS,'1')}catch(e){}d.remove()};
 d.querySelector('[data-lj]').onclick=()=>{initAudio();snd('pop');zu();lrGo()};{const b=d.querySelector('[data-lst]');if(b)b.onclick=()=>{initAudio();snd('pop');zu();S.started=true;S.storyAsk='gezeigt';closeModal();stOffer()}}
 d.querySelector('[data-ls]').onclick=()=>{initAudio();snd('pop');zu()}}
setTimeout(()=>{try{lrNews()}catch(e){}},900);
