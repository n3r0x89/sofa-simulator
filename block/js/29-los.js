/* ===== Klicks, Spielstand laden, los geht’s ===== */
addEventListener('pointerdown',tonAn,true);addEventListener('click',tonAn,true);
app.addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w&&!w.disabled&&warten){const r=warten;warten=null;schnell=false;klang('tick');return r(+w.dataset.w)}
 const b=e.target.closest('[data-a]');if(b){if(!b.classList.contains('sh'))klang('tick');if(b.classList.contains('sh')&&e.target!==b)return;A[b.dataset.a](b.dataset.i);if(b.dataset.a!=='neu'&&b.dataset.a!=='weiter')zeig();if(b.dataset.a!=='raus')save();return}
 if(scr==='brett'&&!warten){schnell=true;setTimeout(()=>schnell=false,2500)}});
addEventListener('resize',()=>{if(scr==='brett')brett()});
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){M={...M,...d.M};G=d.G&&d.G.v===4?d.G:null;merk()}}catch(e){}
onLink();zeig();
/* Bilder im Hintergrund vorladen, damit Karten und Ereignisse sofort da sind */
setTimeout(async()=>{const L=['k_kl','k_br','kf_kl','kf_br','kf_st','klammer','stempel','leder',...[0,1,2,3,4,5,6,7].map(n=>'v_'+n),...[0,1,2,3,4,5].map(n=>'e_'+n),...KLINGEL.map(k=>k.w),...BRIEF.map((_,n)=>brBild(n)),'dennis_0','dennis_1','g_moni_0','g_moni_1','g_moni_2','g_moni_3','g_gericht_3'];for(const n of L)await new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='img/'+n+'.webp'})},1500);
melde('bereit');
if('serviceWorker'in navigator&&onGeht()&&location.hostname!=='localhost')navigator.serviceWorker.register('sw.js').catch(()=>{});
