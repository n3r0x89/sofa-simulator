// Assi Simulator – Rangliste (Cloudflare Worker + D1-Datenbank, Bindung "DB")
// GET  /top            -> {players:[{id,n,l,x,d,seen}], total}
// POST /score          -> {id,k,n,l,x,d}   (k = geheimer Schlüssel des Handys)
// POST /block           -> Online-Räume für Assi-Block (siehe ganz unten)
// POST /import         -> {b:[[id,n,l,x,d,seen],...]}  (alte Spieler übernehmen, nur neue IDs)
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const ID = /^[a-z0-9]{6,24}$/;
const cleanName = n => String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20);
const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const TABLE = 'CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, k TEXT, n TEXT NOT NULL, l INTEGER NOT NULL, x INTEGER NOT NULL, d INTEGER NOT NULL, seen INTEGER NOT NULL)';

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url), now = Date.now();
    if (url.pathname === '/block') return block(req, env, now);
    try {
      await env.DB.prepare(TABLE).run();
      if (req.method === 'GET' && url.pathname === '/top') {
        const r = await env.DB.prepare('SELECT id,n,l,x,d,seen FROM players ORDER BY l DESC, x DESC, d DESC LIMIT 200').all();
        const c = await env.DB.prepare('SELECT COUNT(*) AS c FROM players').first();
        return json({ players: r.results || [], total: c ? c.c : 0, now });
      }
      if (req.method === 'POST' && url.pathname === '/score') {
        const p = await req.json().catch(() => null);
        if (!p || !ID.test(p.id || '') || typeof p.k !== 'string' || p.k.length < 16 || p.k.length > 64) return json({ ok: false, e: 'bad' }, 400);
        const n = cleanName(p.n); if (!n) return json({ ok: false, e: 'name' }, 400);
        const l = num(p.l, 1, 999), x = num(p.x, 0, l * 40), d = num(p.d, 1, 100000);
        const kh = await sha('assi:' + p.k);
        const old = await env.DB.prepare('SELECT k,seen FROM players WHERE id=?').bind(p.id).first();
        if (old && old.k && old.k !== kh) return json({ ok: false, e: 'key' }, 403);
        if (old && now - old.seen < 20000) return json({ ok: true, skip: 1 });
        await env.DB.prepare('INSERT INTO players (id,k,n,l,x,d,seen) VALUES (?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET k=excluded.k,n=excluded.n,l=excluded.l,x=excluded.x,d=excluded.d,seen=excluded.seen')
          .bind(p.id, kh, n, l, x, d, now).run();
        return json({ ok: true });
      }
      if (req.method === 'POST' && url.pathname === '/import') {
        const p = await req.json().catch(() => null);
        if (!p || !Array.isArray(p.b)) return json({ ok: false }, 400);
        let added = 0;
        for (const e of p.b.slice(0, 80)) {
          if (!Array.isArray(e) || !ID.test(e[0] || '')) continue;
          const n = cleanName(e[1]); if (!n) continue;
          const l = num(e[2], 1, 200), x = num(e[3], 0, l * 40), d = num(e[4], 1, 5000), seen = num(e[5], 0, now);
          const r = await env.DB.prepare('INSERT OR IGNORE INTO players (id,k,n,l,x,d,seen) VALUES (?,NULL,?,?,?,?,?)').bind(e[0], n, l, x, d, seen).run();
          if (r.meta && r.meta.changes) added++;
        }
        return json({ ok: true, added });
      }
      return json({ ok: false, e: 'not found' }, 404);
    } catch (err) { return json({ ok: false, e: 'server' }, 500); }
  }
};

// ===== Assi-Block online: Räume mit Code. Der Server hebt nur die Mitspieler und die Reihenfolge der Entscheidungen auf,
// gerechnet wird auf den Handys. Räume werden nach 2 Tagen gelöscht. =====
const BL_TAB = [
  'CREATE TABLE IF NOT EXISTS bl_raum (c TEXT PRIMARY KEY, st TEXT NOT NULL, cfg TEXT NOT NULL, ver INTEGER NOT NULL, anz INTEGER NOT NULL, t INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS bl_spieler (c TEXT NOT NULL, nr INTEGER NOT NULL, k TEXT NOT NULL, n TEXT NOT NULL, f TEXT NOT NULL, m TEXT NOT NULL, seen INTEGER NOT NULL, PRIMARY KEY (c, nr))',
  'CREATE TABLE IF NOT EXISTS bl_zug (c TEXT NOT NULL, i INTEGER NOT NULL, nr INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY (c, i))'];
