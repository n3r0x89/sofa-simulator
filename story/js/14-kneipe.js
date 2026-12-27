// ================= KNEIPE „ZUM FEUCHTEN FURZ“ =================
const KN_P={batch:{n:'Rüdiger',x:0,h:40},moni:{n:'Wirtin Moni',x:68,h:40},klaus:{n:'Klaus',x:22,h:38},ralle:{n:'Schläger-Ralle',x:44,h:41},erwin:{n:'Zocker-Erwin',x:0,h:37}};
let KN=null;
function knOpen(){const h=S.hour;return h>=10||h<3}
function kneipeGo(){if(!S.kn)S.kn={deckel:0,ban:-1,rep:0};
 if(S.kn.ban>=S.day){toast('Hausverbot! Moni hat dein Foto an der Tür hängen. Mit Hörnern drauf.','Noch bis Tag '+(S.kn.ban+1),4000);return}
 if(!knOpen()){toast('Die Kneipe hat zu. Selbst Klaus schläft um die Zeit. Irgendwo.','Auf ab 10 Uhr',3500);return}
 closeModal();busyUI=true;advance(3);snd('bell');stat('kneipe');document.getElementById('app').classList.add('knOn');try{layout()}catch(e){}
 const late=S.hour>=23||S.hour<3;const ppl=['moni','batch','klaus','ralle','erwin'];
 KN={ppl,show:null,pose:{moni:0,klaus:late&&Math.random()<.5?1:0,ralle:0,erwin:0},round:0};
 const st=document.getElementById('stage');const d=document.createElement('div');d.id='kneipe';
 d.style.cssText='position:absolute;inset:0;z-index:50;overflow:hidden;background:#1a0f08';
 const sw=st.clientWidth,sh=st.clientHeight;let w=sw,h=w*1671/941;if(h<sh){h=sh;w=h*941/1671}
 const IM='<img src="sprites/kneipe5.jpg?v='+APPVER+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
 d.innerHTML=`<div id="knw" style="position:absolute;left:${(sw-w)/2}px;bottom:0;width:${w}px;height:${h}px">${IM}">
  <div id="knm" style="position:absolute;inset:0;pointer-events:none"></div><div id="knb" style="position:absolute;inset:0"></div>
  <div id="knp" style="position:absolute;inset:0;pointer-events:none"></div><canvas id="kncv" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas></div>
  <canvas id="knh" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:34%;pointer-events:none"></canvas><div id="knui" style="position:absolute;left:8px;right:8px;top:72px;max-height:34%;overflow:auto;background:rgba(25,15,8,.86);border:1px solid #f2c14e55;border-radius:14px;padding:8px 10px;font-size:14px"></div><div id="knmenu" style="position:absolute;left:8px;right:8px;top:34%;display:none;background:rgba(25,15,8,.94);border:1px solid #f2c14e88;border-radius:14px;padding:8px"></div><div id="knbar" style="position:absolute;left:8px;right:8px;top:6px;display:flex;gap:8px;align-items:center"></div>`;
 st.appendChild(d);d.addEventListener('click',knTap);knDraw();const da=ppl.filter(k=>k!=='moni').map(k=>KN_P[k].n.replace('Schläger-','').replace('Zocker-',''));knSay((da.length?'Heute da: '+da.join(', ')+'. ':'')+pick(['Moni: „Na, wen haben wir denn da? Der Penner von gegenüber. Setz dich, aber fass nix an.“','Moni: „Ach du Scheiße. Du schon wieder. Bier?“','Klaus hebt sein Glas: „Prost, Kollege! Du siehst ja noch schlimmer aus als ich!“']))}
function knDraw(){const m=document.getElementById('knm'),box=document.getElementById('knp');if(!m||!box)return;const kb=document.getElementById('knb');setTimeout(()=>{const e=kb&&kb.querySelector('[data-kbeer]');if(e)e.onclick=()=>{initAudio();knSip()}},0);if(kb)kb.innerHTML=false?`<img src="sprites/bottle_${[5,4,2,0][KN.beer]}.webp" alt="" data-kbeer style="pointer-events:auto;cursor:pointer;position:absolute;left:${520/941*100}%;top:${870/1672*100}%;height:${190/1672*100}%;transform:rotate(-4deg)">`:'';
 // Moni steht hinterm Tresen: Unterkörper wird vom Tresen verdeckt
 const pct=(x,y,h)=>`left:${x/941*100}%;top:${y/1672*100}%;height:${h/1672*100}%`;
 const mp=KN.pose.moni===1?3:(KN.mp!=null?KN.mp:0);if(mp===1&&!KN.mpT)KN.mpT=setTimeout(()=>{if(!KN)return;KN.mpT=0;if(KN.mp===1){KN.mp=0;knDraw()}},1400);
 const K5={"moni_0":[545,426,333],"moni_bier":[482,440,398],"moni_wut":[394,338,505],"moni_lach":[511,452,391],"moni_flirt":[456,423,409],"batch_prost":[119,681,652],"batch_laber":[122,690,833],"batch_selfie":[102,710,720],"batch_kuss":[122,748,726],"batch_koma":[75,899,900],"tisch_klaus":[-53,542,640],"tisch_arm":[-31,709,594],"tisch_ralle":[-55,576,616],"erwin_spiel":[134,567,257],"erwin_pleite":[-6,547,322],"moni_bier_top":[538,771,170]};const im=(who,k,top)=>{const r=K5[k];return`<img src="sprites/k5_${k}.webp?v=${APPVER}" alt="" ${top?"":`data-kp="${who}"`} style="position:absolute;left:${r[0]/941*100}%;top:${r[1]/1671*100}%;width:${r[2]/941*100}%;pointer-events:none;${k.startsWith('moni_bier')?'animation:knPut .35s ease-out':''}">`};
 const mk=["moni_0","moni_bier","moni_lach","moni_wut","moni_flirt"][mp]||"moni_0";m.innerHTML="";
 let h='';
 h+=im('erwin',KN.pose.erwin===1?'erwin_pleite':'erwin_spiel');
 {const kr=KN.kr;const tp=kr===3?0:kr===2?2:(kr===0||kr===1)?1:(KN.pose.klaus===1?2:1);h+=im('tisch',['tisch_klaus','tisch_arm','tisch_ralle'][tp])}
 h+=im('moni',mk);
 h+='<img src="sprites/kn5_front.webp?v='+APPVER+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">';
 if(K5[mk+'_top'])h+=im('moni',mk+'_top');
 h+=im('batch',['batch_prost','batch_laber','batch_selfie','batch_kuss','batch_koma'][Math.min(4,batchPose())]);
 box.innerHTML=h}
if(!document.getElementById('knCss')){const c=document.createElement('style');c.id='knCss';c.textContent='@keyframes knBub{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}@keyframes knPut{from{transform:translate(-6px,-10px);opacity:.7}to{transform:none;opacity:1}}.knOn #hud1,.knOn #hud2{display:none!important}@keyframes knIn{from{transform:translateX(-40%);opacity:0}to{transform:none;opacity:1}}';document.head.appendChild(c)}
function knClose(msg){const d=document.getElementById('kneipe');if(d)d.remove();document.getElementById('app').classList.remove('knOn');try{layout()}catch(e){}KN=null;busyUI=false;advance(2);if(msg)toast(msg,'',4500);setTimeout(()=>{try{promCheck()}catch(e){}},600)}
function knSay(t,sub){const ui=document.getElementById('knui');if(!ui)return;
 ui.innerHTML=`<div style="line-height:1.35">${esc(t)}</div>${sub?`<div style="margin-top:4px;color:#f2c14e;font-weight:800;font-size:13px">${esc(sub)}</div>`:''}`;ui.style.display=t?'block':'none';ui.scrollTop=0;knBar()}
function knBar(){const b=document.getElementById('knbar');if(!b)return;b.innerHTML=`<button class="btn" data-kh style="flex:0 0 auto;padding:8px 12px">🚪 Heim</button><div style="flex:1;background:rgba(25,15,8,.8);border-radius:10px;padding:6px 10px;font-size:12px;color:#eadfcf">${hourStr()} Uhr · ${eur(S.money)} · ${S.prom.toFixed(2).replace('.',',')} ‰${S.kn.deckel>0?' · Deckel '+eur(S.kn.deckel):''}<br><span style="color:var(--dim)">Leute antippen · Glas und Kippe über deine Hände</span></div>`;
 b.querySelector('[data-kh]').onclick=()=>{initAudio();snd('pop');knMenuClose();knAct('h')}}
