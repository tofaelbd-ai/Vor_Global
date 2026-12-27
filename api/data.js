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
