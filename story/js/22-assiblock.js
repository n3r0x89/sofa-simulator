// ================= „ASSI-BLOCK“: Brettspiel in der Kneipe =================
// Das Spiel selbst liegt in ../block/ und läuft hier in einem Rahmen über der Kneipe, wie „Letzte Runde“.
let AB=null;
function abGo(){if(AB||LR)return;if(KN)knMenuClose();save();
 const d=document.createElement('div');d.id='abbox';d.style.cssText='position:fixed;inset:0;z-index:100000;background:#1f0a08;color:#f4e3c1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:800 17px Nunito,sans-serif;text-align:center;padding:20px';
 d.innerHTML='<div data-lt>Moni kramt das Brett hervor …</div><button class="btn" data-lz>Zurück an den Tresen</button><iframe title="Assi-Block" allow="autoplay; vibrate; web-share; clipboard-write" src="../block/?a='+APPVER+'#kneipe" style="position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden"></iframe>';
 AB={d,f:d.querySelector('iframe'),n:0,sieg:0};document.body.appendChild(d);d.querySelector('[data-lz]').onclick=abZu;
 setTimeout(()=>{if(AB&&AB.d===d&&!AB.ok)d.querySelector('[data-lt]').textContent='Das Brett klemmt unterm Tresen. Hast du gerade kein Netz?'},12000)}
function abZu(){if(!AB)return;const {n,sieg,ok}=AB;AB.d.remove();AB=null;if(!KN)return spHeim('Assi-Block',n,n?Math.min(30,n*8+sieg*15):0,sieg);
 if(!ok)return knSay('Moni: „Dann halt nicht. Das Brett klebt eh am Tisch fest.“');
 advance(10);let t='Moni: „Lass das Brett ruhig stehen. Die Kippenlöcher waren schon drin.“',sub='';
 if(n){const x=Math.min(30,n*8+sieg*15);S.bo=Math.max(0,S.bo-20);addXP(x);KN.pose.moni=0;KN.mp=sieg?2:0;
  t=sieg?'Moni: „Dir gehört jetzt der ganze Block? Dann kannst du ja endlich deinen Deckel zahlen, du Miethai.“':'Moni: „Verloren beim Brettspiel, verloren im echten Leben. Wenigstens bleibst du dir treu.“';sub='Langeweile −20 · XP +'+x}
 clampAll();save();if(!knOpen())return knClose('Sperrstunde! Moni macht das Licht an und brüllt: „RAUS, IHR PENNER!“ Das Brett bleibt hier.');
 knDraw();knSay(t,sub)}
// Vom Sofa aus übers Handy gespielt: gleiche Belohnung, nur ohne Moni
function spHeim(name,n,x,sieg){if(!n)return;advance(10);S.bo=Math.max(0,S.bo-20);if(x)addXP(x);clampAll();save();toast(sieg?name+' gewonnen! Und dafür nicht mal vom Sofa aufgestanden.':name+' gezockt. Der Akku ist warm, die Hose auch.','Langeweile −20'+(x?' · XP +'+x:''),4000)}
{const _lz=lrZu;lrZu=function(){const l=LR;if(!l||KN)return _lz.apply(this,arguments);l.d.remove();LR=null;spHeim('Letzte Runde',l.n,Math.min(15,l.won)+(l.sieg?15:0),l.sieg)}}
{const _op=openPhone;openPhone=function(){_op.apply(this,arguments);try{if(M.querySelector('[data-sp]'))return;const t=M.querySelector('[data-tinda]');if(!t)return;const r=M.querySelector('[data-rally]'),nach=r?r.closest('.list'):t.parentNode;const d=document.createElement('div');d.dataset.sp=1;d.innerHTML='<h4 style="text-align:left;margin:14px 0 6px">Spiele</h4><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+[['ab','../block/img/p_guenther.webp','Assi-Block','Brettspiel'],['lr','../stammtisch/img/g_moni_2.webp','Letzte Runde','Würfelspiel']].map(g=>'<button class="btn" data-spiel="'+g[0]+'" style="padding:0;overflow:hidden;display:block;width:100%;margin:0"><span style="display:block;height:92px;background:url('+g[1]+') center 100%/auto 98% no-repeat,url(../stammtisch/img/kneipe.webp) center 45%/cover"></span><span style="display:block;padding:7px 4px 9px;line-height:1.15">'+g[2]+'<small style="display:block;font-weight:600;opacity:.8">'+g[3]+'</small></span></button>').join('')+'</div>';nach.after(d);
 d.querySelectorAll('[data-spiel]').forEach(b=>b.onclick=()=>{initAudio();snd('pop');b.dataset.spiel==='ab'?abGo():lrGo()})}catch(e){}};try{window.openPhone=openPhone}catch(e){}}