const KN_ACTS={
 moni:{n:'Wirtin Moni',a:()=>[['b','🍺 Bier bestellen (3,50 €)',S.money>=3.5],['d','📝 Anschreiben lassen',S.kn.deckel<20],...(S.kn.deckel>0?[['zd','💶 Deckel bezahlen ('+eur(S.kn.deckel)+')',S.money>=S.kn.deckel]]:[]),['zig','🚬 Schachtel Kippen (6,50 €)',S.money>=6.5||S.kn.deckel<20],['k','🥃 Runde Kurze für alle (12,00 €)',S.money>=12],['m','😏 Flirten',true],['q:moni','💬 Quatschen',true]]},
 batch:{n:'Rüdiger',a:()=>[['bm','🍻 Zusammen saufen (Runde 7,00 €)',S.money>=7],['q:batch','💬 Quatschen',true]]},
 erwin:{n:'Zocker-Erwin',a:()=>[['s','🎰 Am Automaten zocken (2,00 €)',S.money>=2],['q:erwin','💬 Quatschen',true]]},
 tisch:{n:'Klaus & Ralle',a:()=>[['aw','💪 Armdrücken: Wette (5,00 €)',S.money>=5],['dart','🎯 Dart gegen Ralle (5,00 €)',S.money>=5],['f','👊 Ralle provozieren',true],['q:klaus','💬 Mit Klaus quatschen',true],['q:ralle','💬 Mit Ralle quatschen',true]]},
 slot:{n:'Spielautomat',a:()=>[['s','🎰 Zocken (2,00 €)',S.money>=2]]},
 dart:{n:'Dartscheibe',a:()=>[['dart','🎯 Dart gegen Ralle (5,00 €)',S.money>=5]]}};
function knMenuClose(){const m=document.getElementById('knmenu');if(m)m.style.display='none'}
function knMenu(who){const M2=document.getElementById('knmenu');if(!M2||!KN_ACTS[who])return;const A=KN_ACTS[who];snd('pop');
 M2.innerHTML=`<div style="display:flex;align-items:center;margin-bottom:6px"><b style="flex:1;color:#f2c14e">${esc(A.n)}</b><button class="btn" data-kx style="padding:2px 10px;min-width:0">✕</button></div><div class="list" style="display:flex;flex-direction:column;gap:6px">${A.a().map(x=>`<button class="btn" data-ka="${x[0]}" ${x[2]?'':'disabled'} style="text-align:left">${esc(x[1])}</button>`).join('')}</div>`;
 M2.style.display='block';M2.querySelector('[data-kx]').onclick=knMenuClose;
 M2.querySelectorAll('[data-ka]').forEach(el=>el.onclick=()=>{initAudio();snd('pop');knMenuClose();const a=el.dataset.ka;if(a.startsWith('q:')){KN.qwho=a.slice(2);knAct('q')}else knAct(a)})}
// Antippen: über die echten Umrisse (Transparenz) der Figuren
const KN_ALPHA={};function knAlpha(key){if(KN_ALPHA[key])return KN_ALPHA[key];const im=SP[key];if(!im||!im.naturalWidth)return null;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);try{KN_ALPHA[key]={w:c.width,h:c.height,d:g.getImageData(0,0,c.width,c.height).data}}catch(e){return null}return KN_ALPHA[key]}
function knHitImg(img,cx,cy){const r=img.getBoundingClientRect();if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return false;const key=(img.getAttribute('src')||'').split('?')[0].replace('sprites/','').replace('.webp','');const A=knAlpha(key);if(!A)return true;const x=Math.floor((cx-r.left)/r.width*A.w),y=Math.floor((cy-r.top)/r.height*A.h);return A.d[(y*A.w+x)*4+3]>40}
function knTap(e){const w=document.getElementById('knw');if(!w||!KN||!document.contains(e.target))return;if(e.target.closest('#knui,#knmenu,#knbar,[data-kbeer],[data-hand]'))return;const cx=e.clientX,cy=e.clientY;
 const fr=w.querySelector('img[src*="kn5_front"]');for(const img of [...w.querySelectorAll('img[data-kp]')].reverse()){if(img.dataset.kp!=='batch'&&fr&&knHitImg(fr,cx,cy))continue;if(knHitImg(img,cx,cy)){initAudio();return knMenu(img.dataset.kp)}}
 const r=w.getBoundingClientRect(),x=(cx-r.left)/r.width*941,y=(cy-r.top)/r.height*1671;
 if(x>70&&x<230&&y>470&&y<760){initAudio();return knMenu(KN.ppl.includes('erwin')?'erwin':'slot')}
 if(x>235&&x<380&&y>490&&y<640){initAudio();return knMenu('dart')}
 knMenuClose()}
