// ================= SPRITES =================
const SHEETS=[
 {n:'G',name:'Grundbild Wohnzimmer',c:1,r:1,key:false,k:['room']},
 {n:'1',name:'Raumteile',c:3,r:2,key:true,k:['table','cabinet','shelf','win_day','win_eve','win_night']},
 {n:'2',name:'Fernseher und Geräte',c:3,r:2,key:true,k:['tv_crt','tv_43','tv_55','vcr','console','controller']},
 {n:'3',name:'Bier und Snacks',c:4,r:2,key:true,k:['bottle_0','bottle_1','bottle_2','bottle_3','bottle_4','bottle_5','crate','chips']},
 {n:'4',name:'Tischkram',c:4,r:2,key:true,k:['cigpack','ash_0','ash_1','ash_2','remote','phone','phone_ring','catalog']},
 {n:'5',name:'Hände A',c:4,r:2,key:true,k:['rh_empty','rh_remote','rh_phone','rh_cig','rh_ctrl','rh_snack','lh_full','lh_empty']},
 {n:'6',name:'Hände B',c:3,r:2,key:true,k:['drink_1','drink_2','drink_3','throw_1','throw_2','lh_none']},
 {n:'7',name:'Möbel A',c:3,r:2,key:true,k:['fridge','fridge_open','massage','goldchair','plant','lava']},
 {n:'8',name:'Möbel B',c:3,r:2,key:true,k:['lamp_off','lamp_on','neon_off','neon_on','trash','basket']},
 {n:'9',name:'Raumzustand A',c:3,r:2,key:true,k:['empties_1','empties_2','empties_3','puke','wallstain','splat']},
 {n:'10',name:'Schimmel und Rauch',c:3,r:2,key:'grey',k:['mold_1','mold_2','mold_3','smoke_1','smoke_2','smoke_3']},
 {n:'11',name:'Ungeziefer',c:4,r:2,key:true,k:['fly','roach','mosquito','dustbunny','pigeon','drop','ufo','swatter']},
 {n:'12',name:'Vermieter, Kowalski',c:4,r:2,key:true,k:['landlord_0','landlord_1','landlord_2','landlord_3','kowalski_0','kowalski_1','kowalski_2','kowalski_3']},
 {n:'13',name:'Pizzabote, Uwe',c:4,r:2,key:true,k:['pizza_0','pizza_1','pizza_2','pizza_3','uwe_0','uwe_1','uwe_2','uwe_3']},
 {n:'14',name:'Kevin, Herr Brandt',c:4,r:2,key:true,k:['kevin_0','kevin_1','kevin_2','kevin_3','brandt_0','brandt_1','brandt_2','brandt_3']},
 {n:'15',name:'Polizist, Gerichtsvollzieher',c:4,r:2,key:true,k:['police_0','police_1','police_2','police_3','bailiff_0','bailiff_1','bailiff_2','bailiff_3']},
 {n:'16',name:'Sachbearbeiterin, Paketbote, Vertreter',c:4,r:2,key:true,k:['jobcenter_0','jobcenter_1','jobcenter_2','jobcenter_3','parcel_0','parcel_2','salesman_0','salesman_2']},
 {n:'17',name:'Sechs Sender',c:3,r:2,key:false,k:['ch_0','ch_1','ch_2','ch_3','ch_4','ch_5']},
 {n:'18',name:'Werbung, Nacht, VHS',c:4,r:2,key:false,k:['ad','night','vhs_0','vhs_1','vhs_2','vhs_3','vhs_4','vhs_5']},
 {n:'19',name:'Konsole, App, Extras',c:3,r:2,key:[false,false,false,false,false,true],k:['game_flight','game_pong','game_catch','icon','splash','cassette']}
];
const SP={};
let DB=null;
function dbOpen(){return new Promise(res=>{try{const q=indexedDB.open('sofastory',1);q.onupgradeneeded=()=>q.result.createObjectStore('sp');q.onsuccess=()=>{DB=q.result;res(DB)};q.onerror=()=>res(null)}catch(e){res(null)}})}
function dbAll(){return new Promise(res=>{if(!DB)return res({});try{const out={},tx=DB.transaction('sp'),st=tx.objectStore('sp'),c=st.openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue()}else res(out)};c.onerror=()=>res(out)}catch(e){res({})}})}
function dbPut(k,v){try{DB&&DB.transaction('sp','readwrite').objectStore('sp').put(v,k)}catch(e){}}
function dbClear(){try{DB&&DB.transaction('sp','readwrite').objectStore('sp').clear()}catch(e){}}
function mkImg(src){const i=new Image();i.src=src;return i}
const SPKEYS=["wb_0","wb_1","wb_2","wb_3","wb_4","wb_5","wb_6","wb_7","wbf_0","wbf_1","wb_catwin","med_g","med_s","med_b","med_t","tv_astro","kotz_0","kotz_1","kotz_2","kotz_3","zocker_0","zocker_1","zocker_2","zocker_3","st_brief","st_jc","st_kuckuck","st_handy","moni_0","moni_1","moni_2","moni_3","beer_0","beer_1","beer_2","beer_3","k5_moni_0","k5_moni_bier","k5_moni_wut","k5_moni_lach","k5_moni_flirt","k5_batch_prost","k5_batch_laber","k5_batch_selfie","k5_batch_kuss","k5_batch_koma","k5_tisch_klaus","k5_tisch_arm","k5_tisch_ralle","k5_erwin_spiel","k5_erwin_pleite","k5_moni_bier_top","kn5_front","kg_hold","kg_hold_bare","kg_hold_w","kg_open","kg_open_bare","kg_open_w","kg_half","kg_half_bare","kg_half_w","kg_drink","kg_drink_bare","kg_drink_w","kg_bottom","kg_bottom_bare","kg_bottom_w","kglas_0","kglas_1","kglas_2","kglas_3","kv_tisch_0","kv_tisch_1","kv_tisch_2","kv_erwin_0","kv_erwin_1","kv_batch_0","kv_batch_1","kv_batch_2","kv_batch_3","kv_batch_4","kv_moni_0","kv_moni_2","kv_moni_1","kv_moni_3","kv_moni_4","kn_moni_0","kn_moni_1","kn_moni_2","kn_moni_3","kn_ralle_0","kn_ralle_1","kn_ralle_2","kn_ralle_3","kn_klaus_0","kn_klaus_1","kn_klaus_2","kn_klaus_3","kn_erwin_0","kn_erwin_1","kn_erwin_2","kn_erwin_3","kn_batch_0","kn_batch_1","kn_batch_2","kn_batch_3","kn_kr_0","kn_kr_1","kn_kr_2","kn_kr_3","batch_0","batch_1","batch_2","batch_3","shelf_empty","wl_1","wl_2","wl_3","wl_4","pet_cat_0","pet_cat_1","pet_cat_2","pet_hamc_0","pet_hamc_1","pet_hamc_2","pet_birdc_0","pet_birdc_1","pet_birdc_2","dart_0","dart_1","dart_arrow","poster_1","poster_2","poster_3","poster_4","moni_0","moni_1","klaus_0","klaus_1","ralle_0","ralle_1","erwin_0","erwin_1","pokal","lotto_0","lotto_1","lotto_2","ico_snack","ico_shop","ico_quest","ico_prank","ico_diary","ico_wash","ico_sleep","ico_menu","ico_b","ico_k","ico_d","ico_g","ico_fuggi","ico_rank","ico_save","ico_sex","g_lh_full","g_lh_open","g_lh_empty","g_drink_1","g_drink_2","g_drink_3","g_lh_full_bare","g_lh_open_bare","g_lh_empty_bare","g_drink_1_bare","g_drink_2_bare","g_drink_3_bare","g_lh_full_w","g_lh_open_w","g_lh_empty_w","g_drink_1_w","g_drink_2_w","g_drink_3_w","g_six_0","g_six_1","g_six_2","g_six_3","g_six_4","g_six_5","g_six_6","g_six_trash","g_empty_0","g_empty_1","g_empty_2","g_empty_3","d_empty_0","d_empty_1","d_empty_2","d_empty_3","d_empty_4","d_empty_5","mutti_0","mutti_1","mutti_2","mutti_3","k_lh_full","k_lh_open","k_lh_empty","k_drink_1","k_drink_2","k_drink_3","k_lh_full_bare","k_lh_open_bare","k_lh_empty_bare","k_drink_1_bare","k_drink_2_bare","k_drink_3_bare","k_lh_full_w","k_lh_open_w","k_lh_empty_w","k_drink_1_w","k_drink_2_w","k_drink_3_w","d_lh_full","d_lh_open","d_lh_empty","d_drink_1","d_drink_2","d_drink_3","d_lh_full_bare","d_lh_open_bare","d_lh_empty_bare","d_drink_1_bare","d_drink_2_bare","d_drink_3_bare","d_lh_full_w","d_lh_open_w","d_lh_empty_w","d_drink_1_w","d_drink_2_w","d_drink_3_w","k_six_0","k_six_1","k_six_2","k_six_3","k_six_4","k_six_5","k_six_6","k_six_trash","d_six_0","d_six_1","d_six_2","d_six_3","d_six_4","d_six_5","d_six_6","d_six_trash","k_empty_0","k_empty_1","k_empty_2","k_empty_3","date7_0","date7_1","date8_0","date8_1","date9_0","date9_1","date10_0","date10_1","wdate5_0","wdate5_1","wdate6_0","wdate6_1","wdate7_0","wdate7_1","wdate8_0","wdate8_1","wdate9_0","wdate9_1","kobold_0","kobold_1","kobold_2","kobold_3","kpoop_0","kpoop_1","kpoop_2","splash_pair","date4_0","date5_0","date6_0","date4_1","date5_1","date6_1","wdate1_0","wdate1_1","wdate2_0","wdate2_1","wdate3_0","wdate3_1","wdate4_0","wdate4_1","wet_0","wet_1","wet_2","wet_3","wet_4","wet_5","wet_6","sekt_hold_w","sekt_open_w","sekt_drink_1_w","sekt_drink_2_w","date1_0","date2_0","date3_0","date1_1","date2_1","date3_1","mandy_0","mandy_1","mandy_2","mandy_3","natascha_0","natascha_1","natascha_2","natascha_3","sekt_full","sekt_low","ronny_0","ronny_1","ronny_2","ronny_3","ronny_kiss","ronny_laugh","ronny_selfie","ronny_tv","horst_0","horst_1","horst_2","horst_3","toy","toy_on","toy_worn","toy_dead","tat_r3_w","splash_w","splash_xmas_w","lh_none_w","lh_empty_w","lh_full_w","lh_open_w","drink_1_w","drink_2_w","drink_3_w","throw_1_w","throw_2_w","rh_empty_w","rh_cig_w","rh_ctrl_w","rh_phone_w","rh_remote_w","rh_snack_w","splash_xmas","lights_0","lights_1","lights_2","poop_big","poop_drop","poop_s","poop_m","poop_l","poop_dry","nikolaus_0","nikolaus_1","nikolaus_2","nikolaus_3","lh_none_bare","lh_empty_bare","lh_full_bare","lh_open_bare","drink_1_bare","drink_2_bare","drink_3_bare","throw_1_bare","throw_2_bare","rh_empty_bare","rh_cig_bare","rh_ctrl_bare","rh_phone_bare","rh_remote_bare","rh_snack_bare","tat_l1","tat_l2","tat_l3","tat_r1","tat_r2","tat_r3","toni_0","toni_1","toni_2","toni_3","wreath_0","wreath_1","wreath_2","wreath_3","wreath_4","wreath_out","advent_cal","advent_cal_done","xtree_0","xtree_1","xtree_2","lamp_fringe","lamp_80s","swatter_hit","newspaper","newspaper_hit","splat_fly_1","splat_fly_2","splat_roach_1","splat_roach_2","stereo_0","stereo_1","stereo_2","ch_0_1","ch_0_2","ch_0_3","ch_0_4","ch_1_1","ch_1_2","ch_1_3","ch_1_4","ch_2_1","ch_2_2","ch_2_3","ch_2_4","ch_3_1","ch_3_2","ch_3_3","ch_3_4","ch_4_1","ch_4_2","ch_4_3","ch_4_4","ch_5_1","ch_5_2","ch_5_3","ch_5_4","vhs_0_1","vhs_0_2","vhs_0_3","vhs_0_4","vhs_1_1","vhs_1_2","vhs_1_3","vhs_1_4","vhs_2_1","vhs_2_2","vhs_2_3","vhs_2_4","vhs_3_1","vhs_3_2","vhs_3_3","vhs_3_4","vhs_4_1","vhs_4_2","vhs_4_3","vhs_4_4","stash_shelf","stash_spine","stash_low","stash_full","money_pile","mag_worn","mag_sticky","tissues","tissue_used","landlord_hurt", "bailiff_hurt", "police_hurt", "salesman_hurt", "pizza_hurt", "tv_crt", "tv_43", "tv_55", "vcr", "console", "controller", "bottle_0", "bottle_1", "bottle_2", "bottle_3", "bottle_4", "bottle_5",  "chips", "cigpack", "ash_0", "ash_1", "ash_2", "remote", "phone", "phone_ring", "catalog", "rh_empty", "rh_remote", "rh_phone", "rh_cig", "rh_ctrl", "rh_snack", "lh_full", "lh_empty", "drink_1", "drink_2", "drink_3", "throw_1", "throw_2", "lh_none", "fridge", "fridge_open", "massage", "goldchair", "plant", "lava", "lamp_off", "neon_off", "neon_on", "trash", "basket", "empties_1", "empties_2", "empties_3", "puke", "wallstain", "splat", "mold_1", "mold_2", "mold_3", "smoke_1", "smoke_2", "smoke_3", "fly", "roach", "mosquito", "dustbunny", "pigeon", "drop", "ufo", "swatter", "landlord_0", "landlord_1", "landlord_2", "landlord_3", "kowalski_0", "kowalski_1", "kowalski_2", "kowalski_3", "pizza_0", "pizza_1", "pizza_2", "pizza_3", "uwe_0", "uwe_1", "uwe_2", "uwe_3", "kevin_0", "kevin_1", "kevin_2", "kevin_3", "brandt_0", "brandt_1", "brandt_2", "brandt_3", "police_0", "police_1", "police_2", "police_3", "bailiff_0", "bailiff_1", "bailiff_2", "bailiff_3", "jobcenter_0", "jobcenter_1", "jobcenter_2", "jobcenter_3", "parcel_0", "parcel_2", "salesman_0", "salesman_2", "jessica_0", "jessica_1", "jessica_2", "jessica_3", "jessica_kiss", "jessica_laugh", "jessica_selfie", "jessica_tv", "ch_0", "ch_1", "ch_2", "ch_3", "ch_4", "ch_5", "ad", "night", "vhs_0", "game_flight", "game_pong", "game_catch", "splash", "cassette", "sixpack_0", "sixpack_1", "sixpack_2", "sixpack_3", "sixpack_4", "sixpack_5", "sixpack_6", "sixpack_trash", "bottle_lying", "lh_open", "cap", "cigpack_closed", "cigpack_half", "cigpack_empty", "cig", "cig_lit", "butt", "lighter", "basket_0", "basket_1", "basket_2", "basket_3", "basket_4", "basket_5", "basket_6", "basket_7", "mag", "mag_open", "stash_book", "stash_book_open"];
async function loadSprites(){const base='sprites/';const mk=(k,src)=>{const i=new Image();i.onload=()=>{layout();if((k==='splash'||k==='splash_xmas')&&mainOpen)mainMenu()};let tries=0;i.onerror=()=>{if(SP[k]!==i)return;if(tries<3){tries++;setTimeout(()=>{if(SP[k]===i)i.src=src+'?r='+tries+'_'+Date.now()},700*tries);return}delete SP[k]};i.src=src;SP[k]=i};
  mk('room',base+'room.jpg');for(const k of SPKEYS)mk(k,base+k+'.webp?v='+APPVER);
  await dbOpen();const all=await dbAll();for(const k in all){const i=mkImg(all[k]);i.onload=()=>layout();SP[k]=i}}
