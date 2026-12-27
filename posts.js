// Vor Homeo "Health Awareness" posts: everyone can read them; the admin can add, edit and delete posts.
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var isAdmin = function () { try { return sessionStorage.getItem('vg_me') === 'admin' && !!sessionStorage.getItem('vg_admin'); } catch (e) { return false; } };
  var safeUrl = function (u) { u = String(u || '').trim(); return /^https:\/\//i.test(u) ? u : ''; };
  var db, assets, list = [];
  var root = $('#posts'), add = $('#addpost'), empty = $('#postsempty'), dlg = $('#pdlg');
  if (!root || !window.claude) return;
  function fmt(d) { if (!d) return ''; var x = new Date(d + 'T00:00:00'); return isNaN(x) ? '' : x.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function draw() {
    var a = isAdmin(); add.hidden = !a;
    var rows = list.slice().sort(function (x, y) { return String(y.d || '').localeCompare(String(x.d || '')) || (y.t || 0) - (x.t || 0); });
    empty.style.display = rows.length ? 'none' : 'block';
    root.innerHTML = rows.map(function (p) {
      var img = p.pic ? '<img class="pi" loading="lazy" src="' + esc(photoUrl(p.pic)) + '" alt="' + esc(p.title) + '">' : '';
      var link = safeUrl(p.link) ? '<a class="pl" href="' + esc(safeUrl(p.link)) + '" target="_blank" rel="noopener">View on Facebook →</a>' : '';
      var ctl = a ? '<div class="pa"><button data-e="' + esc(p.id) + '">Edit</button><button data-x="' + esc(p.id) + '">Delete</button></div>' : '';
      return '<article class="post" data-id="' + esc(p.id) + '">' + img + '<div class="pb2">' + (p.d ? '<time>' + esc(fmt(p.d)) + '</time>' : '') + '<h3>' + esc(p.title) + '</h3><p class="px">' + esc(p.body) + '</p>' + ((p.body || '').length > 260 ? '<button class="more">Read more</button>' : '') + link + ctl + '</div></article>';
    }).join('');
  }
  var sig = '';
  function tick() { var s = JSON.stringify(list) + isAdmin(); if (s !== sig) { sig = s; draw(); } }
  root.addEventListener('click', function (e) {
    var m = e.target.closest('.more'); if (m) { var x = m.parentNode.querySelector('.px'); var o = x.classList.toggle('open'); m.textContent = o ? 'Show less' : 'Read more'; return; }
    var im = e.target.closest('img.pi'); if (im) { window.open(im.src); return; }
    var ed = e.target.closest('[data-e]'), dl = e.target.closest('[data-x]');
    if (ed) form(list.find(function (p) { return p.id === ed.dataset.e; }));
    if (dl && confirm('Delete this post?')) db.doc('posts/' + dl.dataset.x).delete().catch(function (er) { alert(er.message); });
  });
  add.onclick = function () { form(null); };
  function form(p) {
    p = p || {}; var today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    dlg.innerHTML = '<form id="pf2"><h3>' + (p.id ? 'Edit post' : 'Add awareness post') + '</h3>' +
      '<label>Title<input name="title" required maxlength="140" value="' + esc(p.title) + '"></label>' +
      '<label>Details<textarea name="body" rows="6" maxlength="4000">' + esc(p.body) + '</textarea></label>' +
      '<div class="row2"><label>Date<input name="d" type="date" value="' + esc(p.d || today) + '"></label>' +
      '<label>Facebook post link (optional)<input name="link" type="url" placeholder="https://www.facebook.com/…" value="' + esc(p.link) + '"></label></div>' +
      '<label>Picture (optional)<input name="pic" type="file" accept="image/*"></label>' +
      (p.pic ? '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="rm" style="width:auto"> Remove the current picture</label>' : '') +
      '<p class="mut" id="pe"></p><p><button class="btn" type="submit">Save</button> <button class="btn ghost" type="button" id="pc">Cancel</button></p></form>';
    dlg.showModal(); $('#pc').onclick = function () { dlg.close(); };
    $('#pf2').onsubmit = async function (ev) {
      ev.preventDefault(); var f = new FormData(ev.target), btn = ev.target.querySelector('button[type=submit]'); btn.disabled = true; $('#pe').textContent = 'Saving…';
      try {
        var pic = p.pic || ''; if (f.get('rm')) pic = ''; var file = f.get('pic'); if (file && file.size) pic = (await assets.upload(file)).id;
        var link = String(f.get('link') || '').trim(); if (link && !safeUrl(link)) throw new Error('The Facebook link must start with https://');
        var data = { title: String(f.get('title')).trim(), body: String(f.get('body') || '').trim(), d: f.get('d') || today, link: link, pic: pic, t: p.t || Date.now() };
        if (p.id) await db.doc('posts/' + p.id).set(data); else await db.collection('posts').add(data);
        dlg.close();
      } catch (er) { $('#pe').textContent = er.message || 'Could not save. Please try again.'; btn.disabled = false; }
    };
  }
  (async function () {
    db = await claude.use('db'); assets = await claude.use('assets'); if (!db) return;
    db.collection('posts').onSnapshot(function (s) { list = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); tick(); });
    setInterval(tick, 800); tick();
  })();
})();