function knAct(a){const pr=S.prom;let t='',sub='';KN.show=null;KN.mp=0;KN.kr=null;KN.kp=0;advance(a==='h'?0:5);
 if(S.prom>=2.6&&a!=='h'){KN.pose.moni=1;knDraw();S.kn.ban=S.day;return setTimeout(()=>knClose('Moni hat dich rausgeschmissen: „Du kotzt mir nicht noch mal auf den Billardtisch! Hausverbot bis morgen!“ Wir haben gar keinen Billardtisch.'),1400)}
 if((a==='b'||a==='d')&&KN.beer>0){t='Moni: „Erst austrinken, du Gierschlund. Die Flasche steht vor dir.“';sub='Linke Hand antippen = trinken'}
 else if(a==='b'||a==='d'){KN.beer=3;KN.mp=1;if(a==='b')S.money-=3.5;else S.kn.deckel+=3.5;snd('clink');sub='Linke Hand antippen = trinken';
  t=a==='d'?pick(['Moni schreibt’s auf den Deckel. Mit Edding. Fett. „Wird langsam ein Roman, Freundchen.“','Moni: „Anschreiben? Du hast mehr Striche auf dem Deckel als Haare am Sack.“']):pick(['Moni knallt dir ein Pils hin. Der Schaum ist schon zusammengefallen. Wie du.','Frisch gezapft. Also gestern. Schmeckt trotzdem.','Moni: „Wohl bekomm’s. Und kotz nicht wieder ins Klo daneben.“'])}
 else if(a==='zd'){S.money-=S.kn.deckel;t='Deckel bezahlt: '+eur(S.kn.deckel)+'. Moni ist so gerührt, dass sie fast lächelt.';S.kn.deckel=0;S.kn.rep++}
 else if(a==='k'){KN.show=KN.ppl.includes('klaus')?'klaus':null;S.money-=12;S.prom+=.25;S.bo=Math.max(0,S.bo-25);S.kn.rep++;addXP(4);KN.pose.klaus=0;t=pick(['Die ganze Kneipe grölt deinen Namen. Klaus weint vor Rührung. Ralle klopft dir auf die Schulter und brennt dir dabei fast die Lunge raus.','Runde Kurze! Erwin will dir zum Dank ein Rubbellos schenken. Es ist schon gerubbelt. Niete.'])}
 else if(a==='s'){S.money-=2;return knSlot()}
 else if(a==='dart'){S.money-=5;const ral=RI(25,95);document.getElementById('kneipe').style.display='none';
  return dartGame(sc=>{document.getElementById('kneipe').style.display='';busyUI=true;const win=sc>ral;if(win){S.money+=10;S.kn.rep++;addXP(6)}KN.kr=win?null:2;knDraw();S.st.dgame=(S.st.dgame||0)+(win?1:0);
   knSay(win?'Du: '+sc+', Ralle: '+ral+'. Gewonnen! Ralle ballt die Fäuste: „Revanche. Und dann polier ich dir die Fresse.“':'Du: '+sc+', Ralle: '+ral+'. Verloren. Ralle steckt die 5 Euro ein: „Danke, Pfeife. Wortwörtlich.“',win?'+10,00 €':'Einsatz weg')},'gegen Ralle')}
 else if(a==='f'){KN.kr=2;KN.show='ralle';knDraw();const win=Math.random()<Math.max(.15,.55-pr*.15);
  if(win){addXP(10);S.kn.ban=S.day;S.bo=Math.max(0,S.bo-30);return setTimeout(()=>knClose('Du haust Ralle eine rein. Er fällt. Wie ein Sack Zement. Die ganze Kneipe ist still. Dann schmeißt Moni dich raus. Hausverbot bis morgen. Legende.'),1400)}
  const lost=Math.min(S.money,RI(5,15));S.money-=lost;S.bo=Math.min(100,S.bo+15);S.hu=Math.min(100,S.hu+10);return setTimeout(()=>knClose('Ralle haut dich mit einem Schlag vom Barhocker. Du wachst draußen neben dem Mülleimer auf. '+(lost?eur(lost)+' fehlen. ':'')+'Klaus hat dir seine Jacke als Kissen dagelassen.'),1400)}
 else if(a==='q'){const who=KN.qwho&&(KN.ppl.includes(KN.qwho))?KN.qwho:pick(KN.ppl.filter(k=>k!=='moni').concat(['moni']));KN.qwho=null;KN.show=who;const L={
   batch:Math.random()<.7?RUEDI_FACT.map(f=>'Rüdiger: „'+f+'“'):BATCH_TALK,
   klaus:['Klaus: „Ich war mal verheiratet. Drei Wochen. Dann hat sie gemerkt, dass ich das immer so bin.“','Klaus: „Weißt du, was das Geheimnis eines langen Lebens ist? Ich auch nicht. Prost.“','Klaus: „Ich hab 1987 mal einen Hecht gefangen. So groß. Oder war’s ein Schuh?“'],
   erwin:['Erwin flüstert: „Morgen kommt die 7. Ganz sicher. Ich spür das im Knie.“','Erwin: „Ich hab ein System für den Automaten. Hat mich bisher nur 40.000 Euro gekostet.“','Erwin: „Lotto ist Mathematik. Und ich war in Mathe … ach, egal.“','Erwin zieht seine leeren Hosentaschen raus. Eine Motte fliegt weg. „Leihst du mir zwei Euro? Ich spür, dass die 7 kommt.“'],
   ralle:['Ralle: „Was guckst du?“ – Du guckst nicht mehr.','Ralle: „Ich hab mal einen Bullen umgehauen. Also, einen echten. Auf dem Bauernhof.“','Ralle zeigt dir sein neues Tattoo. Es ist ein Totenkopf. Oder ein Kürbis. Er weiß es selbst nicht.'],
   moni:['Moni: „Weißt du, wer früher hier gesessen hat? Dein Vater. Gleicher Hocker, gleicher Blick, gleicher Geruch.“','Moni: „Ich mach den Laden seit 31 Jahren. Wenn ich hier rausgehe, dann im Sarg. Oder mit Klaus. Ist dasselbe.“']}[who];
  t=pick(L);KN.bub=who;S.bo=Math.max(0,S.bo-8);if(who==='moni')KN.mp=2;if(who==='klaus')KN.kp=1;if(who==='erwin'){KN.pose.erwin=1;setTimeout(()=>{if(KN){KN.pose.erwin=0;knDraw()}},4000)}}
 else if(a==='aw'){return knArm()}
 else if(a==='bm'){S.money-=7;S.prom+=.3;KN.bp=(KN.bp||0)+1;S.bo=Math.max(0,S.bo-20);S.th=Math.max(0,S.th-15);addXP(3);snd('gulp');KN.show='batch';t=KN.bp<3&&Math.random()<.5?'Rüdiger prostet dir zu: „'+pick(RUEDI_FACT)+'“':pick(KN.bp>=3?BATCH_DRUNK:BATCH_DRINK)}
 else if(a==='m'){const w=isW();KN.pose.moni=Math.random()<.3?1:0;if(!KN.pose.moni)KN.mp=4;knDraw();t=KN.pose.moni?pick(['Moni: „Noch ein Spruch und ich zapf dir das nächste Bier direkt in die Hose.“','Moni wirft dir das Spültuch ins Gesicht. Es riecht nach 1994.']):pick(w?['Moni zwinkert: „Schätzchen, wenn dein Kerl dich nicht ranlässt, ich hab hinten noch ’ne Couch. Und keine Scham.“','Moni: „Schätzchen, wir zwei Hübschen gegen den Rest der Kneipe. Prost.“ Sie zwinkert. Mit beiden Augen gleichzeitig.','Moni: „Du hast schöne Augen. Das eine besonders.“']:['Moni leckt sich die Lippen: „Nach Feierabend zeig ich dir den Keller. Da ist es dunkel und keiner hört dich schreien.“','Moni drückt die Brust auf den Tresen: „Na, Großer? Für dich zapf ich heute mit ganz viel Gefühl.“','Moni: „Wenn du so weitermachst, zeig ich dir nach Feierabend den Keller. Da müssen Bierkästen geschleppt werden.“','Moni beugt sich über den Tresen: „Für dich, Schätzchen, gibt’s den Schaum gratis.“ Sie spuckt ins Glas.']);S.bo=Math.max(0,S.bo-10)}
 else if(a==='h'){const d=S.kn.deckel>0?' Auf dem Deckel stehen noch '+eur(S.kn.deckel)+'.':'';return knClose(pick(['Du torkelst nach Hause. Der Weg ist 80 Meter. Du brauchst eine Stunde.','Heimweg. Du pinkelst unterwegs an Herrn Brandts Auto. Ein Abend mit Würde.','Du gehst heim. Klaus winkt dir nach. Er winkt auch der Laterne.'])+d)}
 clampAll();if(!knOpen())return knClose('Sperrstunde! Moni macht das Licht an und brüllt: „RAUS, IHR PENNER!“ Ihr geht. Klaus muss getragen werden.');
 if(S.hour>=23&&KN.ppl.includes('klaus'))KN.pose.klaus=1;knDraw();knSay(t,sub)}
function knSlot(){const SY=['🍒','🍋','🔔','🍺','7️⃣'];const ui=document.getElementById('knui');S.st.slot=(S.st.slot||0)+1;
 const r=Math.random();let res;if(r<.04){res=['7️⃣','7️⃣','7️⃣']}else if(r<.12){const s=pick(SY.slice(0,4));res=[s,s,s]}else if(r<.3){const s=pick(SY);res=[s,s,pick(SY.filter(x=>x!==s))]}else{res=SY.slice().sort(()=>Math.random()-.5).slice(0,3)}
 const pay=res[0]===res[1]&&res[1]===res[2]?(res[0]==='7️⃣'?40:12):res[0]===res[1]?3:0;let n=0;
 ui.innerHTML=`<p style="margin:0 0 6px">🎰 Der Automat blinkt und dudelt …</p><div id="slt" style="font-size:52px;text-align:center;letter-spacing:12px">❔❔❔</div><p id="slr" style="text-align:center;font-weight:800;min-height:22px"></p>`;
 const iv=setInterval(()=>{n++;const sl=document.getElementById('slt');if(!sl){clearInterval(iv);return}sl.textContent=[0,1,2].map(i=>n>8+i*5?res[i]:pick(SY)).join('');snd('pop');
  if(n>20){clearInterval(iv);if(pay){S.money+=pay;snd('cash');if(KN.ppl.includes('erwin')){KN.pose.erwin=0;knDraw();setTimeout(()=>{if(KN){KN.pose.erwin=0;knDraw()}},4000)}}
   if(!pay&&KN.ppl.includes('erwin')&&Math.random()<.5){KN.pose.erwin=1;knDraw();setTimeout(()=>{if(KN){KN.pose.erwin=0;knDraw()}},4500)}
   setTimeout(()=>knSay(pay?(pay>=40?'DREI SIEBENER! Der Automat spuckt '+eur(pay)+' aus. Erwin springt vor Freude im Kreis, obwohl es dein Geld ist.':'Gewonnen: '+eur(pay)+'. Die Klingel bimmelt. Klaus wacht kurz auf.'):pick(['Nix. Der Automat lacht dich mit einem Dudelsound aus.','Verloren. Erwin klopft dir auf die Schulter: „Der nächste kommt bestimmt.“ Er sagt das seit 1993.']),pay?'+'+eur(pay):''),900)}},90)}
// Knopf im Handy
{const _op=openPhone;openPhone=function(){_op.apply(this,arguments);try{const f=M.querySelector('[data-tinda]');if(f&&!M.querySelector('[data-kn]')){const b=document.createElement('button');b.className='btn pri';b.dataset.kn=1;b.style.background='#8a5a1e';b.style.color='#fff';b.textContent='🍺 Ab in die Kneipe „Zum feuchten Furz“';f.after(b);b.onclick=()=>{initAudio();snd('pop');kneipeGo()}}}catch(e){}}}