function keyFlood(g,w,h,grey){const d=g.getImageData(0,0,w,h),a=d.data,bg=new Uint8Array(w*h),st=[];
  const isBg=p=>{const r=a[p*4],gg=a[p*4+1],b=a[p*4+2];if(grey)return Math.abs(r-128)+Math.abs(gg-128)+Math.abs(b-128)<30;const mn=Math.min(r,gg,b),mx=Math.max(r,gg,b);return mn>226&&mx-mn<25};
  for(let x=0;x<w;x++){st.push(x,(h-1)*w+x)}for(let y=0;y<h;y++){st.push(y*w,y*w+w-1)}
  while(st.length){const p=st.pop();if(bg[p]||!isBg(p))continue;bg[p]=1;const x=p%w;if(x>0)st.push(p-1);if(x<w-1)st.push(p+1);if(p>=w)st.push(p-w);if(p<w*(h-1))st.push(p+w)}
  let x0=w,y0=h,x1=0,y1=0;for(let p=0;p<w*h;p++){if(bg[p]){a[p*4+3]=0;continue}const x=p%w,y=(p-x)/w;
    if((x>0&&bg[p-1])||(x<w-1&&bg[p+1])||(p>=w&&bg[p-w])||(p<w*(h-1)&&bg[p+w])){const mn=Math.min(a[p*4],a[p*4+1],a[p*4+2]);if(!grey&&mn>200)a[p*4+3]=Math.round((255-mn)/55*255)}
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  g.putImageData(d,0,0);return[x0,y0,x1,y1]}
function cutSheet(sh,img){const cw=img.width/sh.c,chh=img.height/sh.r;let n=0;
  sh.k.forEach((key,i)=>{const keyMode=Array.isArray(sh.key)?sh.key[i]:sh.key;const ins=Math.round(Math.min(cw,chh)*(keyMode?.018:.012));
    const cx0=(i%sh.c)*cw+ins,cy0=Math.floor(i/sh.c)*chh+ins,w=Math.round(cw-2*ins),h=Math.round(chh-2*ins);
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,cx0,cy0,w,h,0,0,w,h);let out=c;
    if(keyMode){const[x0,y0,x1,y1]=keyFlood(g,w,h,keyMode==='grey');if(x1>x0&&y1>y0){out=document.createElement('canvas');out.width=x1-x0+1;out.height=y1-y0+1;out.getContext('2d').drawImage(c,x0,y0,out.width,out.height,0,0,out.width,out.height)}}
    const url=out.toDataURL('image/png');const im2=mkImg(url);im2.onload=()=>layout();SP[key]=im2;dbPut(key,url);n++});
  return n}

// ================= LAYOUT =================
const cv=$('cv'),cx=cv.getContext('2d');
let W=540,H=900,SC=1,L={};
function layout(){const r=$('stage').getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);
  W=540;H=Math.max(700,Math.round(540*r.height/Math.max(1,r.width)));SC=r.width/W;
  cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  if(roomOK())return roomLayout();
  const wall=H*.55;L={wall,roomMode:false,
   shelf:{x:6,y:H*.08,w:122,h:wall-H*.08+26},
   win:{x:372,y:H*.07,w:140,h:H*.2},
   cab:{x:165,y:wall-H*.1,w:210,h:H*.1+24},
   neon:{x:210,y:H*.035,w:120,h:56},
   plant:{x:128,y:wall-110,w:46,h:140},
   lamp:{x:380,y:wall-H*.27,w:46,h:H*.27+30},
   fridge:{x:432,y:wall-70,w:84,h:110},
   massage:{x:420,y:wall+55,w:130,h:150},
   gold:{x:-34,y:wall+6,w:140,h:170},
   table:{y0:H*.7,y1:H*.86},
   crate:{x:70,y:H*.7-52,w:96,h:66},
   cigpack:{x:180,y:H*.7+4,w:40,h:34},
   ash:{x:228,y:H*.7+14,w:62,h:26},
   remote:{x:300,y:H*.7+18,w:54,h:20},
   phone:{x:362,y:H*.7+6,w:34,h:52},
   catalog:{x:406,y:H*.7+16,w:74,h:44},
   ctrl:{x:250,y:H*.7+56,w:56,h:30},
   empties:{x:150,y:H*.7+40,w:220,h:70},
   lh:{x:20,y:H*.73,w:170,h:H*.27},
   rh:{x:350,y:H*.76,w:180,h:H*.24},
   visitor:{x:22,y:wall-200,w:160,h:330},
   puddleZone:{x:170,y:wall+28,w:240,h:H*.7-wall-50}
  };L.tableHit={x:14,y:H*.7,w:W-28,h:H*.16};
  const tvw=S.furn.tv55?260:S.furn.tv43?215:190, tvh=S.furn.tv55?160:S.furn.tv43?135:150;
  L.tv={x:270-tvw/2,y:L.cab.y-tvh,w:tvw,h:tvh};
  L.scr=S.furn.tv55||S.furn.tv43?{x:L.tv.x+8,y:L.tv.y+8,w:L.tv.w-16,h:L.tv.h-26}:{x:L.tv.x+14,y:L.tv.y+14,w:L.tv.w-48,h:L.tv.h-34};
  L.lava={x:L.tv.x+L.tv.w+4,y:L.cab.y-52,w:22,h:52};tvFromSprite();
  L.vcr={x:L.cab.x+20,y:L.cab.y+24,w:84,h:28};L.console={x:L.cab.x+116,y:L.cab.y+26,w:70,h:26}}


let L0={};
function roomOK(){const i=SP.room;return !!(i&&i.complete&&i.naturalWidth)}
const SCRF={tv_crt:[.135,.355,.732,.474],tv_43:[.042,.044,.908,.799],tv_55:[.029,.034,.929,.792]};
function tvKey(){return S.furn.tv55?'tv_55':S.furn.tv43?'tv_43':'tv_crt'}
function tvFromSprite(){const k=tvKey(),i=SP[k];if(!(i&&i.complete&&i.naturalWidth))return;const t=L.tv;const r=i.naturalHeight/i.naturalWidth;const s2=Math.min(t.w/i.naturalWidth,t.h/i.naturalHeight);const w=i.naturalWidth*s2,h=i.naturalHeight*s2;const x=t.x+(t.w-w)/2,y=t.y+t.h-h;const f=SCRF[k];L.scr={x:x+f[0]*w,y:y+f[1]*h,w:f[2]*w,h:f[3]*h}}
function roomLayout(){const i=SP.room,iw=i.naturalWidth,k=iw/941,ih=1385*k,s=Math.max(W/iw,H/(ih+170*k)),ox=(W-iw*s)/2,oy=H-ih*s;L0={iw,ih,s,ox,oy};const m=(x0,y0,x1,y1)=>({x:ox+x0*k*s,y:oy+y0*k*s,w:(x1-x0)*k*s,h:(y1-y0)*k*s});
  L={roomMode:true,wall:oy+900*k*s,
   shelf:m(0,120,270,930),win:m(765,150,941,585),cab:m(278,660,748,895),
   neon:m(425,172,605,340),plant:m(790,430,905,597),lamp:m(708,345,965,905),fridge:m(196,778,344,962),massage:m(720,585,1160,1005),gold:m(720,600,1160,1005),stash:m(104,200,128,300),
   table:{y0:oy+1000*k*s,y1:oy+1215*k*s},tableHit:m(0,995,941,1222),
   crate:m(95,905,300,1085),cigpack:m(318,995,385,1095),lighter:m(386,1003,412,1060),ash:m(395,1035,525,1112),remote:m(525,1045,670,1130),phone:m(396,1118,471,1231),catalog:m(625,962,759,1087),
   ctrl:m(330,1110,450,1185),empties:m(600,1100,760,1205),
   lh:m(30,1105,440,1395),rh:m(501,1105,911,1395),
   visitor:m(0,200,330,965),puddleZone:m(330,912,860,950),
   mold:m(275,140,470,380),basket:m(392,1228,632,1433),basketOcc:m(370,1219,660,1277),stainZone:m(290,120,680,620),
   vcr:m(420,700,610,758),console:m(425,765,605,852),lava:m(296,555,348,688),stereo:m(76,485,236,603),stereoClip:m(0,461,242,596)};
  const tw=S.furn.tv55?470:S.furn.tv43?380:265;const ti=SP[tvKey()];const th=ti&&ti.naturalWidth?tw*ti.naturalHeight/ti.naturalWidth:tw*.9;
  L.mm=(x,y)=>({x:ox+x*k*s,y:oy+y*k*s});L.bottleH=118*k*s;L.slots=null;
  L.tv=m(513-tw/2,686-th,513+tw/2,686);L.scr={x:L.tv.x+L.tv.w*.1,y:L.tv.y+L.tv.h*.1,w:L.tv.w*.8,h:L.tv.h*.7};tvFromSprite()}

