/* Noor Academy - keep progress safe.
   1. AUTOMATIC online save: every student gets a short code (NOOR-XXXX-XXXX). Progress from every Noor app on this site
      (localStorage keys starting with "noor-") is saved online by itself after each change. On a new phone/browser the
      student types the code once and everything comes back.
   2. Warning when the app is opened inside YouTube / Facebook / TikTok etc., whose built-in browsers forget progress.
   3. Asks the browser to keep this site's data (storage.persist).
   Old long codes (NOOR1.…) and #restore= links still work.
   Self-contained: add <script src="keep.js" defer></script> to any app. */
(function () {
  'use strict';
  /* Firebase (free Spark plan) - Firestore REST, no SDK. Empty project = online save off. */
  var CLOUD = { project: 'noor-academy-progress', key: 'AIzaSyBnfjsD3WYh1rtQ9QenKdY_paW_Tv1fbWM' };
  var PFX = 'noor-', IDK = 'noorid', SENTK = 'noorid-sent', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  var TX = {
    so: { bar: '☁️ Horumarkaaga waa la kaydiyay', barOff: '💾 Kaydi horumarkaaga', title: 'Koodhkaaga ardayga', p1: 'Horumarkaaga si toos ah ayaa loo kaydiyaa. Qor koodhkan meel ammaan ah. Haddii aad taleefan cusub isticmaasho, geli koodhka oo horumarkaagu wuu soo laabanayaa.', copy: 'Koobiyee koodhka', share: 'U dir naftaada', copied: 'Waa la koobiyeeyay ✓', p2: 'Ma haysaa koodh taleefan kale? Geli halkan:', restore: 'Soo celi', bad: 'Koodhkan lama helin. Hubi xarfaha.', sure: 'Tani waxay horumarka taleefankan ku beddelaysaa kan koodhka. Ma hubtaa?', done: 'Horumarkaaga waa la soo celiyay ✓', close: 'Xidh', none: 'Koodhkaagu wuxuu soo baxayaa marka aad casharka ugu horreeya bilowdo.', saving: 'Waa la kaydinayaa…', saved: 'Online waa lagu kaydiyay ✓', offline: 'Internet ma jiro — waa la kaydin doonaa marka uu yimaado.', inapp: 'Waxaad ku jirtaa browser-ka gudaha ee app kale, horumarkaaguna way lumi karaan. Ku fur Chrome ama Safari.', open: 'Ku fur browser', copyLink: 'Koobiyee linkiga', later: 'Hadda maya', link: 'Koodhkayga Noor Academy', from: 'Horumarka Noor Academy', offT: 'Kaydi horumarkaaga', p1off: 'Horumarkaagu wuxuu ku kaydsan yahay taleefankan oo keliya. Kaydi koodhkan ama u dir naftaada.' },
    en: { bar: '☁️ Progress saved', barOff: '💾 Save my progress', title: 'Your student code', p1: 'Your progress is saved automatically. Write this code somewhere safe. On a new phone or browser, enter the code and your progress comes back.', copy: 'Copy code', share: 'Send to myself', copied: 'Copied ✓', p2: 'Have a code from another phone? Enter it here:', restore: 'Restore', bad: 'This code was not found. Check the letters.', sure: 'This will replace the progress on this phone with the progress of that code. Are you sure?', done: 'Your progress is back ✓', close: 'Close', none: 'Your code appears as soon as you start your first lesson.', saving: 'Saving…', saved: 'Saved online ✓', offline: 'No internet — it will save when you are back online.', inapp: 'You are inside another app’s built-in browser, which can lose your progress. Open this page in Chrome or Safari.', open: 'Open in browser', copyLink: 'Copy link', later: 'Not now', link: 'My Noor Academy code', from: 'Noor Academy progress', offT: 'Save my progress', p1off: 'Your progress is saved only on this phone. Keep this code or send it to yourself.' },
    fr: { bar: '☁️ Progrès enregistré', barOff: '💾 Sauvegarder mon progrès', title: 'Ton code élève', p1: 'Ton progrès est enregistré automatiquement. Note ce code dans un endroit sûr. Sur un nouveau téléphone ou navigateur, entre le code et ton progrès revient.', copy: 'Copier le code', share: 'M’envoyer', copied: 'Copié ✓', p2: 'Tu as un code d’un autre téléphone ? Entre-le ici :', restore: 'Restaurer', bad: 'Ce code est introuvable. Vérifie les lettres.', sure: 'Cela remplacera le progrès de ce téléphone par celui de ce code. Es-tu sûr ?', done: 'Ton progrès est revenu ✓', close: 'Fermer', none: 'Ton code apparaît dès que tu commences ta première leçon.', saving: 'Enregistrement…', saved: 'Enregistré en ligne ✓', offline: 'Pas d’internet — l’enregistrement se fera au retour de la connexion.', inapp: 'Tu es dans le navigateur intégré d’une autre application, qui peut perdre ton progrès. Ouvre cette page dans Chrome ou Safari.', open: 'Ouvrir dans le navigateur', copyLink: 'Copier le lien', later: 'Plus tard', link: 'Mon code Noor Academy', from: 'Progrès Noor Academy', offT: 'Sauvegarder mon progrès', p1off: 'Ton progrès est enregistré seulement sur ce téléphone. Garde ce code ou envoie-le-toi.' },
    ar: { bar: '☁️ تم حفظ تقدّمك', barOff: '💾 احفظ تقدّمي', title: 'رمز الطالب', p1: 'يُحفظ تقدّمك تلقائيًا. اكتب هذا الرمز في مكان آمن. على هاتف أو متصفّح جديد أدخل الرمز فيعود تقدّمك.', copy: 'انسخ الرمز', share: 'أرسله لنفسي', copied: 'تم النسخ ✓', p2: 'عندك رمز من هاتف آخر؟ أدخله هنا:', restore: 'استعادة', bad: 'لم يُعثر على هذا الرمز. تأكّد من الحروف.', sure: 'سيستبدل هذا التقدّمَ الموجود على الهاتف بتقدّم هذا الرمز. هل أنت متأكد؟', done: 'عاد تقدّمك ✓', close: 'إغلاق', none: 'يظهر رمزك عندما تبدأ أول درس.', saving: 'جارٍ الحفظ…', saved: 'محفوظ على الإنترنت ✓', offline: 'لا يوجد إنترنت — سيُحفظ عند عودة الاتصال.', inapp: 'أنت داخل متصفّح تطبيق آخر، وقد يضيع تقدّمك. افتح الصفحة في Chrome أو Safari.', open: 'افتح في المتصفّح', copyLink: 'انسخ الرابط', later: 'ليس الآن', link: 'رمزي في أكاديمية نور', from: 'تقدّم أكاديمية نور', offT: 'احفظ تقدّمي', p1off: 'تقدّمك محفوظ على هذا الهاتف فقط. احتفظ بهذا الرمز أو أرسله لنفسك.' }
  };
  function lang() {
    var l = (document.documentElement.lang || '').slice(0, 2);   // the app sets <html lang> to its current language
    if (!TX[l]) { l = null; try { var ks = keys(); for (var i = 0; i < ks.length && !l; i++) { var o = JSON.parse(localStorage.getItem(ks[i]) || '{}'); if (o && o.lang) l = o.lang; } } catch (e) {} }
    l = l || 'en';
    return TX[l] ? l : 'en';
  }
  function t(k) { return TX[lang()][k]; }
  function keys() { var r = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PFX) === 0) r.push(k); } } catch (e) {} return r.sort(); }
  function snapshot() { var d = {}; keys().forEach(function (k) { d[k] = localStorage.getItem(k); }); return d; }
  function valid(o) { var ok = 0; Object.keys(o).forEach(function (k) { if (k.indexOf(PFX) !== 0 || typeof o[k] !== 'string') throw 0; JSON.parse(o[k]); ok++; }); if (!ok) throw 0; return o; }
  var rawSet = Storage.prototype.setItem;
  function put(k, v) { try { rawSet.call(localStorage, k, v); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function apply(o) { Object.keys(o).forEach(function (k) { put(k, o[k]); }); }
  function base() { return location.origin + location.pathname; }

  /* ---------------- student code ---------------- */
  function cloudOn() { return !!(CLOUD.project && CLOUD.key && window.fetch); }
  function newId() { var a = new Uint32Array(8), s = ''; crypto.getRandomValues(a); for (var i = 0; i < 8; i++) s += ABC[a[i] % ABC.length]; return s; }
  function pretty(id) { return 'NOOR-' + id.slice(0, 4) + '-' + id.slice(4); }
  function parseId(s) { s = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^NOOR/, ''); return /^[A-HJKMNP-Z2-9]{8}$/.test(s) ? s : null; }
  function myId(create) {
    var id = get(IDK);
    if (!id && create && cloudOn() && keys().length) { id = newId(); put(IDK, id); }
    return id;
  }
  function docUrl(id) { return (CLOUD.base || 'https://firestore.googleapis.com/v1') + '/projects/' + CLOUD.project + '/databases/(default)/documents/p/' + id + '?key=' + CLOUD.key; }

  /* ---------------- automatic online save ---------------- */
  var status = '', timer = null, lastSent = 0, MIN_GAP = 20000;
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function setStatus(s) { status = s; var e = document.getElementById('keep-st'); if (e) e.textContent = s ? t(s) : ''; }
  function upload(keepalive) {
    if (!cloudOn()) return Promise.resolve();
    var id = myId(true); if (!id) return Promise.resolve();
    var json = JSON.stringify(snapshot()), mark = id + ':' + hash(json);
    if (get(SENTK) === mark) { setStatus('saved'); return Promise.resolve(); }
    setStatus('saving'); lastSent = Date.now();
    return fetch(docUrl(id), { method: 'PATCH', keepalive: !!keepalive && json.length < 60000, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { d: { stringValue: json }, t: { integerValue: String(Date.now()) } } }) })
      .then(function (r) { if (!r.ok) throw 0; put(SENTK, mark); setStatus('saved'); })
      .catch(function () { setStatus('offline'); });
  }
  function schedule() {
    if (!cloudOn()) return;
    clearTimeout(timer);
    timer = setTimeout(function () { timer = null; upload(); }, Math.max(4000, MIN_GAP - (Date.now() - lastSent)));
    setStatus('saving');
  }
  function download(id) {
    return fetch(docUrl(id)).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return valid(JSON.parse(j.fields.d.stringValue)); });
  }
  /* watch every change the apps make */
  try { Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === window.localStorage && String(k).indexOf(PFX) === 0) schedule(); }; } catch (e) {}

  /* ---------------- old long codes (NOOR1.…) ---------------- */
  function unb64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function b64(u8) { var s = ''; for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function pipe(u8, T) { return new Response(new Blob([u8]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function encode() {
    var data = snapshot(); if (!Object.keys(data).length) return Promise.resolve('');
    var raw = new TextEncoder().encode(JSON.stringify(data));
    if (window.CompressionStream) return pipe(raw, CompressionStream).then(function (z) { return 'NOOR1.z' + b64(z); });
    return Promise.resolve('NOOR1.r' + b64(raw));
  }
  function decodeLong(code) {
    var m = String(code || '').replace(/\s+/g, '').match(/NOOR1\.([zr])([A-Za-z0-9_-]+)/); if (!m) return Promise.reject(0);
    var u = unb64(m[2]);
    var p = m[1] === 'z' ? (window.DecompressionStream ? pipe(u, DecompressionStream) : Promise.reject(0)) : Promise.resolve(u);
    return p.then(function (x) { return valid(JSON.parse(new TextDecoder().decode(x))); });
  }
  /* any code the student types: short student code or old long code */
  function restoreFrom(input) {
    if (/NOOR1\./.test(input)) return decodeLong(input).then(function (o) { return { o: o }; });
    var id = parseId(input); if (!id || !cloudOn()) return Promise.reject(0);
    return download(id).then(function (o) { return { o: o, id: id }; });
  }

  /* ---------------- UI ---------------- */
  var css = '#keep-bar{text-align:center;padding:14px 12px 22px}#keep-bar button{font:600 14px/1.2 inherit;font-family:inherit;color:#f2c94c;background:rgba(242,201,76,.08);border:1px solid rgba(242,201,76,.45);border-radius:999px;padding:9px 16px;cursor:pointer}' +
    '#keep-bar small{display:block;margin-top:6px;color:#8b96b5;font-size:12.5px;letter-spacing:.06em;font-family:ui-monospace,Menlo,monospace}' +
    '.keep-m{position:fixed;inset:0;z-index:9999;background:rgba(3,7,20,.72);display:flex;align-items:center;justify-content:center;padding:14px}' +
    '.keep-c{background:#111a33;color:#eef1f8;border:1px solid #2a3760;border-radius:18px;max-width:460px;width:100%;padding:20px;max-height:92vh;overflow:auto;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.keep-c h3{margin:0 0 8px;font-size:19px;color:#f2c94c}.keep-c p{margin:8px 0;font-size:14.5px;line-height:1.55;color:#c9d1e6}' +
    '.keep-code{font:700 26px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-align:center;color:#f2c94c;background:#0b1120;border:1px dashed rgba(242,201,76,.5);border-radius:12px;padding:14px 8px;margin:10px 0;direction:ltr;user-select:all;-webkit-user-select:all}' +
    '.keep-c textarea,.keep-c input{width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #2a3760;background:#0b1120;color:#eef1f8;padding:10px;font:16px/1.4 ui-monospace,monospace;direction:ltr}' +
    '.keep-c textarea{min-height:70px;font-size:12px;word-break:break-all}' +
    '.keep-r{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.keep-c button{font:600 14px inherit;font-family:inherit;border:0;border-radius:999px;padding:10px 16px;cursor:pointer;background:#f2c94c;color:#1a1300}.keep-c button.g{background:#1d2747;color:#eef1f8}' +
    '.keep-c hr{border:0;border-top:1px solid #2a3760;margin:14px 0}.keep-msg{font-size:14px;color:#86efac;min-height:1em}.keep-msg.bad{color:#fca5a5}#keep-st{font-size:13px;color:#8b96b5;text-align:center;min-height:1em}' +
    '#keep-warn{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;background:#7c2d12;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.45 system-ui,sans-serif}' +
    '#keep-warn .keep-r button{font:600 13px system-ui,sans-serif;border:0;border-radius:999px;padding:8px 14px;cursor:pointer;background:#fff;color:#7c2d12}#keep-warn .keep-r button.g{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function fallbackCopy(txt) { var a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
  function copy(txt) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).catch(function () { fallbackCopy(txt); }); fallbackCopy(txt); return Promise.resolve(); }
  function rtl() { return lang() === 'ar' ? ' dir="rtl"' : ''; }

  function openBox(prefill) {
    var on = cloudOn(), id = myId(true);
    var top = on
      ? '<h3>' + t('title') + '</h3><p>' + t('p1') + '</p>' + (id ? '<div class="keep-code">' + pretty(id) + '</div><div id="keep-st"></div>' : '<p><b>' + t('none') + '</b></p>')
      : '<h3>' + t('offT') + '</h3><p>' + t('p1off') + '</p><textarea readonly id="keep-out"></textarea>';
    var m = el('<div class="keep-m"><div class="keep-c"' + rtl() + '>' + top +
      '<div class="keep-r"><button id="keep-copy">' + t('copy') + '</button><button class="g" id="keep-share">' + t('share') + '</button></div><div class="keep-msg" id="keep-m1"></div><hr>' +
      '<p>' + t('p2') + '</p><input id="keep-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="NOOR-XXXX-XXXX"><div class="keep-r"><button id="keep-restore">' + t('restore') + '</button><button class="g" id="keep-close">' + t('close') + '</button></div><div class="keep-msg" id="keep-m2"></div></div></div>');
    document.body.appendChild(m);
    var m1 = m.querySelector('#keep-m1'), m2 = m.querySelector('#keep-m2'), inp = m.querySelector('#keep-in');
    var code = on && id ? pretty(id) : '';
    if (on) { if (id) { setStatus(status || 'saved'); upload(); } else { m.querySelector('#keep-copy').style.display = m.querySelector('#keep-share').style.display = 'none'; } }
    else encode().then(function (c) { code = c; m.querySelector('#keep-out').value = c || t('none'); });
    if (prefill) inp.value = prefill;
    m.onclick = function (e) { if (e.target === m) m.remove(); };
    m.querySelector('#keep-close').onclick = function () { m.remove(); };
    m.querySelector('#keep-copy').onclick = function () { if (!code) return; copy(code).then(function () { m1.className = 'keep-msg'; m1.textContent = t('copied'); }); };
    m.querySelector('#keep-share').onclick = function () {
      if (!code) return; var link = base() + '#restore=' + code.replace(/-/g, ''), text = t('link') + ': ' + (on ? code + '\n' : '\n') + link;
      if (navigator.share) navigator.share({ title: t('from'), text: text }).catch(function () {});
      else copy(text).then(function () { m1.className = 'keep-msg'; m1.textContent = t('copied'); });
    };
    m.querySelector('#keep-restore').onclick = function () {
      var btn = this; btn.disabled = true;
      restoreFrom(inp.value).then(function (r) {
        if (r.id && r.id === get(IDK)) { m2.className = 'keep-msg'; m2.textContent = t('done'); return; }
        if (keys().length && !confirm(t('sure'))) return;
        apply(r.o);
        if (r.id) { put(IDK, r.id); put(SENTK, r.id + ':' + hash(JSON.stringify(snapshot()))); }
        m2.className = 'keep-msg'; m2.textContent = t('done');
        setTimeout(function () { location.hash = ''; location.reload(); }, 700);
      }).catch(function () { m2.className = 'keep-msg bad'; m2.textContent = t('bad'); })
        .then(function () { btn.disabled = false; });
    };
  }

  /* built-in browsers of other apps (their storage is separate and often wiped) */
  function inApp() {
    var u = navigator.userAgent || '';
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return false;
    if (navigator.standalone) return false;
    if (/FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|Snapchat|TikTok|musical_ly|BytedanceWebview|Pinterest|LinkedInApp|GSA\//.test(u)) return true;
    if (/Android/.test(u) && /; wv\)/.test(u)) return true;
    if (/iPhone|iPad|iPod/.test(u) && !/Safari\//.test(u)) return true; // iOS web views (YouTube, Gmail…) have no "Safari/" token
    return false;
  }
  function warn() {
    if (!inApp()) return;
    try { if (sessionStorage.getItem('keep-warn-off')) return; } catch (e) {}
    var w = el('<div id="keep-warn"' + rtl() + '><div>⚠️ ' + t('inapp') + '</div><div class="keep-r"><button id="keep-open">' + t('open') + '</button><button class="g" id="keep-cl">' + t('copyLink') + '</button><button class="g" id="keep-later">' + t('later') + '</button></div></div>');
    document.body.appendChild(w);
    var url = location.href;
    w.querySelector('#keep-open').onclick = function () {
      var u = navigator.userAgent || '';
      if (/Android/.test(u)) location.href = 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
      else location.href = 'x-safari-' + url;
    };
    w.querySelector('#keep-cl').onclick = function () { copy(url).then(function () { w.querySelector('#keep-cl').textContent = t('copied'); }); };
    w.querySelector('#keep-later').onclick = function () { try { sessionStorage.setItem('keep-warn-off', '1'); } catch (e) {} w.remove(); };
  }

  function bar() {
    var b = document.getElementById('keep-bar');
    if (!b) { b = el('<div id="keep-bar"><button type="button"></button><small></small></div>'); document.body.appendChild(b); b.firstChild.onclick = function () { openBox(); }; }
    var id = cloudOn() ? myId(false) : null;
    b.firstChild.textContent = id ? t('bar') : t('barOff');
    b.lastChild.textContent = id ? pretty(id) : '';
  }

  /* a restore link: …/#restore=NOORXXXXXXXX or #restore=NOOR1.xxxx */
  var pending = null;
  var h = location.hash.match(/^#restore=(.+)$/);
  if (h) { pending = decodeURIComponent(h[1]); history.replaceState(null, '', base()); }

  function flush() { if (timer) { clearTimeout(timer); timer = null; upload(true); } }
  function start() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    bar(); warn();
    window.addEventListener('hashchange', bar); document.addEventListener('click', function () { setTimeout(bar, 50); }, true);
    if (pending) openBox(parseId(pending) ? pretty(parseId(pending)) : pending);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    if (cloudOn()) {
      if (keys().length) { upload(); bar(); }          // first save, or catch up after being offline
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
      window.addEventListener('pagehide', flush);
      window.addEventListener('online', function () { if (status === 'offline') upload(); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.NoorKeep = { open: openBox, encode: encode, upload: upload, id: function () { return myId(false); } };
})();