// ---- Rüdiger, der Dauerstammgast ----
function batchPose(){const b=(KN&&KN.bp)||0,l=S.prom+b*.4;if(l>=3.0)return 4;if(l>=2.2)return 3;if(l>=1.2)return 2;return KN&&KN.bTalk?1:0}
const RUEDI_FACT=["Wusstest du, dass Kühe beste Freundinnen haben? Ich hab keinen. Außer dich. Und das Bier.", "Ein Faultier braucht zwei Wochen, um ein Blatt zu verdauen. Ich brauch zwei Wochen für einen Döner. Wir sind Brüder.", "Der Eiffelturm wird im Sommer 15 Zentimeter größer. Wie ich nach dem fünften Bier.", "Wombats kacken Würfel. Echte Würfel. Ich hab’s nachgeguckt. Zwei Stunden lang.", "Honig wird niemals schlecht. Archäologen haben 3000 Jahre alten Honig gegessen. Ich ess seit drei Tagen denselben Toast.", "Ein Oktopus hat drei Herzen. Ich hab keins. Sagt meine Ex.", "Bananen sind Beeren, Erdbeeren aber nicht. Die Welt ist gelogen. Alles gelogen.", "Manche Schnecken können drei Jahre lang schlafen. Mein Vorbild.", "Ein Mensch verbringt im Schnitt sechs Monate seines Lebens an roten Ampeln. Ich verbring die hier. Prost.", "Flamingos sind nur rosa, weil sie Krebse fressen. Wenn ich nur Bier trinke, werd ich dann gelb? Ich teste das.", "Die Mona Lisa hat keine Augenbrauen. Moni malt sich ihre jeden Morgen neu. Siehst du? Heute schief.", "Ein Strauß hat größere Augen als Gehirn. Wie Klaus.", "Im Mittelalter hat man Bier getrunken, weil das Wasser zu dreckig war. Ich lebe einfach historisch korrekt.", "Ratten lachen, wenn man sie kitzelt. Hab ich mal probiert. Die hat mich gebissen. War wohl keine lustige Ratte.", "Eine Kakerlake lebt ohne Kopf noch eine Woche weiter. Wie Erwin nach einem Lottoverlust.", "Ein Blitz ist fünfmal heißer als die Sonne. Und trotzdem ist Monis Kaffee heißer.", "Pinguine machen sich Heiratsanträge mit einem Kieselstein. Ich hab meiner Ex mal einen Kronkorken geschenkt. Hat nicht gereicht.", "Fische können ertrinken. Ich nicht. Ich hab’s im Pils versucht.", "Elefanten können nicht springen. Ich auch nicht. Deshalb sitz ich hier.", "Kängurus können nicht rückwärts laufen. Ich auch nicht, nach dem zehnten Bier.", "Ein Goldfisch hat ein besseres Gedächtnis als man denkt. Besser als meins jedenfalls. Wo war ich?", "Der Mensch ist das einzige Tier, das rot wird. Und das einzige, das Pfand sammelt.", "Seepferdchen-Männer werden schwanger. Stell dir vor, Ralle wär ein Seepferdchen.", "Ein Tag auf der Venus ist länger als ein Jahr auf der Venus. So fühlt sich Montag an.", "Kleopatra lebte näher an der Mondlandung als am Bau der Pyramiden. Ich leb näher am nächsten Bier als an meiner Rente.", "Die Hälfte deiner Knochen sitzt in Händen und Füßen. Und die Hälfte meiner Probleme in diesem Glas."];
const BATCH_TALK=['Rüdiger: „Wusstest du, dass Enten keine Knie haben? Ich auch nicht. Hab ich mir grad ausgedacht.“','Rüdiger: „Ich hab mal ein Schnitzel gegessen, das war größer als mein Auto. Mein Auto war ein Bobbycar.“','Rüdiger: „Wenn man Bier einfriert, ist es dann Eis oder Bier? Ich frag für einen Freund. Der Freund bin ich.“','Rüdiger: „Mein Opa hat immer gesagt: Rüdiger, sagt er, … ach, ich weiß es nicht mehr. Er war auch besoffen.“','Rüdiger: „Ich hab heute drei Stunden einen Fleck an der Decke angeguckt. Es war eine Spinne. Wir sind jetzt Freunde.“','Rüdiger: „Warum heißt es eigentlich Feierabend, wenn ich doch gar nicht gearbeitet hab?“','Rüdiger: „Weißt du, was ein Kamel und ein Kühlschrank gemeinsam haben? Nix. Prost!“','Rüdiger: „Ich wollte mal Astronaut werden. Dann hab ich gemerkt, da oben gibt’s kein Bier.“','Rüdiger: „Der Ralle hat mir mal die Nase gebrochen. Zweimal. Er sagt, beim zweiten Mal war’s ein Versehen.“','Rüdiger: „Ich hab eine Theorie: Wenn man genug trinkt, wird man irgendwann wieder nüchtern. Ich teste das seit 2009.“','Rüdiger: „Hast du schon mal einen Igel gestreichelt? Mach’s nicht. Vertrau mir.“','Rüdiger: „Ich hab gestern meinen Schlüssel gesucht. Der war im Kühlschrank. Neben meinen Socken. Frag nicht.“'];
const BATCH_DRINK=['Rüdiger knallt zwei Bier auf den Tresen: „Auf die Enten ohne Knie!“ Ihr exet. Er rülpst die Nationalhymne.','Rüdiger: „Eins geht noch!“ Es gehen drei. Moni schreibt schon mal seinen Deckel um.','Rüdiger legt dir den Arm um: „Du bist mein bester Freund. Ehrlich. Wie heißt du nochmal?“'];
const BATCH_DRUNK=["Rüdiger liegt mit der Wange auf dem Tresen und sabbert. Moni stellt ihm einen Bierdeckel unters Kinn.",'Rüdiger macht ein Selfie mit Schmollmund. Dann noch eins. Dann eins mit dir. Das Foto landet sofort im Status.','Rüdiger schmollt in die Kamera: „Ich bin so ein hübscher Kerl …“ Moni: „Ja, Rüdiger. Ja.“','Rüdiger umarmt sein leeres Glas und flüstert: „Du verstehst mich wenigstens.“','Rüdiger lallt: „Ich … ich bin eigentlich … ein Pinguin …“ Dann schläft er im Sitzen ein.'];
{const _ka=knAct;knAct=function(a){if(KN)KN.bTalk=false;const r=_ka.apply(this,arguments);if(KN&&a==='q'&&KN.show==='batch'){KN.bTalk=true;knDraw()}return r}}

function knSip(){if(!KN||KN.beer==null)return;if(KN.beer<=0){KN.beer=null;knDraw();snd('clink');toast(pick(['Moni schnappt sich die leere Flasche: „Noch eins, oder hockst du hier nur rum?“','Leere Flasche weg. Moni wischt mit dem Lappen drüber. Der Lappen ist dreckiger als der Tresen.']));return}
 KN.beer--;S.prom+=.075;S.th=Math.max(0,S.th-6);S.bo=Math.max(0,S.bo-4);S.lastBeer=S.tot;snd('gulp');vib(20);
 if(KN.beer===0){S.st.drinks=(S.st.drinks||0)+1;S.st.beers=(S.st.beers||0)+1;addXP(1);toast(pick(['Leer. Antippen, dann holt Moni die Flasche.','Ausgetrunken. Rülps. Klaus applaudiert.']))}
 clampAll();knDraw();if(S.prom>=2.6)knAct('b')}

function knArm(){const ui=document.getElementById('knui');ui.innerHTML=`<p style="margin:0 0 8px">Klaus und Ralle legen die Ellbogen auf den Tisch. Moni nimmt die Wetten an. Auf wen setzt du 5 €?</p><div class="list"><button class="btn pri" data-aw="k">👴 Auf Klaus (Quote 4:1)</button><button class="btn" data-aw="r">💪 Auf Ralle (Quote 1,3:1)</button></div>`;
 ui.querySelectorAll('[data-aw]').forEach(el=>el.onclick=()=>{initAudio();S.money-=5;const on=el.dataset.aw,kw=Math.random()<.22;KN.kr=0;knDraw();snd('pop');ui.innerHTML='<p style="font-size:16px">Los geht’s! Die Tischplatte knarzt …</p>';
  setTimeout(()=>{KN.kr=1;knDraw();vib([60,40,60]);ui.innerHTML='<p style="font-size:16px">Die Adern platzen fast. Klaus’ Gebiss klappert. Ralle grinst wie ein Psychopath.</p>'},1300);
  setTimeout(()=>{const win=(on==='k')===kw;const pay=win?(on==='k'?25:6.5):0;if(pay)S.money+=pay;KN.kr=kw?3:2;knDraw();snd(win?'cash':'bad');S.st.dgame=(S.st.dgame||0)+(win?1:0);
   knSay(kw?'SENSATION! Klaus drückt Ralles Arm auf den Tisch. Ralle guckt, als hätte er gerade seine Mutter verloren. Dann lachen beide und saufen zusammen.':'Ralle knallt Klaus’ Hand auf den Tisch. Klaus bleibt einfach liegen und schläft ein. Ralle brüllt: „NÄCHSTER!“',win?'Gewonnen: +'+eur(pay):'Wette verloren: −5,00 €')},3000)})}