// ================= DRAW HELPERS =================
function rr(x,y,w,h,r,fill,stroke){cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h);if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=2;cx.stroke()}}
function sprRect(key,b){const i=SP[key];if(!i||!i.complete||!i.naturalWidth)return null;const s=Math.min(b.w/i.naturalWidth,b.h/i.naturalHeight);const w=i.naturalWidth*s,h=i.naturalHeight*s;return{x:b.x+(b.w-w)/2,y:b.y+b.h-h,w,h}}
function spr(key,b,mode){const i=SP[key];if(!i||!i.complete||!i.naturalWidth)return false;
  if(mode==='cover'){const s=Math.max(b.w/i.naturalWidth,b.h/i.naturalHeight);const w=i.naturalWidth*s,h=i.naturalHeight*s;cx.drawImage(i,b.x+(b.w-w)/2,b.y+(b.h-h)/2,w,h);return true}
  const s=Math.min(b.w/i.naturalWidth,b.h/i.naturalHeight);const w=i.naturalWidth*s,h=i.naturalHeight*s;cx.drawImage(i,b.x+(b.w-w)/2,b.y+b.h-h,w,h);return true}
function grad(y0,y1,a,b){const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function shade(){cx.fillStyle='#0003';}
function ell(x,y,rx,ry,f){cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,Math.PI*2);cx.fillStyle=f;cx.fill()}

function skyCol(){const h=S.hour;if(h>=7&&h<17)return['#9cc8ea','#d7ecf7'];if(h>=17&&h<20)return['#e98b5b','#f4c27a'];if(h>=5&&h<7)return['#7f8fbf','#f0b48a'];return['#0d1630','#1d2a4f']}
function dayLight(){const h=S.hour;if(h>=8&&h<17)return 0;if(h>=17&&h<20)return(h-17)/3*.45;if(h>=20||h<5)return .62;if(h<8)return .62-(h-5)/3*.62;return 0}

// ---------- Room ----------
function drawRoom(t){const wall=L.wall;
  if(L.roomMode){const R0=L0;if(R0.oy>0){cx.drawImage(SP.room,0,0,R0.iw,6,R0.ox,0,R0.iw*R0.s,R0.oy+2);const gg=cx.createLinearGradient(0,0,0,R0.oy);gg.addColorStop(0,'rgba(40,25,10,.35)');gg.addColorStop(1,'rgba(40,25,10,0)');cx.fillStyle=gg;cx.fillRect(0,0,W,R0.oy)}cx.drawImage(SP.room,0,0,R0.iw,R0.ih,R0.ox,R0.oy,R0.iw*R0.s,R0.ih*R0.s);if(typeof drawWallpaper==='function')try{drawWallpaper(R0)}catch(e){}const w=L.win,h=S.hour;let tc=null;
    if(h>=17&&h<20)tc='rgba(240,120,60,.35)';else if(h>=20||h<5)tc='rgba(10,18,50,.62)';else if(h<7)tc='rgba(120,110,180,.4)';
    if(tc){cx.fillStyle=tc;cx.fillRect(w.x,w.y,w.w,w.h)}
    if(h>=20||h<5){cx.fillStyle='#ffd86b';for(let i=0;i<4;i++)cx.fillRect(w.x+w.w*(.2+(i%2)*.4),w.y+w.h*(.55+Math.floor(i/2)*.15),5,7);ell(w.x+w.w*.7,w.y+w.h*.15,8,8,'#f4f1d8')}}
  else{
    cx.fillStyle=grad(0,wall,'#c9b178','#a68c55');cx.fillRect(0,0,W,wall);
    cx.globalAlpha=.18;for(let x=0;x<W;x+=36){cx.fillStyle=(x/36)%2?'#7b6236':'#e9d7a2';cx.fillRect(x,0,18,wall)}cx.globalAlpha=1;
    cx.fillStyle='#5b4632';cx.fillRect(0,wall-8,W,10);
    cx.fillStyle=grad(wall,H,'#6e5440','#3e2e22');cx.fillRect(0,wall,W,H-wall);
    cx.globalAlpha=.12;cx.strokeStyle='#000';for(let i=0;i<14;i++){cx.beginPath();cx.moveTo(W/2+(i-7)*12,wall);cx.lineTo(W/2+(i-7)*90,H);cx.stroke()}cx.globalAlpha=1;
    ell(W/2,H*.66,230,40,'#8a3d2c66');
    // window
    const w=L.win;if(!spr(S.hour>=20||S.hour<5?'win_night':S.hour>=17?'win_eve':'win_day',w)){
      const[s1,s2]=skyCol();rr(w.x-6,w.y-6,w.w+12,w.h+12,4,'#efe6d2');cx.fillStyle=grad(w.y,w.y+w.h,s1,s2);cx.fillRect(w.x,w.y,w.w,w.h);
      cx.fillStyle=S.hour>=20||S.hour<5?'#1a1f33':'#8f949c';cx.fillRect(w.x+10,w.y+w.h*.45,40,w.h*.55);cx.fillRect(w.x+70,w.y+w.h*.3,50,w.h*.7);
      if(S.hour>=19||S.hour<6){cx.fillStyle='#ffd86b';for(let i=0;i<6;i++)cx.fillRect(w.x+16+(i%2)*14+(i>3?60:0),w.y+w.h*.55+Math.floor(i/2)*14,6,8);ell(w.x+w.w-24,w.y+24,10,10,'#f4f1d8')}
      cx.fillStyle='#efe6d2';cx.fillRect(w.x+w.w/2-3,w.y,6,w.h);cx.fillRect(w.x,w.y+w.h/2-3,w.w,6);
      cx.globalAlpha=.35;cx.fillStyle='#fff';for(let i=0;i<8;i++)cx.fillRect(w.x+i*18,w.y,9,w.h*.6);cx.globalAlpha=1}
    // shelf
    const s=L.shelf;if(!spr('shelf',s)){rr(s.x,s.y,s.w,s.h,3,'#5a3b24');for(let i=0;i<5;i++){const y=s.y+10+i*(s.h-20)/5;cx.fillStyle='#3a2414';cx.fillRect(s.x+6,y+(s.h-20)/5-6,s.w-12,6);
      for(let b=0;b<6;b++){if((i*7+b*3)%5===0)continue;cx.fillStyle=['#a33','#36a','#bb8','#4a6','#777','#a63'][(i+b)%6];cx.fillRect(s.x+10+b*17,y+18-((i+b)%3)*4,13,(s.h-20)/5-26+((i+b)%3)*4)}}}
    // cabinet
    const c=L.cab;if(!spr('cabinet',c)){rr(c.x,c.y,c.w,c.h,4,'#4a2f1d');rr(c.x+10,c.y+16,c.w-20,c.h-30,3,'#24160d');cx.fillStyle='#6b4a30';cx.fillRect(c.x,c.y,c.w,8)}
  }
  // mold
  const MB=L.mold||{x:W-150,y:0,w:150,h:150};if(S.mold>0&&!spr('mold_'+S.mold,MB)){cx.globalAlpha=.75;for(let i=0;i<S.mold*9;i++){ell(MB.x+MB.w*.5+(((i*37)%120)-60)*(S.mold/3)*MB.w/150,MB.y+MB.h*.3+((i*53)%110)*(S.mold/3)*MB.h/150,8+(i%4)*3,6+(i%3)*3,i%2?'#203a20':'#16261a')}cx.globalAlpha=1}
  // wall stains & splats
  for(const st of S.stains){if(!spr('wallstain',{x:st.x-30,y:st.y-30,w:60,h:60})){ell(st.x,st.y,22,16,'#8a6a2a88');ell(st.x+8,st.y+12,6,14,'#8a6a2a66')}}
  for(const sp of S.splats){const sk=(sp.k==='fly'||sp.k==='roach'||sp.k==='mosquito')?splatKey(sp.k,sp.v):null;if(sk){const s=sp.k==='roach'?24:18;spr(sk,{x:sp.x-s/2,y:sp.y-s/2,w:s,h:s*SP[sk].naturalHeight/SP[sk].naturalWidth});continue}if(!spr('splat',{x:sp.x-10,y:sp.y-10,w:20,h:20})){ell(sp.x,sp.y,5,4,'#2a1a10');ell(sp.x+4,sp.y+2,2,2,'#5a1a10')}}
  // neon
  if(S.furn.neon){const n=L.neon,on=!powerOut();if(on&&SP.neon_on&&SP.neon_on.naturalWidth){cx.save();cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(n.x+n.w/2,n.y+n.h/2,4,n.x+n.w/2,n.y+n.h/2,n.w*.9);g.addColorStop(0,'rgba(255,60,190,.22)');g.addColorStop(.5,'rgba(60,200,255,.10)');g.addColorStop(1,'rgba(60,200,255,0)');cx.fillStyle=g;cx.fillRect(n.x-n.w,n.y-n.h,n.w*3,n.h*3);cx.restore()}if(!spr(on?'neon_on':'neon_off',n)){cx.save();if(on){cx.shadowColor='#ff5fb0';cx.shadowBlur=18}cx.strokeStyle=on?'#ff7ac4':'#777';cx.lineWidth=5;cx.beginPath();cx.arc(n.x+n.w/2,n.y+n.h*.55,34,0,Math.PI);cx.stroke();cx.strokeStyle=on?'#5fffe0':'#666';cx.lineWidth=3;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(n.x+30+i*20,n.y+n.h*.55);cx.bezierCurveTo(n.x+40+i*20,n.y+10,n.x+20+i*20,n.y+20,n.x+35+i*20,n.y);cx.stroke()}cx.restore()}}
  // plant
  if(S.furn.plant){const p=L.plant;if(!spr('plant',p)){rr(p.x+8,p.y+p.h-40,30,40,4,'#b5552c');for(let i=0;i<7;i++){cx.save();cx.translate(p.x+23,p.y+p.h-40);cx.rotate(-1.2+i*.4+Math.sin(t*.8+i)*.03);ell(0,-50,12,34,i%2?'#3f7d3a':'#2f6a2e');cx.restore()}}}
  // lamp
  if(S.furn.lamp&&!xTreeUp()){const l=L.lamp,on=S.lampOn&&!powerOut();const lk=lampKey();if(SP[lk]&&SP[lk].naturalWidth){const im=SP[lk],h=l.h,w=h*im.naturalWidth/im.naturalHeight;cx.save();if(!on)cx.filter='brightness(.62) saturate(.8)';cx.drawImage(im,l.x+l.w*.45-w*.45,l.y,w,h);cx.restore()}else if(spr('lamp_off',l)){}else{cx.fillStyle='#222';cx.fillRect(l.x+21,l.y+30,4,l.h-36);ell(l.x+23,l.y+l.h-4,18,5,'#222');cx.beginPath();cx.moveTo(l.x+6,l.y+34);cx.lineTo(l.x+40,l.y+34);cx.lineTo(l.x+30,l.y);cx.lineTo(l.x+16,l.y);cx.closePath();cx.fillStyle='#2b2b2b';cx.fill()}}
  drawXmasBack(t);
  // fridge
  if(S.furn.fridge){const f=L.fridge;const fOpen=FX.fridgeOpen>S.tot,fr0=fOpen?sprRect('fridge',f):null,fo=SP.fridge_open;if(!(fOpen&&fr0&&fo&&fo.naturalWidth?spr('fridge_open',{x:fr0.x,y:fr0.y,w:fr0.h*fo.naturalWidth/fo.naturalHeight,h:fr0.h}):spr(fOpen?'fridge_open':'fridge',f))){rr(f.x,f.y,f.w,f.h,8,'#e9e9e4','#bbb');cx.fillStyle='#999';cx.fillRect(f.x+f.w-12,f.y+20,4,30);ell(f.x+24,f.y+26,8,8,'#e44');ell(f.x+40,f.y+50,6,6,'#4ae')}
    cx.fillStyle='#fff';cx.font='800 13px Nunito,sans-serif';cx.textAlign='center';cx.fillText('❄ '+(typeof fridgeTotal==='function'?fridgeTotal():S.fridge),f.x+f.w/2,f.y+f.h-10)}
  // cabinet contents
  if(S.furn.vcr){const v=L.vcr;if(!spr('vcr',v)){rr(v.x,v.y,v.w,v.h,3,'#2b2b2e');cx.fillStyle='#111';cx.fillRect(v.x+8,v.y+9,40,6);cx.fillStyle='#4f4';cx.font='700 9px monospace';cx.textAlign='left';cx.fillText(hourStr(),v.x+54,v.y+18)}}
  if(S.furn.console){const k=L.console;if(!spr('console',k)){rr(k.x,k.y,k.w,k.h,5,'#151515');ell(k.x+k.w-12,k.y+k.h/2,3,3,'#4af')}}
  drawTV(t);
  if(S.furn.lava){const l=L.lava;if(!spr('lava',l)){rr(l.x+4,l.y+38,14,14,2,'#555');cx.beginPath();cx.moveTo(l.x+6,l.y+38);cx.lineTo(l.x+16,l.y+38);cx.lineTo(l.x+19,l.y+6);cx.lineTo(l.x+3,l.y+6);cx.closePath();cx.fillStyle='#7a2a8a';cx.fill();ell(l.x+11,l.y+16+Math.sin(t)*8,4,6,'#ff8a2a');ell(l.x+10,l.y+30-Math.sin(t*.7)*6,3,4,'#ff8a2a')}}
  // massage chair / gold chair
  if(S.furn.massage&&!S.furn.gold&&!xTreeUp()){const m=L.massage;if(!spr('massage',m)){rr(m.x,m.y,m.w,m.h,26,'#1d1d1f');rr(m.x+14,m.y+14,m.w-28,m.h*.55,18,'#2c2c30')}}
  // puddles
  for(const p of S.puddles){if(p.wet){const sh=(1-p.taps*.25),pw=(L.roomMode?52:70)*sh,ph=(L.roomMode?18:26)*sh;cx.save();cx.globalAlpha=.55;ell(p.x,p.y,pw/2,ph/2,'#cfe3ea');cx.globalAlpha=.8;ell(p.x-pw*.12,p.y-ph*.12,pw*.18,ph*.16,'#ffffff');ell(p.x+pw*.2,p.y+ph*.05,pw*.08,ph*.1,'#eef7fa');cx.restore();continue}const sh=(1-p.taps*.25)*(p.g===undefined?1:p.g),pw=(L.roomMode?60:80)*sh,ph=(L.roomMode?24:36)*sh;cx.save();cx.beginPath();cx.rect(0,0,W,L.table.y0+2);cx.clip();const okp=spr('puke',{x:p.x-pw/2,y:p.y-ph/2,w:pw,h:ph});cx.restore();if(!okp){ell(p.x,p.y,38-p.taps*8,14-p.taps*3,'#b5b25a');ell(p.x+10,p.y-3,12,5,'#cfc86f');ell(p.x-14,p.y+3,6,3,'#8f8a3a')}}
  try{drawWet('f')}catch(e){}try{drawKpoop('f')}catch(e){}
  drawStash();drawStereo(t);drawEmpties(t,'back');
  if(S.furn.gold&&!xTreeUp()){const g=L.gold;if(!spr('goldchair',g)){rr(g.x,g.y,g.w,g.h,30,grad(g.y,g.y+g.h,'#ffe27a','#b8860b'));rr(g.x+18,g.y+20,g.w-36,g.h*.5,20,'#a3122a')}}
}

