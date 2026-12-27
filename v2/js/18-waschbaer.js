// ---------- Waschbär (Plage, Kumpel Günther/Pfandi, Revierkampf mit der Katze) ----------
function WB(){if(!S.wb)S.wb={st:'wild',feed:0,next:2,lastLoot:0,fightDay:0};return S.wb}
function wbName(){return WB().name||'der Waschbär'}
function wbShow(pose,sec,where){WB().show={pose,until:S.tot+sec,where:where||'floor'}}
const WB_BOX={sill:[640,280,830,470],floor:[500,790,720,1004],floorF:[490,780,720,1004]};
{const _dp=drawPets;drawPets=function(){_dp.apply(this,arguments);try{if(!L.roomMode||!S.wb)return;const w=S.wb;let k=null,b=null;
 if(w.show&&w.show.until>S.tot){const p=w.show.pose;k=typeof p==='string'?p:'wb_'+p;b=WB_BOX[w.show.where]||WB_BOX.floor}
 else if(w.st==='tame'&&S.hour>=14&&S.hour<23){k=['wbf_1','wb_0','wb_2','wb_7'][Math.floor(S.tot/45)%4];b=WB_BOX.floorF}
 if(!k||!SP[k]||!SP[k].naturalWidth)return;const r=mmR(b),im=SP[k],h=r.h,wd=h*im.naturalWidth/im.naturalHeight;const rr={x:r.x+(r.w-wd)/2,y:r.y,w:wd,h};
 cx.drawImage(im,rr.x,rr.y,rr.w,rr.h);hit('pet_wb',rr)}catch(e){}};try{window.drawPets=drawPets}catch(e){}}
{const _pt=petTap;petTap=function(k){if(k!=='wb')return _pt.apply(this,arguments);const w=WB();initAudio();
 if(w.st!=='tame'){snd('hiss');wbShow(6,4,w.show?w.show.where:'floor');return toast('Der Waschbär faucht dich an.','Er hält das hier für SEINE Bude.',2500)}
 const l=pick([[ 'wbf_1',w.name+' zeigt dir den Mittelfinger. Liebe auf Waschbär-Art.'],['wb_5',w.name+' bettelt. Du hast ihn verzogen.'],['wb_3',w.name+' klaut dir das Bier vom Tisch und exet es.'],['wb_2',w.name+' frisst Chips. Deine Chips.']]);
 wbShow(l[0],6,'floorF');if(l[0]==='wb_3'&&S.beer>0)S.beer--;if(l[0]==='wb_2'&&S.snacks>0)S.snacks--;snd('pop');toast(l[1],'',2800)};try{window.petTap=petTap}catch(e){}}