// ================= Glas, Hände und Kippe in der Kneipe =================
// KN.glass: null | {at:'counter'|'hand', fill:0..3}
const KN_GL={x:845,y:1330,h:175};   // Glas auf dem Tresen (Kneipen-Koordinaten, Fußpunkt)
function knGlassImg(fill){return null}
function drawPint(g,x,y,h,fill,tilt){const w=h*.46;g.save();g.translate(x,y);g.rotate(tilt||0);
 g.beginPath();g.moveTo(-w*.42,-h);g.lineTo(w*.42,-h);g.lineTo(w*.34,0);g.lineTo(-w*.34,0);g.closePath();g.fillStyle='rgba(235,240,245,.18)';g.fill();
 if(fill>0){const fh=h*.9*fill/3,top=-fh-h*.04;const ww=(yy)=>w*(.34+.08*(-yy/h));g.beginPath();g.moveTo(-ww(top),top);g.lineTo(ww(top),top);g.lineTo(w*.34-1,-h*.04);g.lineTo(-w*.34+1,-h*.04);g.closePath();
  const gr=g.createLinearGradient(0,top,0,0);gr.addColorStop(0,'#f6c64a');gr.addColorStop(1,'#c9861a');g.fillStyle=gr;g.fill();
  g.fillStyle='#fffaf0';g.beginPath();g.ellipse(0,top,ww(top),h*.06,0,0,7);g.fill();g.fillRect(-ww(top),top-h*.05,ww(top)*2,h*.05)}
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=Math.max(1,h*.02);g.beginPath();g.moveTo(-w*.42,-h);g.lineTo(-w*.34,0);g.lineTo(w*.34,0);g.lineTo(w*.42,-h);g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-w*.28,-h*.85,w*.06,h*.7);g.restore()}
function knGlassRect(){const w=document.getElementById('knw');if(!w)return null;const r=w.getBoundingClientRect(),k=r.width/941;return{x:r.left+(KN_GL.x-KN_GL.h*.3)*k,y:r.top+(KN_GL.y-KN_GL.h)*k*r.height/r.width*941/1671,w:KN_GL.h*.6*k,h:KN_GL.h*r.height/1671}}
function knDrawScene(t){if(!KN)return;
 // Glas auf dem Tresen
 const c=document.getElementById('kncv');const ck=(KN.glass?KN.glass.at+KN.glass.fill:'-')+'|'+(KN.shatter?t:0)+'|'+(c?c.getBoundingClientRect().width:0);if(c&&ck!==KN.cvk){KN.cvk=ck;const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(r.width*dpr)){c.width=Math.round(r.width*dpr);c.height=Math.round(r.height*dpr)}const g=c.getContext('2d');g.setTransform(dpr*r.width/941,0,0,dpr*r.height/1671,0,0);g.clearRect(0,0,941,1671);
  if(KN.glass&&KN.glass.at==='counter'){{const gi=SP['kglas_'+KN.glass.fill];if(gi&&gi.naturalWidth){const hh=KN_GL.h*1.18,ww=hh*gi.naturalWidth/gi.naturalHeight;g.drawImage(gi,KN_GL.x-ww/2,KN_GL.y-hh+hh*.06,ww,hh)}else drawPint(g,KN_GL.x,KN_GL.y,KN_GL.h,KN.glass.fill,-.03)}}
  if(KN.shatter){const a=(t-KN.shatter.t)/700;if(a>1)KN.shatter=null;else{g.save();g.globalAlpha=1-a;for(const p of KN.shatter.p){g.fillStyle=p.c;g.fillRect(p.x+p.vx*a*120,p.y+p.vy*a*120+a*a*200,p.s,p.s)}g.restore()}}}
 // Hände
 const hc=document.getElementById('knh');if(!hc)return;const r=hc.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);if(hc.width!==Math.round(r.width*dpr)||hc.height!==Math.round(r.height*dpr)){hc.width=Math.round(r.width*dpr);hc.height=Math.round(r.height*dpr)}
 const g=hc.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,r.width,r.height);const RH=r.height,H2=RH*.62,W2=r.width;
 const gl=KN.glass&&KN.glass.at==='hand'?KN.glass:null;const want=gl&&(KN.drinkT>t||(KPD&&KPD.w==='L'&&KPD.acted&&gl.fill>0))?1:0;const dtl=Math.min(.05,Math.max(0,(t-(KN.lt||t))/1000));KN.lt=t;KN.lift=(KN.lift||0)+(want-(KN.lift||0))*Math.min(1,dtl*(want?14:9));const dr=KN.lift>.45,lf=KN.lift;
 // linke Hand
 const lkBase=gl?(lf>.8?'kg_bottom':lf>.25?'kg_drink':(gl.fill>=3?'kg_hold':gl.fill>0?'kg_half':'kg_open')):'lh_none';let lk=bareKey('l',lkBase);let li=SP[lk];const own=!!(li&&li.naturalWidth)&&lkBase!=='lh_none';
 if(!own){lk=bareKey('l','lh_none');li=SP[lk]}
 let lb=null;if(li&&li.naturalWidth){const hh=H2*(own?(lkBase==='kg_bottom'?1.15:1.25):1)*(dr&&!own?1.08:1),ww=hh*li.naturalWidth/li.naturalHeight;lb={x:-ww*.12+lf*W2*.02,y:RH-hh-H2*.12*lf+(1-lf)*0,w:ww,h:hh};g.drawImage(li,lb.x,lb.y,lb.w,lb.h)}
 if(gl&&!own&&lb){drawPint(g,lb.x+lb.w*.52,lb.y+lb.h*(dr?.38:.5),H2*.46,gl.fill,dr?-.9:-.08)}
 // rechte Hand mit Kippe (wie zuhause, brennt ab)
 const rk0=S.right==='cig'?'rh_cig':'rh_empty',rk=bareKey('r',rk0),ri=SP[rk];
 if(ri&&ri.naturalWidth){const hh=H2,ww=hh*ri.naturalWidth/ri.naturalHeight,b={x:W2-ww*.88,y:RH-hh,w:ww,h:hh};
  if(rk0==='rh_cig')knCig(g,b,t,rk);else g.drawImage(ri,b.x,b.y,b.w,b.h);KN.rhb=b}
 KN.lhb=lb}
function knCig(g,b,t,kk){const CG=kk==='rh_cig_w'?CIG_W:kk==='rh_cig_bare'?CIG_BARE:CIG;const i=SP[kk];const nw=i.naturalWidth,nh=i.naturalHeight;
 if(!cigOC)cigOC=document.createElement('canvas');cigOC.width=nw;cigOC.height=nh;const o=cigOC.getContext('2d');o.drawImage(i,0,0);
 const frac=Math.min(.82,(S.cigPuffs+(handAnim.puff>0?1-handAnim.puff/.5:0))/5*.82);
 const ex=CG.e[0]*nw,ey=CG.e[1]*nh,fx=CG.f[0]*nw,fy=CG.f[1]*nh,dx=fx-ex,dy=fy-ey,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,tx=ex+dx*frac,ty=ey+dy*frac;
 o.globalCompositeOperation='destination-out';o.lineWidth=CG.th*nw*1.5;o.beginPath();o.moveTo(ex-ux*12,ey-uy*12);o.lineTo(tx,ty);o.stroke();o.globalCompositeOperation='source-over';
 const th=CG.th*nw*.55;o.save();o.translate(tx,ty);o.rotate(Math.atan2(uy,ux));o.fillStyle='#8d8a86';o.fillRect(-1,-th,4,th*2);
 const glow=handAnim.puff>0?1:.55+.15*Math.sin(t/160);const gr=o.createRadialGradient(0,0,0,0,0,th*2.2);gr.addColorStop(0,'rgba(255,230,120,'+glow+')');gr.addColorStop(.35,'rgba(255,90,20,'+glow*.9+')');gr.addColorStop(1,'rgba(255,60,0,0)');o.fillStyle=gr;o.fillRect(-th*2.2,-th*2.2,th*4.4,th*4.4);o.restore();
 g.drawImage(cigOC,b.x,b.y,b.w,b.h);const s2=b.w/nw;
 // Rauch vom Glimmende
 if(!KN.smk)KN.smk=[];if(Math.random()<.25)KN.smk.push({x:b.x+tx*s2,y:b.y+ty*s2,t});KN.smk=KN.smk.filter(p=>t-p.t<1600);
 for(const p of KN.smk){const a=(t-p.t)/1600;g.fillStyle='rgba(220,220,220,'+(.28*(1-a))+')';g.beginPath();g.arc(p.x+Math.sin(a*6+p.t)*8,p.y-a*70,4+a*14,0,7);g.fill()}}