// ---------- TV ----------
const CH=[
 {n:'Hartz & Herzlich',bg:['#e85d9b','#7a1f4f'],l:['„Du hast mein Bier getrunken, Kevin!“','„Ich bin nicht der Vater, ich hab nur gefragt!“','„SECURITY!“','„Die Wahrheit kommt nach der Werbung!“','„Mit dir red ich nich, du Pfosten!“','„Zeig mir den Test! ZEIG MIR DEN TEST!“']},
 {n:'Richterin Sabine',bg:['#8a6a3a','#3c2a14'],l:['„Der hat mich komisch angeguckt.“','„Ruhe im Saal!“','„Der Gartenzwerg ist Beweisstück A.“','„Ich war das nich, ich war im Solarium!“','„Einspruch, Euer Ehren!“','„Abgewiesen. Setzen Sie sich.“']},
 {n:'Teleshop 24',bg:['#2fb4d9','#0d4a6a'],l:['„Und ein zweiter gratis dazu!“','„Der Gurkenhobel Turbo 3000!“','„Nur noch 12 Stück auf Lager!“','„Jetzt anrufen, Leitungen glühen!“','„Hobelt sogar Ihre Probleme weg!“','„Für nur 3 mal 19,99!“']},
 {n:'Schnitzel-Duell',bg:['#f2a93b','#7a4a0c'],l:['„Mehr Panade, mehr Liebe!“','„Das Fett muss tanzen!“','„Ein Schnitzel ohne Soße ist wie ein Tag ohne Bier.“','„Zitrone? Bin ich ein Fisch?“','„Kloppen, wenden, fertig!“','„Die Jury schmeckt… Leidenschaft!“']},
 {n:'Mein Nachbar, der Messie',bg:['#7a8a5a','#2f3a1f'],l:['„Das ist kein Müll, das ist Sammlung.“','„Da hinten liegt mein Bruder. Glaub ich.“','„Die Pizzakartons sind von 2009, die bleiben.“','„Ich find meinen Kühlschrank nicht.“','„Jeder Joghurtbecher hat Gefühle.“','„Gehen Sie nur auf dem Pfad!“']},
 {n:'Wer klaut mit?',bg:['#5b4ad9','#1c1450'],l:['„Wie viele Pfandflaschen passen in einen Einkaufswagen?“','„Ist das Ihre endgültige Antwort?“','„Publikumsjoker!“','„Für 50 Euro: Wer erfand den Dosenöffner?“','„Leider falsch – aber Sie dürfen den Wagen behalten.“','„Die Lösung kommt nach der Pause!“']}
];
const NIGHT=['„Ruf an! Heiße Singles in deiner Nähe! Also… Frau Kowalski.“','„Wiederholung der Wiederholung.“','„Hotline 0137 – Lebensberatung, 3 Euro die Minute.“','„Testbild. Genauso spannend wie du.“','„Dauerwerbesendung: Der Wunder-Mopp.“'];
const FILMS=[{t:'Sieben Zwerge, keine Hemmungen',p:3},{t:'Heiße Muscheln am Ostseestrand',p:3},{t:'Bodenturnen mit Bärbel',p:2.5},{t:'Spieglein, Spieglein: Wer hat den Längsten im Land?',p:3.5},{t:'Zwei Pilzsammlerinnen im Unterholz',p:4}];
let tvState={chStart:0,lastAd:0,adUntil:0,flies:0,night:false,nightLine:0,zapFx:0,film:null,filmStart:0};
function drawTV(t){const tv=L.tv,s=L.scr;const key=tvKey();
  if(!spr(key,tv)){if(key==='tv_crt'){rr(tv.x,tv.y,tv.w,tv.h,14,'#8d8679');rr(tv.x+tv.w-30,tv.y+18,20,tv.h-40,4,'#6d665b');ell(tv.x+tv.w-20,tv.y+30,5,5,'#333');ell(tv.x+tv.w-20,tv.y+48,5,5,'#333');cx.strokeStyle='#555';cx.lineWidth=2;cx.beginPath();cx.moveTo(tv.x+tv.w/2,tv.y);cx.lineTo(tv.x+tv.w/2-30,tv.y-40);cx.moveTo(tv.x+tv.w/2,tv.y);cx.lineTo(tv.x+tv.w/2+34,tv.y-36);cx.stroke()}
    else{rr(tv.x,tv.y,tv.w,tv.h-10,6,'#111');rr(tv.x+tv.w/2-20,tv.y+tv.h-12,40,12,3,key==='tv_55'?'#bbb':'#222')}}
  cx.save();cx.beginPath();cx.rect(s.x,s.y,s.w,s.h);cx.clip();
  if(!S.tvOn||powerOut()){cx.fillStyle='#111';cx.fillRect(s.x,s.y,s.w,s.h)}
  else drawTVContent(s,t);
  if(!SP.tv_crt||key!=='tv_crt'){}
  cx.fillStyle='rgba(255,255,255,.06)';for(let y=s.y;y<s.y+s.h;y+=3)cx.fillRect(s.x,y,s.w,1);
  cx.restore()}
