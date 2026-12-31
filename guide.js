/* Vor Global: User Guide (readable by everyone; PDF download needs sign-in) and the admin-only Archive. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var ss = function (k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } };
  var me = function () { return ss('vg_me'); };
  var isAdmin = function () { return me() === 'admin' && !!ss('vg_admin'); };
  var signed = function () { return isAdmin() || (!!me() && me() !== 'admin' && !!ss('vg_h')); };
  function post(body) {
    var h = { 'Content-Type': 'application/json' }, uid = me();
    if (uid === 'admin') h['x-admin'] = encodeURIComponent(ss('vg_admin'));
    body.uid = uid; body.h = ss('vg_h');
    return fetch('/api/file', { method: 'POST', headers: h, body: JSON.stringify(body) });
  }
  async function blobOf(key) {
    var r = await post({ key: key });
    if (!r.ok) { var j = await r.json().catch(function () { return {}; }); throw new Error(j.error || 'Could not get the file (' + r.status + ').'); }
    return r.blob();
  }
  function save(blob, name) { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- User Guide (only after sign-in; the text and the PDF both come from the server) ----------
  var dlg = document.createElement('dialog'); dlg.id = 'gdlg'; document.body.appendChild(dlg);
  async function openGuide() {
    if (!signed()) return;
    dlg.innerHTML = '<div class="gtop"><b>Team Portal User Guide</b><span><button type="button" class="btn" id="gdl">&#11015; Download PDF</button><button type="button" class="btn" id="gcx" style="background:var(--bd)">Close</button></span></div><div class="gd"><p class="mut">Loading&hellip;</p></div>';
    $('#gcx').onclick = function () { dlg.close(); };
    $('#gdl').onclick = async function () {
      var d = this, t = d.innerHTML; d.disabled = true; d.textContent = 'Preparing\u2026';
      try { save(await blobOf('guide'), 'Vor_Global_Team_Portal_User_Guide.pdf'); } catch (e) { alert(e.message); }
      d.disabled = false; d.innerHTML = t;
    };
    dlg.scrollTop = 0; dlg.showModal();
    try { $('#gdlg .gd').innerHTML = await (await blobOf('guide_html')).text(); } catch (e) { $('#gdlg .gd').innerHTML = '<p class="mut">' + esc(e.message) + '</p>'; }
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#guide"]'); if (!a) return;
    e.preventDefault(); e.stopPropagation(); openGuide();
    var nl = $('#nl'); if (nl) nl.classList.remove('open'); var mb = $('#mb'); if (mb) mb.setAttribute('aria-expanded', 'false');
  }, true);

  // ---------- Archive (admin only) ----------
  var listed = false, vdlg = document.createElement('dialog'); vdlg.id = 'vdlg'; document.body.appendChild(vdlg);
  vdlg.addEventListener('click', function (e) { if (e.target === vdlg) vdlg.close(); });
  vdlg.addEventListener('close', function () { vdlg.innerHTML = ''; });
  async function loadArchive() {
    var box = $('#arcl'); if (!box) return;
    try {
      var r = await post({ op: 'list' }), j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Could not load the archive.');
      box.innerHTML = j.items.map(function (it) {
        return '<div class="card arc" data-id="' + esc(it.id) + '"><img alt="' + esc(it.title) + '" data-th="' + esc(it.thumb) + '"><div><h3>' + esc(it.title) + '</h3><p class="mut">' + esc(it.when) + '</p><p><b>' + esc(it.text) + '</b></p><p class="arb"><a class="btn" href="' + esc(it.replay) + '">&#9654; Replay the celebration</a>' +
          it.files.map(function (f) { return '<button type="button" class="btn" data-k="' + esc(f.key) + '">' + esc(f.label) + '</button>'; }).join('') + '</p></div></div>';
      }).join('') || '<p class="mut">Nothing archived yet.</p>';
      box.querySelectorAll('img[data-th]').forEach(function (im) { blobOf(im.dataset.th).then(function (b) { im.src = URL.createObjectURL(b); }, function () {}); });
      box.querySelectorAll('button[data-k]').forEach(function (b) {
        b.onclick = async function () {
          var k = b.dataset.k, t = b.textContent; b.disabled = true; b.textContent = 'Preparing…';
          try {
            var blob = await blobOf(k);
            if (/video/.test(blob.type)) {
              var u = URL.createObjectURL(blob);
              vdlg.innerHTML = '<video src="' + u + '" controls autoplay playsinline style="width:100%;max-height:78vh;border-radius:12px"></video><p style="display:flex;gap:10px;justify-content:center;margin:10px 0 0"><button type="button" class="btn" id="vdl">&#11015; Download MP4</button><button type="button" class="btn" id="vcx" style="background:var(--bd)">Close</button></p>';
              $('#vcx').onclick = function () { vdlg.close(); }; $('#vdl').onclick = function () { save(blob, 'Vor_Global_NewYear_2027_Animation.mp4'); }; vdlg.showModal();
            } else save(blob, 'Vor_Global_NewYear_2027_Image.png');
          } catch (e) { alert(e.message); }
          b.disabled = false; b.textContent = t;
        };
      });
      listed = true;
    } catch (e) { box.innerHTML = '<p class="mut">' + esc(e.message) + '</p>'; }
  }
  var was = null, wasS = null;
  function paint() {
    var s = signed(); if (s !== wasS) { wasS = s; var u = $('#nav-ug'); if (u) u.hidden = !s; if (!s && dlg.open) dlg.close(); }
    var a = isAdmin(); if (a === was) return; was = a;
    document.documentElement.classList.toggle('adm', a);
    var n = $('#nav-arc'); if (n) n.hidden = !a;
    if (a) { listed = false; loadArchive(); } else { var b = $('#arcl'); if (b) b.innerHTML = ''; }
  }
  setInterval(paint, 700); paint();
})();