function knLoop(t){if(!KN)return;try{knHold()}catch(e){}try{knDrawScene(t)}catch(e){}requestAnimationFrame(knLoop)}
// Antippen von Glas und Händen
function knHandTap(e){if(!KN||!document.contains(e.target)||e.target.closest('#knui,#knmenu,#knbar'))return true;const t=performance.now(),cx2=e.clientX,cy2=e.clientY;
 const hc=document.getElementById('knh');if(hc){const r=hc.getBoundingClientRect();const lx=cx2-r.left,ly=cy2-r.top;
  if(KN.lhb&&lx>KN.lhb.x&&lx<KN.lhb.x+KN.lhb.w&&ly>KN.lhb.y&&ly<r.height&&cy2>=r.top){knLeft();return true}
  if(KN.rhb&&lx>KN.rhb.x&&lx<KN.rhb.x+KN.rhb.w&&ly>KN.rhb.y&&cy2>=r.top){knRight();return true}}
 if(KN.glass&&KN.glass.at==='counter'){const gr=knGlassRect();if(gr&&cx2>gr.x-20&&cx2<gr.x+gr.w+20&&cy2>gr.y-20&&cy2<gr.y+gr.h+20){KN.glass.at='hand';snd('clink');knSay(KN.glass.fill>0?'Glas in der Hand. Prost.':'Leeres Glas in der Hand.','Linke Hand antippen = trinken');return true}}
 return false}
function knLeft(){const g=KN.glass;
 if(!g){knMenu('moni');return}
 if(g.at!=='hand')return;
 if(g.fill>0){g.fill--;KN.drinkT=performance.now()+900;S.prom+=.075;S.th=Math.max(0,S.th-6);S.bo=Math.max(0,S.bo-4);S.lastBeer=S.tot;snd('gulp');vib(20);
  if(g.fill===0){S.st.drinks=(S.st.drinks||0)+1;S.st.beers=(S.st.beers||0)+1;addXP(1);setTimeout(()=>{if(Math.random()<.35)snd('burp')},900);knSay('Glas leer. Und jetzt?','Linke Hand antippen: abstellen oder an die Wand werfen')}
  clampAll();knBar();if(S.prom>=2.6)setTimeout(()=>knAct('b'),900);return}
 knEmptyMenu()}
function knEmptyMenu(){const M2=document.getElementById('knmenu');M2.innerHTML=`<div style="display:flex;align-items:center;margin-bottom:6px"><b style="flex:1;color:#f2c14e">Leeres Glas</b><button class="btn" data-kx style="padding:2px 10px;min-width:0">✕</button></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn pri" data-gl="put">🍺 Auf die Theke stellen</button><button class="btn" data-gl="throw">💥 An die Wand werfen</button></div>`;
 M2.style.display='block';M2.querySelector('[data-kx]').onclick=knMenuClose;
 M2.querySelectorAll('[data-gl]').forEach(el=>el.onclick=()=>{initAudio();knMenuClose();if(el.dataset.gl==='put')knPutBack();else knThrow()})}
function knPutBack(){KN.glass.at='counter';snd('clink');KN.mp=1;knDraw();
 const M2=document.getElementById('knmenu');knSay('Moni guckt auf das leere Glas: „Noch eins, Schätzchen?“');
 M2.innerHTML=`<div style="display:flex;flex-direction:column;gap:6px"><button class="btn pri" data-rf="pay" ${S.money>=3.5?'':'disabled'}>🍺 Ja, auffüllen (3,50 €)</button><button class="btn" data-rf="deckel" ${S.kn.deckel<20?'':'disabled'}>📝 Ja, auf den Deckel</button><button class="btn" data-rf="no">🙅 Nein, erstmal nicht</button></div>`;M2.style.display='block';
 M2.querySelectorAll('[data-rf]').forEach(el=>el.onclick=()=>{initAudio();knMenuClose();const v=el.dataset.rf;KN.mp=0;
  if(v==='no'){KN.glass=null;knDraw();knSay('Moni nimmt das Glas weg: „Dann sitz hier nicht nur rum wie Klaus.“');return}
  if(v==='pay')S.money-=3.5;else S.kn.deckel+=3.5;KN.glass={at:'counter',fill:3};KN.mp=1;knDraw();snd('pop');knSay(pick(['Moni zapft nach. Der Schaum läuft über ihre Finger, sie leckt ihn ab und guckt dich dabei an.','Frisch gezapft. Also so frisch, wie es hier eben geht.']),'Glas auf der Theke antippen = nehmen');knBar()})}
function knThrow(){if(!KN||!KN.glass)return;KN.glass=null;snd('whoosh');setTimeout(()=>{snd('smash');vib([80,40,120]);const p=[];for(let i=0;i<26;i++)p.push({x:300+Math.random()*80,y:520+Math.random()*80,vx:Math.random()*2-1,vy:-Math.random()*1.4,s:3+Math.random()*6,c:Math.random()<.5?'rgba(230,240,250,.9)':'rgba(200,215,230,.8)'});KN.shatter={t:performance.now(),p}},250);
 S.st.throws=(S.st.throws||0)+1;S.kn.deckel+=5;KN.pose.moni=1;KN.mp=3;knDraw();
 const thrown=S.prom>=1.6&&Math.random()<.5;
 setTimeout(()=>{if(!KN)return;if(thrown){S.kn.ban=S.day;knClose('Das Glas zerplatzt neben der Dartscheibe. Moni brüllt: „RAUS! Und das Glas kommt auf deinen Deckel!“ Hausverbot bis morgen.');return}
  knSay(pick(['KLIRR! Das Glas zerschellt an der Wand. Ralle klatscht. Moni schreibt 5 € auf deinen Deckel: „Noch so ein Ding und du fliegst!“','Scherben überall. Klaus hebt den Kopf, sagt „Prost“ und schläft weiter. Moni: „5 Euro Bruch, du Wichser!“']),'Glasbruch: +5,00 € auf den Deckel');KN.pose.moni=0;setTimeout(()=>{if(KN){KN.mp=0;knDraw()}},2500);knBar()},700)}
function knRight(){if(S.right==='cig'){puff();setTimeout(knBar,50);return}
 if(S.right!=='empty')S.right='empty';if(S.cigs<=0){snd('bad');return knCigAsk()}
 takeCig();if(Math.random()<.4)knSay(pick(['Kippe an. Moni schiebt dir den Aschenbecher hin, ohne hinzugucken.','Du zündest dir eine an. Klaus schnorrt sofort: „Haste mal eine?“']))}
// Bestellung landet als Glas auf dem Tresen
{const _ka2=knAct;knAct=function(a){if((a==='b'||a==='d')&&KN&&S.prom<2.6){if(KN.glass){knSay(KN.glass.fill>0?'Moni: „Erst austrinken, du Gierschlund. Dein Glas steht doch da.“':'Moni: „Stell erst das leere Glas auf die Theke.“');return}
  if(a==='b'){if(S.money<3.5)return;S.money-=3.5}else S.kn.deckel+=3.5;KN.glass={at:'counter',fill:3};KN.mp=1;knDraw();snd('pop');advance(2);knSay(a==='d'?'Moni schreibt’s mit Edding auf den Deckel und knallt dir ein Pils auf die Theke.':pick(['Moni zapft dir ein Pils und knallt es auf die Theke. Der Schaum ist schon halb weg.','Ein Pils. Moni stellt es so hin, dass die Hälfte überschwappt.']),'Glas auf der Theke antippen = nehmen');knBar();return}
  return _ka2.apply(this,arguments)}}
{const _kt=knTap;knTap=function(e){if(knHandTap(e))return;return _kt.apply(this,arguments)}}
{const _kg=kneipeGo;kneipeGo=function(){_kg.apply(this,arguments);if(KN){if(S.right!=='cig')S.right='empty';KN.glass=null;requestAnimationFrame(knLoop)}}}

// ---- Kneipen-Geräusche im Hintergrund ----
let KN_AMB=null;
function knAmbStart(){if(!soundOn)return;try{if(!KN_AMB){KN_AMB=new Audio('sounds/pub'+(Math.random()<.5?1:2)+'.mp3');KN_AMB.loop=true;KN_AMB.volume=0}KN_AMB.currentTime=Math.random()*40;KN_AMB.play().catch(()=>{});let v=0;const iv=setInterval(()=>{v=Math.min(.45,v+.05);if(KN_AMB)KN_AMB.volume=v;if(v>=.45)clearInterval(iv)},120)}catch(e){}}
function knAmbStop(){try{if(KN_AMB){const a=KN_AMB;KN_AMB=null;let v=a.volume;const iv=setInterval(()=>{v=Math.max(0,v-.06);a.volume=v;if(v<=0){clearInterval(iv);a.pause()}},80)}}catch(e){}}
{const _kg2=kneipeGo;kneipeGo=function(){_kg2.apply(this,arguments);if(KN)knAmbStart()}}
{const _kc=knClose;knClose=function(){knAmbStop();return _kc.apply(this,arguments)}}

