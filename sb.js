/* ============================================================
   لمّة — Supabase client (REST + auth, no SDK)
   ============================================================ */
const SB = (function () {
  const URL = 'https://uryrlqohtbuxrcqqxffz.supabase.co';
  const KEY = 'sb_publishable_8FRoLEvPL0mwrEZKsuz5KQ_7w_vPHtf';
  const SKEY = 'lumma.session';

  let S = null;
  try { S = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { S = null; }

  function setSession(s) {
    S = s || null;
    try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {}
  }
  function session() { return S; }
  function userId() { return S && S.user ? S.user.id : null; }
  function email() { return S && S.user ? (S.user.email || '') : ''; }
  function nameFromSession() {
    if (!S || !S.user) return '';
    const m = S.user.user_metadata || {};
    return m.full_name || m.name || (m.email ? String(m.email).split('@')[0] : '');
  }
  function loggedIn() {
    return !!(S && S.access_token && (!S.expires_at || Date.now() / 1000 < S.expires_at - 20));
  }

  let refreshing = null;
  async function refreshSession() {
    if (!S || !S.refresh_token) return false;
    if (!refreshing) {
      refreshing = (async () => {
        try {
          const r = await fetch(URL + '/auth/v1/token?grant_type=refresh_token', {
            method: 'POST',
            headers: { apikey: KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: S.refresh_token }),
          });
          const txt = await r.text();
          if (!r.ok) return false;
          const j = JSON.parse(txt);
          if (!j.access_token) return false;
          setSession({
            access_token: j.access_token,
            refresh_token: j.refresh_token || S.refresh_token,
            expires_at: Math.floor(Date.now() / 1000) + parseInt(j.expires_in || '3600', 10),
            user: j.user || (S && S.user) || null,
          });
          return true;
        } catch (e) { return false; }
        finally { refreshing = null; }
      })();
    }
    return refreshing;
  }

  async function req(path, opt) {
    opt = opt || {};
    const doFetch = () => {
      const h = Object.assign({ apikey: KEY, 'Content-Type': 'application/json' }, opt.headers || {});
      if (opt.auth === false) h['Authorization'] = 'Bearer ' + KEY;
      else if (S && S.access_token) h['Authorization'] = 'Bearer ' + S.access_token;
      else h['Authorization'] = 'Bearer ' + KEY;
      return fetch(URL + path, {
        method: opt.method || 'GET',
        headers: h,
        body: opt.body != null ? JSON.stringify(opt.body) : undefined,
      });
    };
    let r = await doFetch();
    if (r.status === 401 && opt.auth !== false && S && S.refresh_token) {
      if (await refreshSession()) r = await doFetch();
    }
    const txt = await r.text();
    if (!r.ok) throw new Error(txt || ('HTTP ' + r.status));
    return txt ? JSON.parse(txt) : null;
  }

  /* ---------- auth ---------- */
  /* الدخول بالرقم: الرقم بيتحول لإيميل داخلي ثابت، والمستخدم بيشوف رقمه بس. */
  const INTERNAL_DOMAIN = 'lumma.app';
  function phoneToEmail(phone) {
    return String(phone || '').replace(/[\s-]/g, '') + '@' + INTERNAL_DOMAIN;
  }
  async function phoneSignIn(phone, password) {
    const r = await fetch(URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: phoneToEmail(phone), password: password })
    });
    const txt = await r.text();
    let j = {};
    try { j = JSON.parse(txt); } catch (e) {}
    if (!r.ok || !j.access_token) {
      throw new Error(j.error_description || j.msg || j.error || ('HTTP ' + r.status));
    }
    setSession({
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + parseInt(j.expires_in || '3600', 10),
      user: j.user || null
    });
    return S;
  }
  /* التسجيل بيمر على edge function لأن تأكيد الإيميل مقفول على المشروع. */
  async function phoneSignUp(payload) {
    const r = await fetch(URL + '/functions/v1/phone-auth', {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    });
    const txt = await r.text();
    let j = {};
    try { j = JSON.parse(txt); } catch (e) {}
    if (!r.ok || j.error) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  }
  async function signInWithIdToken(idToken) {
    const r = await fetch(URL + '/auth/v1/token?grant_type=id_token', {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: 'google', id_token: idToken })
    });
    const txt = await r.text();
    if (!r.ok) throw new Error(txt || ('HTTP ' + r.status));
    const j = JSON.parse(txt);
    setSession({
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + parseInt(j.expires_in || '3600', 10),
      user: j.user || null
    });
    return S;
  }

  function handleCallback(hash) {
    // "#access_token=...&refresh_token=...&expires_in=3600&token_type=bearer"
    const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    const at = p.get('access_token');
    if (!at) return false;
    setSession({
      access_token: at,
      refresh_token: p.get('refresh_token'),
      expires_at: Math.floor(Date.now() / 1000) + parseInt(p.get('expires_in') || '3600', 10),
      user: null,
    });
    return true;
  }
  async function loadUser() {
    if (!loggedIn()) return null;
    const u = await req('/auth/v1/user');
    S.user = u;
    setSession(S);
    return u;
  }
  /* خروج: نلغي refresh token الجهاز ده على السيرفر (local) — مش بنمسحه من المتصفح بس */
  function signOut() {
    const t = S && S.access_token;
    setSession(null);
    if (!t) return Promise.resolve();
    return fetch(URL + '/auth/v1/logout?scope=local', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: '{}',
    }).catch(() => {});
  }

  /* ---------- profile ---------- */
  async function ensureProfile(gov, displayName) {
    const id = userId();
    if (!id) return null;
    const nm = displayName || nameFromSession() || 'عضو لمّة';
    const rows = await req('/rest/v1/profiles?select=id,name,gov,city,avatar,cover,verified&id=eq.' + encodeURIComponent(id));
    if (rows && rows.length) return rows[0];
    const ins = await req('/rest/v1/profiles', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: [{ id: id, name: nm, gov: gov || null }],
    });
    return ins && ins[0] ? ins[0] : { id: id, name: nm, gov: gov || null };
  }
  async function updateProfile(patch) {
    const id = userId();
    if (!id) return null;
    const r = await req('/rest/v1/profiles?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH', headers: { Prefer: 'return=representation' }, body: patch,
    });
    return r && r[0] ? r[0] : null;
  }
  async function getProfile() {
    const id = userId();
    if (!id) return null;
    const r = await req('/rest/v1/profiles?select=id,name,gov,city,avatar,cover,verified&id=eq.' + encodeURIComponent(id));
    return r && r[0] ? r[0] : null;
  }

  /* ---------- feed ---------- */
  async function feedPage(limit, offset) {
    const q = '/rest/v1/posts?select=*,reactions(user_id,label),comments(id,name,body,created_at,user_id)' +
      '&order=created_at.desc&limit=' + (limit || 20) + '&offset=' + (offset || 0);
    return req(q);
  }
  async function searchAds(text) {
    const q = '/rest/v1/ads?select=*&order=created_at.desc&limit=60' +
      (text ? '&title=ilike.*' + encodeURIComponent(text) + '*' : '');
    return req(q);
  }
  async function deleteAd(id) {
    return req('/rest/v1/ads?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  /* بيمشي على مجلد المستخدم في الـbucket بكل مستوياته ويمسح كل الملفات */
  async function deleteMyUploads() {
    const uid = userId();
    if (!uid) return 0;
    const files = [];
    async function walk(prefix, depth) {
      let rows = [];
      try {
        rows = await req('/storage/v1/object/list/lumma', {
          method: 'POST', body: { prefix: prefix, limit: 1000 },
        }) || [];
      } catch (e) { rows = []; }
      for (const o of rows) {
        if (!o || !o.name) continue;
        const full = prefix + '/' + o.name;
        const isFile = o.id || (o.metadata && Object.keys(o.metadata).length) || /\.(jpg|jpeg|png|webp|gif|mp4|mov|webm|mp3|m4a|aac|wav|ogg)$/i.test(o.name);
        if (isFile) files.push(full);
        else if (depth > 0) await walk(full, depth - 1);
      }
    }
    await walk(uid, 3);
    let done = 0;
    for (let i = 0; i < files.length; i += 100) {
      const chunk = files.slice(i, i + 100);
      try {
        await req('/storage/v1/object/lumma', { method: 'DELETE', body: { prefixes: chunk } });
        done += chunk.length;
      } catch (e) {}
    }
    return done;
  }
  async function feed(limit) {
    const q = '/rest/v1/posts?select=*,reactions(user_id,label),comments(id,name,body,created_at,user_id)' +
      '&order=created_at.desc&limit=' + (limit || 40);
    return req(q);
  }
  async function createPost(p) {
    const r = await req('/rest/v1/posts', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [p],
    });
    return r && r[0];
  }
  async function reportPost(postId) {
    const uid = userId();
    if (!uid) throw new Error('auth');
    return req('/rest/v1/reports', {
      method: 'POST', headers: { Prefer: 'return=minimal' },
      body: [{ post_id: postId, reporter_id: uid, reason: 'reported_from_app' }],
    });
  }

  async function deletePost(id) {
    return req('/rest/v1/posts?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  async function setReaction(postId, label) {
    const uid = userId();
    if (!uid) throw new Error('auth');
    await req('/rest/v1/reactions?post_id=eq.' + encodeURIComponent(postId) + '&user_id=eq.' + encodeURIComponent(uid), { method: 'DELETE' });
    if (!label) return;
    await req('/rest/v1/reactions', {
      method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
      body: [{ post_id: postId, user_id: uid, label: label }],
    });
  }
  async function addComment(postId, body) {
    const uid = userId();
    if (!uid) throw new Error('auth');
    return req('/rest/v1/comments', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: [{ post_id: postId, user_id: uid, body: body }],
    });
  }

  /* ---------- market ---------- */
  async function ads() {
    return req('/rest/v1/ads?select=*&order=created_at.desc&limit=60');
  }
  async function createAd(a) {
    const r = await req('/rest/v1/ads', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [a],
    });
    return r && r[0];
  }

  /* ---------- craftsmen ---------- */
  async function craftsmen() {
    return req('/rest/v1/craftsmen?select=*&order=created_at.asc');
  }
  async function createCraftsman(c) {
    const r = await req('/rest/v1/craftsmen', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [c],
    });
    return r && r[0];
  }

  /* ---------- storage (post / ad images) ----------
     Images used to be stored as base64 inside the row. They now go to the
     public "lumma" bucket and the row keeps only the URL. */
  async function uploadVideo(dataUrl, folder) {
    if (!dataUrl || String(dataUrl).indexOf('data:') !== 0) return null;
    const m = /^data:(video\/[a-z0-9.+-]+);base64,(.*)$/i.exec(String(dataUrl));
    if (!m) return null;
    const mime = m[1];
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const ext = /mp4/i.test(mime) ? 'mp4' : (/quicktime/i.test(mime) ? 'mov' : 'mp4');
    const path = userId() + '/' + (folder || 'posts') + '/' + Date.now() + '.' + ext;
    const r = await fetch(URL + '/storage/v1/object/lumma/' + path, {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (S && S.access_token ? S.access_token : KEY),
        'Content-Type': mime,
      },
      body: bytes,
    });
    if (!r.ok) throw new Error('upload ' + r.status);
    return URL + '/storage/v1/object/public/lumma/' + path;
  }

  async function uploadImage(dataUrl, folder, opts) {
    if (!dataUrl || String(dataUrl).indexOf('data:') !== 0) return null;
    const m = /^data:(image\/[a-z0-9.+-]+);base64,(.*)$/i.exec(String(dataUrl));
    if (!m) return null;
    const mime = m[1];
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const ext = /png/i.test(mime) ? 'png' : 'jpg';
    const path = userId() + '/' + (folder || 'posts') + '/' + Date.now() + '.' + ext;
    const r = await fetch(URL + '/storage/v1/object/lumma/' + path, {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (S && S.access_token ? S.access_token : KEY),
        'Content-Type': mime,
      },
      body: bytes,
    });
    if (!r.ok) throw new Error(await r.text());
    /* صورة لبوست مش عام: بنسجّل المسار بس، واللينك الموقّت بيتولد وقت العرض */
    if (opts && opts.private) return 'sb://' + path;
    return URL + '/storage/v1/object/public/lumma/' + path;
  }
  /* توقيع رابط لأي bucket (posts_private للحالات) */
  async function signObject(bucket, path, expires) {
    const r = await fetch(URL + '/storage/v1/object/sign/' + bucket + '/' + path, {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (S && S.access_token ? S.access_token : KEY),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expiresIn: expires || 3600 }),
    });
    if (!r.ok) throw new Error('sign ' + r.status + ' ' + (await r.text()));
    const d = await r.json();
    const su = String((d && d.signedURL) || '');
    if (!su) throw new Error('no signed url');
    return URL + '/storage/v1' + (su.charAt(0) === '/' ? su : '/' + su);
  }

  /* رفع ملف على الـbucket الخاص: <uid>/f/<folder>/<file> — بيرجّع pv:<path> */
  async function uploadPrivate(dataUrl, folder, isVideo) {
    const uid = userId();
    if (!uid) throw new Error('not signed in');
    const m = /^data:([a-z0-9.+\/-]+);base64,(.*)$/i.exec(String(dataUrl || ''));
    if (!m) throw new Error('bad data url');
    const mime = m[1];
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const ext = /mp4/i.test(mime) ? 'mp4' : /quicktime/i.test(mime) ? 'mov'
      : /webm/i.test(mime) ? 'webm' : /png/i.test(mime) ? 'png'
      : /webp/i.test(mime) ? 'webp' : 'jpg';
    const path = uid + '/f/' + (folder || 'stories') + '/' + Date.now() + '-' +
      Math.random().toString(36).slice(2, 7) + '.' + ext;
    const r = await fetch(URL + '/storage/v1/object/posts_private/' + path, {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (S && S.access_token ? S.access_token : KEY),
        'Content-Type': mime,
      },
      body: bytes,
    });
    if (!r.ok) throw new Error('upload ' + r.status + ' ' + (await r.text()));
    return 'pv:' + path;
  }

  async function signedUrl(path, expires) {
    const r = await fetch(URL + '/storage/v1/object/sign/lumma/' + path, {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (S && S.access_token ? S.access_token : KEY),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expiresIn: expires || 3600 }),
    });
    if (!r.ok) throw new Error(await r.text());
    const d = await r.json();
    const su = String((d && d.signedURL) || '');
    if (!su) throw new Error('no signed url');
    return URL + '/storage/v1' + (su.charAt(0) === '/' ? su : '/' + su);
  }

  /* ---------- friends ---------- */
  /* ---------- الحجب ---------- */
  async function myBlocks() {
    const uid = userId();
    if (!uid) return [];
    try { return (await req('/rest/v1/blocks?select=blocked&blocker=eq.' + uid)) || []; }
    catch (e) { return []; }
  }
  async function blockUser(id) {
    const uid = userId();
    if (!uid || !id) throw new Error('auth');
    return req('/rest/v1/blocks', {
      method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: [{ blocker: uid, blocked: id }],
    });
  }
  async function unblockUser(id) {
    const uid = userId();
    if (!uid || !id) return;
    return req('/rest/v1/blocks?blocker=eq.' + uid + '&blocked=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }

  /* ---------- الإدارة ---------- */
  async function isAdmin() {
    try {
      const r = await req('/rest/v1/rpc/is_admin', { method: 'POST', body: {} });
      return r === true || r === 'true' || r === 1;
    } catch (e) { return false; }
  }
  async function adminReports() {
    return req('/rest/v1/reports?select=*&order=created_at.desc&limit=50');
  }
  async function adminDeleteReport(id) {
    return req('/rest/v1/reports?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  async function adminDeletePost(id) {
    return req('/rest/v1/posts?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  async function resetPass(phone, dry) {
    const h = { apikey: KEY, 'Content-Type': 'application/json' };
    h.Authorization = 'Bearer ' + ((S && S.access_token) || KEY);
    const r = await fetch(URL + '/functions/v1/reset-pass', {
      method: 'POST', headers: h,
      body: JSON.stringify({ phone: phone, dry: !!dry }),
    });
    let d = null;
    try { d = await r.json(); } catch (e) { d = null; }
    return { ok: r.ok, status: r.status, data: d };
  }
  async function friendCount() {
    const uid = userId();
    if (!uid) return 0;
    const r = await fetch(URL + '/rest/v1/friendships?select=id&status=eq.accepted&or=(requester.eq.' + uid + ',addressee.eq.' + uid + ')', {
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + ((S && S.access_token) || KEY),
        Prefer: 'count=exact',
        Range: '0-0',
      },
    });
    const cr = r.headers.get('content-range') || '';
    const n = parseInt(String(cr).split('/')[1], 10);
    return isNaN(n) ? 0 : n;
  }
  async function friendships() {
    const uid = userId();
    return req('/rest/v1/friendships?select=*&or=(requester.eq.' + uid + ',addressee.eq.' + uid + ')');
  }
  async function requestFriend(toId) {
    const uid = userId();
    return req('/rest/v1/friendships', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: [{ requester: uid, addressee: toId, status: 'pending' }],
    });
  }
  async function answerFriend(id, accept) {
    return req('/rest/v1/friendships?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH', headers: { Prefer: 'return=minimal' },
      body: { status: accept ? 'accepted' : 'rejected' },
    });
  }
  async function removeFriend(id) {
    return req('/rest/v1/friendships?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }
  async function profilesByIds(ids) {
    if (!ids || !ids.length) return [];
    return req('/rest/v1/profiles?select=id,name,gov,city,avatar,cover&id=in.(' + ids.join(',') + ')');
  }
  async function searchPeople(text) {
    const uid = userId();
    const rows = await req('/rest/v1/rpc/find_person', { method: 'POST', body: { q: text || '' } });
    return (rows || []).filter(r => r.id !== uid);
  }
  /* Members to suggest when the friend list is empty. Best effort: RLS may
     expose only a subset, so the caller renders whatever comes back. */
  async function suggestPeople(limit) {
    const uid = userId();
    try {
      const rows = await req('/rest/v1/profiles?select=id,name,gov,city,avatar&limit=' + (limit || 8));
      return (rows || []).filter(r => r.id !== uid).slice(0, limit || 8);
    } catch (e) { return []; }
  }
  async function pushTo(to, body, link) {
    if (!to || !S || !S.access_token) return;
    try {
      await fetch(URL + '/functions/v1/push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: KEY,
          Authorization: 'Bearer ' + S.access_token,
        },
        body: JSON.stringify({ to: to, body: body || '', link: link || '' }),
      });
    } catch (e) { /* الإشعار مش حرج */ }
  }

  /* ---------- messages ---------- */
  async function inbox() {
    const uid = userId();
    if (!uid) return [];
    return req('/rest/v1/messages?select=id,from_id,to_id,body,created_at,read_at&or=(from_id.eq.'
      + uid + ',to_id.eq.' + uid + ')&order=created_at.desc&limit=200');
  }
  async function messagesWith(otherId) {
    const uid = userId();
    return req('/rest/v1/messages?select=*&or=(and(from_id.eq.' + uid + ',to_id.eq.' + otherId +
      '),and(from_id.eq.' + otherId + ',to_id.eq.' + uid + '))&order=created_at.asc&limit=200');
  }
  async function sendMessage(toId, body, img) {
    const uid = userId();
    return req('/rest/v1/messages', {
      method: 'POST', headers: { Prefer: 'return=representation' },
      body: [{ from_id: uid, to_id: toId, body: body || '', img: img || null }],
    });
  }
  async function markMessagesRead(fromId) {
    const uid = userId();
    return req('/rest/v1/messages?from_id=eq.' + fromId + '&to_id=eq.' + uid + '&read_at=is.null', {
      method: 'PATCH', headers: { Prefer: 'return=minimal' },
      body: { read_at: new Date().toISOString() },
    });
  }

  async function userPosts(id) {
    return req('/rest/v1/posts?select=*,reactions(user_id,label),comments(id,name,body,created_at,user_id)&author=eq.' +
      encodeURIComponent(id) + '&order=created_at.desc&limit=30');
  }
  async function unreadMessages() {
    const uid = userId();
    if (!uid) return [];
    return req('/rest/v1/messages?select=*&to_id=eq.' + uid + '&read_at=is.null&order=created_at.desc&limit=30');
  }

  /* ---------- stories ---------- */
  async function liveStories() {
    return req('/rest/v1/stories?select=*&order=created_at.desc&limit=60');
  }
  async function addStory(obj) {
    return req('/rest/v1/stories', { method: 'POST', headers: { Prefer: 'return=representation' }, body: [obj] });
  }
  async function deleteStory(id) {
    return req('/rest/v1/stories?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
  }

  /* ---------- push tokens ---------- */
  async function registerDevice(token) {
    const uid = userId();
    if (!uid || !token) return false;
    await req('/rest/v1/device_tokens', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates' },
      body: [{ user_id: uid, token: token, platform: 'android', updated_at: new Date().toISOString() }],
    });
    return true;
  }

  /* ---------- account ---------- */
  async function deleteAccount() {
    /* الملفات الأول — بعد حذف الحساب مش هيبقى فيه توكن يسمح بالمسح */
    let removed = 0;
    try { removed = await deleteMyUploads(); } catch (e) {}
    const r = await req('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {} });
    return { removed: removed, result: r };
  }

  /* ---------- بث مباشر ---------- */
  async function lives() {
    return req('/rest/v1/lives?select=*&status=eq.live&order=started_at.desc&limit=12');
  }
  async function liveRow(id) {
    const r = await req('/rest/v1/lives?select=*&id=eq.' + encodeURIComponent(id) + '&limit=1');
    return (r && r[0]) || null;
  }
  async function startLive(row) {
    const r = await req('/rest/v1/lives', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [row],
    });
    return (r && r[0]) || null;
  }
  async function endLive(id) {
    return req('/rest/v1/lives?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH', headers: { Prefer: 'return=minimal' },
      body: { status: 'ended', ended_at: new Date().toISOString() },
    });
  }
  async function liveMsgs(liveId) {
    return req('/rest/v1/live_msgs?select=*&live_id=eq.' + encodeURIComponent(liveId) + '&order=created_at.asc&limit=200');
  }
  async function addLiveMsg(m) {
    return req('/rest/v1/live_msgs', {
      method: 'POST', headers: { Prefer: 'return=minimal' }, body: [m],
    });
  }
  async function agoraToken(channel, uid, role) {
    return req('/functions/v1/agora-token', {
      method: 'POST', body: { channel: channel, uid: uid, role: role },
    });
  }


  /* ---------- groups & pages ---------- */
  async function groupsList() {
    return req('/rest/v1/groups?select=*&order=created_at.desc&limit=100');
  }
  async function groupMembersAll() {
    return req('/rest/v1/group_members?select=group_id,user_id,role&limit=1000');
  }
  async function createGroup(row) {
    const r = await req('/rest/v1/groups', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [row],
    });
    return r && r[0];
  }
  async function joinGroup(groupId, userId, role) {
    return req('/rest/v1/group_members', {
      method: 'POST', headers: { Prefer: 'return=minimal' },
      body: [{ group_id: groupId, user_id: userId, role: role || 'member' }],
    });
  }
  async function leaveGroup(groupId, userId) {
    return req('/rest/v1/group_members?group_id=eq.' + encodeURIComponent(groupId) +
      '&user_id=eq.' + encodeURIComponent(userId), { method: 'DELETE' });
  }
  async function groupPostsList(groupId) {
    return req('/rest/v1/group_posts?select=*&group_id=eq.' + encodeURIComponent(groupId) +
      '&order=created_at.desc&limit=50');
  }
  async function addGroupPost(row) {
    const r = await req('/rest/v1/group_posts', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [row],
    });
    return r && r[0];
  }
  async function pagesList() {
    return req('/rest/v1/pages?select=*&order=created_at.desc&limit=100');
  }
  async function pageFollowsAll() {
    return req('/rest/v1/page_followers?select=page_id,user_id&limit=1000');
  }
  async function createPage(row) {
    const r = await req('/rest/v1/pages', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [row],
    });
    return r && r[0];
  }
  async function followPage(pageId, userId) {
    return req('/rest/v1/page_followers', {
      method: 'POST', headers: { Prefer: 'return=minimal' },
      body: [{ page_id: pageId, user_id: userId }],
    });
  }
  async function unfollowPage(pageId, userId) {
    return req('/rest/v1/page_followers?page_id=eq.' + encodeURIComponent(pageId) +
      '&user_id=eq.' + encodeURIComponent(userId), { method: 'DELETE' });
  }
  async function pagePostsList(pageId) {
    return req('/rest/v1/page_posts?select=*&page_id=eq.' + encodeURIComponent(pageId) +
      '&order=created_at.desc&limit=50');
  }
  async function addPagePost(row) {
    const r = await req('/rest/v1/page_posts', {
      method: 'POST', headers: { Prefer: 'return=representation' }, body: [row],
    });
    return r && r[0];
  }

  return {
    URL: URL, KEY: KEY,
    session: session, userId: userId, email: email, loggedIn: loggedIn,
    handleCallback: handleCallback, loadUser: loadUser,
    signOut: signOut,
    ensureProfile: ensureProfile, updateProfile: updateProfile, getProfile: getProfile,
    signInWithIdToken: signInWithIdToken, phoneSignIn: phoneSignIn, phoneSignUp: phoneSignUp,
    refreshSession: refreshSession,
    saveProfile: updateProfile,
    feed: feed, feedPage: feedPage, createPost: createPost, deletePost: deletePost, reportPost: reportPost,
    searchAds: searchAds, deleteAd: deleteAd, deleteMyUploads: deleteMyUploads,
    setReaction: setReaction, addComment: addComment,
    ads: ads, createAd: createAd, craftsmen: craftsmen,
    createCraftsman: createCraftsman, deleteMyUploads: deleteMyUploads,
    signObject: signObject, uploadPrivate: uploadPrivate, uploadImage: uploadImage, signedUrl: signedUrl, uploadVideo: uploadVideo, deleteAccount: deleteAccount,
    registerDevice: registerDevice,
    friendCount: friendCount, myBlocks: myBlocks, blockUser: blockUser, unblockUser: unblockUser, isAdmin: isAdmin, adminReports: adminReports,
    adminDeleteReport: adminDeleteReport, adminDeletePost: adminDeletePost, resetPass: resetPass,
    friendships: friendships, requestFriend: requestFriend, answerFriend: answerFriend,
    removeFriend: removeFriend, profilesByIds: profilesByIds, searchPeople: searchPeople, suggestPeople,
    messagesWith: messagesWith, inbox: inbox, sendMessage: sendMessage, markMessagesRead: markMessagesRead,
    userPosts: userPosts, unreadMessages: unreadMessages, pushTo: pushTo,
    liveStories: liveStories, addStory: addStory, deleteStory: deleteStory,
    nameFromSession: nameFromSession,
    lives: lives, liveRow: liveRow, startLive: startLive, endLive: endLive,
    liveMsgs: liveMsgs, addLiveMsg: addLiveMsg, agoraToken: agoraToken,
    groupsList: groupsList, groupMembersAll: groupMembersAll, createGroup: createGroup,
    joinGroup: joinGroup, leaveGroup: leaveGroup, groupPostsList: groupPostsList, addGroupPost: addGroupPost,
    pagesList: pagesList, pageFollowsAll: pageFollowsAll, createPage: createPage,
    followPage: followPage, unfollowPage: unfollowPage, pagePostsList: pagePostsList, addPagePost: addPagePost,
  };
})();
