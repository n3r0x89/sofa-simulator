// ---------- Reparatur: Story wurde bei alten Spielern versehentlich ohne Angebot gestartet ----------
setInterval(()=>{try{const o=S&&S.sto;if(!o||o.np||o.fixed||S.storyAsk==='ja'||('tutAfter' in o))return;if(typeof stNewPlayer==='function'&&stNewPlayer()){o.np=1;return}
 S.sto=null;S.storyAsk=null;save()}catch(e){}},2000);
// ---------- Hinweis-Blasen: antippen = weg ----------
try{const st=document.createElement('style');st.textContent='#toast.on{pointer-events:auto;cursor:pointer}';document.head.appendChild(st);
 const tEl=document.getElementById('toast');tEl.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();clearTimeout(toastT);if(toastQ.length){showToast(toastQ.shift())}else{tEl.classList.remove('on');toastBusy=false;toastPrio=false}},true)}catch(e){}
// ---------- Adventskalender: alte Türchen zählen als offen, nur das heutige wartet ----------
setInterval(()=>{try{if(!S||!S.started)return;const z=xSeason();if(!z||!z.cal||z.after)return;const c=xcalState(z),last=Math.min(24,z.day);let ch=0;for(let n=1;n<last;n++)if(!c.open.includes(n)){c.open.push(n);ch=1}if(ch)save()}catch(e){}},3000);
// ---------- Rückgabe gekaufter Sachen für Story-Neustarter vor Version 201 ----------
setInterval(()=>{try{const o=S&&S.sto;if(!S.started||!o||!o.bonus||o.itemsBack)return;o.itemsBack=1;const t=localStorage.getItem(SAVE+'_alt');if(!t){save();return}const a=JSON.parse(t);let n=0;
 if(a.furn){S.furn=S.furn||{};for(const k in a.furn)if(a.furn[k]&&!S.furn[k]){S.furn[k]=a.furn[k];n++}}
 if(a.bude){const b=B(),x=a.bude;for(const k of ['walls','posters'])if(Array.isArray(x[k]))for(const v of x[k])if(!b[k].includes(v)){b[k].push(v);n++}if(x.wall&&!b.wall)b.wall=x.wall;if(x.poster&&!b.poster)b.poster=x.poster;if(x.dart&&!b.dart){b.dart=x.dart;n++}for(const k in x)if(b[k]===undefined)b[k]=x[k]}
 if(a.tat){S.tat=S.tat||{};for(const k in a.tat)if(a.tat[k]&&!S.tat[k]){S.tat[k]=a.tat[k];n++}}
 if(a.pets){S.pets=S.pets||{};for(const k in a.pets)if(a.pets[k]&&!S.pets[k]){S.pets[k]=Object.assign({},a.pets[k],{fed:S.day});n++}}
 if(a.petfood>(S.petfood||0))S.petfood=a.petfood;if(a.lampType&&!S.lampType)S.lampType=a.lampType;if(S.furn&&S.furn.lamp&&a.lampOn)S.lampOn=true;
 save();if(n){try{layout()}catch(e){}snd('cash');toast('📦 Deine gekauften Sachen sind zurück!','Der Paketbote hat alles wieder hochgeschleppt. Er hasst dich.',4500)}}catch(e){}},2500);
// ===== EXTRAS-ENDE
// ---------- Sprüche nur bei Ereignissen (Pause-Menü: „Sprüche“ umschalten) ----------
function flav(a,b,c){if(S&&S.flavor)return toast(a,b,c)}
try{const st2=document.createElement('style');st2.textContent='#self.on{pointer-events:auto;cursor:pointer}';document.head.appendChild(st2);
 selfEl.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();clearTimeout(selfT);selfEl.classList.remove('on')},true)}catch(e){}