function stick(x,y,col,sc,ph,arm){cx.save();cx.translate(x,y);cx.scale(sc,sc);ell(0,-38,9,10,'#f0c8a0');rr(-9,-28,18,26,5,col);cx.strokeStyle=col;cx.lineWidth=5;cx.beginPath();cx.moveTo(-8,-22);cx.lineTo(-16,-10+Math.sin(ph)*arm);cx.moveTo(8,-22);cx.lineTo(16,-12-Math.sin(ph*1.3)*arm);cx.stroke();cx.fillStyle='#333';cx.fillRect(-8,-3,6,14);cx.fillRect(2,-3,6,14);cx.restore()}
function drawTVContent(s,t){const now=S.tot;
  if(tvState.zapFx>now){cx.fillStyle='#777';cx.fillRect(s.x,s.y,s.w,s.h);for(let i=0;i<300;i++){cx.fillStyle=Math.random()<.5?'#fff':'#222';cx.fillRect(s.x+Math.random()*s.w,s.y+Math.random()*s.h,2,2)}return}
  if(tvState.film!==null){const f=tvState.film,FD=3.6,rt=performance.now()/1000-(tvState.filmRT||0),fi=Math.floor(rt/FD)%4,ph=(rt%FD)/FD,fk='vhs_'+f+'_'+(fi+1);let drawn=false;if(SP[fk]&&SP[fk].naturalWidth){const z=1.02+.08*ph,dx=(fi%2?-1:1)*s.w*.03*(ph-.5),r={x:s.x-s.w*(z-1)/2+dx,y:s.y-s.h*(z-1)/2,w:s.w*z,h:s.h*z};drawn=spr(fk,r,'cover');if(drawn){cx.fillStyle='rgba(255,255,255,.08)';const by=s.y+((rt*37)%1)*s.h;cx.fillRect(s.x,by,s.w,3);if(ph<.05||Math.random()<.015){for(let i=0;i<120;i++){cx.fillStyle=Math.random()<.5?'rgba(255,255,255,.5)':'rgba(0,0,0,.5)';cx.fillRect(s.x+Math.random()*s.w,s.y+Math.random()*s.h,3,1)}cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(s.x,s.y+Math.random()*s.h,s.w,6)}}}if(!drawn&&!spr('vhs_'+f,s,'cover')){cx.fillStyle=grad(s.y,s.y+s.h,'#3a2a4a','#120a18');cx.fillRect(s.x,s.y,s.w,s.h);stick(s.x+s.w*.35+Math.sin(t)*6,s.y+s.h*.85,'#c33',.9,t*3,6);stick(s.x+s.w*.65,s.y+s.h*.85,'#36c',.9,t*2.5,8)}
    cx.fillStyle='#0008';cx.fillRect(s.x,s.y+s.h-18,s.w,18);cx.fillStyle='#ffe';cx.font='700 10px Nunito,sans-serif';const ft='▶ '+FILMS[f].t,fw=cx.measureText(ft).width;if(fw<=s.w-8){cx.textAlign='center';cx.fillText(ft,s.x+s.w/2,s.y+s.h-6)}else{cx.textAlign='left';const span=fw+40,off=((t*28)%span);cx.fillText(ft,s.x+s.w-off,s.y+s.h-6);cx.fillText(ft,s.x+s.w-off+span,s.y+s.h-6)}
    cx.fillStyle='#fff';cx.font='700 9px monospace';cx.textAlign='left';cx.fillText('PLAY  '+Math.max(0,Math.ceil(56-(now-tvState.filmStart)))+'s',s.x+4,s.y+11);return}
  if(tvState.adUntil>now){if(!spr('ad',s,'cover')){cx.fillStyle='#f6f0a0';cx.fillRect(s.x,s.y,s.w,s.h)}
    return}
  if(tvState.night){if(!spr('night',s,'cover')){cx.fillStyle=grad(s.y,s.y+s.h,'#4a1650','#14061a');cx.fillRect(s.x,s.y,s.w,s.h);stick(s.x+s.w/2,s.y+s.h*.8,'#d4f',1,t*2,4)}
    subtitle(s,NIGHT[tvState.nightLine%NIGHT.length]);return}
  const c=CH[S.ch];const CD=4.2,crt=performance.now()/1000,cfi=Math.floor(crt/CD)%4,cph=(crt%CD)/CD,ck='ch_'+S.ch+'_'+(cfi+1);let chd=false;if(SP[ck]&&SP[ck].naturalWidth){const z=1.02+.05*cph,r={x:s.x-s.w*(z-1)/2,y:s.y-s.h*(z-1)/2,w:s.w*z,h:s.h*z};chd=spr(ck,r,'cover');if(chd&&cph<.03){cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(s.x,s.y,s.w,s.h)}}if(!chd&&!spr('ch_'+S.ch,s,'cover')){cx.fillStyle=grad(s.y,s.y+s.h,c.bg[0],c.bg[1]);cx.fillRect(s.x,s.y,s.w,s.h);
    const b=s.y+s.h*.86,sc=s.h/120;
    if(S.ch===0){stick(s.x+s.w*.25,b,'#e8a',sc,t*5,10);stick(s.x+s.w*.75,b,'#8ae',sc,t*6,12);stick(s.x+s.w*.5,b,'#222',sc*1.1,t,2);const k=(t*1.2)%3;if(k<1){ell(s.x+s.w*(.3+k*.4),s.y+s.h*(.5-Math.sin(k*Math.PI)*.3),4,5,'#fff')}}
    else if(S.ch===1){cx.fillStyle='#5a3a1a';cx.fillRect(s.x+s.w*.3,s.y+s.h*.45,s.w*.4,s.h*.3);stick(s.x+s.w*.5,s.y+s.h*.5,'#111',sc,t,2);stick(s.x+s.w*.15,b,'#4a8',sc,t*2,6);ell(s.x+s.w*.85,b-6,5,8,'#d33')}
    else if(S.ch===2){stick(s.x+s.w*.3,b,'#f6a',sc,t*6,14);for(let i=0;i<6;i++)ell(s.x+s.w*.6+i*6,b-4-((t*20+i*8)%20),5,2,'#7c4')}
    else if(S.ch===3){cx.fillStyle='#888';cx.fillRect(s.x+s.w*.2,b-14,s.w*.6,14);stick(s.x+s.w*.3,b-14,'#fff',sc,t*4,8);ell(s.x+s.w*.62,b-24-Math.abs(Math.sin(t*2))*10,18,8,'#c8862a')}
    else if(S.ch===4){for(let i=0;i<14;i++)rr(s.x+(i*23)%s.w,s.y+s.h*.3+((i*37)%40),18,22,2,['#a85','#776','#a65','#565'][i%4]);stick(s.x+s.w*.5+Math.sin(t*.5)*10,b,'#963',sc,t,3)}
    else{rr(s.x+s.w*.15,s.y+s.h*.55,s.w*.18,s.h*.3,3,'#fd4');stick(s.x+s.w*.24,s.y+s.h*.58,'#e44',sc*.8,t*3,6);rr(s.x+s.w*.55,s.y+s.h*.55,s.w*.3,s.h*.25,2,'#999');for(let i=0;i<8;i++)rr(s.x+s.w*.57+i*7,s.y+s.h*.48,5,14,1,'#6a3')}}
  cx.fillStyle='#0007';cx.fillRect(s.x,s.y,s.w,13);cx.fillStyle='#fff';cx.font='800 9px Nunito,sans-serif';cx.textAlign='left';cx.fillText(c.n,s.x+4,s.y+10);
  subtitle(s,c.l[Math.floor((now-tvState.chStart)/5)%c.l.length])}
function subtitle(s,txt){cx.font='700 10px Nunito,sans-serif';cx.textAlign='center';const words=txt.split(' ');let lines=[''];for(const w of words){if(cx.measureText(lines[lines.length-1]+' '+w).width>s.w-10)lines.push(w);else lines[lines.length-1]=(lines[lines.length-1]+' '+w).trim()}
  lines=lines.slice(0,3);cx.fillStyle='#000a';cx.fillRect(s.x,s.y+s.h-lines.length*12-4,s.w,lines.length*12+4);cx.fillStyle='#ffd';lines.forEach((l,i)=>cx.fillText(l,s.x+s.w/2,s.y+s.h-lines.length*12+i*12+7))}