window.addEventListener('message',e=>{if(!AB||e.origin!==location.origin||e.source!==AB.f.contentWindow||!e.data)return;const m=e.data.ab;
 if(m==='bereit'){AB.ok=true;AB.f.style.visibility='visible';try{AB.f.contentWindow.focus()}catch(x){}}
 else if(m==='ende'){AB.n++;if(e.data.sieg)AB.sieg++}
 else if(m==='heim')abZu()});
// Der Knopf oben fragt jetzt, was gespielt wird. Dazu ein Eintrag bei Moni und am Stammtisch
function abWahl(){stKnAsk('Zocken willst du? Such dir was aus. Aber sabber mir nicht aufs Brett.',[stO('🏚️ Assi-Block: Buden kaufen, Miete kassieren',()=>{abGo();return{}}),stO('🎲 Letzte Runde: würfeln und saufen',()=>{lrGo();return{}}),stO('Doch nur saufen',()=>({say:'Wusste ich’s doch.',pose:0}))])}
{const _kb=knBar;knBar=function(){_kb.apply(this,arguments);const k=document.querySelector('#knbar [data-lr]');if(!k)return;k.textContent='🎲 Zocken';k.onclick=()=>{initAudio();snd('pop');abWahl()}}}
for(const w of['moni','tisch']){const _a=KN_ACTS[w].a;KN_ACTS[w].a=()=>[['ab','🏚️ „Assi-Block“ spielen',true],..._a()]}
{const _knA=knAct;knAct=function(a){if(a==='ab')return abGo();return _knA.apply(this,arguments)};try{window.knAct=knAct}catch(e){}}
NEWS.unshift({v:208,t:['🏚️ Neues Brettspiel in der Kneipe: Bei „Assi-Block“ kaufst du Buden, kassierst Miete und treibst die Nachbarn in die Pleite','🍻 Allein, reihum an einem Handy oder online mit Freunden','📱 Assi-Block und Letzte Runde kannst du jetzt auch vom Sofa aus auf deinem Handy zocken','🖼️ Eigene Bilder statt Emojis in Menüs und Knöpfen']});
// ---------- Ankündigung beim Start (einmal, nur für Leute, die schon gespielt haben und die vorige Ankündigung kennen) ----------
const AB_NEWS='sofastory_abnews';
function abNews(){let seen=1,alt=0;try{seen=localStorage.getItem(AB_NEWS);alt=localStorage.getItem(LR_NEWS)}catch(e){}if(seen||!alt||LR||AB||!(assiName()||S.day>1))return;
 const d=document.createElement('div');d.id='abnews';d.style.cssText='position:fixed;inset:0;z-index:99990;background:#0d0403d9;display:flex;align-items:center;justify-content:center;padding:16px';
 d.innerHTML='<div role="dialog" aria-label="Neues Update" style="width:100%;max-width:400px;max-height:94vh;overflow:auto;background:#2b1710;border:2px solid #f2c14e;border-radius:20px;color:#f4e3c1;font:700 16px/1.4 Nunito,sans-serif;text-align:center"><div style="position:relative;height:min(32vh,250px);background:url(../stammtisch/img/kneipe.webp) center 45%/cover;border-radius:18px 18px 0 0;overflow:hidden"><img src="../block/img/p_chantale.webp" alt="" style="position:absolute;left:5%;bottom:-8px;height:72%"><img src="../block/img/p_ruediger.webp" alt="" style="position:absolute;right:5%;bottom:-8px;height:72%"><img src="../block/img/p_guenther.webp" alt="" style="position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);height:96%"></div><div style="padding:14px 18px 18px"><div style="color:#f2c14e;font-weight:900">Neues Update</div><h2 style="font:400 34px/1.05 \'Assi Schild Kaputt\',\'Assi Schild\',sans-serif;margin:2px 0 8px;color:#fff1d6">Assi-Block</h2><p style="margin:0 0 14px">Das neue Brettspiel in der Kneipe! Kauf runtergekommene Buden, kassier Miete, setz den Nachbarn Ratten ins Haus und hau ab, wenn du selbst zahlen sollst. Allein oder online mit Freunden.</p><div style="display:grid;gap:10px"><button class="btn pri" data-lj>🏚️ Sofort spielen</button><button class="btn" data-ls>Später in der Kneipe</button></div></div></div>';
 document.body.appendChild(d);const zu=()=>{try{localStorage.setItem(AB_NEWS,'1')}catch(e){}d.remove()};
 d.querySelector('[data-lj]').onclick=()=>{initAudio();snd('pop');zu();abGo()};d.querySelector('[data-ls]').onclick=()=>{initAudio();snd('pop');zu()}}
setTimeout(()=>{try{abNews()}catch(e){}},950);