const BL_WEG = 45000, BL_ALT = 2 * 864e5, blCode = /^[A-HJ-NP-Z]{4}$/, blName = n => String(n || '').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 12), blWort = s => /^[a-z]{0,12}$/.test(s || '') ? s || '' : '';
const blCfg = c => { const o = {}, z = c && typeof c === 'object' ? c : {}; o.ges = num(z.ges, 2, 4); o.dauer = num(z.dauer, 0, 2); for (const k of ['karten', 'erh', 'verst', 'mak', 'sab', 'wet', 'hyp']) o[k] = z[k] ? 1 : 0; o.pv = num(z.pv, 0, 1e6); return o; };
async function block(req, env, now) {
  const D = env.DB, q = (s, ...b) => D.prepare(s).bind(...b), nein = (e, s = 400) => json({ ok: false, e }, s);
  try {
    if (req.method !== 'POST') return nein('post');
    const txt = await req.text(); if (txt.length > 4000) return nein('gross');
    let p; try { p = JSON.parse(txt); } catch (e) { return nein('json'); }
    if (!p || typeof p.k !== 'string' || p.k.length < 16 || p.k.length > 64) return nein('key');
    const kh = await sha('block:' + p.k);
    // Antwort: Raum, Mitspieler (ohne Schlüssel) und alle Entscheidungen ab Nummer "ab"
    const lage = async (c, ab, r) => {
      r = r || await q('SELECT * FROM bl_raum WHERE c=?', c).first(); if (!r) return nein('raum', 404);
      const s = (await q('SELECT nr,k,n,f,m,seen FROM bl_spieler WHERE c=? ORDER BY nr', c).all()).results || [], ich = s.find(x => x.k === kh);
      ab = num(ab, 0, 1e6); const z = r.anz > ab ? (await q('SELECT i,nr,v FROM bl_zug WHERE c=? AND i>=? ORDER BY i LIMIT 1500', c, ab).all()).results || [] : [];
      return json({ ok: true, c, st: r.st, cfg: JSON.parse(r.cfg), ver: r.ver, ich: ich ? ich.nr : -1, sp: s.map(x => ({ nr: x.nr, n: x.n, f: x.f, m: x.m, weg: now - x.seen > BL_WEG ? 1 : 0 })), z: z.map(x => [x.i, x.nr, JSON.parse(x.v)]) });
    };
    if (p.a === 'neu') {
      const n = blName(p.n), f = blWort(p.f); if (!n || !f) return nein('name');
      await D.batch(BL_TAB.map(s => D.prepare(s)));
      const alt = now - BL_ALT;
      await D.batch(['bl_zug', 'bl_spieler'].map(t => q('DELETE FROM ' + t + ' WHERE c IN (SELECT c FROM bl_raum WHERE t<?)', alt)).concat(q('DELETE FROM bl_raum WHERE t<?', alt)));
      const da = await q('SELECT COUNT(*) AS a FROM bl_raum').first(); if (da.a > 500) return nein('voll', 429);
      for (let v = 0; v < 6; v++) {
        const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ', c = [...crypto.getRandomValues(new Uint8Array(4))].map(x => A[x % 24]).join('');
        const r = await q('INSERT OR IGNORE INTO bl_raum (c,st,cfg,ver,anz,t) VALUES (?,?,?,1,0,?)', c, 'lobby', JSON.stringify(blCfg(p.cfg)), now).run();
        if (!r.meta.changes) continue;
        await q('INSERT INTO bl_spieler (c,nr,k,n,f,m,seen) VALUES (?,0,?,?,?,?,?)', c, kh, n, f, blWort(p.m), now).run();
        return lage(c, 0);
      }
      return nein('code', 500);
    }
    const c = String(p.c || '').toUpperCase(); if (!blCode.test(c)) return nein('raum', 404);
    const r = await q('SELECT * FROM bl_raum WHERE c=?', c).first(); if (!r) return nein('raum', 404);
    const ich = await q('SELECT nr FROM bl_spieler WHERE c=? AND k=?', c, kh).first(), cfg = JSON.parse(r.cfg);
    if (p.a === 'rein') { // beitreten, oder in der Lobby Name, Figur und Macke ändern
      if (ich && r.st !== 'lobby') { await q('UPDATE bl_spieler SET seen=? WHERE c=? AND nr=?', now, c, ich.nr).run(); return lage(c, p.i, r); }
      if (r.st !== 'lobby') return nein('laeuft', 409);
      const n = blName(p.n), f = blWort(p.f); if (!n || !f) return nein('name');
      const s = (await q('SELECT nr,f,k FROM bl_spieler WHERE c=?', c).all()).results || [];
      if (s.some(x => x.f === f && x.k !== kh)) return nein('figur', 409);
      if (ich) await q('UPDATE bl_spieler SET n=?,f=?,m=?,seen=? WHERE c=? AND nr=?', n, f, blWort(p.m), now, c, ich.nr).run();
      else {
        if (s.length >= 4) return nein('platz', 409);
        if (s.length >= cfg.ges) { cfg.ges = s.length + 1; await q('UPDATE bl_raum SET cfg=? WHERE c=?', JSON.stringify(cfg), c).run(); }
        let nr = 0; while (s.some(x => x.nr === nr)) nr++;
        await q('INSERT INTO bl_spieler (c,nr,k,n,f,m,seen) VALUES (?,?,?,?,?,?,?)', c, nr, kh, n, f, blWort(p.m), now).run();
      }
      await q('UPDATE bl_raum SET ver=ver+1,t=? WHERE c=?', now, c).run(); return lage(c, 0);
    }
    if (!ich) return nein('fremd', 403);
    if (p.a === 'holen') { // wartet bis zu 15 Sekunden auf Neues, damit die Handys nicht dauernd fragen müssen
      await q('UPDATE bl_spieler SET seen=? WHERE c=? AND nr=?', now, c, ich.nr).run();
      let x = r; const i = num(p.i, 0, 1e6);
      for (let v = 0; v < 20 && x && x.anz <= i && x.ver === p.ver; v++) { await new Promise(ok => setTimeout(ok, 750)); x = await q('SELECT * FROM bl_raum WHERE c=?', c).first(); }
      return x ? lage(c, x.ver === p.ver ? i : 0, x) : nein('raum', 404);
    }
    if (p.a === 'zug') { // Entscheidung Nummer i. Ist die Nummer schon vergeben, gilt die erste
      const i = num(p.i, 0, 5000), v = JSON.stringify(p.v === undefined ? null : p.v);
      if (r.st === 'spiel' && r.ver === p.ver && i === r.anz && v.length < 600) {
        await D.batch([q('INSERT OR IGNORE INTO bl_zug (c,i,nr,v) SELECT ?,?,?,? WHERE (SELECT anz FROM bl_raum WHERE c=?)=?', c, i, ich.nr, v, c, i),
          q('UPDATE bl_raum SET anz=?,t=? WHERE c=? AND anz=? AND EXISTS (SELECT 1 FROM bl_zug WHERE c=? AND i=?)', i + 1, now, c, i, c, i)]);
      }
      return lage(c, i);
    }
    if (p.a === 'raus') {
      if (r.st === 'lobby') { await q('DELETE FROM bl_spieler WHERE c=? AND nr=?', c, ich.nr).run(); await q('UPDATE bl_raum SET ver=ver+1 WHERE c=?', c).run(); }
      else await q('UPDATE bl_spieler SET seen=0 WHERE c=? AND nr=?', c, ich.nr).run();
      return json({ ok: true });
    }
    // Ab hier nur für den Chef: der Mitspieler mit der kleinsten Nummer, der noch da ist
    const chef = await q('SELECT nr FROM bl_spieler WHERE c=? AND (seen>? OR k=?) ORDER BY nr LIMIT 1', c, now - BL_WEG, kh).first();
    if (chef.nr !== ich.nr) return nein('chef', 403);
    if (p.a === 'cfg' && r.st === 'lobby') {
      const k = blCfg(p.cfg), s = await q('SELECT COUNT(*) AS a FROM bl_spieler WHERE c=?', c).first(); k.ges = Math.max(k.ges, s.a);
      await q('UPDATE bl_raum SET cfg=?,ver=ver+1,t=? WHERE c=?', JSON.stringify(k), now, c).run(); return lage(c, 0);
    }
    if (p.a === 'start' && r.st === 'lobby') {
      const s = await q('SELECT COUNT(*) AS a FROM bl_spieler WHERE c=?', c).first(); if (s.a < 2) return nein('allein', 409);
      cfg.seed = crypto.getRandomValues(new Uint32Array(1))[0];
      await D.batch([q('DELETE FROM bl_zug WHERE c=?', c), q("UPDATE bl_raum SET st='spiel',cfg=?,ver=ver+1,anz=0,t=? WHERE c=? AND st='lobby'", JSON.stringify(cfg), now, c)]); return lage(c, 0);
    }
    if (p.a === 'wieder' && r.st === 'spiel') { // Revanche: zurück in die Lobby, wer weg ist, fliegt raus
      await D.batch([q('DELETE FROM bl_zug WHERE c=?', c), q('DELETE FROM bl_spieler WHERE c=? AND seen<?', c, now - BL_WEG), q("UPDATE bl_raum SET st='lobby',ver=ver+1,anz=0,t=? WHERE c=?", now, c)]); return lage(c, 0);
    }
    return nein('unklar');
  } catch (err) { return /no such table/.test(String(err)) ? nein('raum', 404) : nein('server', 500); }
}
