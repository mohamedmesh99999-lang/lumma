/* ============================================================
   لمّة — web boot (runs after app.js)
   PWA install, service worker, oauth errors, sharing, tab badge.
   ============================================================ */
(function () {
  /* ---------- oauth error from the redirect ---------- */
  var err = sessionStorage.getItem('lumma.oauth.error');
  if (err) {
    sessionStorage.removeItem('lumma.oauth.error');
    setTimeout(function () {
      if (typeof toast === 'function') toast('الدخول بجوجل ما كملش: ' + err, 8000);
    }, 600);
  }

  /* ---------- install prompt (PWA) ---------- */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    showInstallBar();
  });
  function showInstallBar() {
    if (document.getElementById('pwa-bar')) return;
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    if (localStorage.getItem('lumma.pwa.hid') === '1') return;
    var d = document.createElement('div');
    d.id = 'pwa-bar';
    d.innerHTML = '<div class="ptxt">ثبّت لمّة على شاشتك</div>' +
      '<button class="pbtn" id="pwa-go">ثبّت</button>' +
      '<button class="pno" id="pwa-no" aria-label="لاحقًا">لاحقًا</button>';
    document.body.appendChild(d);
    document.getElementById('pwa-go').onclick = function () {
      d.remove();
      if (deferred) { deferred.prompt(); deferred = null; }
      else toast('من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية»', 6000);
    };
    document.getElementById('pwa-no').onclick = function () {
      d.remove();
      localStorage.setItem('lumma.pwa.hid', '1');
    };
    /* بار التثبيت ميفضلش مغطي البوستات: بيختفي لوحده بعد 3 ثواني */
    setTimeout(function () {
      if (!document.getElementById('pwa-bar')) return;
      d.style.transition = 'opacity .35s, transform .35s';
      d.style.opacity = '0';
      d.style.transform = 'translateY(8px)';
      setTimeout(function () { if (d.parentNode) d.remove(); }, 380);
    }, 3000);
  }
  window.lummaInstall = function () {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    toast('من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية»', 6000);
  };
  if (window.matchMedia('(display-mode: standalone)').matches) {
    document.documentElement.classList.add('standalone');
  }

  /* ---------- share: the web link, not the APK ---------- */
  if (typeof ACT !== 'undefined') {
    ACT.shareApp = async function () {
      var text = 'لمّة — أهل مصر كلهم في مكان واحد. افتحها من هنا: ' + location.origin + location.pathname;
      try {
        if (navigator.share) await navigator.share({ title: 'لمّة', text: text, url: location.origin + location.pathname });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(text); toast('اتنسخ لينك لمّة'); }
        else toast('المشاركة مش متاحة على المتصفح ده');
      } catch (e) {}
    };
    ACT.installApp = function () { window.lummaInstall(); };
  }


  /* ---------- deep link: ?post=<id> يفتح البوست نفسه ---------- */
  (function () {
    var m = /[?&#]post=([A-Za-z0-9_%-]{8,})/.exec(location.search + location.hash);
    if (!m) return;
    var id = decodeURIComponent(m[1]);
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var ready = window.SB && SB.loggedIn() && typeof window.lummaPost === 'function';
      if (ready) {
        clearInterval(timer);
        window.lummaPost(id);
        return;
      }
      if (tries > 60) clearInterval(timer);   /* ~30 ثانية وبعدها نسيب المستخدم في الهوم */
    }, 500);
  })();

  /* ---------- لينكات البوست على الويب ---------- */
  try {
    window.postLink = function (id) {
      return location.origin + location.pathname + '?post=' + encodeURIComponent(String(id));
    };
  } catch (e) {}

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  /* ---------- tab badge: unread messages + friend requests ---------- */
  var baseTitle = document.title;
  setInterval(async function () {
    if (document.hidden || !window.SB || !SB.loggedIn()) return;
    try {
      var un = await SB.unreadMessages();
      var n = (un || []).length;
      document.title = n ? '(' + n + ') ' + baseTitle : baseTitle;
    } catch (e) {}
  }, 60000);
})();
