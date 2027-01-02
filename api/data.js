// Shared storage for all devices (Upstash Redis, connected through Vercel Storage).
const POSTS = [{"title": "সুস্থ থাকার সাতটি সহজ অভ্যাস", "body": "বড় কোনো পরিবর্তন নয়, প্রতিদিনের ছোট অভ্যাসই শরীর ও মনকে ভালো রাখে।\n\n১. অতিরিক্ত খাওয়া থেকে বিরত থাকুন।\n২. টাটকা, উপকারী ও দেশি খাবার খান।\n৩. রাতে আগে ঘুমাতে যান।\n৪. ভোরে ঘুম থেকে উঠুন।\n৫. প্রতিদিন কিছুক্ষণ হাঁটুন ও ব্যায়াম করুন।\n৬. শারীরিক পরিশ্রম করুন।\n৭. অসুস্থ বোধ করলে নিরুৎসাহিত না হয়ে সময়মতো চিকিৎসকের পরামর্শ নিন।\n\nএকসঙ্গে সব শুরু করতে হবে না। আজ একটি অভ্যাস বেছে নিন, এক সপ্তাহ ধরে রাখুন, তারপর পরেরটি যোগ করুন।", "d": "2026-12-27", "link": "", "pic": "awareness-habits", "t": 1798380000000}, {"title": "ধূমপান ও আপনার হৃদপিণ্ড", "body": "ধূমপান ধীরে ধীরে হৃদপিণ্ড ও রক্তনালীর ক্ষতি করে। ছবিতে একটি সুস্থ হৃদপিণ্ড ও ক্ষতিগ্রস্ত হৃদপিণ্ডের পার্থক্য দেখা যাচ্ছে।\n\nযা জানা দরকার:\n• ধূমপান রক্তনালী সরু ও শক্ত করে দিতে পারে, ফলে হৃদরোগের ঝুঁকি বাড়ে।\n• যিনি ধূমপান করেন না, তিনিও পাশে থাকা ধোঁয়ার ক্ষতির মুখে পড়েন।\n• চর্বিযুক্ত খাবার কমানো, শাকসবজি খাওয়া এবং নিয়মিত হাঁটা রক্তনালী ভালো রাখতে সাহায্য করে।\n\nধূমপান ছাড়া কঠিন হলেও সম্ভব। পরিবার ও চিকিৎসকের সহায়তা নিলে পথটি সহজ হয়। বুকে চাপ, ব্যথা বা শ্বাসকষ্ট হলে দেরি না করে চিকিৎসকের কাছে যান।", "d": "2026-12-26", "link": "", "pic": "awareness-smoking", "t": 1798379999999}, {"title": "সুস্থ দেহ, প্রশান্ত মন, কর্মব্যস্ত সুখী জীবন", "body": "শরীর ও মন আলাদা নয়। একটি ভালো না থাকলে অন্যটিও ভালো থাকে না।\n\nমন শান্ত রাখতে সাহায্য করে:\n• পরিমিত ঘুম\n• পরিবার ও বন্ধুদের সঙ্গে সময়\n• প্রতিদিন কিছুক্ষণ খোলা বাতাসে থাকা\n• দুশ্চিন্তা জমিয়ে না রেখে কাউকে বলা\n\nদীর্ঘদিন মন খারাপ, ঘুমের সমস্যা বা অকারণ ভয় থাকলে লজ্জা না পেয়ে কথা বলুন। সময়মতো সাহায্য নিলে জীবন আবার স্বাভাবিক ছন্দে ফেরে।", "d": "2026-12-25", "link": "", "pic": "awareness-mind", "t": 1798379999998}, {"title": "অ্যালার্জি ও হাঁপানি: কী খেয়াল রাখবেন", "body": "অ্যালার্জি ও হাঁপানি যেকোনো বয়সে হতে পারে। শ্বাসনালী সংবেদনশীল হয়ে পড়লে কাশি, শ্বাসে শব্দ, বুকে চাপ ও শ্বাসকষ্ট দেখা দেয়।\n\nসাধারণত যা ঝুঁকি বাড়ায়:\n• ধুলাবালি, ধোঁয়া ও তীব্র গন্ধ\n• ঠান্ডা আবহাওয়া ও হঠাৎ তাপমাত্রার পরিবর্তন\n• ফুলের রেণু, পোষা প্রাণীর লোম, বিছানার ধুলো-মাইট\n• কিছু খাবার ও সংক্রমণ\n\nযা করতে পারেন:\n• ঘর ও বিছানা পরিষ্কার রাখুন, নিয়মিত রোদে দিন।\n• কোন জিনিসে সমস্যা বাড়ে তা খেয়াল করে এড়িয়ে চলুন।\n• ধূমপান ও ধোঁয়া থেকে দূরে থাকুন।\n• নিজে নিজে ওষুধ বন্ধ বা পরিবর্তন করবেন না।\n\nশ্বাসকষ্ট হঠাৎ বেড়ে গেলে, ঠোঁট নীলচে হলে বা কথা বলতে কষ্ট হলে অবিলম্বে হাসপাতালে যান।", "d": "2026-12-24", "link": "", "pic": "", "t": 1798379999997}, {"title": "অর্শ্ব বা পাইলস: প্রতিরোধের অভ্যাস", "body": "পাইলস একটি অতি পরিচিত সমস্যা। জীবনযাপনের কয়েকটি অভ্যাস এর সঙ্গে সরাসরি জড়িত।\n\nযা ঝুঁকি বাড়ায়:\n• কম পানি ও কম শাকসবজি খাওয়া\n• অতিরিক্ত চর্বিযুক্ত খাবার\n• মলত্যাগের বেগ চেপে রাখা বা দীর্ঘক্ষণ টয়লেটে বসে থাকা\n• দীর্ঘ সময় একটানা বসে থাকা\n\nযা করতে পারেন:\n• প্রতিদিন পর্যাপ্ত পানি পান করুন।\n• ফল, শাকসবজি ও আঁশযুক্ত খাবার রাখুন।\n• নিয়মিত হাঁটুন।\n• বেগ এলে দেরি করবেন না।\n\nমলের সঙ্গে রক্ত গেলে বা ব্যথা বাড়লে লজ্জা না করে চিকিৎসকের পরামর্শ নিন। রক্তপাতের সব কারণ পাইলস নয়, তাই পরীক্ষা করানো জরুরি।", "d": "2026-12-23", "link": "", "pic": "", "t": 1798379999996}, {"title": "স্বাস্থ্য সমস্যা নিয়ে চিকিৎসকের সঙ্গে খোলামেলা কথা বলুন", "body": "অনেকে লজ্জা বা সংকোচে রোগের কথা চেপে রাখেন। এতে সমস্যা জটিল হয়ে যেতে পারে।\n\nচিকিৎসকের কাছে গেলে:\n• উপসর্গ কবে শুরু হয়েছে ও কী কারণে বাড়ে-কমে তা বলুন।\n• আগে থেকে কোনো ওষুধ চললে তা জানান।\n• পুরোনো রিপোর্ট সঙ্গে নিন।\n• যা বুঝতে পারছেন না, প্রশ্ন করুন।\n\nরোগীর কথা গোপন রাখা চিকিৎসকের দায়িত্ব। ভোর হোমিওতে ব্যক্তিগত সমস্যাও নিশ্চিন্তে বলা যায়। অ্যাপয়েন্টমেন্টের জন্য Vor Homeo পেজের ফর্মটি ব্যবহার করুন।", "d": "2026-12-22", "link": "", "pic": "awareness-doctor", "t": 1798379999995}];
const SEED = {}; // No staff are pre-loaded: the admin adds the Vor Global team in the Team Portal (Staff tab).
const OPEN = ['tasks','notes','cred','prof','resets'], ADMIN = ['staff','gallery','text','posts'];
const find = end => process.env[Object.keys(process.env).find(k => k.endsWith(end))];
const URL_ = find('KV_REST_API_URL') || find('UPSTASH_REDIS_REST_URL');
const TOKEN = find('KV_REST_API_TOKEN') || find('UPSTASH_REDIS_REST_TOKEN');
async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(cmd) });
  const j = await r.json(); if (j.error) throw new Error(j.error); return j.result;
}

