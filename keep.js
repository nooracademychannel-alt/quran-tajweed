/* Noor Academy - student accounts & progress saving.
   1. Students create an account (email + password). Progress from every Noor app on this site (localStorage keys that
      start with "noor-") is saved to their account automatically and comes back on any phone, tablet or computer.
   2. Warning when the app is opened inside YouTube / Facebook / WhatsApp etc., whose built-in browsers forget progress.
   3. Old NOOR codes (short NOOR-XXXX-XXXX and long NOOR1.…) can still be used to bring progress back.
   Firebase (free Spark plan) via REST - no SDK. Self-contained: add <script src="keep.js" defer></script> to any app. */
(function () {
  'use strict';
  var FB = { project: 'noor-academy-progress', key: 'AIzaSyBnfjsD3WYh1rtQ9QenKdY_paW_Tv1fbWM' };
  var PFX = 'noor-', AUTHK = 'noorauth', SYNCK = 'noorsync';

  var TX = {
    so: { barIn: '☁️ Horumarkaaga waa la kaydiyay', barOut: '🔐 Gal si horumarkaagu u kaydsamo', wTitle: 'Kaydi horumarkaaga', wP: 'Samee akoon bilaash ah si horumarkaagu ugu kaydsamo — taleefankan iyo qalab kasta oo kale.', tabUp: 'Samee akoon', tabIn: 'Gal', email: 'Iimayl', pass: 'Furaha sirta ah (ugu yaraan 6 xaraf)', btnUp: 'Samee akoon', btnIn: 'Gal', forgot: 'Ma ilowday furaha sirta ah?', later: 'Mar dambe', parent: 'Iimayl ma lihid? Iimaylka waalidka ayaa shaqeynaya.', resetSent: 'Linki aad furaha sirta ah ku beddeli karto ayaa loo diray: ', eExists: 'Iimaylkan akoon ayuu leeyahay. Taabo "Gal".', eWrong: 'Iimaylka ama furaha sirta ah waa khalad.', eWeak: 'Furaha sirta ahi waa inuu ahaadaa ugu yaraan 6 xaraf.', eEmail: 'Fadlan qor iimayl sax ah.', eMany: 'Isku day badan. Sug dhowr daqiiqo.', eNet: 'Internet ma jiro. Mar kale isku day.', acct: 'Akoonkaaga', signedAs: 'Waxaad ku gashay:', signOut: 'Ka bax', sureOut: 'Ma ka baxaysaa? Horumarkaagu wuu ku kaydsan yahay akoonkaaga, laakiin waa laga saarayaa qalabkan.', codeQ: 'Ma haysaa koodh NOOR hore? Geli halkan:', restore: 'Soo celi', bad: 'Koodhkan lama helin. Hubi xarfaha.', sure: 'Tani waxay horumarka qalabkan ku beddelaysaa kan koodhka. Ma hubtaa?', done: 'Horumarkaaga waa la soo celiyay ✓', close: 'Xidh', wait: 'Fadlan sug…', saving: 'Waa la kaydinayaa…', saved: 'Akoonkaaga waa lagu kaydiyay ✓', offline: 'Internet ma jiro — waa la kaydin doonaa marka uu yimaado.', inapp: 'Waxaad ku jirtaa browser-ka gudaha ee app kale, horumarkaaguna way lumi karaan. Ku fur Chrome ama Safari.', open: 'Ku fur browser', copyLink: 'Koobiyee linkiga', copied: 'Waa la koobiyeeyay ✓', show: 'Muuji' },
    en: { barIn: '☁️ Progress saved', barOut: '🔐 Sign in to save your progress', wTitle: 'Save your progress', wP: 'Create a free account so your progress is saved — on this phone and on any other device.', tabUp: 'Create account', tabIn: 'Sign in', email: 'Email', pass: 'Password (at least 6 characters)', btnUp: 'Create account', btnIn: 'Sign in', forgot: 'Forgot password?', later: 'Later', parent: 'No email? A parent’s email works.', resetSent: 'We sent a link to change your password to: ', eExists: 'This email already has an account. Tap “Sign in”.', eWrong: 'Email or password is wrong.', eWeak: 'The password needs at least 6 characters.', eEmail: 'Please write a correct email.', eMany: 'Too many tries. Wait a few minutes.', eNet: 'No internet. Please try again.', acct: 'Your account', signedAs: 'Signed in as:', signOut: 'Sign out', sureOut: 'Sign out? Your progress stays safe in your account, but it will be removed from this device.', codeQ: 'Have an old NOOR code? Enter it here:', restore: 'Restore', bad: 'This code was not found. Check the letters.', sure: 'This will replace the progress on this device with the progress of that code. Are you sure?', done: 'Your progress is back ✓', close: 'Close', wait: 'Please wait…', saving: 'Saving…', saved: 'Saved to your account ✓', offline: 'No internet — it will save when you are back online.', inapp: 'You are inside another app’s built-in browser, which can lose your progress. Open this page in Chrome or Safari.', open: 'Open in browser', copyLink: 'Copy link', copied: 'Copied ✓', show: 'Show' },
    fr: { barIn: '☁️ Progrès enregistré', barOut: '🔐 Connecte-toi pour enregistrer ton progrès', wTitle: 'Enregistre ton progrès', wP: 'Crée un compte gratuit pour que ton progrès soit enregistré — sur ce téléphone et sur tous tes autres appareils.', tabUp: 'Créer un compte', tabIn: 'Se connecter', email: 'E-mail', pass: 'Mot de passe (au moins 6 caractères)', btnUp: 'Créer mon compte', btnIn: 'Se connecter', forgot: 'Mot de passe oublié ?', later: 'Plus tard', parent: 'Pas d’e-mail ? Celui d’un parent fonctionne.', resetSent: 'Un lien pour changer ton mot de passe a été envoyé à : ', eExists: 'Cet e-mail a déjà un compte. Appuie sur « Se connecter ».', eWrong: 'E-mail ou mot de passe incorrect.', eWeak: 'Le mot de passe doit avoir au moins 6 caractères.', eEmail: 'Écris une adresse e-mail correcte.', eMany: 'Trop d’essais. Attends quelques minutes.', eNet: 'Pas d’internet. Réessaie.', acct: 'Ton compte', signedAs: 'Connecté avec :', signOut: 'Se déconnecter', sureOut: 'Se déconnecter ? Ton progrès reste enregistré dans ton compte, mais il sera retiré de cet appareil.', codeQ: 'Tu as un ancien code NOOR ? Entre-le ici :', restore: 'Restaurer', bad: 'Ce code est introuvable. Vérifie les lettres.', sure: 'Cela remplacera le progrès de cet appareil par celui de ce code. Es-tu sûr ?', done: 'Ton progrès est revenu ✓', close: 'Fermer', wait: 'Patiente…', saving: 'Enregistrement…', saved: 'Enregistré dans ton compte ✓', offline: 'Pas d’internet — l’enregistrement se fera au retour de la connexion.', inapp: 'Tu es dans le navigateur intégré d’une autre application, qui peut perdre ton progrès. Ouvre cette page dans Chrome ou Safari.', open: 'Ouvrir dans le navigateur', copyLink: 'Copier le lien', copied: 'Copié ✓', show: 'Voir' },
    ar: { barIn: '☁️ تم حفظ تقدّمك', barOut: '🔐 سجّل الدخول لحفظ تقدّمك', wTitle: 'احفظ تقدّمك', wP: 'أنشئ حسابًا مجانيًا ليُحفظ تقدّمك — على هذا الهاتف وعلى أي جهاز آخر.', tabUp: 'إنشاء حساب', tabIn: 'تسجيل الدخول', email: 'البريد الإلكتروني', pass: 'كلمة المرور (6 أحرف على الأقل)', btnUp: 'إنشاء الحساب', btnIn: 'دخول', forgot: 'نسيت كلمة المرور؟', later: 'لاحقًا', parent: 'لا تملك بريدًا؟ يمكن استخدام بريد أحد الوالدين.', resetSent: 'أرسلنا رابط تغيير كلمة المرور إلى: ', eExists: 'لهذا البريد حساب بالفعل. اضغط «تسجيل الدخول».', eWrong: 'البريد أو كلمة المرور غير صحيحة.', eWeak: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.', eEmail: 'اكتب بريدًا إلكترونيًا صحيحًا.', eMany: 'محاولات كثيرة. انتظر بضع دقائق.', eNet: 'لا يوجد إنترنت. حاول مرة أخرى.', acct: 'حسابك', signedAs: 'مسجّل الدخول بـ:', signOut: 'تسجيل الخروج', sureOut: 'تسجيل الخروج؟ يبقى تقدّمك محفوظًا في حسابك، لكنه سيُزال من هذا الجهاز.', codeQ: 'عندك رمز NOOR قديم؟ أدخله هنا:', restore: 'استعادة', bad: 'لم يُعثر على هذا الرمز. تأكّد من الحروف.', sure: 'سيستبدل هذا التقدّمَ الموجود على الجهاز بتقدّم هذا الرمز. هل أنت متأكد؟', done: 'عاد تقدّمك ✓', close: 'إغلاق', wait: 'انتظر…', saving: 'جارٍ الحفظ…', saved: 'محفوظ في حسابك ✓', offline: 'لا يوجد إنترنت — سيُحفظ عند عودة الاتصال.', inapp: 'أنت داخل متصفّح تطبيق آخر، وقد يضيع تقدّمك. افتح الصفحة في Chrome أو Safari.', open: 'افتح في المتصفّح', copyLink: 'انسخ الرابط', copied: 'تم النسخ ✓', show: 'إظهار' }
  };

  /* ---------------- helpers ---------------- */
  var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  function put(k, v) { try { rawSet.call(localStorage, k, v); } catch (e) {} }
  function del(k) { try { rawRemove.call(localStorage, k); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function keys() { var r = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PFX) === 0) r.push(k); } } catch (e) {} return r.sort(); }
  function snapshot() { var d = {}; keys().forEach(function (k) { d[k] = get(k); }); return d; }
  function valid(o) { var ok = 0; Object.keys(o).forEach(function (k) { if (k.indexOf(PFX) !== 0 || typeof o[k] !== 'string') throw 0; JSON.parse(o[k]); ok++; }); if (!ok) throw 0; return o; }
  function apply(o) { Object.keys(o).forEach(function (k) { put(k, o[k]); }); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function base() { return location.origin + location.pathname; }
  function lang() {
    var l = (document.documentElement.lang || '').slice(0, 2);   // the app sets <html lang> to its current language
    if (!TX[l]) { l = null; try { var ks = keys(); for (var i = 0; i < ks.length && !l; i++) { var o = JSON.parse(get(ks[i]) || '{}'); if (o && o.lang) l = o.lang; } } catch (e) {} }
    return TX[l] ? l : 'en';
  }
  function t(k) { return TX[lang()][k]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------------- account (Firebase Auth REST) ---------------- */
  function auth() { try { return JSON.parse(get(AUTHK) || 'null'); } catch (e) { return null; } }
  var idTok = null, idExp = 0;
  function post(url, body, form) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json', 'X-Firebase-Locale': lang() }, body: form ? body : JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { code: (j.error && j.error.message) || ('HTTP' + r.status) }; return j; }); },
            function () { throw { code: 'NET' }; });
  }
  var IDT = 'https://identitytoolkit.googleapis.com/v1/accounts:';
  function signIn(email, pass, up) {
    return post(IDT + (up ? 'signUp' : 'signInWithPassword') + '?key=' + FB.key, { email: email, password: pass, returnSecureToken: true })
      .then(function (j) { idTok = j.idToken; idExp = Date.now() + (+j.expiresIn || 3600) * 1000; put(AUTHK, JSON.stringify({ uid: j.localId, email: j.email, rt: j.refreshToken })); return j; });
  }
  function resetPass(email) { return post(IDT + 'sendOobCode?key=' + FB.key, { requestType: 'PASSWORD_RESET', email: email }); }
  function token() {
    if (idTok && Date.now() < idExp - 60000) return Promise.resolve(idTok);
    var a = auth(); if (!a) return Promise.reject({ code: 'OUT' });
    return post('https://securetoken.googleapis.com/v1/token?key=' + FB.key, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.rt), true)
      .then(function (j) { idTok = j.id_token; idExp = Date.now() + (+j.expires_in || 3600) * 1000; a.rt = j.refresh_token; put(AUTHK, JSON.stringify(a)); return idTok; })
      .catch(function (e) { if (e.code !== 'NET') { del(AUTHK); idTok = null; bar(); } throw e; });   // account removed / password changed → sign in again
  }
  function errText(e) {
    var c = (e && e.code) || '';
    if (c === 'NET') return t('eNet');
    if (/EMAIL_EXISTS/.test(c)) return t('eExists');
    if (/WEAK_PASSWORD/.test(c)) return t('eWeak');
    if (/INVALID_EMAIL|MISSING_EMAIL/.test(c)) return t('eEmail');
    if (/TOO_MANY/.test(c)) return t('eMany');
    if (/MISSING_PASSWORD/.test(c)) return t('eWeak');
    return t('eWrong');
  }

  /* ---------------- progress in the account (Firestore REST) ---------------- */
  function docUrl(path) { return 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents/' + path; }
  function meta() { try { return JSON.parse(get(SYNCK) || '{}'); } catch (e) { return {}; } }
  var status = '', timer = null, lastSent = 0, MIN_GAP = 15000;
  function setStatus(s) { status = s; var e = document.getElementById('keep-st'); if (e) e.textContent = s ? t(s) : ''; }

  function upload(keepalive) {
    var a = auth(); if (!a) return Promise.resolve();
    var json = JSON.stringify(snapshot()), h = hash(json), m = meta();
    if (m.uid === a.uid && m.h === h) { setStatus('saved'); return Promise.resolve(); }
    if (json === '{}') { setStatus('saved'); return Promise.resolve(); }
    var now = Date.now(); setStatus('saving'); lastSent = now;
    var go = function (tok) {
      return fetch(docUrl('u/' + a.uid + '?key=' + FB.key), { method: 'PATCH', keepalive: !!keepalive && json.length < 60000,
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
        body: JSON.stringify({ fields: { d: { stringValue: json }, t: { integerValue: String(now) } } }) })
        .then(function (r) { if (!r.ok) throw 0; put(SYNCK, JSON.stringify({ uid: a.uid, t: now, h: h })); setStatus('saved'); });
    };
    var p = keepalive && idTok && Date.now() < idExp - 60000 ? go(idTok) : token().then(go);
    return p.catch(function () { setStatus('offline'); });
  }
  function schedule() {
    if (!auth()) return;
    clearTimeout(timer);
    timer = setTimeout(function () { timer = null; upload(); }, Math.max(3000, MIN_GAP - (Date.now() - lastSent)));
    setStatus('saving');
  }
  /* bring the account's progress to this device; returns true if this device changed */
  function pull() {
    var a = auth(); if (!a) return Promise.resolve(false);
    return token().then(function (tok) {
      return fetch(docUrl('u/' + a.uid + '?key=' + FB.key), { headers: { 'Authorization': 'Bearer ' + tok } });
    }).then(function (r) {
      if (r.status === 404) return null; if (!r.ok) throw 0; return r.json();
    }).then(function (j) {
      var m = meta(), local = snapshot(), lh = hash(JSON.stringify(local));
      if (!j) { upload(); return false; }                                      // new account: keep what is on this device
      var cloud = valid(JSON.parse(j.fields.d.stringValue)), ct = +j.fields.t.integerValue;
      var dirty = !(m.uid === a.uid && m.h === lh);                          // changes on this device not yet saved
      if (m.uid === a.uid && m.t === ct) { if (dirty) upload(); else setStatus('saved'); return false; }
      var merged = {};
      Object.keys(cloud).forEach(function (k) { merged[k] = cloud[k]; });
      if (dirty) Object.keys(local).forEach(function (k) { if (!(k in merged) || local[k].length > merged[k].length) merged[k] = local[k]; });   // keep the fuller progress
      var changed = Object.keys(merged).some(function (k) { return merged[k] !== local[k]; });
      apply(merged);
      var nh = hash(JSON.stringify(snapshot()));
      put(SYNCK, JSON.stringify({ uid: a.uid, t: ct, h: dirty ? '' : nh }));
      if (dirty) upload(); else setStatus('saved');
      return changed;
    }).catch(function () { setStatus('offline'); return false; });
  }
  function reloadOnce() { try { if (sessionStorage.getItem('keep-rl')) return; sessionStorage.setItem('keep-rl', '1'); } catch (e) {} location.reload(); }

  /* watch every change the apps make */
  try { Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === window.localStorage && String(k).indexOf(PFX) === 0) schedule(); }; } catch (e) {}

  /* ---------------- old NOOR codes ---------------- */
  function parseId(s) { s = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^NOOR/, ''); return /^[A-HJKMNP-Z2-9]{8}$/.test(s) ? s : null; }
  function unb64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function pipe(u8, T) { return new Response(new Blob([u8]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function restoreFrom(input) {
    var m = String(input || '').replace(/\s+/g, '').match(/NOOR1\.([zr])([A-Za-z0-9_-]+)/);
    if (m) {
      var u = unb64(m[2]);
      return (m[1] === 'z' ? (window.DecompressionStream ? pipe(u, DecompressionStream) : Promise.reject(0)) : Promise.resolve(u))
        .then(function (x) { return valid(JSON.parse(new TextDecoder().decode(x))); });
    }
    var id = parseId(input); if (!id) return Promise.reject(0);
    return fetch(docUrl('p/' + id + '?key=' + FB.key)).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return valid(JSON.parse(j.fields.d.stringValue)); });
  }

  /* ---------------- UI ---------------- */
  var css = '#keep-bar{text-align:center;padding:14px 12px 22px}#keep-bar button{font:600 14px/1.2 inherit;font-family:inherit;color:#f2c94c;background:rgba(242,201,76,.08);border:1px solid rgba(242,201,76,.45);border-radius:999px;padding:9px 16px;cursor:pointer}' +
    '#keep-bar small{display:block;margin-top:6px;color:#8b96b5;font-size:12.5px}' +
    '.keep-m{position:fixed;inset:0;z-index:9999;background:rgba(3,7,20,.78);display:flex;align-items:center;justify-content:center;padding:14px}' +
    '.keep-c{background:#111a33;color:#eef1f8;border:1px solid #2a3760;border-radius:18px;max-width:440px;width:100%;padding:22px;max-height:94vh;overflow:auto;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.5);box-sizing:border-box}' +
    '.keep-c h3{margin:0 0 6px;font-size:21px;color:#f2c94c}.keep-c p{margin:8px 0;font-size:14.5px;line-height:1.55;color:#c9d1e6}.keep-c .sm{font-size:13px;color:#8b96b5}' +
    '.keep-tabs{display:flex;background:#0b1120;border-radius:999px;padding:4px;margin:14px 0 10px}.keep-tabs button{flex:1;background:transparent;color:#c9d1e6;border:0;border-radius:999px;padding:9px;font:600 14px inherit;font-family:inherit;cursor:pointer}.keep-tabs button.on{background:#f2c94c;color:#1a1300}' +
    '.keep-c label{display:block;font-size:13px;color:#8b96b5;margin:10px 0 4px}' +
    '.keep-c input{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid #2a3760;background:#0b1120;color:#eef1f8;padding:12px;font:16px/1.3 system-ui,sans-serif;direction:ltr}' +
    '.keep-pw{position:relative}.keep-pw input{padding-right:70px}.keep-pw button{position:absolute;right:6px;top:6px;bottom:6px;background:#1d2747;color:#c9d1e6;border:0;border-radius:9px;padding:0 10px;font:600 12px inherit;font-family:inherit;cursor:pointer}' +
    '.keep-go{width:100%;margin-top:14px;font:700 16px inherit;font-family:inherit;border:0;border-radius:999px;padding:13px;cursor:pointer;background:#f2c94c;color:#1a1300}.keep-go:disabled{opacity:.6}' +
    '.keep-links{display:flex;justify-content:space-between;gap:10px;margin-top:12px;flex-wrap:wrap}.keep-links a{color:#c9d1e6;font-size:13.5px;cursor:pointer;text-decoration:underline}' +
    '.keep-r{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.keep-c .keep-r button{font:600 14px inherit;font-family:inherit;border:0;border-radius:999px;padding:10px 16px;cursor:pointer;background:#f2c94c;color:#1a1300}.keep-c .keep-r button.g{background:#1d2747;color:#eef1f8}' +
    '.keep-c hr{border:0;border-top:1px solid #2a3760;margin:16px 0}.keep-msg{font-size:14px;color:#86efac;min-height:1.2em;margin-top:8px}.keep-msg.bad{color:#fca5a5}#keep-st{font-size:13.5px;color:#86efac}' +
    '.keep-who{font:600 16px/1.4 system-ui,sans-serif;background:#0b1120;border:1px solid #2a3760;border-radius:12px;padding:12px;margin:8px 0;word-break:break-all;direction:ltr}' +
    'details.keep-old summary{cursor:pointer;font-size:13.5px;color:#8b96b5;margin-top:4px}' +
    '#keep-warn{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;background:#7c2d12;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.45 system-ui,sans-serif}' +
    '#keep-warn .keep-r button{font:600 13px system-ui,sans-serif;border:0;border-radius:999px;padding:8px 14px;cursor:pointer;background:#fff;color:#7c2d12}#keep-warn .keep-r button.g{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function rtl() { return lang() === 'ar' ? ' dir="rtl"' : ''; }
  function fallbackCopy(txt) { var a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
  function copy(txt) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).catch(function () { fallbackCopy(txt); }); fallbackCopy(txt); return Promise.resolve(); }
  function closeBoxes() { var x = document.querySelectorAll('.keep-m'); for (var i = 0; i < x.length; i++) x[i].remove(); }

  function oldCodeBlock() {
    return '<details class="keep-old"><summary>' + t('codeQ') + '</summary><input id="keep-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="NOOR-XXXX-XXXX" style="margin-top:8px">' +
      '<div class="keep-r"><button class="g" id="keep-restore">' + t('restore') + '</button></div><div class="keep-msg" id="keep-m2"></div></details>';
  }
  function wireOldCode(m, prefill) {
    var inp = m.querySelector('#keep-in'), m2 = m.querySelector('#keep-m2'); if (!inp) return;
    if (prefill) { inp.value = prefill; m.querySelector('details.keep-old').open = true; }
    m.querySelector('#keep-restore').onclick = function () {
      var btn = this; btn.disabled = true;
      restoreFrom(inp.value).then(function (o) {
        if (keys().length && !confirm(t('sure'))) return;
        apply(o); if (auth()) put(SYNCK, '{}');
        m2.className = 'keep-msg'; m2.textContent = t('done');
        var go = function () { location.hash = ''; location.reload(); };
        if (auth()) upload().then(function () { setTimeout(go, 500); }); else setTimeout(go, 700);
      }).catch(function () { m2.className = 'keep-msg bad'; m2.textContent = t('bad'); })
        .then(function () { btn.disabled = false; });
    };
  }

  /* sign-up / sign-in box */
  function openSignIn(mode, prefill) {
    closeBoxes();
    mode = mode || 'up';
    var m = el('<div class="keep-m"><div class="keep-c"' + rtl() + '><h3>' + t('wTitle') + '</h3><p>' + t('wP') + '</p>' +
      '<div class="keep-tabs"><button id="keep-tu">' + t('tabUp') + '</button><button id="keep-ti">' + t('tabIn') + '</button></div>' +
      '<form id="keep-f" novalidate><label for="keep-e">' + t('email') + '</label><input id="keep-e" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false">' +
      '<label for="keep-p">' + t('pass') + '</label><div class="keep-pw"><input id="keep-p" type="password" minlength="6"><button type="button" id="keep-sh">' + t('show') + '</button></div>' +
      '<button class="keep-go" id="keep-go" type="submit"></button></form><div class="keep-msg" id="keep-m1"></div>' +
      '<p class="sm" id="keep-par">' + t('parent') + '</p>' +
      '<div class="keep-links"><a id="keep-fg">' + t('forgot') + '</a><a id="keep-lt">' + t('later') + '</a></div><hr>' + oldCodeBlock() + '</div></div>');
    document.body.appendChild(m);
    var e = m.querySelector('#keep-e'), p = m.querySelector('#keep-p'), go = m.querySelector('#keep-go'), m1 = m.querySelector('#keep-m1');
    function setMode(x) {
      mode = x; m.querySelector('#keep-tu').className = x === 'up' ? 'on' : ''; m.querySelector('#keep-ti').className = x === 'in' ? 'on' : '';
      go.textContent = x === 'up' ? t('btnUp') : t('btnIn'); p.setAttribute('autocomplete', x === 'up' ? 'new-password' : 'current-password');
      m.querySelector('#keep-fg').style.visibility = x === 'in' ? 'visible' : 'hidden'; m.querySelector('#keep-par').style.display = x === 'up' ? '' : 'none';
      m1.textContent = '';
    }
    setMode(mode);
    m.querySelector('#keep-tu').onclick = function () { setMode('up'); };
    m.querySelector('#keep-ti').onclick = function () { setMode('in'); };
    m.querySelector('#keep-sh').onclick = function () { p.type = p.type === 'password' ? 'text' : 'password'; };
    m.querySelector('#keep-lt').onclick = function () { try { sessionStorage.setItem('keep-later', '1'); } catch (x) {} m.remove(); };
    m.querySelector('#keep-fg').onclick = function () {
      var em = e.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { m1.className = 'keep-msg bad'; m1.textContent = t('eEmail'); e.focus(); return; }
      m1.className = 'keep-msg'; m1.textContent = t('wait');
      resetPass(em).then(function () { m1.className = 'keep-msg'; m1.textContent = t('resetSent') + em; })
        .catch(function (x) { m1.className = 'keep-msg bad'; m1.textContent = x.code === 'NET' ? t('eNet') : x.code && /TOO_MANY/.test(x.code) ? t('eMany') : t('resetSent') + em; });
    };
    m.querySelector('#keep-f').onsubmit = function (ev) {
      ev.preventDefault();
      var em = e.value.trim(), pw = p.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { m1.className = 'keep-msg bad'; m1.textContent = t('eEmail'); e.focus(); return; }
      if (pw.length < 6) { m1.className = 'keep-msg bad'; m1.textContent = t('eWeak'); p.focus(); return; }
      go.disabled = true; m1.className = 'keep-msg'; m1.textContent = t('wait');
      signIn(em, pw, mode === 'up').then(function () {
        put(SYNCK, '{}');                        // this device's progress has not been saved to this account yet
        return pull();
      }).then(function (changed) {
        m.remove(); bar();
        if (changed) location.reload(); else openAccount(true);
      }).catch(function (x) { m1.className = 'keep-msg bad'; m1.textContent = errText(x); })
        .then(function () { go.disabled = false; });
    };
    wireOldCode(m, prefill);
    if (!prefill) setTimeout(function () { try { e.focus({ preventScroll: true }); } catch (x) {} }, 50);
  }

  /* signed-in box */
  function openAccount(justIn) {
    closeBoxes();
    var a = auth(); if (!a) return openSignIn('in');
    var m = el('<div class="keep-m"><div class="keep-c"' + rtl() + '><h3>' + t('acct') + '</h3><p>' + t('signedAs') + '</p><div class="keep-who">' + esc(a.email) + '</div>' +
      '<div id="keep-st"></div><div class="keep-r" style="margin-top:14px"><button id="keep-close">' + t('close') + '</button><button class="g" id="keep-out">' + t('signOut') + '</button></div><hr>' + oldCodeBlock() + '</div></div>');
    document.body.appendChild(m);
    setStatus(status || 'saving'); upload();
    m.onclick = function (ev) { if (ev.target === m) m.remove(); };
    m.querySelector('#keep-close').onclick = function () { m.remove(); };
    m.querySelector('#keep-out').onclick = function () {
      if (!confirm(t('sureOut'))) return;
      var btn = this; btn.disabled = true; clearTimeout(timer); timer = null;
      upload().then(function () {
        if (status === 'offline') { btn.disabled = false; return; }           // never sign out with unsaved progress
        keys().forEach(del); del(AUTHK); del(SYNCK); del('noorid'); del('noorid-sent'); idTok = null;
        location.reload();
      });
    };
    wireOldCode(m);
    if (justIn) { var st = m.querySelector('#keep-st'); if (st) st.textContent = t('saved'); }
  }
  function openBox(prefill) { if (auth()) openAccount(); else openSignIn(keys().length ? 'up' : 'up', prefill); }

  /* built-in browsers of other apps (their storage is separate and often wiped) */
  function inApp() {
    var u = navigator.userAgent || '';
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return false;
    if (navigator.standalone) return false;
    if (/FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|Snapchat|TikTok|musical_ly|BytedanceWebview|Pinterest|LinkedInApp|GSA\//.test(u)) return true;
    if (/Android/.test(u) && /; wv\)/.test(u)) return true;
    if (/iPhone|iPad|iPod/.test(u) && !/Safari\//.test(u)) return true; // iOS web views (YouTube, WhatsApp…) have no "Safari/" token
    return false;
  }
  function warn() {
    if (!inApp()) return false;
    try { if (sessionStorage.getItem('keep-warn-off')) return false; } catch (e) {}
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
    return true;
  }

  function bar() {
    var b = document.getElementById('keep-bar');
    if (!b) { b = el('<div id="keep-bar"><button type="button"></button><small></small></div>'); document.body.appendChild(b); b.firstChild.onclick = function () { openBox(); }; }
    var a = auth();
    b.firstChild.textContent = a ? t('barIn') : t('barOut');
    b.lastChild.textContent = a ? a.email : '';
  }

  /* links: …/#restore=NOORXXXXXXXX or #restore=NOOR1.xxxx */
  var pending = null;
  var hm = location.hash.match(/^#restore=(.+)$/);
  if (hm) { pending = decodeURIComponent(hm[1]); history.replaceState(null, '', base()); }

  var lastPull = Date.now();
  function flush() { if (timer) { clearTimeout(timer); timer = null; upload(true); } }
  function start() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    bar();
    var warned = warn();
    window.addEventListener('hashchange', bar); document.addEventListener('click', function () { setTimeout(bar, 50); }, true);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); else if (auth() && Date.now() - lastPull > 60000) { lastPull = Date.now(); pull().then(function (ch) { if (ch) reloadOnce(); }); } });
    window.addEventListener('pagehide', flush);
    window.addEventListener('online', function () { if (status === 'offline') upload(); });
    if (pending) { openBox(parseId(pending) ? 'NOOR-' + parseId(pending).slice(0, 4) + '-' + parseId(pending).slice(4) : pending); return; }
    if (auth()) { pull().then(function (ch) { if (ch) reloadOnce(); else { try { sessionStorage.removeItem('keep-rl'); } catch (e) {} } }); return; }
    var later = false; try { later = !!sessionStorage.getItem('keep-later'); } catch (e) {}
    if (!later && !warned) setTimeout(function () { if (!auth() && !document.querySelector('.keep-m')) openSignIn('up'); }, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.NoorKeep = { open: openBox, upload: upload, pull: pull, user: function () { var a = auth(); return a && a.email; } };
})();