// ================= Trinken wie im Wohnzimmer + Kippen/Aschenbecher auf der Theke =================
const KN_CP=[772,1000,838,1100],KN_AS=[640,1265,795,1360];   // Kippenschachtel, Aschenbecher (Kneipen-Koordinaten)
{const _ds=knDrawScene;knDrawScene=function(t){
 const c=document.getElementById('kncv');if(c&&KN){const g=c.getContext('2d');
  // Zeichnen erfolgt nach dem Glas-Clear: daher eigenes Zeichnen vor dem Glas
 }
 _ds.apply(this,arguments);
 if(c&&KN){const g=c.getContext('2d');const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);g.save();g.setTransform(dpr*r.width/941,0,0,dpr*r.height/1671,0,0);
  const d=(k,b)=>{const im=SP[k];if(!im||!im.naturalWidth)return;const s=Math.min((b[2]-b[0])/im.naturalWidth,(b[3]-b[1])/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;g.drawImage(im,b[0]+(b[2]-b[0]-w)/2,b[3]-h,w,h)};
  const al=S.ash>=12?2:S.ash>=4?1:0;d('ash_'+al,KN_AS);
  d(S.cigs<=0?'cigpack_empty':S.cigs<10?'cigpack_half':'cigpack',KN_CP);
  if(S.cigs>0){g.font='800 26px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#000a';const mx=(KN_CP[0]+KN_CP[2])/2;g.fillRect(mx-23,KN_CP[1]-30,46,30);g.fillStyle='#fff';g.fillText(S.cigs,mx,KN_CP[1]-6)}
  g.restore()}}}
function knToKn(cx2,cy2){const w=document.getElementById('knw');if(!w)return null;const r=w.getBoundingClientRect();return{x:(cx2-r.left)/r.width*941,y:(cy2-r.top)/r.height*1671}}
const inB2=(p,b,m)=>p&&p.x>b[0]-(m||0)&&p.x<b[2]+(m||0)&&p.y>b[1]-(m||0)&&p.y<b[3]+(m||0);
// Tippen/Halten/Wischen über eigene Pointer-Logik (wie im Wohnzimmer)
let KPD=null;
function knWhich(e){const hc=document.getElementById('knh');if(!hc||!KN)return null;const r=hc.getBoundingClientRect(),lx=e.clientX-r.left,ly=e.clientY-r.top;
 const p=knToKn(e.clientX,e.clientY);if(inB2(p,KN_CP,20))return 'CP';if(inB2(p,KN_AS,10))return 'AS';
 if(KN.lhb&&lx>KN.lhb.x&&lx<KN.lhb.x+KN.lhb.w&&ly>KN.lhb.y&&e.clientY>=r.top)return 'L';
 if(KN.rhb&&lx>KN.rhb.x&&lx<KN.rhb.x+KN.rhb.w&&ly>KN.rhb.y&&e.clientY>=r.top)return 'R';
 if(KN.glass&&KN.glass.at==='counter'){const gr=knGlassRect();if(gr&&e.clientX>gr.x-20&&e.clientX<gr.x+gr.w+20&&e.clientY>gr.y-20&&e.clientY<gr.y+gr.h+20)return 'G'}
 return null}
function knSipHold(){const g=KN&&KN.glass;if(!g||g.at!=='hand'||g.fill<=0)return false;g.fill--;KN.drinkT=performance.now()+950;S.prom+=.075;S.th=Math.max(0,S.th-6);S.bo=Math.max(0,S.bo-4);S.lastBeer=S.tot;snd('gulp');vib(20);
 if(g.fill===0){S.st.drinks=(S.st.drinks||0)+1;S.st.beers=(S.st.beers||0)+1;addXP(1);setTimeout(()=>{if(Math.random()<.4)snd('burp')},800);knSay('Glas leer.','Antippen = auf die Theke stellen · schnell nach oben wischen = an die Wand')}
 clampAll();knBar();if(S.prom>=2.6)setTimeout(()=>knAct('b'),900);return true}
function knDown(e){const w=knWhich(e);if(!w)return;KN.swal=performance.now()+99999;e.stopPropagation();e.preventDefault();initAudio();KPD={w,x:e.clientX,y:e.clientY,t:performance.now(),last:0,acted:false};
 try{e.target.setPointerCapture&&e.target.setPointerCapture(e.pointerId)}catch(_){}}
function knHold(){if(!KPD||!KN)return;const now=performance.now();if(now-KPD.t<250)return;if(KPD.cx!=null&&Math.hypot(KPD.cx-KPD.x,KPD.cy-KPD.y)>30)return;if(KPD.acted&&now-KPD.last<800)return;
 if(KPD.w==='L'&&KN.glass&&KN.glass.at==='hand'&&KN.glass.fill>0){KPD.acted=true;KPD.last=now;knSipHold()}
 else if(KPD.w==='R'&&S.right==='cig'){KPD.acted=true;KPD.last=now;puff();setTimeout(knBar,50)}}
setInterval(()=>{try{knHold()}catch(e){}},80);
function knUp(e){if(!KPD)return;const P=KPD;KPD=null;if(KN)KN.swal=performance.now()+400;const dt=performance.now()-P.t,dx=e.clientX-P.x,dy=e.clientY-P.y;e.stopPropagation();
 if(P.w==='L'&&KN&&KN.glass&&KN.glass.at==='hand'&&dy<-60&&dt<450&&Math.abs(dy)>Math.abs(dx)){knThrow();return}
 if(P.acted||dt>450||Math.hypot(dx,dy)>25)return;
 if(P.w==='G'){KN.glass.at='hand';snd('clink');knSay(KN.glass.fill>0?'Glas in der Hand.':'Leeres Glas in der Hand.','Glas gedrückt halten = trinken · schnell nach oben wischen = an die Wand');return}
 if(P.w==='CP'){if(S.right==='cig'){toast('Du hast doch schon eine an, du Doppelschlot.');return}if(S.cigs<=0){snd('bad');return knCigAsk()}S.right='empty';takeCig();knBar();if(S.cigs<=0){setTimeout(()=>{if(KN)knCigAsk(true)},1500);return}if(Math.random()<.4)knSay(pick(['Kippe an. Moni schiebt den Aschenbecher näher, ohne hinzugucken.','Klaus ruft rüber: „Haste mal eine?“ Nein.']));return}
 if(P.w==='AS'){toast(S.ash>=12?'Der Aschenbecher quillt über. Moni leert ihn. In dein Bier. Fast.':'Ein Aschenbecher. Moni hat ihn 1983 aus Italien mitgebracht.');return}
 if(P.w==='L'){const g=KN.glass;if(!g){knMenu('moni');return}if(g.at==='hand'&&g.fill<=0){knPutBack();return}if(g.at==='hand'){knSay('Glas gedrückt halten = trinken.','Leer antippen = auf die Theke stellen');return}}
 if(P.w==='R'){if(S.right==='cig')knSay('Hand gedrückt halten = ziehen.');else knSay('Die Kippen liegen auf der Theke. Antippen zum Anzünden.');return}}
{const _kg3=kneipeGo;kneipeGo=function(){_kg3.apply(this,arguments);const d=document.getElementById('kneipe');if(d&&KN){d.addEventListener('pointerdown',knDown,true);d.addEventListener('pointermove',e=>{if(KPD){KPD.cx=e.clientX;KPD.cy=e.clientY}},true);d.addEventListener('pointerup',knUp,true);d.addEventListener('pointercancel',()=>KPD=null,true)}}}
// alte Klick-Logik für Hände/Glas/Kippen abschalten (läuft jetzt über Halten/Wischen)
{const _kht=knHandTap;knHandTap=function(e){if(!KN)return true;if(KN.swal&&performance.now()<KN.swal)return true;return !!knWhich(e)||_kht(e)}}