// ---- Attendance & Movement: the server stamps the time (device clocks are never used) ----
const BD = 6 * 3600e3, dayOf = t => new Date(t + BD).toISOString().slice(0, 10);
const trim = (v, n) => String(v || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
// Address from coordinates (OpenStreetMap Nominatim, free, no key). Never blocks a punch: on any failure the address stays empty.
async function addr(lat, lng) {
  try {
    const r = await fetch('https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&accept-language=en&lat=' + lat + '&lon=' + lng,
      { headers: { 'User-Agent': 'VorGlobalPortal/1.0 (https://vorglobal.vercel.app)' }, signal: AbortSignal.timeout(4000) });
    const j = await r.json(); return trim(j.display_name, 200);
  } catch (e) { return ''; }
}
async function loadAll() {
  const a = await redis('HGETALL', 'vg'), staff = {}, att = {}, cred = {};
  for (let i = 0; i < a.length; i += 2) {
    const [c, id] = a[i].split('/');
    if (c === 'staff') staff[id] = JSON.parse(a[i + 1]); else if (c === 'att') att[id] = JSON.parse(a[i + 1]);
  }
  return { staff, att };
}
const chainOf = (staff, id) => { const o = []; let c = id === 'admin' ? null : (staff[id] || {}).sup, n = 0; while (c && n++ < 10) { o.push(c); c = c === 'admin' ? null : (staff[c] || {}).sup; } return o; };
async function who(b, isAdmin, staff) {
  if (b.uid === 'admin') return isAdmin ? 'admin' : null;
  if (!b.uid || !b.h || !staff[b.uid] || staff[b.uid].active === false) return null;
  const c = await redis('HGET', 'vg', 'cred/' + b.uid);
  return c && JSON.parse(c).h === b.h ? b.uid : null;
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
      // One-time starter posts for the Health Awareness page (admin can edit or delete them afterwards).
      if (await redis('HSETNX', 'vg', 'meta/posts-seed-1', '1') === 1) for (let i = 0; i < POSTS.length; i++) await redis('HSETNX', 'vg', 'posts/starter-' + (i + 1), JSON.stringify(POSTS[i]));
      let a = await redis('HGETALL', 'vg');
      if (!a.length) {
        for (const k in SEED) await redis('HSETNX', 'vg', 'staff/' + k, JSON.stringify(SEED[k]));
        a = await redis('HGETALL', 'vg');
      }
      const all = {};
      for (let i = 0; i < a.length; i += 2) { const [c, id] = a[i].split('/'); if (c === 'att') continue; (all[c] = all[c] || {})[id] = JSON.parse(a[i + 1]); }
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
    if (b.op === 'att' || b.op === 'punch' || b.op === 'approve') {
      const { staff, att } = await loadAll(), uid = await who(b, isAdmin, staff);
      if (!uid) return out(401, { error: 'Please sign in again.' });
      const now = Date.now(), today = dayOf(now);
      if (b.op === 'att') {
        const from = /^\d{4}-\d{2}-\d{2}$/.test(b.from || '') ? b.from : dayOf(now - 120 * 864e5), docs = {};
        for (const k in att) { const d = att[k]; if (d.d < from) continue; if (uid === 'admin' || d.uid === uid || chainOf(staff, d.uid).includes(uid)) docs[k] = d; }
        return out(200, { now, today, docs });
      }
      if (b.op === 'punch') {
        const lat = Number(b.lat), lng = Number(b.lng), acc = Number(b.acc) || 0;
        if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return out(400, { error: 'Your location is required. Please turn on Location (GPS) and allow it for this site.' });
        const key = uid + '_' + today, me = staff[uid] || { name: 'Admin', des: 'Admin', sid: 'VG-001' };
        // Only one punch per person at a time (stops double taps and two devices racing each other).
        if (await redis('SET', 'lock:' + key, '1', 'NX', 'EX', '4') !== 'OK') return out(409, { error: 'Another punch is being recorded. Please wait a few seconds.' });
        const d = att[key] || { uid, sid: me.sid || '', name: me.name || '', des: me.des || (uid === 'admin' ? 'Admin' : ''), d: today, p: [], appr: { m: {} } };
        d.sid = me.sid || d.sid; d.name = me.name || d.name; d.des = me.des || d.des;
        const rel = () => redis('DEL', 'lock:' + key);
        if (d.p.length >= 10) { await rel(); return out(409, { error: 'You have reached the limit of 10 punches (IN + OUT) for today.' }); }
        const k = d.p.length % 2 === 0 ? 'in' : 'out';
        if (b.exp && b.exp !== k) { await rel(); return out(409, { error: 'Your status has changed (maybe from another device). The screen has been refreshed, please check and press again.', stale: true }); }
        const e = { k, t: now, lat: +lat.toFixed(6), lng: +lng.toFixed(6), acc: Math.round(acc) };
        if (k === 'out') {
          const c = ['end', 'personal', 'official'].includes(b.cat) ? b.cat : 'personal', r = trim(b.reason, 200);
          if (c === 'official' && r.length < 3) { await rel(); return out(400, { error: 'For an Official Movement, please write where you are going and why.' }); }
          e.c = c; if (r) e.r = r;
        }
        e.ad = await addr(e.lat, e.lng);
        d.p.push(e);
        if (d.appr) delete d.appr.day; // times changed: any earlier day approval is cancelled and recalculated
        await redis('HSET', 'vg', 'att/' + key, JSON.stringify(d));
        return out(200, { k, t: now, n: d.p.length, e });
      }
      const emp = trim(b.emp, 60), day = trim(b.d, 10), key = emp + '_' + day, d = att[key];
      if (!d) return out(404, { error: 'Record not found.' });
      if (uid !== 'admin' && !chainOf(staff, emp).includes(uid)) return out(403, { error: 'Only the immediate supervisor or a higher position can approve or reject this.' });
      const dec = b.dec === 'r' ? 'r' : 'a', why = trim(b.why, 300);
      if (dec === 'r' && why.length < 3) return out(400, { error: 'Please write the reason for rejection.' });
      d.appr = d.appr || { m: {} }; d.appr.m = d.appr.m || {};
      const who_ = { by: uid, name: uid === 'admin' ? 'Admin' : (staff[uid] || {}).name || '', t: now, st: dec }; if (dec === 'r') who_.why = why;
      const n = d.p.length;
      if (b.target === 'day') {
        const full = n >= 2 && n % 2 === 0 && d.p[n - 1].t - d.p[0].t >= 8 * 36e5;
        if (full) return out(400, { error: 'This day is already a full day, nothing to approve.' });
        if (n % 2 === 1 && d.d === today) return out(400, { error: 'The employee is still in the office today.' });
        d.appr.day = who_;
      } else if (Number.isInteger(b.target) && b.target >= 0 && b.target < Math.floor((n - 1) / 2)) d.appr.m[b.target] = who_;
      else return out(400, { error: 'Nothing to approve.' });
      await redis('HSET', 'vg', 'att/' + key, JSON.stringify(d)); return out(200, { ok: true });
    }
    if (b.op === 'golive') { // one-time go-live cleanup: removes ALL tasks, task notifications, attendance and movement. Staff, profiles, HR, website content stay untouched.
      if (!isAdmin) return out(403, { error: 'Only the Admin can do this.' });
      const keys = (await redis('HKEYS', 'vg')) || [], tk = keys.filter(k => k.startsWith('tasks/')), nk = keys.filter(k => k.startsWith('notes/')), ak = keys.filter(k => k.startsWith('att/'));
      const counts = { tasks: tk.length, notes: nk.length, attendance: ak.length };
      if (b.dry) return out(200, { counts });
      if (String(b.confirm || '') !== 'GO LIVE') return out(400, { error: 'Confirmation text did not match.' });
      const all = [...tk, ...nk, ...ak];
      if (all.length) { const snap = {}; for (let i = 0; i < all.length; i += 200) { const part = all.slice(i, i + 200), vals = await redis('HMGET', 'vg', ...part); part.forEach((k, j) => { snap[k] = vals[j]; }); } await redis('SET', 'bk:prelive-' + new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12), JSON.stringify(snap), 'EX', 60 * 86400); }
      for (let i = 0; i < all.length; i += 200) await redis('HDEL', 'vg', ...all.slice(i, i + 200));
      return out(200, { removed: counts });
    }
    if (b.op === 'hrself' || b.op === 'hrremark' || b.op === 'hrget' || b.op === 'hrset') { // private HR details (salary, reviews, remarks): kept in their own hash, never part of the public data feed
      const { staff } = await loadAll(), uid = await who(b, isAdmin, staff);
      if (!uid) return out(401, { error: 'Please sign in again.' });
      const SELF = ['jd', 'dob', 'sal', 'lr', 'inc', 'nr', 'ad', 'ec', 'ecp', 'ach', 'plan'], LONG = ['ach', 'plan'];
      const saveHR = async (id, o) => { await redis('HSET', 'vghr', id, JSON.stringify(o)); try { await redis('SET', 'bk:hr:latest', JSON.stringify(await redis('HGETALL', 'vghr'))); } catch (e) {} };
      const readHR = async id => JSON.parse(await redis('HGET', 'vghr', id) || '{}');
      if (b.op === 'hrself') { // a staff member keeps their own personal and salary details up to date
        if (uid === 'admin') return out(403, { error: 'Not allowed.' });
        const d = b.data && typeof b.data === 'object' ? b.data : null; if (!d) return out(400, { error: 'Invalid data.' });
        const clean = {};
        for (const k of SELF) if (k in d) {
          const v = d[k];
          if (k === 'sal' || k === 'inc') { if (v !== '' && !(typeof v === 'number' && isFinite(v) && v >= 0)) return out(400, { error: 'Salary and increment must be numbers.' }); clean[k] = v; }
          else clean[k] = String(v == null ? '' : v).slice(0, LONG.includes(k) ? 5000 : 300);
        }
        await saveHR(uid, Object.assign(await readHR(uid), clean));
        return out(200, {});
      }
      if (b.op === 'hrremark') { // a supervisor (or the admin) adds a permanent remark about a person in their team
        const id = String(b.id || ''), tx = String(b.tx || '').trim().slice(0, 4000);
        if (!id || !tx) return out(400, { error: 'Please write the remark.' });
        if (!staff[id]) return out(404, { error: 'Staff member not found.' });
        if (uid !== 'admin' && !chainOf(staff, id).includes(uid)) return out(403, { error: 'You can write remarks only for your own team.' });
        const by = uid === 'admin' ? 'Admin' : staff[uid].name, old = await readHR(id), now = Date.now(), entry = { t: now, d: new Date(now + 6 * 3600e3).toISOString().slice(0, 10), by, tx };
        old.rem = [...(old.rem || []), entry];
        await saveHR(id, old);
        return out(200, { entry });
      }
      if (b.op === 'hrset') {
        if (uid !== 'admin') return out(403, { error: 'Only the Admin can do this.' });
        const id = String(b.id || ''), d = b.data && typeof b.data === 'object' ? b.data : null;
        if (!id || !d) return out(400, { error: 'Invalid data.' });
        const KEYS = ['jd', 'dob', 'sal', 'lr', 'nr', 'ad', 'ec', 'ecp', 'nt', 'corr', 'rev', 'rem', 'inc'], clean = {};
        for (const k of KEYS) if (k in d) clean[k] = d[k];
        if (JSON.stringify(clean).length > 150000) return out(400, { error: 'Too much data.' });
        await saveHR(id, Object.assign(await readHR(id), clean));
        return out(200, {});
      }
      const hr = {}, a = await redis('HGETALL', 'vghr');
      for (let i = 0; i < a.length; i += 2) { try { hr[a[i]] = JSON.parse(a[i + 1]); } catch (e) {} }
      if (uid === 'admin') return out(200, { hr });
      const res = {};
      Object.keys(staff).forEach(i => { if (i !== uid && hr[i] && chainOf(staff, i).includes(uid)) { const r = Object.assign({}, hr[i]); delete r.sal; delete r.nt; delete r.inc; res[i] = r; } });
      if (hr[uid]) { const r = {}; SELF.forEach(k => { if (k in hr[uid]) r[k] = hr[uid][k]; }); res[uid] = r; } // own details only: no notes, remarks or reviews
      return out(200, { hr: res });
    }
    if (b.col === 'prof' && !isAdmin) { // a person may change only their own contact details, never the designation
      const { staff } = await loadAll(), uid = await who(b, isAdmin, staff);
      if (!uid || uid !== b.id || b.op === 'delete') return out(403, { error: 'You can edit only your own profile.' });
      const src = b.data && typeof b.data === 'object' ? b.data : {}, clean = {};
      for (const k of ['name', 'email', 'ph', 'pic', 'g']) if (k in src) clean[k] = String(src[k] == null ? '' : src[k]).slice(0, 400);
      b.data = clean;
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