// Licht der Stehlampe: kommt aus der Schirmöffnung, weicher Lichtkegel nach unten, warmer Schein im Raum
function lampKey(){return S.lampType==='80s'?'lamp_80s':'lamp_fringe'}
function drawLampLight(d,t){const l=L.lamp;if(!l)return;const cxm=l.x+l.w*.45,cy=l.y+l.h*.16,a=.35+.65*d,fl=1+Math.sin(t*13)*.01,warm=S.lampType==='80s'?'255,232,180':'255,200,125';
  cx.save();cx.globalCompositeOperation='lighter';
  const glow=(x,y,rx,ry,al)=>{cx.save();cx.translate(x,y);cx.scale(1,ry/rx);const g=cx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba('+warm+','+al+')');g.addColorStop(.45,'rgba('+warm+','+(al*.45)+')');g.addColorStop(1,'rgba('+warm+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,rx,0,7);cx.fill();cx.restore()};
  glow(cxm,cy,H*.6,H*.6,.22*a*fl);
  glow(cxm,cy,l.w*1.1,l.w*.9,.3*a*fl);
  glow(cxm,l.y+l.h*.55,l.w*1.2,l.h*.5,.10*a);
  glow(cxm,l.y+l.h*.99,l.w*1.1,l.w*.22,.22*a);
  cx.restore()}
// ---------- Table & hands ----------
let HITS=[];
function hit(id,b){const mn=64;let{x,y,w,h}=b;if(w<mn){x-=(mn-w)/2;w=mn}if(h<mn){y-=(mn-h)/2;h=mn}HITS.push({id,x,y,w,h})}
const BLV=()=>{const b=S.bottle;if(!b)return null;return b.sips>=3?(b.opened?1:0):b.sips===2?2:b.sips===1?4:5};
function drawBottle(x,y,w,h,level){if(spr('bottle_'+level,{x,y,w,h}))return;const bw=w*.42,bx=x+(w-bw)/2;
  rr(bx,y+h*.35,bw,h*.65,6,'#5a2f0e');cx.fillStyle='#5a2f0e';cx.fillRect(bx+bw*.3,y+h*.06,bw*.4,h*.32);
  const fill=[1,1,.66,.5,.17,0][level];if(fill>0){cx.fillStyle='#d98a1d';cx.fillRect(bx+3,y+h*.35+h*.65*(1-fill)+2,bw-6,h*.65*fill-5)}
  rr(bx+2,y+h*.55,bw-4,h*.2,2,'#f2d34a');if(level===0){cx.fillStyle='#c0c0c0';cx.fillRect(bx+bw*.28,y+h*.03,bw*.44,h*.05)}
  cx.fillStyle='#ffffff30';cx.fillRect(bx+4,y+h*.38,4,h*.55)}
function drawTable(t){const T=L.table,y0=T.y0,y1=T.y1;
  // throw anim / puddle zone hits
  if(!L.roomMode&&!spr('table',{x:10,y:y0-10,w:W-20,h:y1-y0+40})){cx.beginPath();cx.moveTo(70,y0);cx.lineTo(W-70,y0);cx.lineTo(W-14,y1);cx.lineTo(14,y1);cx.closePath();cx.fillStyle=grad(y0,y1,'#7a5434','#5e3f25');cx.fill();cx.fillStyle='#43301e';cx.fillRect(14,y1,W-28,14);
    ell(200,y0+50,16,6,'#00000022');ell(360,y0+70,20,7,'#00000022')}
  hit('table',L.tableHit);

  // basket
  const bk=L.basket;if(bk){const TH=[0,1,3,5,8,12,16,20];let st=0;for(let i=0;i<TH.length;i++)if(S.basket>=TH[i])st=i;const bkk='basket_'+st;
    if(SP[bkk]&&SP[bkk].naturalWidth)spr(bkk,bk);else if(S.basket>0)spr('basket',bk);if(L.basketOcc&&L0&&SP.room&&SP.room.naturalWidth){const o=L.basketOcc,kk=L0.iw/941,s=L0.s;cx.drawImage(SP.room,(o.x-L0.ox)/s,(o.y-L0.oy)/s,o.w/s,o.h/s,o.x,o.y,o.w,o.h)}
    hit('basket',L.basketOcc?{x:bk.x,y:L.basketOcc.y+L.basketOcc.h,w:bk.w,h:bk.y+bk.h-L.basketOcc.y-L.basketOcc.h}:bk)}
  // crate
  const c=L.crate;const sk=typeof crateKey==='function'?crateKey():(S.beer>0?'sixpack_'+Math.min(6,S.beer):(SP.sixpack_trash&&SP.sixpack_trash.naturalWidth?'sixpack_trash':'sixpack_0'));const CN=typeof crateCnt==='function'?crateCnt():S.beer;const six=SP[sk];if(!(six&&six.naturalWidth&&spr(sk,c))){rr(c.x,c.y+16,c.w,c.h-16,5,'#2f5a2a');cx.fillStyle='#e9dcae';for(let i=0;i<4;i++)cx.fillRect(c.x+8+i*22,c.y+24,14,c.h-34);for(let i=0;i<Math.min(S.beer,8);i++){cx.fillStyle='#5a2f0e';cx.fillRect(c.x+10+(i%4)*22,c.y+4+(i>3?8:0),8,22)}}
  if(CN>6){cx.font='800 13px Nunito,sans-serif';cx.textAlign='center';const tx='×'+CN;cx.fillStyle='#0009';cx.fillRect(c.x+c.w-34,c.y+4,32,18);cx.fillStyle='#fff';cx.fillText(tx,c.x+c.w-18,c.y+18)}hit('crate',c);if(typeof drawDrinkChips==='function')drawDrinkChips();
  // cig pack
  const p=L.cigpack;const ck=S.cigs<=0&&SP.cigpack_empty?'cigpack_empty':S.packClosed&&SP.cigpack_closed?'cigpack_closed':S.cigs<10&&SP.cigpack_half?'cigpack_half':'cigpack';if(!spr(ck,p)){rr(p.x,p.y,p.w,p.h,3,'#d8c02a');cx.fillStyle='#fff';for(let i=0;i<Math.min(3,S.cigs);i++)cx.fillRect(p.x+8+i*9,p.y-8,6,12)}
  cx.font='800 11px Nunito,sans-serif';cx.textAlign='center';{const tx=String(S.cigs),tw=cx.measureText(tx).width+8;cx.fillStyle='#000a';cx.fillRect(p.x+2,p.y-6,tw,14);cx.fillStyle='#fff';cx.fillText(tx,p.x+2+tw/2,p.y+5)}hit('cigpack',p);
  // ashtray
  if(L.lighter&&SP.lighter&&SP.lighter.naturalWidth)spr('lighter',L.lighter);
  const a=L.ash,al=S.ash>=12?2:S.ash>=4?1:0;hit('ash',a);const hasButt=SP.butt&&SP.butt.naturalWidth&&SP.ash_0&&SP.ash_0.naturalWidth;
  if(hasButt){spr('ash_0',a);const n=Math.min(S.ash,14);let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    for(let i=0;i<n;i++){const ang=rn()*Math.PI*2,rad=Math.sqrt(rn())*.3,bx=a.x+a.w*(.5+Math.cos(ang)*rad),by=a.y+a.h*(.42+Math.sin(ang)*rad*.55),bw=a.w*.36;
      cx.save();cx.translate(bx,by);cx.rotate((rn()-.5)*2.4);spr('butt',{x:-bw/2,y:-bw*.45,w:bw,h:bw*.6});cx.restore()}
    if(S.ash>14){cx.fillStyle='rgba(90,85,80,.55)';cx.beginPath();cx.ellipse(a.x+a.w*.5,a.y+a.h*.45,a.w*.3,a.h*.18,0,0,7);cx.fill()}
    if(S.tot<S.smolderUntil&&S.right!=='cig'&&SP.cig_lit&&SP.cig_lit.naturalWidth){const lw=a.w*.62,lh2=lw*.45;cx.save();cx.translate(a.x+a.w*.62,a.y+a.h*.32);cx.rotate(-.18);spr('cig_lit',{x:-lw/2,y:-lh2*.7,w:lw,h:lh2});cx.restore();smolderTip={x:a.x+a.w*.62-lw*.42,y:a.y+a.h*.32+lh2*.05}}else smolderTip=null}
  else if(!spr('ash_'+al,a)){ell(a.x+a.w/2,a.y+a.h/2,a.w/2,a.h/2,'#9fb7c4aa');ell(a.x+a.w/2,a.y+a.h/2-2,a.w/2-7,a.h/2-6,'#555');for(let i=0;i<Math.min(S.butts,18);i++){cx.fillStyle=i%2?'#e9d8b0':'#d0a060';cx.fillRect(a.x+10+(i*13)%40,a.y+6+(i*7)%10,9,3)}}
  // remote
  if(S.right!=='remote'&&!(S.remoteGone>S.tot)){const r=L.remote;if(!spr('remote',r)){rr(r.x,r.y,r.w,r.h,6,'#1b1b1b');for(let i=0;i<5;i++)ell(r.x+10+i*8,r.y+r.h/2,2.4,2.4,i===0?'#d33':'#888')}hit('remote',r)}
  // phone
  if(S.right!=='phone'){const ph=L.phone,ring=!!CALL;cx.save();if(ring){const bz=Math.sin(t*70)>0?1:-1;cx.translate(ph.x+ph.w/2+bz*2.2,ph.y+ph.h/2);cx.rotate(Math.sin(t*55)*.07);cx.translate(-(ph.x+ph.w/2),-(ph.y+ph.h/2))}
    if(!spr('phone',ph)){rr(ph.x,ph.y,ph.w,ph.h,6,'#111');rr(ph.x+3,ph.y+4,ph.w-6,ph.h-10,3,'#223')}
    if(ring){cx.globalAlpha=.55+.35*Math.sin(t*12);cx.fillStyle='#7fb2ff';cx.fillRect(ph.x+ph.w*.18,ph.y+ph.h*.12,ph.w*.64,ph.h*.66);cx.globalAlpha=1}cx.restore();hit('phone',ph)}
  // catalog
  const k=L.catalog;if(!spr('catalog',k)){rr(k.x,k.y,k.w,k.h,3,'#e8e2d0');rr(k.x+6,k.y+6,k.w-12,k.h-18,2,'#b5552c');cx.fillStyle='#333';cx.font='800 8px Nunito,sans-serif';cx.fillText('MÖBEL',k.x+k.w/2,k.y+k.h-4)}hit('catalog',k);
  drawMag();drawPoop();try{drawWet('t')}catch(e){}try{drawKpoop('t')}catch(e){}
  // controller
  if(S.furn.console&&S.right!=='ctrl'){const g=L.ctrl;if(!spr('controller',g)){rr(g.x,g.y,g.w,g.h,12,'#1a1a1a');ell(g.x+14,g.y+12,4,4,'#555');ell(g.x+g.w-14,g.y+12,4,4,'#555')}hit('ctrl',g)}
  drawEmpties(t,'front');
  for(const h of EH){hit('empty',h);HITS[HITS.length-1].si=h.si}
}
let handAnim={drink:0,throwT:0,throwFrom:null,puff:0,snack:0,capT:0,cigFly:0};
function skinHand(x,y,w,h,flip){cx.save();cx.translate(x,y);if(flip){cx.scale(-1,1)}rr(-w*.5,h*.25,w,h,18,'#6b6f73');ell(0,h*.18,w*.42,h*.26,'#e8b892');for(let i=0;i<4;i++)ell(-w*.3+i*w*.2,h*.0,w*.09,h*.12,'#e2ae86');cx.restore()}
const CIG={e:[.0145,.172],f:[.208,.248],th:.04},CIG_BARE={e:[.02,.066],f:[.199,.135],th:.022},CIG_W={e:[.022,.066],f:[.245,.132],th:.026};let cigOC=null,cigTip=null;
function drawCig(b,t,kk){const CG=kk==='rh_cig_w'?CIG_W:kk==='rh_cig_bare'?CIG_BARE:CIG;const i=SP[kk||'rh_cig'];if(!(i&&i.naturalWidth))return;const nw=i.naturalWidth,nh=i.naturalHeight;
  if(!cigOC){cigOC=document.createElement('canvas')}cigOC.width=nw;cigOC.height=nh;const o=cigOC.getContext('2d');o.drawImage(i,0,0);
  const frac=Math.min(.82,(S.cigPuffs+(handAnim.puff>0?1-handAnim.puff/.5:0))/5*.82);
  const ex=CG.e[0]*nw,ey=CG.e[1]*nh,fx=CG.f[0]*nw,fy=CG.f[1]*nh,dx=fx-ex,dy=fy-ey,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
  const tx=ex+dx*frac,ty=ey+dy*frac;
  o.globalCompositeOperation='destination-out';o.lineWidth=CG.th*nw*1.5;o.lineCap='butt';o.beginPath();o.moveTo(ex-ux*12,ey-uy*12);o.lineTo(tx,ty);o.stroke();
  o.globalCompositeOperation='source-over';
  const th=CG.th*nw*.55;o.save();o.translate(tx,ty);o.rotate(Math.atan2(uy,ux));
  o.fillStyle='#8d8a86';o.fillRect(-1,-th,4,th*2);o.fillStyle='#5b5752';o.fillRect(-2,-th*.7,2,th*1.4);
  const glow=handAnim.puff>0?1:.55+.15*Math.sin(t*6);const g=o.createRadialGradient(0,0,0,0,0,th*2.2);g.addColorStop(0,'rgba(255,230,120,'+glow+')');g.addColorStop(.35,'rgba(255,90,20,'+glow*.9+')');g.addColorStop(1,'rgba(255,60,0,0)');o.fillStyle=g;o.fillRect(-th*2.2,-th*2.2,th*4.4,th*4.4);o.restore();
  const s2=Math.min(b.w/nw,b.h/nh),w=nw*s2,h=nh*s2,x=b.x+(b.w-w)/2,y=b.y+b.h-h;cx.drawImage(cigOC,x,y,w,h);cigTip={x:x+tx*s2,y:y+ty*s2}}
let SMK=[],smkLast=0,smkT=0,smolderTip=null,smkT2=0;
function smokeTick(t){const dt=Math.min(.1,t-(smkLast||t));smkLast=t;
  if(S.right==='cig'&&cigTip&&!busyUI){smkT+=dt;while(smkT>.09){smkT-=.09;SMK.push({x:cigTip.x+R(-1,1),y:cigTip.y-2,vx:R(-6,6),vy:R(-38,-26),r:R(2,4),a:.5,life:0,max:R(2.5,4)})}}
  if(smolderTip&&!busyUI){smkT2+=dt;while(smkT2>.16){smkT2-=.16;SMK.push({x:smolderTip.x+R(-1,1),y:smolderTip.y-2,vx:R(-4,4),vy:R(-28,-18),r:R(1.5,3),a:.4,life:0,max:R(2,3.2)})}}
  for(const p of SMK){p.life+=dt;p.x+=(p.vx+Math.sin(p.life*2.3+p.r)*14)*dt;p.y+=p.vy*dt;p.vy*=1-dt*.15;p.r+=dt*9}
  SMK=SMK.filter(p=>p.life<p.max&&p.y>-40);if(SMK.length>260)SMK.splice(0,SMK.length-260);
  for(const p of SMK){const al=p.a*(1-p.life/p.max);const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,'rgba(225,228,235,'+al+')');g.addColorStop(1,'rgba(225,228,235,0)');cx.fillStyle=g;cx.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)}}
function exhale(){for(let k=0;k<14;k++)SMK.push({x:W*.5+R(-30,30),y:H*.98,vx:R(-30,30),vy:R(-110,-70),r:R(8,16),a:.38,life:0,max:R(2.5,4)})}
const SLOTDEF=[ // [x,y,lying] in room-image coords, filled in this order
 [470,1030,0],[815,1085,1],[255,1128,0],[605,1036,0],[485,1140,1],[700,1150,0],[160,1145,1],[560,1155,0],
 [330,960,0],[420,975,1],[790,955,0],[500,950,0],[840,975,1],[300,688,0],[700,690,0],
 [560,980,1],[835,925,0],[828,590,0],[350,690,1],[380,935,0],[845,1060,0],
 [210,447,0],[760,592,1],[455,925,0],[670,690,0],[860,890,1],[230,722,0],[530,925,1],
 [120,960,0],[820,1000,0],[400,1150,0],[640,955,1],[300,1000,1],[700,1005,0],[455,1000,0],[190,1000,1],[852,598,0],[150,598,0],[100,447,1]];
function emptySlots(){const xt=xTreeUp(),xw=!!xSeason();const fk=['massage','fridge','lamp','gold','stash'].map(k=>S.furn[k]?1:0).join('')+(xt?'T':'')+(xw?'W':'');if(L.slots&&L.slotsW===W&&L.slotsH===H&&L.slotsF===fk)return L.slots;const m=L.mm;if(!m)return[];
  const block=[];if(S.furn.massage)block.push([735,560,1075,1000]);if(S.furn.fridge)block.push([196,722,344,910]);if(S.furn.lamp)block.push([640,350,756,910]);if(S.furn.gold)block.push([-110,620,250,1015]);if(xt)block.push([645,415,895,945]);if(xw)block.push([415,860,615,1050]);
  let seed=97;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const res=SLOTDEF.filter(([x,y])=>!block.some(k=>x>k[0]-15&&x<k[2]+15&&y>k[1]&&y<k[3]+10)).map(([x,y,ly])=>{const p=m(x+(rnd()-.5)*10,y);const dep=clamp(.42+.58*(y-600)/580,.45,1);return{x:p.x,y:p.y,iy:y,lying:!!ly,dep,r:ly?(rnd()-.5)*.5:(rnd()-.5)*.12,flip:rnd()<.5}});
  L.slots=res;L.slotsW=W;L.slotsH=H;L.slotsF=fk;return res}
