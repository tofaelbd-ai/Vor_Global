// Private downloads. Nothing here is a public file: every request must come from a signed-in person.
//   guide.*  -> any signed-in staff member or the admin
//   archive  -> admin only
const find = end => process.env[Object.keys(process.env).find(k => k.endsWith(end))];
const URL_ = find('KV_REST_API_URL') || find('UPSTASH_REDIS_REST_URL');
const TOKEN = find('KV_REST_API_TOKEN') || find('UPSTASH_REDIS_REST_TOKEN');
async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(cmd) });
  const j = await r.json(); if (j.error) throw new Error(j.error); return j.result;
}
async function who(b, isAdmin) {
  if (b.uid === 'admin') return isAdmin ? 'admin' : null;
  if (!b.uid || !b.h || !/^[\w-]{1,60}$/.test(b.uid)) return null;
  const s = await redis('HGET', 'vg', 'staff/' + b.uid); if (!s) return null;
  const c = await redis('HGET', 'vg', 'cred/' + b.uid);
  return c && JSON.parse(c).h === b.h ? b.uid : null;
}
// Literal require() calls so Vercel bundles every file with this function.
const LOAD = { guide: () => require('./_files/guide'), guide_html: () => require('./_files/guide_html'), ny2027_thumb: () => require('./_files/ny2027_thumb'), ny2027_image: () => require('./_files/ny2027_image'), ny2027_video: () => require('./_files/ny2027_video') };
module.exports = async (req, res) => {
  const out = (c, o) => { res.statusCode = c; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  try {
    if (req.method !== 'POST') return out(405, { error: 'Use POST.' });
    if (!URL_ || !TOKEN) return out(500, { error: 'Storage is not connected in Vercel yet.' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const pw = process.env.ADMIN_PASSWORD, isAdmin = !!pw && decodeURIComponent(req.headers['x-admin'] || '') === pw;
    const uid = await who(b, isAdmin);
    if (!uid) return out(401, { error: 'Please sign in to the Team Portal first.' });
    const M = require('./_files/manifest');
    if (b.op === 'list') return out(uid === 'admin' ? 200 : 403, uid === 'admin' ? { items: M.ARCHIVE } : { error: 'The Archive is for the admin only.' });
    const m = Object.prototype.hasOwnProperty.call(M, b.key) && b.key !== 'ARCHIVE' ? M[b.key] : null;
    if (!m) return out(404, { error: 'File not found.' });
    if (m.who === 'admin' && uid !== 'admin') return out(403, { error: 'This file is for the admin only.' });
    const buf = Buffer.from(LOAD[m.file](), 'base64');
    res.statusCode = 200; res.setHeader('Content-Type', m.type); res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'private, no-store'); res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', (b.view ? 'inline' : 'attachment') + '; filename="' + m.name + '"');
    return res.end(buf);
  } catch (e) { return out(500, { error: String(e.message || e) }); }
};
