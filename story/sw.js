// Sofa Simulator v2 – Offline-Speicher. Bei jeder neuen Version die Nummer hochzählen.
const C='sofa-story-209';
const CODE=['./style.css?v=209','./js/01-kern.js?v=209','./js/02-grafik.js?v=209','./js/03-aktionen.js?v=209','./js/04-besucher.js?v=209','./js/05-menues.js?v=209','./js/06-minispiele.js?v=209','./js/07-erweiterungen.js?v=209','./js/08-gaeste.js?v=209','./js/09-tutorial.js?v=209','./js/10-frau.js?v=209','./js/11-fuggi.js?v=209','./js/12-getraenke-essen.js?v=209','./js/13-bude.js?v=209','./js/14-kneipe.js?v=209','./js/15-horoskop.js?v=209','./js/16-story.js?v=209','./js/17-extras.js?v=209','./js/18-waschbaer.js?v=209','./js/19-reparaturen.js?v=209','./js/21-stammtisch.js?v=209','./js/22-assiblock.js?v=209','./js/23-icons.js?v=209','./js/20-start.js?v=209'];
const CORE=['./','./index.html','./manifest.webmanifest','./fonts/AssiSchild.woff2','./fonts/AssiSchildKaputt.woff2','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./sounds/bell1.mp3','./sounds/burp1.mp3','./sounds/burp2.mp3','./sounds/burp3.mp3','./sounds/burp4.mp3','./sounds/clink1.mp3','./sounds/clink2.mp3','./sounds/clink3.mp3','./sounds/cough1.mp3','./sounds/cough2.mp3','./sounds/fart1.mp3','./sounds/fart2.mp3','./sounds/fart3.mp3','./sounds/fart4.mp3','./sounds/fart5.mp3','./sounds/fart6.mp3','./sounds/fart7.mp3','./sounds/gulp1.mp3','./sounds/gulp2.mp3','./sounds/gulp3.mp3','./sounds/gulp4.mp3','./sounds/gulp5.mp3','./sounds/knock1.mp3','./sounds/lighter1.mp3','./sounds/plop1.mp3','./sounds/plop2.mp3','./sounds/puff1.mp3','./sounds/puff2.mp3','./sounds/retch1.mp3','./sounds/retch2.mp3','./sounds/retch3.mp3','./sounds/smash1.mp3','./sounds/smash2.mp3','./sounds/smash3.mp3','./sounds/smash4.mp3','./sounds/buzz1.mp3','./sounds/buzz2.mp3','./sounds/wake1.mp3','./sounds/fail1.mp3','./sounds/slap1.mp3','./sounds/cash1.mp3','./sounds/cash2.mp3','./sounds/ring1.mp3','./sounds/lvl1.mp3','./sounds/coo1.mp3','./sounds/groan1.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.concat(CODE))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sofa-story-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  if(u.searchParams.has('probe'))return;
  const put=(req,res)=>{if(res&&res.ok){const c2=res.clone();caches.open(C).then(c=>c.put(req,c2))}return res};
  // Seite selbst: immer frisch aus dem Netz, nur offline aus dem Speicher
  if(r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){
    e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}).then(res=>{
      // Umgezogen? Dann alte Seite aus dem Speicher zeigen, die nimmt den Spielstand mit zur neuen Adresse
      if(res.type==='opaqueredirect')return caches.match('./index.html').then(m=>m||Response.redirect('https://assi-simulator.de/v2/',302));
      return put(r.url,res)}).catch(()=>caches.match(r.url).then(m=>m||caches.match('./index.html'))));return}
  // Bilder, Töne, Schriften: erst Speicher, sonst Netz (der Speicher wird bei jeder neuen Version geleert)
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))))});