function drawEmpties(t,pass){const n=S.empties;if(pass==='back')EH=[];if(n<=0)return;
  if(!L.roomMode){if(pass!=='front')return;const E=L.empties;for(let i=0;i<Math.min(n,22);i++){const col=i%11,row=Math.floor(i/11);drawBottle(E.x+col*E.w/11.5+(row?E.w/23:0),E.y-row*E.h*.25,E.w/12,E.h*.75,5)}return}
  const sl=emptySlots(),cnt=Math.min(n,sl.length);
  const idx=syncESlots(sl.length,cnt).filter(i=>pass==='front'?sl[i].iy>=1000:sl[i].iy<1000).sort((a,b)=>sl[a].y-sl[b].y);
  for(const i of idx){const p=sl[i];const bh=(L.bottleH||40)*p.dep,bw=bh*.34;cx.save();cx.translate(p.x,p.y);
    if(typeof drawEmptyAlt==='function'&&drawEmptyAlt(p,i,bh)){cx.restore();continue}
    if(p.lying&&SP.bottle_lying&&SP.bottle_lying.naturalWidth){const lw=bh,lh2=lw*SP.bottle_lying.naturalHeight/SP.bottle_lying.naturalWidth;cx.rotate(p.r*.35);if(p.flip)cx.scale(-1,1);spr('bottle_lying',{x:-lw/2,y:-lh2,w:lw,h:lh2});cx.restore();EH.push({x:p.x-lw/2,y:p.y-lh2-6,w:lw,h:lh2+6,si:i});continue}
    cx.rotate(p.r);if(!spr('bottle_5',{x:-bw/2,y:-bh,w:bw,h:bh}))drawBottle(-bw/2,-bh,bw,bh,5);cx.restore();EH.push({x:p.x-bw/2,y:p.y-bh,w:bw,h:bh*.6,si:i})}
  if(n>sl.length){const extra=n-sl.length;cx.font='800 12px Nunito,sans-serif';cx.textAlign='center';cx.fillStyle='#000a';const tx='+'+extra+' Flaschen';const tw=cx.measureText(tx).width+10;const q=sl[0];if(pass==='front'){cx.fillRect(q.x-tw/2,q.y+4,tw,16);cx.fillStyle='#fff';cx.fillText(tx,q.x,q.y+16)}}}
// Welche Tischplätze gerade eine leere Flasche haben (damit genau die angetippte verschwindet)
function syncESlots(max,cnt){let a=[...new Set((S.eslots||[]).filter(i=>i<max))];while(a.length>cnt)a.pop();for(let i=0;a.length<cnt&&i<max;i++)if(!a.includes(i))a.push(i);S.eslots=a;return a}
function toBasket(all,p){if(S.empties<=0)return;if(!all&&p&&Array.isArray(S.eslots)){const h=HITS.filter(h=>h.id==='empty'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).pop();if(h&&h.si!=null){const j=S.eslots.indexOf(h.si);if(j>=0)S.eslots.splice(j,1)}}const k=all?S.empties:1;S.empties-=k;S.basket+=k;S.chaos=Math.max(0,S.chaos-.5*k);addXP(.5*k);snd('clink');
  if(all||S.empties===0)toast(all?k+' Flaschen in den Korb geräumt.':'Letzte Flasche im Korb. Fast so ordentlich wie ein Mensch.',S.basket+' im Korb · im Shop abgeben');
  else if(Math.random()<.3)toast(pick(['Ab in den Korb, du Pfandpenner.','Klirr. Uwe wird stolz auf dich sein.','Eine weniger. Noch hundert, du Messie.']),'Noch '+S.empties+' auf dem Tisch');checkAch()}
function pukeTick(dt){const P=PUKE;if(!P)return;P.t+=dt;const t=P.t,pd=P.pd;
  // Phase 1 0-.55 würgen, Phase 2 .55-1.9 Strahl, Phase 3 bis 2.6 Nachtropfen
  if(t>.55&&t<1.9){const n=Math.round(dt*170);for(let i=0;i<n;i++){const sx=W*.5+R(-14,14),sy=H+8,tx=pd.x+R(-22,22),ty=pd.y+R(-6,6);const T=R(.42,.6),vx=(tx-sx)/T,g=900,vy=(ty-sy-.5*g*T*T)/T;
      P.parts.push({x:sx,y:sy,vx,vy,g,life:0,T,r:R(4,11),c:pick(['#c9c25a','#b5ad45','#d8cf72','#a99a3a','#e2d68a','#8f7f2e']),chunk:Math.random()<.18})}}
  if(t>1.9&&t<2.6&&Math.random()<dt*14){const sx=W*.5+R(-10,10);P.parts.push({x:sx,y:H+4,vx:R(-20,20),vy:R(-260,-200),g:900,life:0,T:9,r:R(3,6),c:'#c9c25a',drip:1})}
  for(const p of P.parts){p.life+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(!p.dead&&!p.drip&&p.life>=p.T){p.dead=1;pd.g=Math.min(1,pd.g+.012);if(Math.random()<.35)P.splat.push({x:p.x+R(-8,8),y:p.y+R(-3,3),vx:R(-90,90),vy:R(-160,-60),life:0,r:R(2,5),c:p.c})}
    if(p.drip&&p.y>H+20)p.dead=1}
  for(const q of P.splat){q.life+=dt;q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}
  P.parts=P.parts.filter(p=>!p.dead);P.splat=P.splat.filter(q=>q.life<.35);
  if(t>1.9)pd.g=Math.max(pd.g,Math.min(1,pd.g+dt*.6));
  if(t>2.7){pd.g=1;PUKE=null}}
function drawPuke(t){const P=PUKE;if(!P)return;const k=P.t;
  // green nausea vignette + squeeze
  const a=k<.55?k/.55*.55:k<1.9?.55:Math.max(0,.55-(k-1.9)*.8);
  const g=cx.createRadialGradient(W/2,H*.55,H*.15,W/2,H*.55,H*.75);g.addColorStop(0,'rgba(90,140,40,0)');g.addColorStop(1,'rgba(70,120,20,'+a+')');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  for(const p of P.parts){cx.fillStyle=p.c;cx.beginPath();if(p.chunk){cx.ellipse(p.x,p.y,p.r*.9,p.r*.6,p.life*7,0,7)}else{const sp=Math.hypot(p.vx,p.vy)*.012;cx.ellipse(p.x,p.y,p.r*(1+sp*.4),p.r*.8,Math.atan2(p.vy,p.vx),0,7)}cx.fill();if(p.chunk){cx.fillStyle='#7a5a20';cx.fillRect(p.x-1.5,p.y-1.5,3,3)}}
  for(const q of P.splat){cx.globalAlpha=1-q.life/.35;cx.fillStyle=q.c;cx.beginPath();cx.arc(q.x,q.y,q.r,0,7);cx.fill();cx.globalAlpha=1}
  if(k<.55){cx.fillStyle='rgba(255,255,255,'+(Math.sin(k*40)*.04+.04)+')';cx.fillRect(0,0,W,H)}}