function wbCard(img,title,text,opts){CUR_EV='wb';showCard(title,text,opts);try{const h=card.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<img src="sprites/'+img+'.webp?v='+APPVER+'" alt="" style="display:block;max-height:130px;max-width:80%;margin:4px auto 6px">')}catch(e){}}
// Besuch des wilden Waschbären
EVENTS.push({id:'wb_wild',c:()=>S.day>=2&&WB().st!=='tame'&&WB().next<=S.day&&S.hour>=16&&S.hour<23,run:()=>{const w=WB();w.next=S.day+1;wbShow(1,40,'sill');snd('bird');albAdd('s_wb');
 wbCard('wb_1','🦝 Ein Waschbär!',pick(['Ein fetter Waschbär quetscht sich durchs Kippfenster und schnüffelt Richtung Kühlschrank.','Da sitzt ein Waschbär auf der Fensterbank. Er guckt dich an, als würdest DU hier stören.','Ein Waschbär mit Narbe am Ohr klettert rein. Er riecht schlimmer als du. Respekt.']),[
  {t:'Verjagen!',f:()=>{snd('hiss');wbShow(6,5,'floor');const steal=Math.random()<.4;if(steal){if(S.snacks>0)S.snacks--;else if(S.beer>0)S.beer--}return{say:steal?'Er faucht, schnappt sich im Rausrennen noch was zu essen und ist weg. Frecher Sack.':'Er faucht dich an und verpisst sich durchs Fenster. Er kommt wieder. Das weißt du.'}}},
  {t:'Snack hinwerfen'+(S.snacks>0?'':' (keine da)'),f:()=>{if(S.snacks<=0)return{say:'Du hast nix. Der Waschbär guckt enttäuscht und klaut stattdessen eine Socke.'};S.snacks--;w.feed++;wbShow(2,25,'floor');snd('pop');wbTameCheck();return{say:'Er sitzt auf deinem Teppich und frisst wie ein Schwein. Ihr versteht euch.'}}},
  {t:'Ein Bier spendieren'+(S.beer>0?'':' (keins da)'),f:()=>{if(S.beer<=0)return{say:'Kein Bier da. Der Waschbär schaut dich an, als wärst du der Versager hier. Stimmt ja auch.'};S.beer--;w.feed+=2;wbShow(3,8,'floor');setTimeout(()=>wbShow(4,30,'floor'),8000);snd('gulp');wbTameCheck();return{say:'Er exet die Flasche in einem Zug, rülpst und torkelt danach durch die Bude. Ein Seelenverwandter.'}}},
  {t:'Ignorieren',f:()=>{wbShow(2,20,'floor');if(S.snacks>0)S.snacks--;else if(S.beer>0)S.beer--;S.chaos+=5;return{say:'Er plündert den Kühlschrank, schmeißt den Müll um und haut ab. Das war wohl ein Ja.'}}}])}});
function wbTameCheck(){const w=WB();if(w.st==='tame'||w.feed<3)return;const tk=setInterval(()=>{if(CARD||busyUI||VISIT)return;clearInterval(tk);
 wbCard('wb_5','🦝 Er bleibt!','Der Waschbär kommt jetzt jeden Abend und pennt auf deinem Teppich. Er hat dich offenbar adoptiert. Wie soll er heißen?',[
  {t:'Günther',f:()=>{w.st='tame';w.name='Günther';w.lastLoot=S.day;albAdd('s_wbname');return{say:'Günther it is. Er nickt, als hätte er nie anders geheißen. Ab jetzt bringt er dir nachts was mit.'}}},
  {t:'Pfandi',f:()=>{w.st='tame';w.name='Pfandi';w.lastLoot=S.day;albAdd('s_wbname');return{say:'Pfandi! Er wackelt stolz mit dem Hintern. Ab jetzt bringt er dir nachts was mit.'}}}])},800)}
// Beute am Morgen
const WB_LOOT=[[.5,0,'eine zerrissene Mülltüte voller Pfandflaschen',()=>{const n=RI(6,12);S.basket=(S.basket||0)+n;return'+'+n+' Pfandflaschen im Korb'}],
 [.12,4,'eine halbe Pizza im Karton',()=>{S.snacks+=2;return'+2 Snacks'}],
 [.1,5,'eine zerdrückte Bierdose',()=>{S.basket=(S.basket||0)+1;return'+1 Pfand'}],
 [.08,2,'eine gebrauchte Feinripp-Unterhose. Von wem auch immer.',()=>{S.chaos+=6;return'Chaos +6'}],
 [.06,3,'einen abgenagten Fischkopf',()=>{S.chaos+=4;return'Es stinkt'}],
 [.07,1,'den Gartenzwerg von Herrn Brandt',()=>{callVisit('wb_zwerg',40);return'Oh oh …'}],
 [.05,6,'ein fremdes Handy',null],[.02,7,'eine GOLDENE UHR',()=>{S.money+=60;albAdd('s_wbuhr');return'+60,00 € beim Pfandleiher'}]];
setInterval(()=>{try{if(!S||!S.started||!S.wb||S.wb.st!=='tame'||S.wb.lastLoot===S.day||S.hour<6||S.hour>=13||!exIdle())return;const w=S.wb;w.lastLoot=S.day;save();
 let r=Math.random(),L=WB_LOOT[0];for(const x of WB_LOOT){if(r<x[0]){L=x;break}r-=x[0]}wbShow('wbf_0',12,'floorF');snd('clink');
 if(L[1]===6)return wbCard('wbl_6','🦝 '+w.name+' war unterwegs','Heute Nacht hat '+w.name+' '+L[2]+' angeschleppt.',[{t:'An Kevin verticken (15 €)',f:()=>{S.money+=15;S.h.police++;return{say:'Kevin zahlt bar und fragt nicht. Die Polizei fragt vielleicht später.'}}},{t:'Zum Fundbüro bringen',f:()=>({say:'Ehrlich währt am längsten. Das Fundbüro gibt dir einen feuchten Händedruck.',fx:fx({xp:15})})}]);
 const res=L[3]();wbCard('wbl_'+L[1],'🦝 '+w.name+' war unterwegs','Heute Nacht hat '+w.name+' '+L[2]+' angeschleppt.',[{t:'Braver '+w.name+'!',f:()=>({say:res+'. '+w.name+' will dafür ein Bier. Natürlich.'})}])}catch(e){}},4000);
EVENTS.push({id:'wb_zwerg',c:()=>false,run:()=>{const w=WB();visit('brandt','Mein Gartenzwerg! Er stand 30 Jahre in meinem Vorgarten. Und jetzt liegt er in IHRER Bude! Ihr Viech hat ihn geklaut!',[
 {t:'Hier, nehmen Sie ihn zurück',f:()=>({say:'Er hat Zahnabdrücke! Das kommt ins Protokoll.',pose:1})},
 {t:'Welcher Zwerg? Ich seh nur einen',f:()=>{S.h.neighbor++;rude();return{say:'Sie Lümmel! Ich rufe den Kammerjäger. Für Sie UND das Viech!',pose:1}}},
 {t:w.name+' war das, nicht ich!',f:()=>({say:w.name+'? Sie haben dem Viech einen NAMEN gegeben?! Ich fasse es nicht.',pose:1})}],1)}});
// Revierkampf mit der Katze
EVENTS.push({id:'wb_fight',c:()=>S.pets&&S.pets.cat&&S.wb&&S.wb.st==='tame'&&S.day-(S.wb.fightDay||0)>=3&&S.hour>=15&&S.hour<23&&Math.random()<.5,run:()=>{const w=WB();w.fightDay=S.day;snd('hiss');S.chaos+=6;albAdd('s_wbfight');
 const kampf=bet=>{const katze=Math.random()<.5;if(katze){wbShow('wb_catwin',20,'floorF')}else wbShow('wbf_1',20,'floorF');
  const win=bet&&((bet==='katze')===katze);if(win)S.money+=10;
  setTimeout(()=>wbCard(katze?'wb_catwin':'wbf_1',katze?'🐈 Der Kater gewinnt!':'🦝 '+w.name+' gewinnt!',(katze?'Fettsack sitzt beleidigt, aber siegreich auf seinem Platz. '+w.name+' liegt auf dem Rücken und sieht Sterne.':w.name+' sitzt auf dem Kühlschrank und zeigt dem Kater den Mittelfinger. Fettsack schmollt unterm Sofa.')+(bet?(win?' Deine Wette geht auf: +10 €.':' Deine 5 € sind weg.'):''),[{t:'Weiter geht’s',f:()=>({say:'Bis zum nächsten Mal. In dieser Bude gibt’s immer Krieg.'})}]),400);return null};
 wbCard('wb_fight','💥 Revierkampf!','Fettsack und '+w.name+' prügeln sich um den Platz auf dem Sofa. Fell fliegt, der Aschenbecher auch.',[
  {t:'Dazwischengehen',f:()=>{const r=Math.random()<.5;S.hu=Math.min(100,S.hu+5);return{say:r?'Du kriegst von beiden eine gewischt. Dann schauen sie dich an, als wärst DU das Problem.':'Du trennst sie mit dem Besen. Beide schmollen. Frieden. Für heute.'}}},
  {t:'5 € auf den Kater',f:()=>{if(S.money<5)return{say:'Du hast keine 5 €. Die beiden kämpfen trotzdem weiter.'};S.money-=5;setTimeout(()=>kampf('katze'),1200);return{say:'Wette steht! Fettsack wirft sich mit vollem Gewicht rein …'}}},
  {t:'5 € auf '+w.name,f:()=>{if(S.money<5)return{say:'Du hast keine 5 €. Die beiden kämpfen trotzdem weiter.'};S.money-=5;setTimeout(()=>kampf('wb'),1200);return{say:'Wette steht! '+w.name+' fletscht die Zähne …'}}}])}});
// Sticker
try{ALB.find(p=>p.p==='Besonderes').items.push(['s_wb','Waschbär','wb_0'],['s_wbname','Waschbär-Kumpel','wbf_0'],['s_wbfight','Revierkampf','wb_fight'],['s_wbuhr','Goldene Uhr','wbl_7'])}catch(e){}