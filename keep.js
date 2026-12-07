/* Noor Academy - keep progress safe.
   1. "Save my progress" code / link: backs up every Noor app on this site (all localStorage keys that start with "noor-")
      and restores them on another browser or phone.
   2. Warning when the app is opened inside YouTube / Facebook / Instagram / TikTok etc., whose built-in browsers forget progress.
   3. Asks the browser to keep this site's data (storage.persist).
   Self-contained: add <script src="keep.js" defer></script> to any app. */
(function () {
  'use strict';
  var PFX = 'noor-', TAG = 'NOOR1.';
  var TX = {
    so: { bar: '💾 Kaydi horumarkaaga', title: 'Kaydi horumarkaaga', p1: 'Horumarkaagu wuxuu ku kaydsan yahay taleefankan iyo browser-kan oo keliya. Si aanu kuu lumin, kaydi koodhkan ama u dir naftaada (WhatsApp, email).', copy: 'Koobiyee koodhka', share: 'U dir naftaada', copied: 'Waa la koobiyeeyay ✓', p2: 'Ma haysaa koodh hore? Ku dheji halkan si aad horumarkaaga u soo celiso:', restore: 'Soo celi', bad: 'Koodhkani ma shaqaynayo. Hubi inaad dhammaantii koobiyeysay.', sure: 'Tani waxay horumarka taleefankan ku beddelaysaa kan koodhka. Ma hubtaa?', done: 'Horumarkaaga waa la soo celiyay ✓', close: 'Xidh', none: 'Weli horumar lama kaydin.', inapp: 'Waxaad ku jirtaa browser-ka gudaha ee app kale, horumarkaaguna way lumi karaan. Ku fur Chrome ama Safari.', open: 'Ku fur browser', copyLink: 'Koobiyee linkiga', later: 'Hadda maya', link: 'Linkiga soo celinta', from: 'Horumarka Noor Academy' },
    en: { bar: '💾 Save my progress', title: 'Save my progress', p1: 'Your progress is saved only on this phone, in this browser. So you never lose it, keep this code or send it to yourself (WhatsApp, email).', copy: 'Copy code', share: 'Send to myself', copied: 'Copied ✓', p2: 'Have a code from before? Paste it here to bring your progress back:', restore: 'Restore', bad: 'This code doesn’t work. Check that you copied all of it.', sure: 'This will replace the progress on this phone with the progress in the code. Are you sure?', done: 'Your progress is back ✓', close: 'Close', none: 'No progress saved yet.', inapp: 'You are inside another app’s built-in browser, which can lose your progress. Open this page in Chrome or Safari.', open: 'Open in browser', copyLink: 'Copy link', later: 'Not now', link: 'Restore link', from: 'Noor Academy progress' },
    fr: { bar: '💾 Sauvegarder mon progrès', title: 'Sauvegarder mon progrès', p1: 'Ton progrès est enregistré seulement sur ce téléphone, dans ce navigateur. Pour ne jamais le perdre, garde ce code ou envoie-le-toi (WhatsApp, e-mail).', copy: 'Copier le code', share: 'M’envoyer', copied: 'Copié ✓', p2: 'Tu as un code d’avant ? Colle-le ici pour retrouver ton progrès :', restore: 'Restaurer', bad: 'Ce code ne marche pas. Vérifie que tu l’as copié en entier.', sure: 'Cela remplacera le progrès de ce téléphone par celui du code. Es-tu sûr ?', done: 'Ton progrès est revenu ✓', close: 'Fermer', none: 'Aucun progrès enregistré pour l’instant.', inapp: 'Tu es dans le navigateur intégré d’une autre application, qui peut perdre ton progrès. Ouvre cette page dans Chrome ou Safari.', open: 'Ouvrir dans le navigateur', copyLink: 'Copier le lien', later: 'Plus tard', link: 'Lien de restauration', from: 'Progrès Noor Academy' },
    ar: { bar: '💾 احفظ تقدّمي', title: 'احفظ تقدّمي', p1: 'تقدّمك محفوظ على هذا الهاتف وفي هذا المتصفّح فقط. حتى لا تفقده، احتفظ بهذا الرمز أو أرسله لنفسك (واتساب، بريد).', copy: 'انسخ الرمز', share: 'أرسله لنفسي', copied: 'تم النسخ ✓', p2: 'عندك رمز سابق؟ الصقه هنا لاستعادة تقدّمك:', restore: 'استعادة', bad: 'هذا الرمز لا يعمل. تأكّد أنك نسخته كاملًا.', sure: 'سيستبدل هذا التقدّمَ الموجود على الهاتف بتقدّم الرمز. هل أنت متأكد؟', done: 'عاد تقدّمك ✓', close: 'إغلاق', none: 'لا يوجد تقدّم محفوظ بعد.', inapp: 'أنت داخل متصفّح تطبيق آخر، وقد يضيع تقدّمك. افتح الصفحة في Chrome أو Safari.', open: 'افتح في المتصفّح', copyLink: 'انسخ الرابط', later: 'ليس الآن', link: 'رابط الاستعادة', from: 'تقدّم أكاديمية نور' }
  };
  function lang() {
    var l = (document.documentElement.lang || '').slice(0, 2);   // the app sets <html lang> to its current language
    if (!TX[l]) { l = null; try { var ks = keys(); for (var i = 0; i < ks.length && !l; i++) { var o = JSON.parse(localStorage.getItem(ks[i]) || '{}'); if (o && o.lang) l = o.lang; } } catch (e) {} }
    l = l || 'en';
    return TX[l] ? l : 'en';
  }
  function t(k) { return TX[lang()][k]; }
  function keys() { var r = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PFX) === 0) r.push(k); } } catch (e) {} return r.sort(); }

  /* ---- encode / decode (deflate + base64url when the browser supports it) ---- */
  function b64(u8) { var s = ''; for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function pipe(u8, T) { return new Response(new Blob([u8]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function encode() {
    var data = {}; keys().forEach(function (k) { data[k] = localStorage.getItem(k); });
    if (!Object.keys(data).length) return Promise.resolve('');
    var raw = new TextEncoder().encode(JSON.stringify(data));
    if (window.CompressionStream) return pipe(raw, CompressionStream).then(function (z) { return TAG + 'z' + b64(z); });
    return Promise.resolve(TAG + 'r' + b64(raw));
  }
  function decode(code) {
    code = String(code || '').replace(/\s+/g, '');
    var m = code.match(/NOOR1\.([zr])([A-Za-z0-9_-]+)/); if (!m) return Promise.reject(0);
    var u = unb64(m[2]);
    var p = m[1] === 'z' ? (window.DecompressionStream ? pipe(u, DecompressionStream) : Promise.reject(0)) : Promise.resolve(u);
    return p.then(function (x) {
      var o = JSON.parse(new TextDecoder().decode(x)), ok = 0;
      Object.keys(o).forEach(function (k) { if (k.indexOf(PFX) !== 0 || typeof o[k] !== 'string') throw 0; JSON.parse(o[k]); ok++; });
      if (!ok) throw 0; return o;
    });
  }
  function apply(o) { Object.keys(o).forEach(function (k) { localStorage.setItem(k, o[k]); }); }
  function base() { return location.origin + location.pathname; }

  /* ---- UI ---- */
  var css = '#keep-bar{text-align:center;padding:14px 12px 22px}#keep-bar button{font:600 14px/1.2 inherit;font-family:inherit;color:#f2c94c;background:rgba(242,201,76,.08);border:1px solid rgba(242,201,76,.45);border-radius:999px;padding:9px 16px;cursor:pointer}' +
    '.keep-m{position:fixed;inset:0;z-index:9999;background:rgba(3,7,20,.72);display:flex;align-items:center;justify-content:center;padding:14px}' +
    '.keep-c{background:#111a33;color:#eef1f8;border:1px solid #2a3760;border-radius:18px;max-width:460px;width:100%;padding:20px;max-height:92vh;overflow:auto;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.keep-c h3{margin:0 0 8px;font-size:19px;color:#f2c94c}.keep-c p{margin:8px 0;font-size:14.5px;line-height:1.55;color:#c9d1e6}' +
    '.keep-c textarea{width:100%;box-sizing:border-box;min-height:74px;border-radius:10px;border:1px solid #2a3760;background:#0b1120;color:#eef1f8;font:12px/1.4 ui-monospace,monospace;padding:8px;word-break:break-all}' +
    '.keep-r{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.keep-c button{font:600 14px inherit;font-family:inherit;border:0;border-radius:999px;padding:10px 16px;cursor:pointer;background:#f2c94c;color:#1a1300}.keep-c button.g{background:#1d2747;color:#eef1f8}' +
    '.keep-c hr{border:0;border-top:1px solid #2a3760;margin:14px 0}.keep-msg{font-size:14px;color:#86efac;min-height:1em}.keep-msg.bad{color:#fca5a5}' +
    '#keep-warn{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;background:#7c2d12;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.45 system-ui,sans-serif}' +
    '#keep-warn .keep-r button{font:600 13px system-ui,sans-serif;border:0;border-radius:999px;padding:8px 14px;cursor:pointer;background:#fff;color:#7c2d12}#keep-warn .keep-r button.g{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function copy(txt) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt); var a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); return Promise.resolve(); }
  function rtl() { return lang() === 'ar' ? ' dir="rtl"' : ''; }

  function openBox(prefill) {
    var m = el('<div class="keep-m"><div class="keep-c"' + rtl() + '><h3>' + t('title') + '</h3><p>' + t('p1') + '</p><textarea readonly id="keep-out"></textarea>' +
      '<div class="keep-r"><button id="keep-copy">' + t('copy') + '</button><button class="g" id="keep-share">' + t('share') + '</button></div><div class="keep-msg" id="keep-m1"></div><hr>' +
      '<p>' + t('p2') + '</p><textarea id="keep-in" placeholder="NOOR1…"></textarea><div class="keep-r"><button id="keep-restore">' + t('restore') + '</button><button class="g" id="keep-close">' + t('close') + '</button></div><div class="keep-msg" id="keep-m2"></div></div></div>');
    document.body.appendChild(m);
    var out = m.querySelector('#keep-out'), m1 = m.querySelector('#keep-m1'), m2 = m.querySelector('#keep-m2'), inp = m.querySelector('#keep-in');
    var code = '';
    encode().then(function (c) { code = c; out.value = c || t('none'); });
    if (prefill) inp.value = prefill;
    m.onclick = function (e) { if (e.target === m) m.remove(); };
    m.querySelector('#keep-close').onclick = function () { m.remove(); };
    m.querySelector('#keep-copy').onclick = function () { if (!code) return; copy(code).then(function () { m1.className = 'keep-msg'; m1.textContent = t('copied'); }); };
    m.querySelector('#keep-share').onclick = function () {
      if (!code) return; var link = base() + '#restore=' + code, text = t('from') + ' — ' + t('link') + ':\n' + link;
      if (navigator.share) navigator.share({ title: t('from'), text: text }).catch(function () {});
      else copy(text).then(function () { m1.className = 'keep-msg'; m1.textContent = t('copied'); });
    };
    m.querySelector('#keep-restore').onclick = function () {
      decode(inp.value).then(function (o) {
        if (keys().length && !confirm(t('sure'))) return;
        apply(o); m2.className = 'keep-msg'; m2.textContent = t('done');
        setTimeout(function () { location.hash = ''; location.reload(); }, 700);
      }).catch(function () { m2.className = 'keep-msg bad'; m2.textContent = t('bad'); });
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
    if (!b) { b = el('<div id="keep-bar"><button type="button"></button></div>'); document.body.appendChild(b); b.firstChild.onclick = function () { openBox(); }; }
    b.firstChild.textContent = t('bar');
  }

  /* a restore link: …/#restore=NOOR1.xxxx */
  var pending = null;
  var h = location.hash.match(/^#restore=(.+)$/);
  if (h) { pending = decodeURIComponent(h[1]); history.replaceState(null, '', base()); }

  function start() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    bar(); warn();
    window.addEventListener('hashchange', bar); document.addEventListener('click', function () { setTimeout(bar, 50); }, true);
    if (pending) openBox(pending);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.NoorKeep = { open: openBox, encode: encode, decode: decode };
})();
