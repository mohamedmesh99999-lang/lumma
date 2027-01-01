/* ============================================================
   لمّة — web bridge
   Runs before sb.js and app.js.
   1) Turns the Google OAuth return (#access_token=…) into a session
      before the app boots, so the first paint is already logged in.
   2) Provides the window.Android shim the app code expects.
   ============================================================ */
window.LUMMA_WEB = true;
window.LUMMA_WEB_URL = location.origin + location.pathname;

(function () {
  /* ---------- 1. session coming back from Google ---------- */
  var h = location.hash || '';
  if (h && h.indexOf('access_token=') > -1) {
    try {
      var p = new URLSearchParams(h.replace(/^#/, ''));
      var at = p.get('access_token');
      var payload = {};
      try {
        var b64 = at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        payload = JSON.parse(decodeURIComponent(escape(atob(b64))));
      } catch (e) { payload = {}; }
      var sess = {
        access_token: at,
        refresh_token: p.get('refresh_token') || null,
        expires_at: Math.floor(Date.now() / 1000) + parseInt(p.get('expires_in') || '3600', 10),
        user: payload && payload.sub
          ? { id: payload.sub, email: payload.email || '', user_metadata: payload.user_metadata || {} }
          : null
      };
      localStorage.setItem('lumma.session', JSON.stringify(sess));
    } catch (e) { /* fall through to the app's own login screen */ }
    history.replaceState(null, '', location.pathname + location.search);
  } else if (h && /error=/.test(h)) {
    try {
      var q = new URLSearchParams(h.replace(/^#/, ''));
      sessionStorage.setItem('lumma.oauth.error', q.get('error_description') || q.get('error') || 'فشل الدخول');
    } catch (e) {}
    history.replaceState(null, '', location.pathname + location.search);
  }

  /* ---------- 2. the bridge the app calls ---------- */
  window.Android = {
    /* Google sign-in through Supabase (the same Google client the app uses) */
    googleSignIn: function () {
      var redirect = location.origin + location.pathname;
      var url = SB.URL + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(redirect);
      location.href = url;
    },
    openUrl: function (url) {
      window.open(url, '_blank', 'noopener');
    },
    /* no APK to install in the browser */
    installUpdate: function () {
      location.reload();
    },
    /* no FCM on the web; the app skips push registration when this is missing */
    fcmToken: null
  };
})();