function hasHands(){const i=SP.lh_full;return !!(i&&i.complete&&i.naturalWidth)}
function drawHands(t){const lh=L.lh,rh=L.rh,wv=withdrawal().v,sway=(S.prom>=.8?Math.sin(t*1.7)*S.prom*4:0)+(wv>0?Math.sin(t*47)*wv*4+Math.sin(t*31)*wv*2:0);
  if(hasHands()){
    let lk;const d=handAnim.drink;
    if(handAnim.throwT>0)lk=handAnim.throwT>.6?'throw_1':'throw_2';
    else if(S.bottle&&d>0)lk=d>.9?'drink_1':(S.bottle.sips===0&&d<.5?'drink_3':'drink_2');
    else if(S.bottle)lk=S.bottle.sips<=0?'lh_empty':(S.bottle.opened===false||!(SP.lh_open&&SP.lh_open.naturalWidth)?'lh_full':'lh_open');else lk='lh_none';
    const big=lk.startsWith('drink')||lk.startsWith('throw');const lb={x:lh.x+sway,y:lh.y-(big?lh.h*.12:0),w:lh.w*(big?1.12:1),h:lh.h*(big?1.12:1)};
    lk=bareKey('l',lk);const lbS=/^sekt_/.test(lk)&&typeof sektBox==='function'?sektBox(lb,lk):/^[kdg]_/.test(lk)&&typeof drinkBox==='function'?drinkBox(lb,lk):lb;spr(lk,lbS);drawTattoos('l',lk,lbS);
    if(handAnim.cigFly>0&&SP.cig&&SP.cig.naturalWidth){const k=1-handAnim.cigFly,p0=L.cigpack,sx0=p0.x+p0.w/2,sy0=p0.y,ex=rh.x+rh.w*.35,ey=rh.y+rh.h*.25;const x=sx0+(ex-sx0)*k,y=sy0+(ey-sy0)*k-Math.sin(k*Math.PI)*40;const cw2=rh.w*.32;cx.save();cx.translate(x,y);cx.rotate(k*1.2);spr('cig',{x:-cw2/2,y:-cw2*.2,w:cw2,h:cw2*.4});cx.restore()}
    if(handAnim.capT>0){const k=1-handAnim.capT,cxp=lb.x+lb.w*.75+k*lb.w*.6,cyp=lb.y+lb.h*.03-Math.sin(k*Math.PI)*lb.h*.35+k*lb.h*.2;cx.save();cx.translate(cxp,cyp);cx.rotate(k*12);if(SP.cap&&SP.cap.naturalWidth){const cs=lb.w*.16;cx.drawImage(SP.cap,-cs/2,-cs/2,cs,cs*.7);cx.restore()}else{cx.fillStyle='#d6a82a';cx.beginPath();cx.ellipse(0,0,lb.w*.07,lb.w*.035,0,0,7);cx.fill();cx.strokeStyle='#8a6a14';cx.lineWidth=1.5;cx.stroke();cx.restore()}}
    if(S.bottle)hit('bottle',{x:lh.x,y:lh.y-30,w:lh.w,h:lh.h+30});else hit('lefthand',lh);
    const r=S.right;const rk=handAnim.snack>0&&r==='empty'?'rh_snack':{empty:'rh_empty',remote:'rh_remote',phone:'rh_phone',cig:'rh_cig',ctrl:'rh_ctrl'}[r];
    const up=handAnim.puff>0?18:0;const rb={x:rh.x-sway,y:rh.y-up,w:rh.w,h:rh.h};const rk2=bareKey('r',rk==='rh_cig'&&handAnim.cigFly>0?'rh_empty':rk);if(rk==='rh_cig'&&handAnim.cigFly>0)spr(rk2,rb);else if(rk==='rh_cig')drawCig(rb,t,rk2);else spr(rk2,rb);drawTattoos('r',rk2,rb);hit('right',rh);
    if(r==='cig'){cx.fillStyle='#fff';cx.font='800 12px Nunito,sans-serif';cx.textAlign='center';cx.fillText(5-S.cigPuffs===1?'letzter Zug':'noch '+(5-S.cigPuffs)+' Züge',rh.x+rh.w/2,rh.y+rh.h-8)}
    if(handAnim.throwT>0&&handAnim.throwT<.6){const k=1-handAnim.throwT/.6;drawBottle(lh.x+lh.w*.6+k*W*.35,lh.y-k*H*.45,40*(1-k*.5),110*(1-k*.5),5)}
    return}
  // left: bottle
  const tilt=handAnim.drink>0?Math.min(1,handAnim.drink):0;
  if(handAnim.throwT>0){const k=1-handAnim.throwT;cx.save();cx.globalAlpha=1;drawBottle(lh.x+60+k*200,lh.y-k*H*.45,40*(1-k*.5),110*(1-k*.5),BLV()??5);cx.restore()}
  if(S.bottle){const lvl=BLV();cx.save();cx.translate(lh.x+lh.w/2+sway,lh.y+lh.h*.55-tilt*60);cx.rotate(tilt*1.1);
    const key=tilt>.6?'drink_'+(lvl>=4?3:lvl>=2?2:1):(lvl>=5?'lh_empty':'lh_full');
    if(!spr(key,{x:-lh.w/2,y:-lh.h*.75,w:lh.w,h:lh.h*1.1})){skinHand(0,40,90,170);drawBottle(-26,-120,52,150,lvl)}
    cx.restore();hit('bottle',{x:lh.x,y:lh.y-40,w:lh.w,h:lh.h+40})}
  else{if(!spr('lh_none',{x:lh.x,y:lh.y+30,w:lh.w,h:lh.h})){skinHand(lh.x+lh.w/2+sway,lh.y+lh.h*.55,90,170)}hit('lefthand',{x:lh.x,y:lh.y,w:lh.w,h:lh.h})}
  // right
  const r=S.right;const keyR={empty:'rh_empty',remote:'rh_remote',phone:'rh_phone',cig:'rh_cig',ctrl:'rh_ctrl'}[r];
  cx.save();const px=rh.x+rh.w/2-sway,py=rh.y+rh.h*.5-(handAnim.puff>0?30:0);
  if(!spr(keyR,{x:rh.x-sway,y:rh.y+(handAnim.puff>0?-30:0),w:rh.w,h:rh.h})){skinHand(px,py,90,170,true);
    if(r==='remote'){cx.save();cx.translate(px,py-10);cx.rotate(-.3);rr(-12,-60,24,80,8,'#1b1b1b');ell(0,-48,4,4,'#d33');cx.restore()}
    if(r==='phone'){rr(px-22,py-80,44,80,8,'#111');rr(px-18,py-75,36,66,4,CALL?'#7cf':'#3a6')}
    if(r==='ctrl'){rr(px-40,py-40,80,40,16,'#1a1a1a')}
    if(r==='cig'){cx.fillStyle='#f4f0e6';cx.fillRect(px-50,py-12,48,7);cx.fillStyle='#d08a40';cx.fillRect(px-14,py-12,12,7);cx.fillStyle='#ff5a1a';cx.fillRect(px-52,py-12,4,7)}}
  cx.restore();hit('right',rh);
  if(r==='cig'){const sx=rh.x+30,sy=rh.y+20;cx.strokeStyle='#ddd8';cx.lineWidth=2;cx.beginPath();cx.moveTo(sx,sy);for(let i=1;i<8;i++)cx.lineTo(sx+Math.sin(t*2+i)*6,sy-i*10);cx.stroke();
    cx.fillStyle='#fff';cx.font='800 12px Nunito,sans-serif';cx.textAlign='center';cx.fillText(5-S.cigPuffs===1?'letzter Zug':'noch '+(5-S.cigPuffs)+' Züge',rh.x+rh.w/2,rh.y+rh.h-8)}
}
// ---------- Visitors ----------
const VIS={landlord:{n:'Vermieter',c:'#d8c38f',h:'#555',s:1.05},kowalski:{n:'Frau Kowalski',c:'#c08a3a',h:'#b9a0e0',s:.92},pizza:{n:'Pizzabote',c:'#d22',h:'#111',s:1},uwe:{n:'Uwe',c:'#4f6a3a',h:'#a33',s:.98},kevin:{n:'Kevin',c:'#2ad1c4',h:'#222',s:1},brandt:{n:'Herr Brandt',c:'#7a5634',h:'#aaa',s:1},police:{n:'Polizist',c:'#1f3a6a',h:'#1f3a6a',s:1.08},bailiff:{n:'Gerichtsvollzieher',c:'#777',h:'#222',s:1.02},jobcenter:{n:'Frau vom Jobcenter',c:'#d8c3a0',h:'#6b3a1a',s:.96},parcel:{n:'Paketbote',c:'#7a5020',h:'#7a5020',s:1},salesman:{n:'Vertreter',c:'#2a4ad0',h:'#111',s:1},jessica:{n:'Jessica (Ex)',c:'#c22',h:'#e8c870',s:.95}};
let VISIT=null; // {who,pose,x,target,leaving}
function drawVisitor(t){if(!VISIT)return;const v=VISIT,d=VIS[v.who],b=L.visitor;
  v.x+=(v.target-v.x)*.12;const x=b.x+v.x;
  let pose=v.pose;if(pose!=='hurt'){if(v.who==='parcel'||v.who==='salesman')pose=pose===2?2:0;if(typeof pose==='string'&&!SP[sprKey(v.who+'_'+pose)])pose=2}
  if(pose==='hurt'){if(spr(v.who+'_hurt',{x,y:b.y,w:b.w,h:b.h}))return;const hp=(v.who==='salesman'||v.who==='parcel')?'_0':'_1';const rc=sprRect(v.who+hp,{x,y:b.y,w:b.w,h:b.h});if(rc){spr(v.who+hp,{x,y:b.y,w:b.w,h:b.h});drawHurt(rc);return}pose=1}
  if(v.who==='kobold'){if(spr('kobold_'+pose,{x:x+b.w*.3,y:b.y+b.h*.46,w:b.w*.7,h:b.h*.54}))return}
  if(spr(sprKey(v.who+'_'+pose),{x,y:b.y,w:b.w,h:b.h}))return;
  cx.save();cx.translate(x+b.w/2,b.y+b.h);cx.scale(d.s,d.s);const bob=Math.sin(t*3)*2;
  ell(0,0,48,10,'#0004');cx.fillStyle='#333';cx.fillRect(-26,-120,20,120);cx.fillRect(6,-120,20,120);
  rr(-40,-250+bob,80,140,20,d.c);
  const face=pose===1?'#e8705a':'#efc49c';ell(0,-285+bob,34,38,face);
  ell(0,-312+bob,36,18,d.h);
  cx.fillStyle='#222';ell(-12,-288+bob,4,pose===1?2:4,'#222');ell(12,-288+bob,4,pose===1?2:4,'#222');
  cx.strokeStyle='#222';cx.lineWidth=3;cx.beginPath();if(pose===2){cx.arc(0,-272+bob,12,.2,Math.PI-.2)}else if(pose===1){cx.moveTo(-12,-262+bob);cx.quadraticCurveTo(0,-272+bob,12,-262+bob);cx.moveTo(-18,-300);cx.lineTo(-6,-294);cx.moveTo(18,-300);cx.lineTo(6,-294)}else{cx.moveTo(-10,-266+bob);cx.lineTo(10,-266+bob)}cx.stroke();
  cx.strokeStyle=d.c;cx.lineWidth=18;cx.lineCap='round';cx.beginPath();cx.moveTo(-36,-230+bob);
  if(pose===2){cx.lineTo(-70,-300+Math.sin(t*8)*10)}else cx.lineTo(-44,-140);
  cx.moveTo(36,-230+bob);if(pose===3||pose===1)cx.lineTo(62,-300);else cx.lineTo(44,-140);cx.stroke();
  if(pose===3){rr(52,-322,22,22,6,'#efc49c');rr(58,-350,9,30,4,'#efc49c')}
  if(pose===1){ell(64,-306,13,13,'#e8705a')}
  if(v.who==='pizza'){rr(-50,-200,100,14,2,'#e9d9b0')}
  if(v.who==='police'){rr(-36,-330,72,18,4,'#14284a')}
  cx.restore()}
// ---------- Bugs & effects ----------
let FLY=[];
function drawOverlay(t){
  // smoke
  const sm=Math.min(3,Math.ceil(S.butts>0?(S.st.recentSmoke||0):0));
  if(S.right==='cig'||smokeLevel>0){const k=smokeLevel>1.2?3:smokeLevel>.5?2:1;const dr=(t*9)%W;const ga=Math.min(.75,.25+smokeLevel*.28)*(.85+.15*Math.sin(t*.7));cx.globalAlpha=ga;let sd=spr('smoke_'+k,{x:dr-W,y:H*.06+Math.sin(t*.4)*8,w:W,h:H*.4});if(sd)spr('smoke_'+k,{x:dr,y:H*.06+Math.sin(t*.4+1)*8,w:W,h:H*.4});cx.globalAlpha=1;if(!sd){cx.globalAlpha=Math.min(.35,.1+smokeLevel*.12);for(let i=0;i<6;i++)ell((i*97+t*8)%W,H*.18+((i*53)%120),120,26,'#cfd6dc');cx.globalAlpha=1}}
  // darkness by time of day
  let dark=dayLight();if(powerOut())dark=.8;
  const lampLit=S.furn.lamp&&S.lampOn&&!powerOut()&&!xTreeUp();if(lampLit)dark*=.55;
  if(dark>0){cx.fillStyle='rgba(8,8,22,'+dark+')';cx.fillRect(0,0,W,H);
    if(S.tvOn&&!powerOut()){const s=L.scr,fl=.5+Math.sin(t*9)*.08+Math.sin(t*23)*.06;const g=cx.createRadialGradient(s.x+s.w/2,s.y+s.h/2,10,s.x+s.w/2,s.y+s.h/2,H*.7);g.addColorStop(0,'rgba(150,185,255,'+(dark*fl*1.1)+')');g.addColorStop(1,'rgba(140,180,255,0)');cx.globalCompositeOperation='lighter';cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over'}
  }
  if(lampLit)drawLampLight(dark,t);
  if(dark>0&&L.roomMode&&S.furn.neon&&!powerOut()&&SP.neon_on&&SP.neon_on.naturalWidth){cx.save();cx.globalAlpha=Math.min(1,dark*1.4);spr('neon_on',L.neon);cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(.6,dark*.8);spr('neon_on',L.neon);cx.restore()}
  drawXmasGlow(dark,t);
  // drunk vignette
  if(S.prom>=.8){const g=cx.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,0,30,'+Math.min(.5,(S.prom-.7)*.3)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
  // pigeon/ufo
  if(FX.pigeon>S.tot){const w=L.win,pa=L.mm(696,516),pb=L.mm(776,590),pr={x:pa.x,y:pa.y,w:pb.x-pa.x,h:pb.y-pa.y};if(!spr('pigeon',pr)){ell(w.x+w.w-34,w.y+w.h-20,18,12,'#8a8f99');ell(w.x+w.w-22,w.y+w.h-34,8,8,'#7a7f89')}}
  if(FX.ufo>S.tot){const w=L.win,ux=w.x+w.w/2+Math.sin(t*2)*40;if(!spr('ufo',{x:ux-30,y:w.y+10,w:60,h:50})){ell(ux,w.y+30,28,8,'#c8c8d0');ell(ux,w.y+24,12,8,'#9fd')}cx.fillStyle='rgba(120,255,160,.25)';cx.beginPath();cx.moveTo(ux-10,w.y+36);cx.lineTo(ux+10,w.y+36);cx.lineTo(ux+30,w.y+w.h);cx.lineTo(ux-30,w.y+w.h);cx.fill()}
  if(FX.roach>S.tot){const x=((S.tot*80)%(W+100))-50;for(let i=0;i<3;i++){const rx=x-i*40,ry=L.wall+60+i*14;if(!spr('roach',{x:rx-14,y:ry-10,w:28,h:20}))ell(rx,ry,10,5,'#4a2a10')}}
}
let smokeLevel=0;const FX={pigeon:0,ufo:0,roach:0,fridgeOpen:0};