// Kippen bei Moni nachkaufen
function knCigAsk(last){if(!KN)return;const M2=document.getElementById('knmenu');if(!M2)return;KN.mp=4;knDraw();
 knSay(last?pick(['Moni sieht, wie du die leere Schachtel zerknüllst: „Na, Lunge leer gesaugt? Ich hab noch ’ne Packung „Gelbe Lunge“ unterm Tresen. 6,50.“','Moni: „Das war deine Letzte, Schätzchen. Soll Mutti dir neue geben? Kostet aber.“']):pick(['Moni: „Schachtel leer? Ich hab welche unterm Tresen. Teurer als im Späti, aber der Späti hat keine Moni.“','Moni wedelt mit einer Schachtel: „Willste? 6,50. Oder du lutschst weiter am leeren Karton.“']));
 M2.innerHTML=`<div style="display:flex;flex-direction:column;gap:6px"><b style="color:#f2c14e">🚬 Kippen von Moni (20 Stück)</b><button class="btn pri" data-kc="pay" ${S.money>=6.5?'':'disabled'}>💶 Kaufen (6,50 €)</button><button class="btn" data-kc="deckel" ${S.kn.deckel<20?'':'disabled'}>📝 Auf den Deckel</button><button class="btn" data-kc="no">🙅 Nee, lass mal</button></div>`;M2.style.display='block';
 M2.querySelectorAll('[data-kc]').forEach(el=>el.onclick=()=>{initAudio();knMenuClose();const v=el.dataset.kc;KN.mp=0;
  if(v==='no'){knDraw();knSay(pick(['Moni: „Dann schnorr halt bei Klaus. Der hat seit 1998 keine eigenen mehr gekauft.“','Moni zuckt mit den Schultern und raucht demonstrativ vor deiner Nase weiter.']));return}
  if(v==='pay')S.money-=6.5;else S.kn.deckel+=6.5;S.cigs+=20;S.packClosed=true;snd('cash');KN.mp=1;knDraw();
  knSay(pick(['Moni schiebt dir die Schachtel über die Theke. Sie war in ihrem BH. Sie ist noch warm.','Moni wirft dir die Schachtel an den Kopf: „Fang, du Schnorrer!“','„Gelbe Lunge“, frisch aus dem Lager. Also aus Monis Handtasche.']),v==='pay'?'+20 Kippen · −6,50 €':'+20 Kippen · +6,50 € auf den Deckel');
  setTimeout(()=>{if(KN){KN.mp=0;knDraw()}},2500);knBar()})}
{const _ka=knAct;knAct=function(a){if(a==='zig')return knCigAsk();return _ka.apply(this,arguments)}}
// Theken-Sachen (Glas, Kippen, Ascher) in den sichtbaren Bildausschnitt schieben
const KN_BASE={cp:KN_CP.slice(),as:KN_AS.slice(),gx:KN_GL.x};
function knFit(){const st=document.getElementById('stage'),w=document.getElementById('knw');if(!st||!w)return;const sr=st.getBoundingClientRect(),r=w.getBoundingClientRect();
 const vx1=(sr.right-r.left)/r.width*941;const sh=Math.min(0,vx1-18-KN_BASE.cp[2]);
 KN_CP[0]=KN_BASE.cp[0]+sh;KN_CP[2]=KN_BASE.cp[2]+sh;KN_AS[0]=KN_BASE.as[0]+sh;KN_AS[2]=KN_BASE.as[2]+sh;KN_GL.x=KN_BASE.gx+sh}
{const _kg9=kneipeGo;kneipeGo=function(){_kg9.apply(this,arguments);try{knFit()}catch(e){}}}

// Sprechblase über der Person beim Quatschen
const KN_HEAD={moni:[700,'moni'],batch:[430,'batch'],erwin:[230,'erwin'],klaus:[95,'tisch'],ralle:[340,'tisch']};
function knBubble(who,t){const w=document.getElementById('knw'),st=document.getElementById('stage');if(!w||!st)return;knBubbleOff();
 const m=t.match(/^[^„:]{0,30}:\s*„([\s\S]*)“\s*$/);const txt=m?m[1]:t;const name=KN_P&&KN_P[who]?KN_P[who].n:'';
 const im=w.querySelector(`#knp img[data-kp="${KN_HEAD[who][1]}"]`);const wr=w.getBoundingClientRect(),sr=st.getBoundingClientRect();
 const hx=wr.left+KN_HEAD[who][0]/941*wr.width,hy=im?im.getBoundingClientRect().top+6:wr.top+wr.height*.4;
 const b=document.createElement('div');b.id='knbub';
 b.style.cssText='position:absolute;z-index:6;max-width:72%;background:#fffaf0;color:#2a1a0e;border:3px solid #2a1a0e;border-radius:18px;padding:8px 12px;font:600 15px/1.3 Nunito,sans-serif;box-shadow:0 4px 14px #0008;pointer-events:none;animation:knBub .18s ease-out';
 b.innerHTML=`${name?`<div style="font-weight:900;font-size:12px;color:#a0522d;margin-bottom:2px">${esc(name)}</div>`:''}<div style="${m?'':'font-style:italic'}">${esc(txt)}</div><i style="position:absolute;bottom:-13px;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:13px solid #2a1a0e"></i><i style="position:absolute;bottom:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid #fffaf0"></i>`;
 document.getElementById('kneipe').appendChild(b);const bw=b.offsetWidth,bh=b.offsetHeight;
 let x=hx-sr.left-bw/2;x=Math.max(8,Math.min(sr.width-bw-8,x));let y=hy-sr.top-bh-16;const minY=70;if(y<minY)y=minY;
 b.style.left=x+'px';b.style.top=y+'px';const tx=Math.max(18,Math.min(bw-30,hx-sr.left-x-11));b.querySelectorAll('i').forEach((e,i)=>e.style.left=(tx+(i?3:0))+'px');
 const ui=document.getElementById('knui');if(ui)ui.style.display='none';
 KN.bubT=setTimeout(knBubbleOff,3200+txt.length*45)}
function knBubbleOff(){const b=document.getElementById('knbub');if(b)b.remove();if(KN&&KN.bubT){clearTimeout(KN.bubT);KN.bubT=0}const ui=document.getElementById('knui');if(ui&&ui.style.display==='none'&&ui.textContent.trim())ui.style.display='block'}
{const _ks=knSay;knSay=function(t,sub){if(KN&&KN.bub){const who=KN.bub;KN.bub=null;if(KN_HEAD[who]){setTimeout(()=>knBubble(who,t),30);return}}knBubbleOff();return _ks.apply(this,arguments)}}
{const _kc=knClose;knClose=function(){knBubbleOff();return _kc.apply(this,arguments)}}

for(const f of ['knArm','knSlot','knMenu','knPutBack','knCigAsk'])try{const o=window[f]||eval(f);const w=function(){knBubbleOff();const ui=document.getElementById('knui');if(ui&&f!=='knMenu'&&f!=='knPutBack'&&f!=='knCigAsk')ui.style.display='block';return o.apply(this,arguments)};eval(f+'=w')}catch(e){}
// ================= Zurück-Knopf immer oben (klebt beim Scrollen fest) =================
const BACK_TXT=/^(←\s*)?(Zurück|Schließen|Doch nicht|Tür zu)$/;
function backToTop(){try{if(M.style.display==='none')return;const bs=[...M.querySelectorAll('button')].filter(b=>BACK_TXT.test(b.textContent.trim())&&!b.closest('.backbar'));if(!bs.length)return;
 const b=bs[bs.length-1];const bar=document.createElement('div');bar.className='backbar';bar.style.cssText='position:sticky;top:-14px;z-index:5;margin:-14px -14px 6px;padding:8px 14px 8px;background:#0d0907;box-shadow:0 6px 8px -4px #000c;display:flex;justify-content:flex-start';
 const par=b.parentNode;b.style.cssText+=';width:auto;min-width:0;padding:6px 14px;font-size:14px;flex:0 0 auto';if(!/^←/.test(b.textContent.trim()))b.textContent='← '+b.textContent.trim();bar.appendChild(b);M.insertBefore(bar,M.firstChild);
 if(par&&par.classList&&par.classList.contains('list')&&!par.children.length)par.remove()}catch(e){}}
{const _om=openModal;openModal=function(){const r=_om.apply(this,arguments);backToTop();return r}}
// „Spendier dem Assi ein Bier“ immer direkt unter „Erfolge“
function supUnderAch(){try{const sup=M.querySelector('[data-a="sup"]'),ach=M.querySelector('[data-a="ach"]');if(sup&&ach&&ach.nextElementSibling!==sup)ach.after(sup)}catch(e){}}
{const _om2=openModal;openModal=function(){const r=_om2.apply(this,arguments);supUnderAch();return r}}
// Gäste gehen, wenn man pennen geht
{const _sl=sleep;sleep=function(){const g=S.guest&&canSleep()?S.guest:null;const r=_sl.apply(this,arguments);if(g&&S.guest===g){const n=GUESTS[g.who]?GUESTS[g.who].n:'Dein Besuch';S.guest=null;try{guestDraw()}catch(e){}setTimeout(()=>toast(n+' hat sich verpisst, während du gepennt hast.','Dein letztes Bier ist auch weg.',3500),3800)}return r}}