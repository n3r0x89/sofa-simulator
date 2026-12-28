// ================= MINIGAMES =================
const MI=$('mini'),mcv=$('minicv'),mc=mcv.getContext('2d'),mui=$('miniui'),mbt=$('minibtns');
let MG=null;
function miniOpen(){busyUI=true;MI.style.display='block';const r=MI.getBoundingClientRect();mcv.width=r.width;mcv.height=r.height;mbt.innerHTML='';mui.textContent=''}
function miniClose(){MI.style.display='none';MG=null;busyUI=false;mbt.innerHTML=''}
function mpos(e){const r=mcv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
mcv.addEventListener('pointerdown',e=>{if(MG&&MG.down)MG.down(mpos(e))});
mcv.addEventListener('pointermove',e=>{if(MG&&MG.move)MG.move(mpos(e))});
function mspr(key,x,y,w,h){const i=SP[key];if(i&&i.complete&&i.naturalWidth){mc.drawImage(i,x,y,w,h);return true}return false}
function mbtn(label,fn,cls='btn pri'){const b=document.createElement('button');b.className=cls;b.textContent=label;b.onclick=()=>{initAudio();fn()};mbt.appendChild(b)}

// ---------- Drunk tasks ----------
const TASKS=[['swat','fly','Fliegen klatschen'],['swat','roach','Kakerlaken klatschen'],['swat','mosquito','Mücken klatschen'],['swat','dustbunny','Staubmäuse klatschen'],['count','drop','Tropfen zählen'],['count','pigeon','Tauben zählen']];
function offerDrunkTask(){if(busyUI||VISIT||CARD||PUKE){S.taskDone=false;return}const t=TASKS[S.taskIdx%TASKS.length];S.taskIdx++;
  showCard('Suff-Aufgabe','Du bist hackedicht, du Schnapsdrossel. Zeit für Großes: '+t[2]+'. Bringt kein Geld, wie alles, was du machst.',[{t:'Los geht’s',f:()=>{setTimeout(()=>t[0]==='swat'?swat(t[1],t[2]):countGame(t[1],t[2]),50);return{}}},{t:'Keinen Bock',f:()=>({say:'Natürlich nicht.'})}])}
function swat(kind,title){miniOpen();const Wm=mcv.width,Hm=mcv.height,dur=R(12,14);let t0=performance.now(),hits=0;const bugs=[];for(let i=0;i<6;i++)bugs.push(nb());
  function nb(){return{x:R(30,Wm-30),y:R(60,Hm-60),vx:R(-160,160),vy:R(-160,160),dead:0}}
  mui.textContent=title;
  let tool={x:Wm*.5,y:Hm*.8,t:-9},buzzT=.3;
  MG={move:p=>{tool.x=p.x;tool.y=p.y},down:p=>{tool={x:p.x,y:p.y,t:performance.now()/1000};let hit=false;for(const b of bugs)if(!b.dead&&Math.hypot(p.x-b.x,p.y-b.y)<36){b.dead=1;hits++;hit=true;snd('slap');vib(30);{const z=L.stainZone||{x:0,y:0,w:W,h:L.wall-20};S.splats.push({x:z.x+p.x/Wm*z.w,y:z.y+p.y/Hm*z.h,k:kind,v:1+(Math.random()<.5?1:0)})};if(S.splats.length>40)S.splats.shift();setTimeout(()=>bugs.push(nb()),400)}if(!hit)snd('pop')},
   step:dt=>{const el=(performance.now()-t0)/1000;if(kind==='fly'||kind==='mosquito'){buzzT-=dt;if(buzzT<=0&&bugs.some(b=>!b.dead)){buzzT=R(.7,1.6);snd('buzz')}}const rm=SP.room;if(rm&&rm.naturalWidth){const sc=Math.max(Wm/rm.naturalWidth,Hm/(rm.naturalHeight*.55));mc.drawImage(rm,0,0,rm.naturalWidth,rm.naturalHeight*.55,(Wm-rm.naturalWidth*sc)/2,0,rm.naturalWidth*sc,rm.naturalHeight*.55*sc);mc.fillStyle='rgba(0,0,0,.25)';mc.fillRect(0,0,Wm,Hm)}else{mc.fillStyle='#d8c08a';mc.fillRect(0,0,Wm,Hm);mc.fillStyle='#0002';for(let x=0;x<Wm;x+=30)mc.fillRect(x,0,15,Hm)}
    for(const b of bugs){if(b.dead){const sk=splatKey(kind,b.v||(b.v=1+(Math.random()<.5?1:0)));if(sk&&(kind==='fly'||kind==='roach'||kind==='mosquito')){const s=kind==='roach'?52:38;mc.drawImage(SP[sk],b.x-s/2,b.y-s/2,s,s*SP[sk].naturalHeight/SP[sk].naturalWidth)}else{mc.fillStyle='#3a1a0a';mc.beginPath();mc.ellipse(b.x,b.y,10,7,0,0,7);mc.fill()}continue}b.x+=b.vx*dt;b.y+=b.vy*dt;if(Math.random()<.03){b.vx=R(-200,200);b.vy=R(-200,200)}if(b.x<20||b.x>Wm-20)b.vx*=-1;if(b.y<50||b.y>Hm-20)b.vy*=-1;
     if(!mspr(kind,b.x-20,b.y-20,40,40)){mc.fillStyle=kind==='dustbunny'?'#999':kind==='roach'?'#5a3010':'#222';mc.beginPath();mc.ellipse(b.x,b.y,kind==='roach'?14:9,kind==='roach'?8:6,0,0,7);mc.fill();if(kind!=='roach'&&kind!=='dustbunny'){mc.fillStyle='#cde8';mc.beginPath();mc.ellipse(b.x-6,b.y-7,7,4,-.5,0,7);mc.ellipse(b.x+6,b.y-7,7,4,.5,0,7);mc.fill()}}}
    drawSwatTool(kind==='roach'?'roach':'fly',tool.x,tool.y,performance.now()/1000-tool.t);
    mui.textContent=title+' · '+hits+' · '+Math.max(0,Math.ceil(dur-el))+' s';
    if(el>=dur){const b=Math.round(clamp(12+hits*.6,12,18));S.st.tasks++;miniClose();toast(hits+' erwischt. Mehr Tote als Frauen in deinem Leben.',fx({bo:-b,xp:3}));checkAch()}}};}
function countGame(kind,title){miniOpen();const Wm=mcv.width,Hm=mcv.height,n=RI(4,11);let shown=0,t0=performance.now(),items=[],next=0;mui.textContent=title+': gut aufpassen!';
  MG={step:dt=>{const el=(performance.now()-t0)/1000;mc.fillStyle=kind==='drop'?'#2a3a4a':'#9cc8ea';mc.fillRect(0,0,Wm,Hm);
    if(shown<n&&el>next){items.push({x:R(40,Wm-40),y:kind==='drop'?-20:R(Hm*.3,Hm*.7),vx:kind==='pigeon'?(Math.random()<.5?-1:1)*R(120,220):0,born:el});shown++;next=el+R(.4,1.1)}
    for(const it of items){if(kind==='drop'){it.y+=420*dt;if(!mspr('drop',it.x-10,it.y-14,20,28)){mc.fillStyle='#7cf';mc.beginPath();mc.ellipse(it.x,it.y,6,10,0,0,7);mc.fill()}}else{it.x+=it.vx*dt;if(!mspr('pigeon',it.x-24,it.y-24,48,48)){mc.fillStyle='#8a8f99';mc.beginPath();mc.ellipse(it.x,it.y,20,12,0,0,7);mc.fill()}}}
    if(shown>=n&&el>next+1.5&&!MG.asked){MG.asked=1;mui.textContent='Wie viele '+(kind==='drop'?'Tropfen':'Tauben')+'?';const opts=[n,n+1,n-1,n+2].sort(()=>Math.random()-.5);opts.forEach(o=>mbtn(String(o),()=>{const ok=o===n;S.st.tasks++;miniClose();toast(ok?'Richtig, '+n+'! Die letzte Hirnzelle hat noch mal gezuckt.':'Falsch, es waren '+n+', du besoffene Dumpfbacke.',fx({bo:ok?-18:-12,xp:ok?4:1}));checkAch()}))}}}}

// ---------- Scratch card ----------
function scratch(n){if(n<=0)return;miniOpen();const Wm=mcv.width,Hm=mcv.height;const roll=Math.random();const win=roll<.025?50:roll<.25?3:0;
  const cw=Math.min(300,Wm-40),ch=180,x0=(Wm-cw)/2,y0=(Hm-ch)/2;const cover=document.createElement('canvas');cover.width=cw;cover.height=ch;const g=cover.getContext('2d');g.fillStyle='#b0b0b8';g.fillRect(0,0,cw,ch);g.fillStyle='#888';g.font='800 18px Nunito,sans-serif';g.textAlign='center';g.fillText('RUBBELN!',cw/2,ch/2);let cleared=0,done=false;
  mui.textContent='Rubbellos – mit dem Finger freirubbeln';
  const rub=p=>{g.globalCompositeOperation='destination-out';g.beginPath();g.arc(p.x-x0,p.y-y0,22,0,7);g.fill();cleared++;snd('pop');if(cleared>28&&!done){done=true;setTimeout(()=>{miniClose();if(win){S.money+=win;snd('cash');toast('GEWINN! '+eur(win),'Uwe wäre neidisch.')}else toast('Niete. Wie du. Passt.');if(n>1)setTimeout(()=>scratch(n-1),1200)},900)}};
  MG={down:rub,move:p=>rub(p),step:()=>{mc.fillStyle='#000c';mc.fillRect(0,0,Wm,Hm);mc.fillStyle='#ffe9a8';mc.fillRect(x0,y0,cw,ch);mc.fillStyle='#2a1a08';mc.font='900 34px "Assi Schild",sans-serif';mc.textAlign='center';mc.fillText(win?eur(win):'NIETE',Wm/2,y0+ch/2+12);mc.drawImage(cover,x0,y0)}};
  mbtn('Aufgeben',()=>{if(!done){cleared=99;rub({x:0,y:0})}},'btn')}

// ---------- Console games ----------
function openGames(){if(!S.furn.console){toast('Ohne Konsole ist der Controller nur ein Briefbeschwerer.');S.right='empty';return}
  openModal(`<h2>Konsole</h2><p>Bestwerte: Flaschen-Flug ${S.best.flight} · Assi-Pong ${S.best.pong} · Bierfänger ${S.best.catch}</p><div class="list"><button class="btn pri" data-g="flight">Flaschen-Flug</button><button class="btn pri" data-g="pong">Assi-Pong</button><button class="btn pri" data-g="catch">Bierfänger</button></div>${closeBtn}`,()=>bindAll({'[data-g]':el=>{closeModal();({flight:gFlight,pong:gPong,catch:gCatch})[el.dataset.g]()},'[data-x]':closeModal}))}
function gameOver(k,score,name){S.st.games++;const best=score>S.best[k];if(best)S.best[k]=score;miniClose();toast(name+': '+score+' Punkte'+(best?' – neuer Bestwert!':''),fx({bo:-25,xp:5}));checkAch()}
function gFlight(){miniOpen();const Wm=mcv.width,Hm=mcv.height;let y=Hm/2,vy=0,pipes=[],t=0,score=0,alive=true;mui.textContent='Flaschen-Flug · tippen zum Flattern';mbtn('Aufhören',miniClose,'btn');
  MG={down:()=>{vy=-330;snd('pop')},step:dt=>{t+=dt;mc.fillStyle='#9cc8ea';mc.fillRect(0,0,Wm,Hm);if(!alive)return;vy+=900*dt;y+=vy*dt;
   if(!pipes.length||pipes[pipes.length-1].x<Wm-220)pipes.push({x:Wm+40,gap:R(120,Hm-180),p:0});
   for(const p of pipes){p.x-=150*dt;for(const[yy,hh]of[[0,p.gap-80],[p.gap+80,Hm]]){mc.fillStyle='#e7b52a';mc.fillRect(p.x,yy,60,hh-yy);mc.fillStyle='#b88a14';for(let k=yy;k<hh;k+=30)mc.fillRect(p.x,k,60,4)}
    if(!p.p&&p.x+60<60){p.p=1;score++;snd('pop')}if(60+14>p.x&&60-14<p.x+60&&(y<p.gap-80||y>p.gap+80))alive=false}
   pipes=pipes.filter(p=>p.x>-80);mc.save();mc.translate(60,y);mc.rotate(clamp(vy/600,-.6,.8));if(!mspr('bottle_1',-12,-30,24,60)){mc.fillStyle='#5a2f0e';mc.fillRect(-8,-20,16,40);mc.fillStyle='#f2d34a';mc.fillRect(-8,-2,16,10)}mc.fillStyle='#fff';mc.beginPath();mc.ellipse(-14,-4+Math.sin(t*30)*4,10,5,0,0,7);mc.fill();mc.restore();
   mui.textContent='Flaschen-Flug · '+score;if(y>Hm||y<0)alive=false;if(!alive){snd('clink');setTimeout(()=>gameOver('flight',score,'Flaschen-Flug'),600)}}}}
function gPong(){miniOpen();const Wm=mcv.width,Hm=mcv.height;let px=Wm/2,cx2=Wm/2,bx=Wm/2,by=Hm/2,vx=R(-160,160),vy=260,me=0,cpu=0;mui.textContent='Assi-Pong · ziehen zum Steuern';mbtn('Aufhören',miniClose,'btn');
  const reset=d=>{bx=Wm/2;by=Hm/2;vx=R(-180,180);vy=260*d};
  MG={move:p=>px=p.x,down:p=>px=p.x,step:dt=>{mc.fillStyle='#1d4a2a';mc.fillRect(0,0,Wm,Hm);mc.fillStyle='#fff3';mc.fillRect(0,Hm/2-1,Wm,2);
   bx+=vx*dt;by+=vy*dt;if(bx<10||bx>Wm-10)vx*=-1;cx2+=clamp(bx-cx2,-200*dt,200*dt);
   if(by>Hm-50&&by<Hm-30&&Math.abs(bx-px)<55&&vy>0){vy=-Math.abs(vy)*1.05;vx+=(bx-px)*4;snd('pop')}
   if(by<50&&by>30&&Math.abs(bx-cx2)<55&&vy<0){vy=Math.abs(vy)*1.03;snd('pop')}
   if(by>Hm){cpu++;reset(-1)}if(by<0){me++;reset(1)}
   mc.fillStyle='#5a2f0e';mc.fillRect(px-50,Hm-46,100,12);mc.fillRect(cx2-50,34,100,12);mc.fillStyle='#ccc';mc.beginPath();mc.arc(bx,by,9,0,7);mc.fill();
   mui.textContent='Du '+me+' : '+cpu+' CPU';if(me>=5||cpu>=5){const s=me;MG.step=()=>{};setTimeout(()=>gameOver('pong',s,me>=5?'Assi-Pong gewonnen':'Assi-Pong verloren'),500)}}}}
function gCatch(){miniOpen();const Wm=mcv.width,Hm=mcv.height;let px=Wm/2,items=[],t=0,score=0,lives=5,next=0;mui.textContent='Bierfänger';mbtn('Aufhören',miniClose,'btn');
  MG={move:p=>px=p.x,down:p=>px=p.x,step:dt=>{t+=dt;mc.fillStyle='#3a2b20';mc.fillRect(0,0,Wm,Hm);if(t>next){items.push({x:R(20,Wm-20),y:-20,b:Math.random()<.25,v:R(160,260)+t*4});next=t+R(.4,.9)}
   for(const it of items){it.y+=it.v*dt;if(it.b){mc.fillStyle='#3a8a2a';mc.beginPath();mc.arc(it.x,it.y,14,0,7);mc.fill();mc.fillStyle='#6b4';mc.fillRect(it.x-3,it.y+8,6,14)}else if(!mspr('bottle_1',it.x-10,it.y-26,20,52)){mc.fillStyle='#5a2f0e';mc.fillRect(it.x-7,it.y-20,14,40)}
    if(it.y>Hm-60&&it.y<Hm-20&&Math.abs(it.x-px)<55){it.gone=1;if(it.b){lives--;snd('bad')}else{score++;snd('clink')}}else if(it.y>Hm+20){it.gone=1;if(!it.b)lives--}}
   items=items.filter(i=>!i.gone);if(!mspr('sixpack_0',px-46,Hm-98,92,95)){mc.fillStyle='#2f5a2a';mc.fillRect(px-55,Hm-50,110,40)}
   mui.textContent='Bierfänger · '+score+' · '+'♥'.repeat(Math.max(0,lives));if(lives<=0){MG.step=()=>{};setTimeout(()=>gameOver('catch',score,'Bierfänger'),400)}}}}