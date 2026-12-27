// Shared storage for all devices (Upstash Redis, connected through Vercel Storage).
const SEED = {}; // No staff are pre-loaded: the admin adds the Vor Global team in the Team Portal (Staff tab).
const OPEN = ['tasks','notes','cred','prof','resets'], ADMIN = ['staff','gallery','text','posts'];
const find = end => process.env[Object.keys(process.env).find(k => k.endsWith(end))];
const URL_ = find('KV_REST_API_URL') || find('UPSTASH_REDIS_REST_URL');
const TOKEN = find('KV_REST_API_TOKEN') || find('UPSTASH_REDIS_REST_TOKEN');
async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(cmd) });
  const j = await r.json(); if (j.error) throw new Error(j.error); return j.result;
}
module.exports = async (req, res) => {
  const out = (c, o) => { res.statusCode = c; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  try {
    if (!URL_ || !TOKEN) return out(500, { error: 'Storage is not connected in Vercel yet.' });
    const img = new (require('url').URL)(req.url, 'http://x').searchParams.get('img');
    if (req.method === 'GET' && img) {
      const d = await redis('GET', 'img:' + img);
      if (!d) return out(404, {});
      res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.end(Buffer.from(d.split(',')[1], 'base64'));
    }
    if (req.method === 'GET') {
      let a = await redis('HGETALL', 'vg');
      if (!a.length) {
        for (const k in SEED) await redis('HSETNX', 'vg', 'staff/' + k, JSON.stringify(SEED[k]));
        a = await redis('HGETALL', 'vg');
      }
      const all = {};
      for (let i = 0; i < a.length; i += 2) { const [c, id] = a[i].split('/'); (all[c] = all[c] || {})[id] = JSON.parse(a[i + 1]); }
      res.setHeader('Cache-Control', 'no-store'); return out(200, all);
    }
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const pw = process.env.ADMIN_PASSWORD, isAdmin = !!pw && decodeURIComponent(req.headers['x-admin'] || '') === pw;
    if (b.op === 'login') return isAdmin ? out(200, {}) : out(401, { error: 'Incorrect admin password.' });
    if (b.op === 'img') {
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.data) || b.data.length > 900000) return out(400, { error: 'Image is too large.' });
      const id = 'img_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      await redis('SET', 'img:' + id, b.data); return out(200, { id });
    }
    if (!OPEN.includes(b.col) && !(isAdmin && ADMIN.includes(b.col))) return out(403, { error: 'Only the Admin can do this.' });
    const f = b.col + '/' + b.id;
    if (b.col === 'staff' && b.op !== 'delete') {
      const a = await redis('HGETALL', 'vg'), norm = v => String(v || '').trim().toLowerCase();
      for (let i = 0; i < a.length; i += 2) {
        if (a[i] === f || a[i].indexOf('staff/') !== 0) continue;
        const o = JSON.parse(a[i + 1]);
        for (const k of ['sid', 'un']) if (b.data[k] && norm(o[k]) === norm(b.data[k])) return out(409, { error: (k === 'sid' ? 'Staff ID ' : 'User Name ') + b.data[k] + ' is already in use.' });
      }
    }
    if (b.col === 'tasks' && b.op !== 'delete' && b.data.hist) {
      const prev = JSON.parse(await redis('HGET', 'vg', f) || '{}'), seen = new Map();
      [...(prev.hist || []), ...b.data.hist].forEach(h => seen.set(JSON.stringify(h), h));
      b.data.hist = [...seen.values()].sort((x, y) => x.t - y.t);
    }
    if (b.op === 'delete') await redis('HDEL', 'vg', f);
    else if (b.op === 'set') await redis('HSET', 'vg', f, JSON.stringify(b.data));
    else {
      const old = await redis('HGET', 'vg', f); if (!old) return out(404, { error: 'Record not found' });
      await redis('HSET', 'vg', f, JSON.stringify(Object.assign(JSON.parse(old), b.data)));
    }
    out(200, {});
  } catch (e) { out(500, { error: e.message }); }
};
