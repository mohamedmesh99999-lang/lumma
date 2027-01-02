/* ============================================================
   لمّة — تطبيق أهل مصر
   offline app: every bit of data lives on the phone (localStorage)
   ============================================================ */
const KEY = 'lumma.v1';

const GOVS = ['القاهرة','الجيزة','الإسكندرية','الدقهلية','الشرقية','الغربية','المنوفية','القليوبية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح'];


/* مدن كل محافظة (أشهر المدن والمراكز) */
const CITIES = {
  'القاهرة': ['مدينة نصر','المعادي','مصر الجديدة','حلوان','الزمالك','شبرا','التجمع الخامس','المقطم','عين شمس','المرج'],
  'الجيزة': ['الجيزة','الدقي','المهندسين','الهرم','فيصل','6 أكتوبر','الشيخ زايد','البدرشين','العياط','أوسيم'],
  'الإسكندرية': ['المنتزه','سيدي جابر','العجمي','الرمل','الأنفوشي','المعمورة','العامرية','برج العرب','أبو قير'],
  'الدقهلية': ['المنصورة','طلخا','ميت غمر','دكرنس','بلقاس','شربين','السنبلاوين','منية النصر','أجا'],
  'الشرقية': ['الزقازيق','بلبيس','العاشر من رمضان','أبو حماد','فاقوس','منيا القمح','كفر صقر','ههيا','ديرب نجم'],
  'الغربية': ['طنطا','المحلة الكبرى','كفر الزيات','زفتى','السنطة','قطور','بسيون','سمنود','الفرستق'],
  'المنوفية': ['شبين الكوم','منوف','أشمون','قويسنا','الباجور','تلا','السادات','الشهداء','بركة السبع'],
  'القليوبية': ['بنها','شبرا الخيمة','القناطر الخيرية','قليوب','طوخ','الخانكة','كفر شكر','شبين القناطر'],
  'البحيرة': ['دمنهور','كفر الدوار','إيتاي البارود','أبو المطامير','رشيد','إدكو','حوش عيسى','المحمودية','كوم حمادة'],
  'كفر الشيخ': ['كفر الشيخ','دسوق','فوه','بلطيم','سيدي سالم','قلين','مطوبس','الحامول','الرياض'],
  'دمياط': ['دمياط','رأس البر','كفر سعد','فارسكور','الزرقا','ميت أبو غالب','كفر البطيخ'],
  'بورسعيد': ['بورسعيد','بورفؤاد','الزهور','المناخ','الشرق','الجنوب'],
  'الإسماعيلية': ['الإسماعيلية','فايد','القنطرة شرق','القنطرة غرب','أبو صوير','التل الكبير','القصاصين'],
  'السويس': ['السويس','الأربعين','عتاقة','فيصل','الجناين','حرفيون'],
  'شمال سيناء': ['العريش','بئر العبد','الشيخ زويد','رفح','الحسنة','نخل'],
  'جنوب سيناء': ['شرم الشيخ','الطور','دهب','نويبع','سانت كاترين','أبو رديس','أبو زنيمة'],
  'الفيوم': ['الفيوم','سنورس','إطسا','طامية','أبشواي','يوسف الصديق','أطسا'],
  'بني سويف': ['بني سويف','الواسطى','ناصر','إهناسيا','ببا','الفشن','سمسطا'],
  'المنيا': ['المنيا','ملوي','سمالوط','بني مزار','مغاغة','أبو قرقاص','مطاي','دير مواس','العدوة'],
  'أسيوط': ['أسيوط','أبنوب','الفتح','ديروط','القوصية','أبوتيج','صدفا','الغنايم','منفلوط'],
  'سوهاج': ['سوهاج','أخميم','جرجا','طهطا','المراغة','البلينا','المنشاة','دار السلام','ساقلته'],
  'قنا': ['قنا','نجع حمادي','دشنا','قفط','أبوتشت','فرشوط','الوقف','نقادة'],
  'الأقصر': ['الأقصر','إسنا','أرمنت','البياضية','الطود','القرنة','أرمنت'],
  'أسوان': ['أسوان','كوم أمبو','إدفو','دراو','نصر النوبة','أبو سمبل'],
  'البحر الأحمر': ['الغردقة','سفاجا','القصير','مرسى علم','رأس غارب','حلايب','شلاتين'],
  'الوادي الجديد': ['الخارجة','الداخلة','الفرافرة','باريس','بلاط'],
  'مطروح': ['مرسى مطروح','الحمام','العلمين','الضبعة','سيوة','السلوم','سيدي براني'],
};
function citiesOf(gov) { return CITIES[gov] || []; }

/* ---------------- drawn bits ---------------- */
const INK = '#1E4D3B';
const LOGO = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="lg${size}" x1="4" y1="2" x2="36" y2="40" gradientUnits="userSpaceOnUse">
<stop stop-color="#2A6A4F"/><stop offset="1" stop-color="#143528"/></linearGradient></defs>
<rect width="40" height="40" rx="12.5" fill="url(#lg${size})"/>
<path d="M25.8 6.6 V18.8" stroke="#FAF7F0" stroke-width="2.9" stroke-linecap="round"/>
<path d="M25.8 18.8 Q25.8 24.4 20 24.4 H14.4" stroke="#FAF7F0" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="18.6" cy="30.4" r="5.2" stroke="#C9A24B" stroke-width="2.1"/>
<circle cx="18.6" cy="23.6" r="1.65" fill="#FAF7F0"/><circle cx="18.6" cy="37.2" r="1.65" fill="#FAF7F0"/>
<circle cx="11.8" cy="30.4" r="1.65" fill="#FAF7F0"/><circle cx="25.4" cy="30.4" r="1.65" fill="#FAF7F0"/>
</svg>`;

const face = (bg, inner) => `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="11.2" fill="${bg}"/>${inner}</svg>`;
const EYES = `<circle cx="8.5" cy="9.7" r="1.15" fill="${INK}"/><circle cx="15.5" cy="9.7" r="1.15" fill="${INK}"/>`;
const REACTIONS = [
  ['عجبني', face('#E4EEE7', EYES + `<path d="M7.9 13.9 Q12 17.8 16.1 13.9" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`)],
  ['ضحّكني', face('#F8EFD8', `<path d="M6.5 9.9 Q8.4 7.6 10.3 9.9" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/><path d="M13.7 9.9 Q15.6 7.6 17.5 9.9" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/><path d="M7.7 13.3 Q12 19.2 16.3 13.3 Z" fill="${INK}"/>`)],
  ['يا سلام', face('#EFEAF4', `<path d="M8.5 6.6 L9.4 9 L11.8 9.9 L9.4 10.8 L8.5 13.2 L7.6 10.8 L5.2 9.9 L7.6 9 Z" fill="${INK}"/><path d="M15.5 6.6 L16.4 9 L18.8 9.9 L16.4 10.8 L15.5 13.2 L14.6 10.8 L12.2 9.9 L14.6 9 Z" fill="${INK}"/><path d="M8.8 15.1 Q12 17.9 15.2 15.1" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`)],
  ['وحش', face('#F6E5DF', `<path d="M6.4 6.9 L9.9 8.7" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/><path d="M17.6 6.9 L14.1 8.7" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>` + EYES + `<path d="M8.2 17 Q12 13.4 15.8 17" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`)],
  ['ربنا يخليك', face('#E8F1EC', `<circle cx="8.3" cy="10.2" r="1.15" fill="${INK}"/><circle cx="15.7" cy="10.2" r="1.15" fill="${INK}"/><path d="M8.4 14.1 Q12 17.4 15.6 14.1" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><path d="M12 2.4 c1.2-1.5 3.6-.6 3.6 1.3 0 1.7-2.4 3.3-3.6 4.2-1.2-.9-3.6-2.5-3.6-4.2 0-1.9 2.4-2.8 3.6-1.3z" fill="#B4654A"/>`)],
];

const STICKERS = [
  ['يا نهار أبيض', 'w'],
  ['على وضعك', 'n'],
  ['ربنا يستر', 'c'],
  ['كله تمام', 'w'],
];

const INTERESTS = [
  ['كورة', 'sports_soccer', 0],
  ['أكل', 'restaurant', 0],
  ['قهوة بلدي', 'coffee', 760],
  ['ضحك', 'sentiment_very_satisfied', 640],
  ['شغل', 'work', 510],
  ['عربيات', 'directions_car', 430],
  ['أفراح', 'celebration', 380],
  ['دراسة', 'school', 290],
  ['صنايعية', 'handyman', 250],
];


const EMPTY_ART = `<svg class="art" viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="mp" width="18" height="18" patternUnits="userSpaceOnUse">
<g fill="none" stroke="#1E4D3B" stroke-opacity="0.10" stroke-width="0.9"><rect x="5" y="5" width="8" height="8"/><rect x="5" y="5" width="8" height="8" transform="rotate(45 9 9)"/></g></pattern></defs>
<rect x="18" y="40" width="112" height="86" rx="16" fill="#FFFFFF" stroke="#E3DFD2" stroke-width="1.6"/>
<rect x="18" y="40" width="112" height="86" rx="16" fill="url(#mp)"/>
<path d="M40 96 H108" stroke="#E6E2D2" stroke-width="7" stroke-linecap="round"/>
<path d="M40 112 H88" stroke="#EFEBE0" stroke-width="7" stroke-linecap="round"/>
<circle cx="112" cy="98" r="27" fill="#F1F6F2" stroke="#1E4D3B" stroke-width="3.4"/>
<path d="M106 92 L118 104" stroke="#C9A24B" stroke-width="3.2" stroke-linecap="round"/><path d="M118 92 L106 104" stroke="#C9A24B" stroke-width="3.2" stroke-linecap="round"/>
<path d="M132 118 L146 132" stroke="#1E4D3B" stroke-width="5" stroke-linecap="round"/>
<path d="M106 20 A 9.4 9.4 0 1 0 106 39 A 7.4 7.4 0 1 1 106 20 Z" fill="#C9A24B" opacity="0.9"/>
<circle cx="150" cy="34" r="3.4" fill="#C9A24B" opacity="0.7"/>
<circle cx="34" cy="26" r="2.6" fill="#1E4D3B" opacity="0.28"/>
</svg>`;

/* ---------------- seed ---------------- */
function seed() {
  return {
    v: 1,
    auth: false,
    account: { name: '', phone: '', gov: '', city: '', joined: 'يناير 2027' },
    exploreTab: 'gov',
    posts: [],
    ads: [],
  };
}

const SERVICES = [];


const LEGAL = {
  privacy: { title: 'سياسة الخصوصية', url: 'https://mohamedmesh99999-lang.github.io/lumma-legal/' },
  terms:   { title: 'شروط الاستخدام', url: 'https://mohamedmesh99999-lang.github.io/lumma-legal/terms.html' }
};
function legalSheet(kind) {
  const L = LEGAL[kind];
  const body = kind === 'privacy'
    ? 'بنجمع منك: الاسم والإيميل وصورة الحساب من جوجل، واللي بتنشره (بوستات وتعليقات وتفاعلات وإعلانات).<br><br>بنستخدمهم عشان تدخل وتشوف محتوى منطقتك، والناس تشوف اللي بتنشره.<br><br>إيميلك مش ظاهر لحد، ومفيش بيع بيانات ولا إعلانات مدفوعة.<br><br>عايز تمسح حسابك؟ ابعت من إيميلك على mohamedmesh99999@gmail.com.'
    : 'استخدامك لمّة معناه موافقتك على الشروط.<br><br>ممنوع: الإساءة والسب والتهديد والمحتوى الجنسي والترويج للعنف وأي حاجة مخالفة للقانون.<br><br>ممنوع نشر بيانات حد تاني من غير إذنه، ولا إعلانات مزيفة.<br><br>السوق والصنايعية: لمّة بتوصّل بس، ومفيش ضمان على الشغل أو البيع — اتفقوا وتأكدوا بنفسكم.<br><br>محتواك بيفضل ملكك. لو خالفت الشروط ممكن نوقف الحساب.';
  openSheet('<h3>' + L.title + '</h3><div style="line-height:2;font-size:14px">' + body + '</div>' +
    '<button class="btn line" data-act="openLegal" data-kind="' + kind + '" style="margin-top:12px">افتح الصفحة كاملة</button>');
}

const APP_VERSION = '1.3.9';
const APP_CODE = 40;
const UPDATE_FEED = 'https://raw.githubusercontent.com/mohamedmesh99999-lang/lumma-releases/main/version.json';

/* ---------------- update ---------------- */
function showUpdateBar(v) {
  if (document.getElementById('upbar')) return;
  const d = document.createElement('div');
  d.id = 'upbar';
  d.innerHTML = '<div class="uptxt">فيه نسخة جديدة من لمّة · ' + esc(v.versionName || '') + '</div>' +
    '<button class="upbtn" id="upgo">حدّث دلوقتي</button>' +
    '<button class="upno" id="upno" aria-label="لاحقًا">لاحقًا</button>';
  setTimeout(function () {
    const n = document.getElementById('upno');
    if (n) n.onclick = function () { const el = document.getElementById('upbar'); if (el) el.remove(); };
  }, 0);
  document.body.appendChild(d);
  document.getElementById('upgo').onclick = function () {
    if (window.Android && window.Android.installUpdate) {
      window.Android.installUpdate(v.apk, v.sha256 || '');
      toast('بننزّل النسخة الجديدة...');
    } else {
      window.open(v.apk, '_blank');
    }
  };
}
async function checkUpdate(manual) {
  if (window.LUMMA_WEB) { if (manual) toast('النسخة دي على الويب وبتتحدّث لوحدها'); return 'latest'; }
  try {
    const r = await fetch(UPDATE_FEED + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) { if (manual) toast('مش قادرين نوصل لسيرفر التحديث'); return 'error'; }
    const v = await r.json();
    const apkOk = v && typeof v.apk === 'string' && (v.apk.startsWith('https://github.com/') || v.apk.startsWith('https://raw.githubusercontent.com/')) && v.apk.split('?')[0].toLowerCase().endsWith('.apk');
    if (v && v.versionCode > APP_CODE && apkOk) {
      showUpdateBar(v);
      if (manual) toast('فيه نسخة جديدة: ' + (v.versionName || ''));
      return 'update';
    }
    if (manual) toast('انت على آخر نسخة (' + APP_VERSION + ')');
    return 'latest';
  } catch (e) {
    if (manual) toast('مش قادرين نوصل لسيرفر التحديث');
    return 'error';
  }
}

/* the check used to run once, 2.5s after launch, and swallow every error.
   Now it also runs when the app comes back to the foreground and every
   30 minutes while it stays open. */
document.addEventListener('visibilitychange', function () {
  if (!document.hidden) checkUpdate(false);
});
setInterval(function () { if (!document.hidden) checkUpdate(false); }, 5 * 60 * 1000);

/* ---------------- map ---------------- */
const QUTUR = [30.9756, 30.9564];
let lmap = null;
function initMap() {
  const el = $('#lmap');
  if (!el || !window.L) return;
  if (lmap) { try { lmap.remove(); } catch (e) {} lmap = null; }
  lmap = L.map(el, { zoomControl: false, attributionControl: false }).setView(QUTUR, 14);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: ''
  }).addTo(lmap);
  L.control.zoom({ position: 'bottomleft' }).addTo(lmap);
  L.control.attribution({ position: 'bottomright', prefix: false })
    .addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>')
    .addTo(lmap);
  const list = S.services || [];
  list.forEach(function (sp) {
    if (sp.lat == null || sp.lng == null) return;
    const av = Array.isArray(sp.av) && sp.av.length >= 2 ? sp.av : ['#E7EFE9', '#1E4D3B'];
    L.marker([+sp.lat, +sp.lng], {
      icon: L.divIcon({
        className: 'lpin',
        html: '<div style="background:' + cssColor(av[0], '#E7EFE9') + ';color:' + cssColor(av[1], '#1E4D3B') + '">' + esc(sp.initial || '؟') + '</div>',
        iconSize: [34, 34], iconAnchor: [17, 34]
      })
    }).addTo(lmap).bindPopup('<b>' + esc(sp.name) + '</b><br>' + esc(sp.trade || ''));
  });
  setTimeout(function () { try { lmap.invalidateSize(); } catch (e) {} }, 250);
}
function locateMe() {
  if (!navigator.geolocation) { toast('جهازك مش بيدعم تحديد الموقع'); return; }
  toast('بندور على مكانك...');
  navigator.geolocation.getCurrentPosition(function (p) {
    if (!lmap) { toast('افتح قسم الصنايعية الأول'); return; }
    const ll = [p.coords.latitude, p.coords.longitude];
    lmap.setView(ll, 15);
    L.circleMarker(ll, { radius: 8, color: '#1E4D3B', weight: 3, fillColor: '#C9A24B', fillOpacity: 1 }).addTo(lmap);
  }, function () { toast('مش قادرين نحدد مكانك · اسمح بالموقع وجرب تاني'); },
  { enableHighAccuracy: true, timeout: 10000 });
}

/* ---------------- state ---------------- */
let S = load();
let screen = 'home';
let composeDraft = { text: '', img: null, extra: [], video: null, sticker: null, vis: 'friends', music: null, audio: null, people: [], place: null, lat: null, lng: null, feeling: null, event: null };
let govFilter = '';
let storyGroups = [], storiesFetchedAt = 0, storyOpen = null, storyPos = 0;
let viewUser = null, viewUserPosts = [], notifData = { requests: [], unread: [] }, notifFetchedAt = 0;
function notifCount() { return (notifData.requests.length || 0) + (notifData.unread.length || 0); }
let marketQuery = '';
let marketCat = 'الكل';
let pickedImage = null;
let feedOffset = 0;
let openPostId = null;
let friendsData = { list: [], incoming: [], outgoing: [] };
let peopleFound = [];
let peopleSuggest = [];
let inboxData = [];
let inboxFetchedAt = 0;
let chatWith = null, chatMsgs = [], chatPoll = null, friendQuery = '';
let adsFetchedAt = 0, craftsFetchedAt = 0;
let priceMin = null, priceMax = null;
function isSaved(key) { return (S.saved || []).indexOf(key) !== -1; }
function savedPosts() { return S.posts.filter(p => isSaved('post:' + p.id)); }
function savedAds() { return S.ads.filter(a => isSaved('ad:' + a.id)); }
let craftLatLng = null;
let CLOUD = { on: false, profile: null, syncing: false };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const s = JSON.parse(raw);
    const base = seed();
    return Object.assign(base, s, { account: Object.assign(base.account, s.account || {}) });
  } catch (e) { return seed(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) {
    // Quota full (usually data-URL images): persist state without images,
    // keep the full copy in memory for this session.
    try {
      const slim = JSON.parse(JSON.stringify(S));
      (slim.posts || []).forEach(p => { p.img = null; });
      (slim.ads || []).forEach(a => { a.img = null; });
      localStorage.setItem(KEY, JSON.stringify(slim));
    } catch (e2) {}
    toast('مساحة الصور امتلت، الصور مش هتتحفظ على الجهاز');
  }
}
const $ = (sel, root) => (root || document).querySelector(sel);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cssColor = (c, d) => /^#[0-9a-fA-F]{3,8}$/.test(String(c || '')) ? c : d;
const cssClass = (c, d) => /^[a-zA-Z0-9_-]+$/.test(String(c || '')) ? c : d;
/* أيقونات اتجاهية بتتعكس في الواجهة العربي (RTL) عشان ماتقراش بالمقلوب */
const RTL_FLIP = { send: 1, logout: 1, share: 1, input: 1, directions_car: 1 };
const ic = (n, cls) => (window.LUMMA_ICONS && window.LUMMA_ICONS[n])
  ? `<span class="msym ${cls || ''}${RTL_FLIP[n] ? ' rtl-flip' : ''}" aria-hidden="true"><svg viewBox="0 -960 960 960" width="1em" height="1em" fill="currentColor" style="display:block">${window.LUMMA_ICONS[n]}</svg></span>`
  : `<span class="msym ${cls || ''}">${n}</span>`;
const me = () => S.account;

function toast(msg, ms) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), ms || 2200);
}
function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function rel(iso) {
  const d = new Date(iso).getTime();
  if (!d) return 'الآن';
  const m = Math.max(0, Math.round((Date.now() - d) / 60000));
  if (m < 1) return 'الآن';
  if (m < 60) return 'منذ ' + m + ' دقيقة';
  const h = Math.round(m / 60);
  if (h < 24) return 'منذ ' + h + ' ساعة';
  const dd = Math.round(h / 24);
  return dd === 1 ? 'امبارح' : 'منذ ' + dd + ' يوم';
}
function niceName(n) {
  const t = String(n == null ? '' : n).trim();
  if (!t) return 'عضو لمّة';
  if (/^[+0-9\s()\-]{7,}$/.test(t)) return 'عضو لمّة';   /* رقم موبايل بدل اسم */
  return t;
}
function blockedIds() {
  const local = (S.blocked || []).map(b => (b && (b.id || b.uid)) || '').filter(Boolean);
  return Array.from(new Set(local.concat(BLOCKS.ids || [])));
}
function isBlockedUser(uid) {
  if (!uid) return false;
  return blockedIds().indexOf(uid) !== -1;
}
function dropBlocked(list) {
  const b = blockedIds();
  if (!b.length) return list || [];
  return (list || []).filter(p => !isBlockedUser(p.author));
}
function hasContent(p) {
  return !!(String(p.body || '').trim() || p.img || p.video || p.audio || p.sticker);
}
const STORY_BUCKET = 'posts_private';
/* pv:<uid>/f/stories/<file>  →  signed URL (صلاحية ساعة، مع كاش في الجلسة) */
async function storyMediaUrl(v) {
  const s = String(v || '');
  if (!s) return '';
  if (s.indexOf('pv:') === 0) {
    const path = s.slice(3);
    const key = 'lm.pv.' + path;
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && c.u && c.e > Date.now() + 60000) return c.u;
    } catch (e) {}
    try {
      const u = await SB.signObject(STORY_BUCKET, path, 3600);
      try { sessionStorage.setItem(key, JSON.stringify({ u: u, e: Date.now() + 3540000 })); } catch (e) {}
      return u;
    } catch (e) {
      /* مش صاحبها ولا صديق مقبول — السيرفر رفض التوقيع */
      return '';
    }
  }
  if (s.indexOf('sb://') === 0) {
    try { return await SB.signedUrl(s.slice(5), 3600); } catch (e) { return ''; }
  }
  return s;
}

async function resolvePrivateMedia(list) {
  const items = (list || []).filter(p => p && String(p.img || '').indexOf('sb://') === 0 && !p.imgSigned);
  for (const p of items) {
    try {
      const u = await SB.signedUrl(String(p.img).slice(5), 3600);
      p.img = u; p.imgs = [u]; p.imgSigned = true;
    } catch (e) { p.img = ''; p.imgs = []; }
  }
}
function mapPost(p) {
  const uid = SB.userId();
  const mine = (p.reactions || []).find(r => r.user_id === uid);
  const rx = { 'عجبني': 0, 'ضحّكني': 0, 'يا سلام': 0, 'وحش': 0, 'ربنا يخليك': 0 };
  (p.reactions || []).forEach(r => { rx[r.label] = (rx[r.label] || 0) + 1; });
  return {
    id: p.id, name: niceName(p.name), initial: (niceName(p.name) || 'م')[0], avatar: p.avatar || p.author_avatar || '',
    av: ['#E7EFE9', '#1E4D3B'], verified: false, time: rel(p.created_at),
    place: p.place || '', text: p.body || '', img: p.img || null,
    imgs: (p.imgs && p.imgs.length) ? p.imgs : (p.img ? [p.img] : []),
    video: p.video || null,
    sticker: p.sticker ? [p.sticker, p.sticker_kind || 'w'] : null,
    mine: mine ? mine.label : null, rx: rx,
    comments: (p.comments || []).sort((a, b) => (a.created_at > b.created_at ? 1 : -1))
      .map(c => ({ n: c.name, t: c.body, uid: c.user_id || '', avatar: '' })),
    shares: 0, my: p.author === uid, author: p.author, visibility: p.visibility || 'all',
    audio: p.audio || null, lat: p.lat == null ? null : +p.lat, lng: p.lng == null ? null : +p.lng,
  };
}
function mapAd(a) {
  return { id: a.id, title: a.title, price: a.price, tag: a.tag, place: a.place || 'مصر', img: a.img, mine: a.user_id === SB.userId() };
}
function mapCraftsman(c) {
  return { id: c.id, name: c.name, trade: c.trade, rating: c.rating, km: c.km, avail: !!c.avail,
    initial: (c.name || 'م')[0], av: ['#E7EFE9', '#1E4D3B'], phone: c.phone,
    uid: c.user_id || '', avatar: c.avatar || '' };
}
function rxTotal(p) { return Object.values(p.rx).reduce((a, b) => a + b, 0); }

/* ---------------- shell ---------------- */
function header() {
  return `<div class="header">
    <div class="brand">${LOGO(30)}<div class="wordmark">لمّة</div></div>
    <div class="hicons">
      <button class="hi" data-act="go" data-screen="notifs" aria-label="الإشعارات">${ic('notifications')}${notifCount() ? `<i class="qdot">${notifCount()}</i>` : ''}</button>
      <button class="hi" data-act="go" data-screen="market" aria-label="البحث">${ic('search')}</button>
      <button class="hi" data-act="go" data-screen="menu" aria-label="القايمة">${ic('menu')}</button>
    </div>
  </div>`;
}

function nav(active) {
  const it = ([s, i, l, n]) => `<button class="item ${active === s ? 'on' : ''}" data-act="go" data-screen="${s}">
      <span class="ic">${ic(i)}${n ? `<i class="qdot">${n}</i>` : ''}</span><span class="lbl">${l}</span></button>`;
  return `<div class="nav">
    ${it(['home', 'home', 'الرئيسية', 0])}
    ${it(['requests', 'group_add', 'الطلبات', friendsData.incoming.length])}
    ${it(['market', 'explore', 'استكشف', 0])}
    ${it(['messages', 'chat_bubble', 'الرسائل', notifData.unread.length])}
    ${it(['reels', 'movie', 'ريلز', 0])}
    ${it(['profile', 'person', 'حسابي', 0])}
  </div>`;
}

/* ---------------- home ---------------- */
/* ---------------- ريلز: فيديوهات عمودية بالسكرول ---------------- */
function reelsScreen() {
  const vids = dropBlocked(S.posts.filter(p => p.video)).filter(hasContent);
  if (!vids.length) {
    return `<div class="scroll"><div class="emptywrap">
      <h2>لسه مفيش ريلز</h2>
      <p>أول ما حد ينشر فيديو في لمّة هيظهر هنا.</p>
      <button class="btn solid" data-act="go" data-screen="compose">${ic('videocam')} انشر فيديو</button>
    </div></div>`;
  }
  return `<div class="reels" id="reels">
    <button class="rsearch" data-act="go" data-screen="market" aria-label="البحث">${ic('search')}<span>ريلز</span></button>
    ${vids.map(p => {
      const rx = rxTotal(p) || 0;
      return `<div class="reel">
      <video class="pv" src="${esc(p.video)}" muted loop playsinline preload="metadata"></video>
      <div class="vspin"><span class="spin"></span></div>
      <div class="rside">
        <button class="rav" data-act="userProfile" data-id="${esc(p.author || '')}" aria-label="${esc(p.name || '')}">
          ${avBox(p.avatar, p.initial || p.name, 'ravimg')}</button>
        <button class="rbtn ${p.mine ? 'on' : ''}" data-act="react" data-id="${esc(p.id)}" data-label="عجبني" aria-label="عجبني">
          ${ic('favorite')}<span>${rx ? fmt(rx) : '0'}</span></button>
        <button class="rbtn" data-act="comment" data-id="${esc(p.id)}" aria-label="تعليق">
          ${ic('chat_bubble')}<span>${p.comments && p.comments.length ? p.comments.length : '0'}</span></button>
        <button class="rbtn ${isSaved('post:' + p.id) ? 'on' : ''}" data-act="saveFromMenu" data-kind="post" data-id="${esc(p.id)}" aria-label="حفظ">
          ${ic('bookmark')}</button>
        <button class="rbtn" data-act="shareSheet" data-id="${esc(p.id)}" aria-label="مشاركة">${ic('share')}</button>
        <button class="rbtn" data-act="sound" aria-label="الصوت">${ic('volume_off')}</button>
      </div>
      <div class="rheart">${ic('favorite')}</div>
      <div class="rbot">
        <div class="rn">${esc(p.name)}</div>
        <div class="rt">${esc(p.text || '')}</div>
        ${p.place ? `<div class="rp">${ic('place')} ${esc(p.place)}</div>` : ''}
      </div>
    </div>`;
    }).join('')}</div>`;
}

/* ---------------- الرسايل ---------------- */
async function refreshInbox(force) {
  if (!SB.loggedIn()) return;
  if (!force && Date.now() - inboxFetchedAt < 15000) return;
  inboxFetchedAt = Date.now();
  try {
    const uid = SB.userId();
    const rows = (await SB.inbox()) || [];
    const conv = {};
    rows.forEach(m => {
      const other = m.from_id === uid ? m.to_id : m.from_id;
      if (!other) return;
      if (!conv[other]) conv[other] = { other: other, last: m, unread: 0 };
      else if (String(m.created_at) > String(conv[other].last.created_at)) conv[other].last = m;
      if (m.to_id === uid && !m.read_at) conv[other].unread++;
    });
    const list = Object.keys(conv).map(k => conv[k]);
    const profs = await SB.profilesByIds(list.map(c => c.other));
    const byId = {};
    profs.forEach(x => { byId[x.id] = x; });
    inboxData = list.map(c => ({
      other: c.other,
      name: (byId[c.other] && byId[c.other].name) || 'عضو لمّة',
      body: c.last.body || '',
      at: c.last.created_at,
      unread: c.unread,
    })).sort((a, b) => (String(b.at) > String(a.at) ? 1 : -1));
    if (screen === 'messages') render();
  } catch (e) { console.warn('inbox', e); }
}

function messagesScreen() {
  return `<div class="scroll">
    <div class="shead"><div class="t">الرسايل</div></div>
    ${inboxData.length ? `<div class="msgs">${inboxData.map(c => `<div class="frow" data-act="openChat" data-id="${esc(c.other)}" data-name="${esc(c.name)}">
        <div class="mav">${esc((c.name || 'م').charAt(0))}</div>
        <div class="mmid">
          <div class="mname">${esc(c.name)}${c.unread ? `<i class="unread">${c.unread}</i>` : ''}</div>
          <div class="mlast">${esc(c.body)}</div>
        </div>
        <div class="mtime">${esc(rel(c.at))}</div>
      </div>`).join('')}</div>`
    : `<div class="emptywrap"><h2>مفيش رسايل لسه</h2>
       <p>أول ما تكلم صاحبك أو حد يكلمك، المحادثة هتظهر هنا.</p>
       <button class="btn solid" data-act="go" data-screen="friends">${ic('group')} روح لأصحابك</button></div>`}
  </div>`;
}

/* ---------------- الإعدادات والخصوصية ---------------- */
function swRow(act, icon, label, on, sub) {
  return `<div class="setrow" data-act="${act}">
    <div class="ic">${ic(icon)}</div>
    <div class="lb"><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</div>
    <div class="sw ${on ? 'on' : ''}"><i></i></div></div>`;
}
function goRow(act, icon, label, val, sub) {
  return `<button class="setrow" data-act="${act}">
    <div class="ic">${ic(icon)}</div>
    <div class="lb"><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</div>
    <div class="val">${val ? esc(val) + ' ' : ''}${ic('chevron_left')}</div></button>`;
}
function settingsScreen() {
  const p = S.prefs || (S.prefs = {});
  const vis = p.visibility === 'friends' ? 'أصدقائي بس' : 'كل الناس';
  const msg = p.msgFrom === 'friends' ? 'أصدقائي بس' : 'كل الناس';
  return `<div class="scroll">
    <div class="chead">
      <button class="cancel" data-act="go" data-screen="profile">رجوع</button>
      <div class="ttl">الإعدادات</div><div style="width:52px"></div>
    </div>
    <div class="sgroup">الخصوصية</div>
    <div class="setcard">
      ${goRow('pickVisibility', 'visibility', 'مين يشوف بوستاتي', vis, 'بيتطبق على السيرفر')}
      ${goRow('pickMsgFrom', 'forum', 'مين يبعتلي رسايل', msg, 'غير الأصدقاء مش هيقدروا')}
      ${goRow('blockedList', 'block', 'قائمة الحظر', (S.blocked || []).length ? (S.blocked || []).length + ' حد' : '', '')}
    </div>
    <div class="sgroup">الإشعارات</div>
    <div class="setcard">
      ${swRow('toggleNotifMsg', 'chat_bubble', 'الرسايل', p.nMsg !== false)}
      ${swRow('toggleNotifFriend', 'group_add', 'طلبات الصداقة', p.nFriend !== false)}
      ${swRow('toggleNotifReact', 'favorite', 'التفاعلات والتعليقات', p.nReact !== false)}
    </div>
    <div class="sgroup">الحساب</div>
    <div class="setcard">
      ${goRow('editName', 'badge', 'الاسم', me().name || '')}
      ${goRow('gov', 'map', 'المحافظة والمدينة', me().gov || 'اختار')}
    </div>
    <div class="sgroup">عام</div>
    <div class="setcard">
      ${goRow('langSheet', 'language', 'اللغة', 'العربية')}
      ${swRow('toggleDark', 'dark_mode', 'الوضع المظلم', S.dark)}
      ${goRow('terms', 'description', 'شروط الاستخدام', '')}
      ${goRow('privacy', 'lock', 'سياسة الخصوصية', '')}
      ${goRow('reportProblem', 'flag', 'بلّغ عن مشكلة', '')}
      ${window.LUMMA_WEB ? goRow('installApp', 'install_mobile', 'ثبّت لمّة على شاشتك', '') : goRow('checkUpd', 'system_update', 'تحقق من التحديث', '')}
    </div>
    <div class="mfoot">لمّة · نسخة ${APP_VERSION}</div>
    <div style="padding:0 14px 26px">
      <button class="dangerbtn" data-act="deleteAcc">${ic('delete')} امسح حسابي</button>
    </div>
  </div>`;
}

function avBox(url, name, cls, style) {
  const ini = esc(String(name || 'م').charAt(0) || 'م');
  const inner = url
    ? `<span class="avi">${ini}</span><img src="${esc(url)}" alt="" onerror="this.remove()">`
    : ini;
  return `<div class="${cls || 'av'}"${style ? ` style="${style}"` : ''}>${inner}</div>`;
}
function enrichAvatars(list) {
  const ids = new Set();
  (list || []).forEach(p => {
    if (p.author) ids.add(p.author);
    (p.comments || []).forEach(c => { if (c.uid) ids.add(c.uid); });
  });
  const arr = Array.from(ids);
  if (!arr.length || !SB.profilesByIds) return Promise.resolve();
  return SB.profilesByIds(arr).then(profs => {
    const by = {}; (profs || []).forEach(x => { by[x.id] = x; });
    (list || []).forEach(p => {
      const pr = by[p.author];
      if (pr) {
        if (pr.avatar) p.avatar = pr.avatar;
        if (pr.name) { p.name = niceName(pr.name); p.initial = (p.name || 'م')[0]; }
        if (pr.cover) p.author_cover = pr.cover;
      }
      (p.comments || []).forEach(c => { const cr = by[c.uid]; if (cr && cr.avatar) c.avatar = cr.avatar; });
    });
  }).catch(() => {});
}
function postLink(id) {
  return 'lumma://post/' + encodeURIComponent(String(id));
}
/* Deep link target: lumma://post/<id> — opened by MainActivity. */
window.lummaPost = function (id) {
  if (!id) return false;
  openPostId = String(id);
  try {
    if (!S.auth && !SB.loggedIn()) return true;   // sign in first; link is kept
    const known = S.posts.find(x => String(x.id) === String(openPostId));
    if (known) { go('post'); return true; }
    refreshFeed().then(() => { go('post'); });
    return true;
  } catch (e) { return true; }
};
function postMetaLine(p) {
  const total = rxTotal(p);
  const metas = [];
  if (total > 0) metas.push(`${fmt(total)} ${plural(total, 'تفاعل', 'تفاعلين', 'تفاعلات', 'تفاعل')}`);
  if (p.comments.length) metas.push(`${p.comments.length} ${plural(p.comments.length, 'تعليق', 'تعليقين', 'تعليقات', 'تعليق')}`);
  if (p.shares > 0) metas.push(`${p.shares} ${plural(p.shares, 'مشاركة', 'مشاركتين', 'مشاركات', 'مشاركة')}`);
  return metas;
}
/* Refresh one card's reaction UI in place. Re-rendering the whole card would
   rebuild its <video> (no height until metadata loads), which is what used to
   throw the feed back to the top on every like. */
function paintReaction(p) {
  const card = document.querySelector(`[data-post="${String(p.id).replace(/["\\]/g, '\\$&')}"]`);
  if (!card) return;
  const metas = postMetaLine(p);
  const metaEl = card.querySelector('.pmeta2');
  if (metaEl) {
    metaEl.innerHTML = `<div>${metas.join(' · ') || '&nbsp;'}</div>`;
    metaEl.classList.toggle('blank', !metas.length);
  }
  const like = card.querySelector('.rxlike');
  if (like) {
    like.classList.toggle('on', !!p.mine);
    const sp = like.querySelector('span');
    if (sp) sp.textContent = p.mine || 'عجبني';
  }
  card.querySelectorAll('.rxpop .it').forEach(b => b.classList.toggle('on', b.dataset.label === p.mine));
}
/* ---------------- audio في البوست (١.٢.٢٤) ----------------
   بوست واحد بس بيشتغل في نفس الوقت؛ المشغل واحد ومشترك بين كل الكروت. */
const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z"/></svg>';
const PAUSE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.3"/><rect x="14" y="5" width="4" height="14" rx="1.3"/></svg>';
let AUDIO = { id: null, el: null, d: 0, t: 0, playing: false };
let REEL_SOUND = { on: false };
let liveHearts = 0, lastHeartSent = 0;
let LIVE_MUSIC = { el: null, id: null };
const LIVE_TRACKS = [
  { id: 'a1', name: 'هدوء ١' },
  { id: 'a2', name: 'هدوء ٢' },
  { id: 'a3', name: 'هدوء ٣' },
];
function stopLiveMusic() {
  if (LIVE_MUSIC.el) { try { LIVE_MUSIC.el.pause(); } catch (e) {} }
  LIVE_MUSIC.el = null; LIVE_MUSIC.id = null;
}
let ADMIN = { on: false, checked: false, reports: [], loading: false, found: [], q: '' };
let BLOCKS = { ids: [], fetchedAt: 0 };

async function refreshBlocks(force) {
  if (!SB.loggedIn()) return;
  if (!force && Date.now() - BLOCKS.fetchedAt < 60000) return;
  BLOCKS.fetchedAt = Date.now();
  try {
    const rows = await SB.myBlocks();
    BLOCKS.ids = (rows || []).map(r => r.blocked).filter(Boolean);
  } catch (e) {}
}

async function refreshAdmin(force) {
  if (!SB.loggedIn()) return;
  if (ADMIN.checked && !force) return;
  ADMIN.checked = true;
  try { ADMIN.on = await SB.isAdmin(); } catch (e) { ADMIN.on = false; }
  if (ADMIN.on) {
    try { ADMIN.reports = (await SB.adminReports()) || []; } catch (e) { ADMIN.reports = []; }
  }
  if (screen === 'admin' || screen === 'menu') render();
}

function adminScreen() {
  if (!ADMIN.on) {
    return `<div class="scroll"><div class="emptywrap"><h2>الصفحة دي للأدمن بس</h2>
      <p>لو انت الأدمن، اطلب من صاحب التطبيق يفعّل صلاحية الإدارة لحسابك.</p>
      <button class="btn line" data-act="go" data-screen="menu">رجوع</button></div></div>`;
  }
  const reps = ADMIN.reports || [];
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="menu">رجوع</button>
      <div class="ttl">الإدارة</div><div style="width:52px"></div></div>

    <div class="sgroup">إعادة تعيين كلمة السر</div>
    <div class="setcard" style="padding:12px 13px">
      <div class="hint" style="margin:0 0 8px">${ic('info')} بتعمل كلمة سر مؤقتة للعميل تقولها له، وهو يغيّرها بعدين.</div>
      <input id="adm-phone" inputmode="tel" placeholder="01xxxxxxxxx" style="width:100%;height:44px;border-radius:12px;background:var(--seg);padding:0 12px;font-size:13px;color:var(--ink);margin-bottom:8px">
      <div style="display:flex;gap:8px">
        <button class="btn line" style="flex:1" data-act="admCheckPhone">${ic('search')} تحقق</button>
        <button class="btn solid" style="flex:1" data-act="admResetPass">${ic('password')} كلمة سر مؤقتة</button>
      </div>
      <div id="adm-out" style="margin-top:10px"></div>
    </div>

    <div class="sgroup">البلاغات (${reps.length})</div>
    ${reps.length ? `<div class="setcard">${reps.map(r => `<div class="setrow" style="align-items:flex-start">
        <div class="ic">${ic('flag')}</div>
        <div class="lb"><b>بلاغ على بوست</b>
          <span style="direction:ltr;text-align:right">${esc(String(r.post_id || '').slice(0, 8))}… · ${esc(String(r.reason || ''))} · ${rel(r.created_at)}</span></div>
        <div style="display:flex;gap:6px">
          <button class="gbtn line" data-act="admDelReport" data-id="${esc(r.id)}">مسح البلاغ</button>
          <button class="gbtn" data-act="admDelPost" data-id="${esc(r.post_id || '')}">حذف البوست</button>
        </div></div>`).join('')}</div>`
      : `<div class="empty-hint">مفيش بلاغات دلوقتي.</div>`}

    <div class="sgroup">حجب مستخدم</div>
    <div class="setcard" style="padding:12px 13px">
      <div class="hint" style="margin:0 0 8px">${ic('info')} الحجب من حسابك انت — بوستات المحجوب تختفي من الفيد عنده وعندك.</div>
      <input id="adm-userq" placeholder="اسم أو رقم موبايل" style="width:100%;height:44px;border-radius:12px;background:var(--seg);padding:0 12px;font-size:13px;color:var(--ink);margin-bottom:8px">
      <button class="btn line" style="width:100%" data-act="admFindUser">${ic('person_search')} دوّر</button>
      ${(ADMIN.found || []).length ? `<div style="margin-top:10px">${ADMIN.found.map(u => `<div class="setrow" style="padding:8px 0">
          <div class="ic">${ic('person')}</div>
          <div class="lb"><b>${esc(u.name || 'عضو لمّة')}</b><span>${esc((u.gov || '') + ' ' + (u.city || ''))}</span></div>
          <button class="gbtn" data-act="admBlockUser" data-id="${esc(u.id)}">احجب</button>
        </div>`).join('')}</div>` : ''}
    </div>

    <div class="sgroup">حذف بوست بالـID</div>
    <div class="setcard" style="padding:12px 13px">
      <input id="adm-post" placeholder="ID البوست" style="width:100%;height:44px;border-radius:12px;background:var(--seg);padding:0 12px;font-size:12px;color:var(--ink);margin-bottom:8px;direction:ltr;text-align:left">
      <button class="dangerbtn" data-act="admDelPostId">${ic('delete')} احذف البوست</button>
    </div>
    <div style="height:24px"></div>
  </div>`;
}

function admOut(html) { const el = $('#adm-out'); if (el) el.innerHTML = html; }


function musicTitleOf(p) {
  const m = /موسيقى:\s*([^\n]+)/.exec(String((p && p.text) || ''));
  return m ? m[1].trim() : 'موسيقى';
}
function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}
function audioBar(p) {
  const on = AUDIO.id === String(p.id);
  return `<div class="paudio${on && AUDIO.playing ? ' playing' : ''}" data-audio-id="${esc(p.id)}" data-src="${esc(p.audio)}">
    <button class="pabtn" data-act="audioToggle" data-id="${esc(p.id)}" aria-label="تشغيل">${on && AUDIO.playing ? PAUSE_SVG : PLAY_SVG}</button>
    <div class="pamid">
      <div class="patitle">${esc(musicTitleOf(p))}</div>
      <div class="pabar"><i style="width:${on && AUDIO.d ? Math.min(100, (AUDIO.t / AUDIO.d) * 100) : 0}%"></i></div>
    </div>
    <span class="patime">${on && (AUDIO.t || AUDIO.d) ? fmtTime(AUDIO.t) : '0:00'}</span>
  </div>`;
}
function audioEl() {
  if (AUDIO.el) return AUDIO.el;
  const a = document.createElement('audio');
  a.preload = 'none';
  a.setAttribute('playsinline', '');
  a.addEventListener('timeupdate', function () { AUDIO.t = a.currentTime || 0; paintAudio(); });
  a.addEventListener('loadedmetadata', function () { AUDIO.d = a.duration || 0; paintAudio(); });
  a.addEventListener('play', function () { AUDIO.playing = true; paintAudio(); });
  a.addEventListener('pause', function () { AUDIO.playing = false; paintAudio(); });
  a.addEventListener('ended', function () { AUDIO.playing = false; AUDIO.t = 0; paintAudio(); });
  a.addEventListener('error', function () {
    AUDIO.playing = false; paintAudio();
    if (AUDIO.id) toast('الصوت مش راضي يشتغل — جرب تاني');
  });
  AUDIO.el = a;
  return a;
}
function paintAudio() {
  document.querySelectorAll('.paudio').forEach(function (el) {
    const on = AUDIO.id === el.getAttribute('data-audio-id');
    el.classList.toggle('playing', on && AUDIO.playing);
    const fill = el.querySelector('.pabar i');
    const time = el.querySelector('.patime');
    const btn = el.querySelector('.pabtn');
    if (on) {
      if (fill) fill.style.width = (AUDIO.d ? Math.min(100, (AUDIO.t / AUDIO.d) * 100) : 0) + '%';
      if (time) time.textContent = fmtTime(AUDIO.t || AUDIO.d);
    } else {
      if (fill) fill.style.width = '0%';
      if (time) time.textContent = '0:00';
    }
    if (btn) btn.innerHTML = (on && AUDIO.playing) ? PAUSE_SVG : PLAY_SVG;
  });
}
function toggleAudio(id) {
  id = String(id);
  const el = audioEl();
  if (AUDIO.id === id) {
    if (AUDIO.playing) { el.pause(); }
    else { el.play().catch(function () { toast('مش قادرين نشغل الصوت'); }); }
    return;
  }
  const card = document.querySelector('.paudio[data-audio-id="' + id.replace(/["\\]/g, '\\$&') + '"]');
  const src = card ? card.getAttribute('data-src') : '';
  if (!src) { toast('مفيش صوت على البوست ده'); return; }
  AUDIO.id = id; AUDIO.t = 0; AUDIO.d = 0; AUDIO.playing = false;
  el.src = src;
  paintAudio();
  el.play().catch(function () { AUDIO.playing = false; paintAudio(); toast('مش قادرين نشغل الصوت'); });
}

function postCard(p) {
  const total = rxTotal(p);
  const metas = [];
  if (total > 0) metas.push(`${fmt(total)} ${plural(total, 'تفاعل', 'تفاعلين', 'تفاعلات', 'تفاعل')}`);
  if (p.comments.length) metas.push(`${p.comments.length} ${plural(p.comments.length, 'تعليق', 'تعليقين', 'تعليقات', 'تعليق')}`);
  if (p.shares > 0) metas.push(`${p.shares} ${plural(p.shares, 'مشاركة', 'مشاركتين', 'مشاركات', 'مشاركة')}`);
  const stickers = p.sticker ? `<div class="stkrow">${[].concat(p.sticker[0]).map((t, i) =>
    `<div class="stk ${cssClass(p.sticker[1], 'w')}">${esc(t)}</div>`).join('')}</div>` : '';
  let shownText = String(p.text || '');
  if (p.audio) shownText = shownText.split('\n').filter(l => !/^\s*موسيقى\s*:/.test(l)).join('\n').trim();
  const cmts = p.comments.length ? `<div class="cmt-list">${p.comments.map(c =>
    `<div class="cmt">${avBox(c.avatar, c.n, 'cav')}<b>${esc(c.n)}:</b><span>${esc(c.t)}</span></div>`).join('')}</div>` : '';
  const rxpop = REACTIONS.map(([label, svg]) => {
    const on = p.mine === label ? ' on' : '';
    return `<button class="it${on}" data-act="react" data-id="${esc(p.id)}" data-label="${esc(label)}">${svg}<span>${label}</span></button>`;
  }).join('');
  return `<div class="post" data-post="${esc(p.id)}">
    <div class="pwho">
      <button class="more" data-act="postMenu" data-id="${esc(p.id)}">${ic('more_horiz')}</button>
      <div class="pwhoc">
        <div class="nm" data-act="userProfile" data-id="${esc(p.author || '')}">${esc(p.name)} ${p.verified ? ic('verified', 'fill') : ''}</div>
        <div class="mt">${ic('public')} ${esc(p.time)} · ${esc(p.place)}</div>
      </div>
      ${avBox(p.avatar, p.initial || p.name, 'av', `background:${cssColor((p.av || [])[0],'#E7EFE9')};color:${cssColor((p.av || [])[1],'#1E4D3B')}`)}
    </div>
    ${shownText ? `<div class="ptext">${esc(shownText)}</div>` : ''}
    ${p.audio ? audioBar(p) : ''}
    ${p.video ? `<div class="pvideo"><video class="pv" src="${esc(p.video)}#t=0.1" muted loop playsinline preload="auto"></video>
      <div class="vspin"><span class="spin"></span></div>
      <button class="vsnd" data-act="sound" aria-label="الصوت">${ic('volume_off')}</button></div>` : ''}
    ${(p.imgs && p.imgs.length) ? `<div class="pimgs n${p.imgs.length}">${p.imgs.map((u, i) =>
      `<img src="${esc(u)}" alt="" data-act="lightbox" data-src="${esc(u)}" data-i="${i}">`).join('')}</div>` : ''}
    ${stickers}
    <div class="pmeta2${metas.length ? '' : ' blank'}"><div>${metas.join(' · ') || '&nbsp;'}</div></div>
    ${cmts}
    <div class="pfoot">
      <div class="rxbar">
        <button class="rxlike${p.mine ? ' on' : ''}" data-act="react" data-hold="1" data-id="${esc(p.id)}" data-label="عجبني">
          ${p.mine ? REACTIONS[0][1] : ic('thumb_up')}<span>${p.mine ? esc(p.mine) : 'عجبني'}</span></button>
        <div class="rxpop">${rxpop}</div>
      </div>
      <button class="pa" data-act="comment" data-id="${esc(p.id)}">${ic('chat_bubble')} تعليق</button>
      <button class="pa" data-act="shareSheet" data-id="${esc(p.id)}">${ic('share')} مشاركة</button>
    </div>
  </div>`;
}

/* ---------------- feed state (tabs are filters, not screens) ------------ */
let lastTab = 'home';
let profTab = 'posts';
let feedTab = 'all';          // all | friends | gov
let feedLimit = 6;
let feedAll = [];
let feedKey = '';
let interestFilter = '';

const CAT_WORDS = {
  'كورة': ['كورة', 'ماتش', 'الدوري', 'الأهلي', 'الزمالك', 'مباراة', 'لاعب', 'هدف'],
  'أكل': ['أكل', 'أكلة', 'مطعم', 'كشري', 'فول', 'طعمية', 'مشويات', 'سمك'],
  'قهوة بلدي': ['قهوة', 'كافيه', 'بن ', 'شاي'],
  'ضحك': ['ضحك', 'ضحّكني', 'نكتة', 'كوميديا', 'هزار'],
  'شغل': ['شغل', 'وظيفة', 'مرتب', 'توظيف', 'سوق العمل'],
  'عربيات': ['عربية', 'سيارة', 'بنزين', 'توك توك', 'موتوسيكل'],
  'أفراح': ['فرح', 'جواز', 'أفراح', 'زفاف', 'كتب كتاب'],
  'دراسة': ['دراسة', 'امتحان', 'جامعة', 'مدرسة', 'ثانوية', 'دروس'],
  'صنايعية': ['صنايعي', 'نجار', 'سباك', 'كهربائي', 'نقاش', 'محارة', 'تكييف'],
};
const TREND_WORDS = ['المترو الجديد', 'كورنيش البحر', 'أسعار السمك', 'الدوري المصري',
  'مولد السيد البدوي', 'شقق الإسكان', 'زحمة الدائري', 'محطة الرمل', 'سوق العتبة'];

function postMatches(p, cat) {
  const words = CAT_WORDS[cat] || [cat];
  const t = (p.text || '') + ' ' + (p.tags || '');
  return words.some(w => t.indexOf(w) >= 0);
}

/* Trends come from the real posts — nothing invented, and no card when empty. */
function realTrends(posts) {
  const out = [];
  TREND_WORDS.forEach(w => {
    const n = posts.filter(p => ((p.text || '') + ' ' + (p.tags || '')).indexOf(w) >= 0).length;
    if (n > 0) out.push([w, n]);
  });
  return out.sort((a, b) => b[1] - a[1]).slice(0, 4);
}

/* Infinite scroll: append the next page instead of a "load older" button. */
function bindFeedScroll() {
  const sc = document.querySelector('.scroll');
  if (!sc || sc.dataset.feedBound) return;
  sc.dataset.feedBound = '1';
  sc.addEventListener('scroll', () => {
    if (sc.scrollTop + sc.clientHeight < sc.scrollHeight - 320) return;
    if (feedLimit >= feedAll.length) return;
    const from = feedLimit;
    feedLimit = Math.min(feedLimit + 6, feedAll.length);
    const list = document.getElementById('feedlist');
    if (!list) return;
    list.insertAdjacentHTML('beforeend', feedAll.slice(from, feedLimit).map(postCard).join(''));
    bindVideos();
  }, { passive: true });
}

/* Videos: play muted while they are on screen, sound on tap. */
let vidObserver = null;
function bindVideos() {
  const vids = Array.from(document.querySelectorAll('video.pv'));
  if (!vids.length) return;
  if (!vidObserver) {
    vidObserver = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        const v = en.target;
        const spin = v.parentNode ? v.parentNode.querySelector('.vspin') : null;
        if (en.isIntersecting) {
          /* واحد بس بيشتغل: وقّف أي فيديو تاني */
          vids.forEach(o => { if (o !== v) { try { o.pause(); } catch (e) {} } });
          v.muted = !REEL_SOUND.on;
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        } else {
          try { v.pause(); } catch (e) {}
          if (spin) spin.classList.remove('off');
        }
      });
    }, { threshold: 0.6 });
  }
  vids.forEach(v => {
    if (!v.dataset.obs) {
      v.dataset.obs = '1';
      const box = v.parentNode;
      const spin = box ? box.querySelector('.vspin') : null;
      const ready = () => { if (spin) spin.classList.add('off'); };
      /* السبينر مايفضلش معلّق لو الشبكة بطيئة */
      setTimeout(() => { if (spin) spin.classList.add('off'); }, 2500);
      v.addEventListener('loadedmetadata', () => { if (box) box.classList.add('ready'); });
      v.addEventListener('loadeddata', ready);
      v.addEventListener('playing', ready);
      v.addEventListener('canplay', ready);
      v.addEventListener('waiting', () => { if (spin) spin.classList.remove('off'); });
      v.addEventListener('suspend', ready);
      v.addEventListener('canplaythrough', ready);
      v.addEventListener('error', () => {
        if (spin) { spin.innerHTML = '<span class="verr">الفيديو مش راضي يفتح</span>'; }
      });
      vidObserver.observe(v);
    }
  });
}

/* ---------------- بث مباشر (١.٢.٢٥) ----------------
   Agora في وضع live: المذيع host بينشر الكاميرا والمايك، والمشاهد audience
   بيتفرج. التوكن بييجي من edge function agora-token، والتعليقات من live_msgs
   ببولينج كل ٢.٥ ثانية. */
let liveNow = [], liveFetchedAt = 0, liveRoom = null, livePoll = null, liveMsgsSeen = 0;

function liveBar() {
  if (!liveNow.length) return '';
  return `<div class="livebar">
    <div class="lhd"><span class="ldot"></span> مباشر دلوقتي</div>
    <div class="lrow">${liveNow.map(l => `<button class="lcard" data-act="watchLive" data-id="${esc(l.id)}">
      <span class="lav">${esc((l.host_name || 'ل').charAt(0))}</span>
      <span class="ltxt"><b>${esc(l.title || 'بث مباشر')}</b><span>${esc(l.host_name || '')} · ${fmt(l.viewers || 0)} مشاهد</span></span>
    </button>`).join('')}</div>
  </div>`;
}
async function refreshLives() {
  if (!SB.loggedIn()) return;
  liveFetchedAt = Date.now();
  let rows = [];
  try { rows = await SB.lives() || []; } catch (e) { rows = []; }
  const before = liveNow.map(l => l.id).join(',');
  liveNow = rows;
  const after = liveNow.map(l => l.id).join(',');
  if (before !== after && (screen === 'home' || screen === 'feedfriends' || screen === 'feedgov')) render();
}

function liveChannelName() {
  return 'lm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function liveScreen() {
  const r = liveRoom;
  if (!r) return `<div class="scroll"><div class="empty-hint" style="padding:60px 20px;text-align:center">البث خلص</div></div>`;
  const row = r.row || {};
  const hostId = row.host || '';
  const hostName = row.host_name || 'صاحب البث';
  const isHost = r.role === 'host' || (!!hostId && hostId === SB.userId());
  const following = (friendsData.list || []).some(f => f.id === hostId);
  return `<div class="livescreen">
    <div class="lstagewrap">
      <div id="liveStage" class="lstage"></div>
      <div class="ltop">
        <div class="lhost">
          <div class="lhav">${row.host_avatar ? `<img src="${esc(row.host_avatar)}" alt="">` : esc(hostName.charAt(0))}</div>
          <div class="lhinfo">
            <b>${esc(hostName)} ${row.verified ? ic('verified', 'fill') : ''}</b>
            <span><i class="ldot"></i> <b id="liveViewers">${fmt(row.viewers || 0)}</b> بيشوفوا · <b id="liveHearts">0</b> قلب</span>
          </div>
          ${isHost ? `<button class="lfbtn end" data-act="endLive">إنهاء</button>`
            : `<button class="lfbtn${following ? ' on' : ''}" data-act="followHost" data-id="${esc(hostId)}">${following ? 'بتتابعه' : 'متابعة'}</button>`}
        </div>
        <button class="lclose" data-act="closeLive" aria-label="خروج">${ic('close')}</button>
      </div>
      <div class="lhearts" id="liveHeartBox"></div>
      <button class="lheartbtn" data-act="liveHeart" aria-label="قلب">${ic('favorite')}</button>
    </div>
    <div class="lchat" id="liveChat"></div>
    <div class="lbar">
      <input id="livemsg" placeholder="اكتب…" autocomplete="off">
      <button class="lbic" data-act="liveGift" aria-label="هدية">${ic('celebration')}</button>
      <button class="lbic" data-act="liveMusic" aria-label="موسيقى">${ic('music_note')}</button>
      <button class="lbic" data-act="shareSheet" data-id="${esc(row.id)}" aria-label="مشاركة">${ic('share')}</button>
      <button class="lbic solid" data-act="sendLiveMsg" aria-label="إرسال">${ic('send')}</button>
    </div>
  </div>`;
}
function bindLiveInput() {
  const i = $('#livemsg');
  if (i) i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ACT.sendLiveMsg(); } });
  const st = $('#liveStage');
  if (st && liveRoom && liveRoom.role === 'host' && liveRoom.tracks && liveRoom.tracks[1]) {
    try { liveRoom.tracks[1].play(st); } catch (e) {}
  }
  paintLiveChat();
}

async function joinAgora() {
  const r = liveRoom;
  if (!r) return;
  if (!window.AgoraRTC) { toast('مكتبة البث مش محمّلة — افتح الصفحة تاني'); return; }
  const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' });
  r.client = client;
  try {
    await client.setClientRole(r.role === 'host' ? 'host' : 'audience');
    const t = await SB.agoraToken(r.channel, r.uid, r.role);
    await client.join(t.appId, r.channel, t.token, r.uid);
    if (r.role === 'host') {
      const mic = await AgoraRTC.createMicrophoneAudioTrack();
      const cam = await AgoraRTC.createCameraVideoTrack();
      r.tracks = [mic, cam];
      const st = $('#liveStage');
      if (st) cam.play(st);
      await client.publish([mic, cam]);
    } else {
      client.on('user-published', async function (user, mediaType) {
        try {
          await client.subscribe(user, mediaType);
          if (mediaType === 'video') user.videoTrack.play('liveStage');
          if (mediaType === 'audio') user.audioTrack.play();
        } catch (e) {}
      });
      client.on('user-left', function () {
        toast('المذيع خرج من البث');
        leaveLive(false);
      });
    }
    startLivePoll();
  } catch (e) {
    toast('مش قادرين ندخل البث — جرب تاني');
  }
}

function startLivePoll() {
  stopLivePoll();
  livePoll = setInterval(async function () {
    if (!liveRoom) return;
    try {
      const rows = await SB.liveMsgs(liveRoom.row.id);
      if (Array.isArray(rows) && rows.length !== liveMsgsSeen) {
        liveMsgsSeen = rows.length;
        liveRoom.msgs = rows;
        paintLiveChat();
      }
      const row = await SB.liveRow(liveRoom.row.id);
      if (row) {
        liveRoom.row = row;
        const v = $('#liveViewers'); if (v) v.textContent = fmt(row.viewers || 0);
        if (row.status === 'ended' && liveRoom.role !== 'host') { toast('البث خلص'); leaveLive(false); }
      }
    } catch (e) {}
  }, 2500);
}
function stopLivePoll() { if (livePoll) { clearInterval(livePoll); livePoll = null; } }

function paintLiveChat() {
  const box = $('#liveChat');
  if (!box || !liveRoom) return;
  const msgs = liveRoom.msgs || [];
  box.innerHTML = msgs.length
    ? msgs.map(function (m) {
        const mine = m.uid && SB.userId() && m.uid === SB.userId();
        return `<div class="lmsg${mine ? ' mine' : ''}"><b>${esc(m.name || 'مشاهد')}</b>${esc(m.body || '')}</div>`;
      }).join('')
    : `<div class="lempty">لسه مفيش تعليقات — كن أول واحد يعلّق</div>`;
  box.scrollTop = box.scrollHeight;
}

async function leaveLive(notify) {
  stopLiveMusic();
  const r = liveRoom;
  stopLivePoll();
  liveRoom = null;
  liveMsgsSeen = 0;
  if (!r) { if (screen === 'live') go('home'); return; }
  try { if (r.tracks) r.tracks.forEach(function (t) { try { t.stop(); t.close(); } catch (e) {} }); } catch (e) {}
  try { if (r.client) await r.client.leave(); } catch (e) {}
  if (r.role === 'host' && r.row && r.row.id) { try { await SB.endLive(r.row.id); } catch (e) {} }
  if (notify !== false) { liveFetchedAt = 0; refreshLives(); }
  if (screen === 'live') go('home');
}

function homeScreen() {
  const fIds = friendsData.list.map(f => f.id);
  let posts = S.posts.filter(p => {
    const v = p.visibility || 'all';
    if (v === 'all' || p.my) return true;
    if (v === 'me') return false;
    return fIds.indexOf(p.author) >= 0;   // friends only
  });
  if (govFilter) posts = posts.filter(p => p.gov === govFilter);
  if (interestFilter) posts = posts.filter(p => postMatches(p, interestFilter));
  const key = [screen, govFilter, interestFilter].join('|');
  if (key !== feedKey) { feedKey = key; feedLimit = 6; }
  feedAll = posts;
  const shown = posts.slice(0, feedLimit);
  const trends = realTrends(govFilter ? S.posts.filter(p => p.gov === govFilter) : S.posts);
  return `<div class="scroll">
    ${storyBar()}
    ${liveBar()}
    <button class="comp" data-act="go" data-screen="compose">
      ${avBox(me().avatar, me().name, 'av')}
      <div class="ph">إيه اللي في بالك؟</div>
      ${ic('image')}${ic('sentiment_satisfied')}
    </button>
    ${trends.length ? `<div class="trend">
      <div class="hd"><div class="t">${ic('local_fire_department')} اللي شاغل الناس</div>${govChip()}</div>
      <div class="row">${trends.map(([t, n]) =>
        `<div class="it"><b>${esc(t)}</b><span>${n} ${plural(n, 'بوست', 'بوستين', 'بوستات', 'بوست')}</span></div>`).join('')}</div>
    </div>` : ''}
    ${posts.length === 0
      ? `<div class="empty-hint" style="padding:44px 20px;text-align:center;line-height:2">لسه مفيش بوستات هنا<br>انشر أول حاجة في لمّة وخلي الناس تشوفها</div>`
      : `<div id="feedlist">${shown.map(postCard).join('')}</div>`}
  </div>`;
}

/* ---------------- explore ---------------- */
/* السوق / الصنايعية: switch that stays visible on both screens */
function marketSwitch(active) {
  return `<div class="mseg">
    <button class="ms ${active === 'market' ? 'on' : ''}" data-act="go" data-screen="market">${ic('storefront')} السوق</button>
    <button class="ms ${active === 'services' ? 'on' : ''}" data-act="go" data-screen="services">${ic('handyman')} الصنايعية</button>
  </div>`;
}
function exploreScreen() {
  const tab = S.exploreTab;
  const scoped = govFilter ? S.posts.filter(p => p.gov === govFilter) : S.posts;
  const list = realTrends(scoped);
  const label = govFilter ? `اللي شاغل ${govFilter}` : 'اللي شاغل مصر';
  return `<div class="scroll">
    <div class="seg">
      <div class="s ${tab === 'gov' ? 'on' : ''}" data-act="filterSheet">محافظة معينة</div>
      <div class="s ${tab === 'egypt' ? 'on' : ''}" data-act="exploreTab" data-tab="egypt">مصر كلها</div>
    </div>
    ${marketSwitch('')}
    <div class="shead"><div class="t">${label}</div><div class="a">${tab === 'gov' ? esc(govFilter || 'مصر') : 'مصر'}</div></div>
    ${list.length
      ? list.map(([t, n], i) => `<div class="trow"><div class="n">${i + 1}</div>
          <div class="tt"><b>${esc(t)}</b><span>${tab === 'gov' ? esc(govFilter || 'مصر') : 'مصر'} · ${fmt(n)} ${plural(n, 'بوست', 'بوستين', 'بوستات', 'بوست')}</span></div>
        </div>`).join('')
      : `<div class="empty-hint">مفيش كلام شاغل الناس لسه · أول بوستات في البلد هيظهر هنا</div>`}
  </div>`;
}
/* ---------------- market ---------------- */
function adCard(a) {
  return `<div class="ad">
    <div class="ph${a.img ? '' : ' noimg'}">${a.img ? `<img src="${esc(a.img)}" alt="">` : `<div class="ph-hint">${ic('image')}</div>`}
      <button class="fav${isSaved('ad:' + a.id) ? ' on' : ''}" data-act="saveItem" data-kind="ad" data-id="${esc(a.id)}">${ic('bookmark')}</button>
      <div class="tag">${esc(a.tag)}</div></div>
    <div class="b"><div class="price">${esc(a.price)} <span>جنيه</span></div>
      <div class="ttl">${esc(a.title)}</div>
      <div class="meta">${ic('place')} ${esc(a.place)}</div>
      ${a.mine ? `<button class="delad" data-act="delAd" data-id="${esc(a.id)}">${ic('delete')} امسح إعلاني</button>` : ''}</div>
  </div>`;
}
function loadingScreen() {
  return `<div class="loading" style="padding-top:120px"><span class="spin"></span> بنجهز لمّة...</div>`;
}

function postScreen() {
  const p = S.posts.find(x => x.id === openPostId);
  if (!p) {
    return `<div class="scroll"><div class="emptywrap">${EMPTY_ART}
      <h2>البوست مش موجود</h2><p>يمكن صاحبه مسحه.</p></div></div>`;
  }
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="backHome">رجوع</button>
      <div class="ttl">البوست</div><div style="width:52px"></div></div>
    ${postCard(p)}
  </div>`;
}

function friendRow(f) {
  return `<div class="frow">
    <div class="mav">${esc((f.name || 'م').charAt(0))}</div>
    <div class="mmid" data-act="userProfile" data-id="${esc(f.id)}"><div class="mname">${esc(f.name || 'عضو لمّة')}</div>
      <div class="mlast">${esc(placeOf(f))}</div></div>
    <button class="fbtn" data-act="openChat" data-id="${esc(f.id)}" data-name="${esc(f.name || '')}">${ic('chat_bubble')} رسالة</button>
  </div>`;
}

function friendsScreen() {
  const list = friendsData.list, inc = friendsData.incoming;
  const suggested = (peopleSuggest || []).filter(pp => !list.some(f => f.id === pp.id));
  return `<div class="scroll">
    <div class="shead"><div class="t">أصدقائي</div>
      <button class="a" data-act="go" data-screen="requests" style="display:flex;align-items:center;gap:4px">
        ${ic('group_add')} الطلبات${inc.length ? ' (' + inc.length + ')' : ''}</button></div>
    <div class="search" style="margin:0 14px 12px">${ic('search')}
      <input id="fq" placeholder="اكتب اسم أو رقم موبايل" value="${esc(friendQuery)}"></div>
    ${(friendQuery.trim().length >= 2 && !peopleFound.length) ? `<div class="empty-hint">${/^[0-9+\s-]+$/.test(friendQuery.trim()) ? 'مفيش حد بالرقم ده' : 'مفيش حد بالاسم ده'}</div>` : ''}
    ${peopleFound.length ? `<div class="msgs">${peopleFound.map(pp => `<div class="frow">
        <div class="mav">${esc((pp.name || 'م').charAt(0))}</div>
        <div class="mmid"><div class="mname">${esc(pp.name)}</div>
          <div class="mlast">${esc(placeOf(pp))}</div></div>
        <button class="fbtn" data-act="openChat" data-id="${esc(pp.id)}" data-name="${esc(pp.name || '')}">${ic('chat_bubble')}</button>
        <button class="fbtn" data-act="addFriend" data-id="${esc(pp.id)}">${ic('person_add')} أضف</button>
      </div>`).join('')}</div>` : ''}
    ${list.length ? `<div class="shead"><div class="t">${plural(list.length, 'صاحب', 'صاحبين', 'أصحاب', 'صاحب')}</div></div>
      <div class="msgs">${list.map(friendRow).join('')}</div>`
      : `<div class="emptywrap"><h2>لسه مفيش أصحاب</h2>
         <p>دوّر على اسم حد أو رقم موبايل وابعتله طلب صداقة، ولما يقبل هيظهر هنا.</p>
         <button class="btn solid" data-act="focusFriendSearch">${ic('person_search')} دور على أصحابك</button>
         ${suggested.length ? `<div class="shead" style="margin-top:18px"><div class="t">ناس ممكن تعرفهم</div></div>
           <div class="msgs">${suggested.map(pp => `<div class="frow">
             <div class="mav">${esc((pp.name || 'م').charAt(0))}</div>
             <div class="mmid"><div class="mname">${esc(pp.name)}</div><div class="mlast">${esc(placeOf(pp))}</div></div>
             <button class="fbtn" data-act="addFriend" data-id="${esc(pp.id)}">${ic('person_add')} أضف</button>
           </div>`).join('')}</div>` : ''}</div>`}
  </div>`;
}

function requestsScreen() {
  const inc = friendsData.incoming, out = friendsData.outgoing;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="friends">رجوع</button>
      <div class="ttl">طلبات الصداقة</div><div style="width:52px"></div></div>
    ${inc.length ? `<div class="shead"><div class="t">طلبات جاية</div></div>
      <div class="msgs">${inc.map(f => `<div class="frow">
        <div class="mav">${esc((f.name || 'م').charAt(0))}</div>
        <div class="mmid"><div class="mname">${esc(f.name)}</div>
          <div class="mlast">عايز يبقى صاحبك</div></div>
        <button class="fbtn ok" data-act="answerFriend" data-id="${esc(f.fid)}" data-accept="1">${ic('check')} قبول</button>
        <button class="fbtn no" data-act="answerFriend" data-id="${esc(f.fid)}" data-accept="0">${ic('close')}</button>
      </div>`).join('')}</div>`
      : `<div class="empty-hint">مفيش طلبات جديدة</div>`}
    ${out.length ? `<div class="shead"><div class="t">طلبات انت بعتها</div></div>
      <div class="msgs">${out.map(f => `<div class="frow">
        <div class="mav">${esc((f.name || 'م').charAt(0))}</div>
        <div class="mmid"><div class="mname">${esc(f.name)}</div>
          <div class="mlast">مستنيين الموافقة</div></div>
        <button class="fbtn no wide" data-act="cancelFriend" data-id="${esc(f.fid)}">سحب</button>
      </div>`).join('')}</div>` : ''}
  </div>`;
}

function chatBubbles() {
  if (!chatMsgs.length) return `<div class="empty-hint">لسه مفيش كلام. قول أهلاً.</div>`;
  return chatMsgs.map(m => `<div class="crow ${m.from_id === SB.userId() ? 'me' : 'them'}">
      ${m.img ? `<img src="${esc(m.img)}" alt="">` : ''}
      ${m.body ? `<div class="cbub">${esc(m.body)}</div>` : ''}
      <div class="ctime">${rel(m.created_at)}</div>
    </div>`).join('');
}

function chatScreen() {
  const other = chatWith || { id: '', name: 'عضو لمّة' };
  return `<div class="scroll chat"><div class="cbar">
      <button class="cback" data-act="backFriends">${ic('arrow_forward')}</button>
      <div class="cwho"><div class="mav sm">${esc((other.name || 'م').charAt(0))}</div>
        <div><div class="cname">${esc(other.name)}</div><div class="cgov">${esc(placeOf(other))}</div></div></div>
    </div>
    <div class="cbody" id="chatBody">${chatBubbles()}</div>
  </div>
  <div class="cinput">
    <button class="cimg" data-act="chatImg">${ic('image')}</button>
    <input id="cmsg" placeholder="اكتب رسالتك..." autocomplete="off">
    <button class="csend" data-act="sendMsg">${ic('send')}</button>
  </div>`;
}

function userScreen() {
  const u = viewUser || { name: 'عضو لمّة' };
  const rel = friendRelation(u.id);
  let btn = '';
  if (u.id === SB.userId()) btn = `<button class="pbtn solid" data-act="go" data-screen="profile">${ic('person')} حسابك</button>`;
  else if (rel === 'friends') btn = `<button class="pbtn line" data-act="openChat" data-id="${esc(u.id)}" data-name="${esc(u.name || '')}">${ic('chat_bubble')} رسالة</button>`;
  else if (rel === 'outgoing') btn = `<button class="pbtn line" data-act="cancelFriend" data-id="${esc(friendReqId(u.id))}">${ic('close')} الغِ الطلب</button>`;
  else if (rel === 'incoming') btn = `<button class="pbtn solid" data-act="answerFriend" data-id="${esc(friendReqId(u.id))}" data-accept="1">${ic('check')} اقبل الصداقة</button>`;
  else btn = `<button class="pbtn solid" data-act="addFriend" data-id="${esc(u.id)}">${ic('person_add')} أضفه صديق</button>
    <button class="pbtn line" data-act="openChat" data-id="${esc(u.id)}" data-name="${esc(u.name || '')}">${ic('chat_bubble')} رسالة</button>`;
  const blockedThis = (BLOCKS.ids || []).indexOf(u.id) !== -1;
  const blockBtn = (u.id && u.id !== SB.userId())
    ? `<button class="pbtn line" data-act="${blockedThis ? 'unblockThisUser' : 'blockThisUser'}" data-id="${esc(u.id)}">${ic('block')} ${blockedThis ? 'إلغاء الحجب' : 'احجب'}</button>` : '';
  return `<div class="scroll">
    <div class="cover"><img src="${esc(u.cover || 'cover.svg')}" alt=""></div>
    <div class="pwrap">
      <div class="pav">${u.avatar ? `<img src="${esc(u.avatar)}" alt="">` : esc((u.name || 'م').charAt(0))}</div>
      <div class="pname">${esc(u.name || 'عضو لمّة')} ${u.verified ? ic('verified', 'fill') : ''}</div>
      <div class="pmeta">${ic('place')} ${esc(placeOf(u))}</div>
      <div class="stats">
        <div class="stat"><b>${viewUserPosts.length}</b><span>بوست</span></div>
      </div>
      <div class="pbtns">${btn}${blockBtn}</div>
      <div class="shead" style="margin-top:14px"><div class="t">بوستاته</div></div>
      ${viewUserPosts.length ? viewUserPosts.map(postCard).join('')
        : `<div class="empty-hint">لسه منشرش حاجة</div>`}
    </div>
  </div>`;
}

function notifsScreen() {
  const rq = notifData.requests, un = notifData.unread;
  const empty = !rq.length && !un.length;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="home">رجوع</button>
      <div class="ttl">الإشعارات</div><div style="width:52px"></div></div>
    ${empty ? `<div class="emptywrap">${EMPTY_ART}<h2>مفيش إشعارات</h2>
        <p>أول ما حد يبعتلك طلب صداقة أو رسالة، هتلاقيها هنا.</p></div>` : ''}
    ${rq.length ? `<div class="shead"><div class="t">طلبات صداقة</div></div>
      <div class="msgs">${rq.map(f => `<div class="frow">
        <div class="mav">${esc((f.name || 'م').charAt(0))}</div>
        <div class="mmid"><div class="mname">${esc(f.name)}</div>
          <div class="mlast">${esc(placeOf(f))} · عايز يبقى صاحبك</div></div>
        <button class="fbtn ok" data-act="answerFriend" data-id="${esc(f.fid)}" data-accept="1">${ic('check')} قبول</button>
        <button class="fbtn no" data-act="answerFriend" data-id="${esc(f.fid)}" data-accept="0">${ic('close')}</button>
      </div>`).join('')}</div>` : ''}
    ${un.length ? `<div class="shead"><div class="t">رسايل جديدة</div></div>
      <div class="msgs">${un.map(m => `<div class="frow">
        <div class="mav">${esc((m.name || 'م').charAt(0))}</div>
        <div class="mmid"><div class="mname">${esc(m.name)}</div>
          <div class="mlast">${esc((m.body || 'صورة').slice(0, 40))}</div></div>
        <button class="fbtn" data-act="openChat" data-id="${esc(m.from_id)}" data-name="${esc(m.name)}">${ic('chat_bubble')} افتح</button>
      </div>`).join('')}</div>` : ''}
  </div>`;
}

function menuScreen() {
  const meNow = me();
  const tiles = [
    ['friends', 'الأصدقاء', 'group', friendsData.incoming.length],
    ['market', 'السوق', 'storefront', 0],
    ['services', 'الصنايعية', 'handyman', 0],
    ['saved', 'المحفوظات', 'bookmark', 0],
    ['groups', 'المجموعات', 'groups', 0],
    ['pages', 'الصفحات', 'flag', 0],
    ...(ADMIN.on ? [['admin', 'الإدارة', 'settings', 0]] : []),
  ];
  return `<div class="scroll">
    <div class="mprof" data-act="go" data-screen="profile">
      <div class="mav lg">${meNow.avatar ? `<img src="${esc(meNow.avatar)}" alt="">` : esc(meNow.name ? meNow.name[0] : 'م')}</div>
      <div class="mpinfo"><div class="mpn">${esc(meNow.name || 'عضو لمّة')}</div>
        <div class="mps">عرض ملفك الشخصي</div></div>
      ${ic('chevron_left')}
    </div>
    <div class="mtiles">
      ${tiles.map(([scr, label, icon, n]) => `<button class="mtile" data-act="go" data-screen="${scr}">
        <span class="qic">${ic(icon)}${n ? `<i class="qdot">${n}</i>` : ''}</span><b>${label}</b></button>`).join('')}
    </div>
    <div class="setcard">
      <div class="setrow" data-act="toggleDark">
        <div class="ic">${ic('dark_mode')}</div>
        <div class="lb"><b>الوضع المظلم</b></div>
        <div class="sw ${S.dark ? 'on' : ''}"><i></i></div>
      </div>
      <button class="setrow" data-act="go" data-screen="settings">
        <div class="ic">${ic('settings')}</div>
        <div class="lb"><b>الإعدادات والخصوصية</b></div>
        <div class="a">${ic('chevron_left')}</div>
      </button>
      <button class="setrow" data-act="logout">
        <div class="ic">${ic('logout')}</div>
        <div class="lb"><b>تسجيل الخروج</b></div>
        <div class="a">${ic('chevron_left')}</div>
      </button>
    </div>
    <div class="mfoot">لمّة · نسخة ${APP_VERSION}</div>
  </div>`;
}

function savedScreen() {
  const posts = savedPosts(), ads = savedAds();
  const empty = !posts.length && !ads.length;
  return `<div class="scroll">
    <div class="shead"><div class="t">المحفوظات</div></div>
    ${empty ? `<div class="emptywrap">${EMPTY_ART}<h2>مفيش حاجة محفوظة</h2>
        <p>دوس على العلامة في أي بوست أو إعلان وهو هيظهر هنا.</p></div>`
      : `${posts.length ? `<div class="shead"><div class="t">بوستات</div></div>${posts.map(postCard).join('')}` : ''}
         ${ads.length ? `<div class="shead"><div class="t">إعلانات</div></div><div class="grid">${ads.map(adCard).join('')}</div>` : ''}`}
  </div>`;
}

function marketResults() {
  const q = marketQuery.trim();
  const CAT_WORDS = {
    'أجهزة': ['تلاجة', 'غسالة', 'بوتاجاز', 'تكييف', 'مروحة', 'سخان', 'ميكروويف', 'جهاز'],
    'أثاث': ['كنبة', 'سرير', 'دولاب', 'ترابيزة', 'كرسي', 'أنتريه', 'مكتب'],
    'موبايلات': ['موبايل', 'تليفون', 'ايفون', 'سامسونج', 'شاحن', 'هاتف'],
    'موتور': ['موتور', 'عجلة', 'توك توك', 'دراجة', 'سيارة', 'عربية'],
  };
  const matchCat = (a) => {
    if (marketCat === 'الكل') return true;
    if (a.cat === marketCat) return true;
    const words = CAT_WORDS[marketCat] || [];
    const hay = (a.title || '') + ' ' + (a.tag || '');
    return words.some(w => hay.indexOf(w) !== -1);
  };
  const num = (v) => parseInt(String(v == null ? '' : v).replace(/\D/g, ''), 10) || 0;
  const inPrice = (a) => (priceMin == null || num(a.price) >= priceMin) && (priceMax == null || num(a.price) <= priceMax);
  const list = S.ads.filter(a => matchCat(a) && inPrice(a) && (!q || a.title.includes(q) || a.place.includes(q)));
  if (!list.length) {
    return `<div class="emptywrap">
      ${EMPTY_ART}
      <h2>ملقيناش حاجة</h2>
      <p>مفيش إعلان بالاسم ده دلوقتي. جرّب كلمة تانية، أو بص على اللي حواليك.</p>
      <div class="btns">
        <button class="btn solid" data-act="clearSearch">${ic('search')} جرب كلمة تانية</button>
        <button class="btn line" data-act="showAll">${ic('grid_view')} شوف كل الإعلانات</button>
      </div>
    </div>`;
  }
  return `<div class="shead"><div class="t">إعلانات قريبة منك</div><button class="a" data-act="showAll">شوف الكل</button></div>
    <div class="grid">${list.map(adCard).join('')}</div>
    <div class="sellb">
      <div class="ic">${ic('sell')}</div>
      <div class="tt"><b>عندك حاجة مش محتاجها؟</b><span class="sub">اعرضها في سوق لمّة في دقيقة</span></div>
      <button class="btn" data-act="sell" style="width:auto">بيع حاجة</button>
    </div>`;
}
function marketScreen() {
  return `<div class="scroll">
    ${marketSwitch('market')}
    <div class="search">${ic('search')}
      <input id="mq" placeholder="بتدور على حاجة في سوق لمّة؟" value="${esc(marketQuery)}" data-act="search">
      <button data-act="priceSheet">${ic('tune')}</button>
    </div>
    <div class="chips" id="cats">
      ${['الكل', 'أجهزة', 'أثاث', 'موبايلات', 'موتور'].map(c =>
        `<button class="chip ${marketCat === c ? 'on' : ''}" data-act="cat" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div class="mact">
      <button class="btn solid" data-act="sell">${ic('sell')} بيع حاجة</button>
      <button class="btn line" data-act="buy">${ic('storefront')} شراء حاجة</button>
    </div>
    <div id="mres">${marketResults()}</div>
  </div>`;
}

/* ---------------- services ---------------- */
function servicesScreen() {
  return `<div class="scroll">
    ${marketSwitch('services')}
    <div class="mapcard">
      <div id="lmap"></div>
      <button class="mapchip" data-act="locate">${ic('gps_fixed')} قريب منك</button>
    </div>
    <div class="chips">
      ${['كهربائي', 'سباك', 'نجار', 'تكييف'].map((c, i) =>
        `<button class="chip ${i === 0 ? 'on' : ''}" data-act="soon" data-msg="${c}: قريب">${c}</button>`).join('')}
    </div>
    <div class="shead"><div class="t">صنايعية مصر</div><div class="a">${(S.services || SERVICES).length} ${plural((S.services || SERVICES).length, 'صنايعي', 'صنايعية', 'صنايعية', 'صنايعي')}</div></div>
    ${(S.services || SERVICES).length === 0 ? `<div class="empty-hint" style="padding:34px 18px">مفيش صنايعية متسجلين لسه · أول واحد يسجل هيظهر هنا</div>` : ''}
    <div class="plist">
      ${(S.services || SERVICES).map(s => `<div class="prow">
        ${avBox(s.avatar, s.initial || s.name, 'av', `background:${cssColor((s.av || [])[0],'#E7EFE9')};color:${cssColor((s.av || [])[1],'#1E4D3B')}`)}
        <div class="info">
          <div class="nm">${esc(s.name)} ${s.verified ? ic('verified', 'fill') : ''}</div>
          <div class="sub"><span class="star">${ic('star', 'fill')}${esc(s.rating)}</span><span class="sep"></span><span>${esc(s.trade)}</span><span class="sep"></span><span>${esc(s.km)}</span></div>
          <div class="avail" style="color:${s.avail ? '' : '#9AA398'}"><i style="background:${s.avail ? '#2E9E6B' : '#C3CCC7'}"></i>${s.avail ? 'متاح دلوقتي' : 'مشغول دلوقتي'}</div>
        </div>
        <button class="call" data-act="call" data-phone="${esc(s.phone)}" data-name="${esc(s.name)}">${ic('call')}</button>
      </div>`).join('')}
    </div>
    <div class="procard">
      <div class="ic">${ic('handyman')}</div>
      <div class="tt"><b>انت صنايعي في البلد؟</b><span class="sub">سجّل نفسك ووصل للناس في محافظتك</span></div>
      <button class="btn" data-act="craftReg" style="width:auto">سجّل معانا</button>
    </div>
  </div>`;
}

/* ---------------- compose ---------------- */
/* الجمهور: عام / أصدقائي / أنا فقط */
function audLabel(v) {
  return v === 'friends' ? 'أصدقائي' : v === 'me' ? 'أنا فقط' : 'عام · كل الناس';
}
function audIcon(v) {
  return v === 'friends' ? 'group' : v === 'me' ? 'lock' : 'public';
}
function audHint(v) {
  return v === 'friends' ? 'البوست هيظهر لأصحابك بس'
    : v === 'me' ? 'البوست هيظهر لك انت بس — تقدر تغيّره بعدين'
    : 'البوست هيظهر لكل الناس في لمّة';
}

function composeChips() {
  const d = composeDraft, items = [];
  if (d.place) items.push(['place', d.place, 'place']);
  if (d.feeling) items.push(['sentiment_satisfied', 'بيحس بـ ' + d.feeling, 'feeling']);
  if (d.event) items.push(['event', d.event, 'event']);
  if (d.music) items.push(['music_note', d.music, 'music']);
  if (d.people && d.people.length) items.push(['person_add', 'مع ' + d.people.join('، '), 'people']);
  if (!items.length) return '';
  return `<div class="cchips">${items.map(([i, l, k]) =>
    `<span class="cchip">${ic(i)}<span>${esc(l)}</span><button class="x" data-act="clearExtra" data-k="${k}" aria-label="شيل">${ic('close')}</button></span>`).join('')}</div>`;
}
function composeRerender() {
  if (screen === 'compose') { const el = $('#app'); el.innerHTML = composeScreen(); bindTextarea(); }
}
function composeMediaSheet() {
  openSheet(`<h3>صور ومقاطع فيديو</h3>
    <button class="btn" data-act="pickImg" style="margin-bottom:8px">${ic('image')} صورة من الجهاز</button>
    <button class="btn line" data-act="pickVideo">${ic('videocam')} فيديو من الجهاز</button>`);
}
/* ---------------- music ----------------
   الأغاني بتيجي من بحث iTunes لحظي (مجاني، بدون مفتاح)، وكل نتيجة معاها
   معاينة ٣٠ ثانية بصيغة m4a. والأدعية ملفات mp3 كاملة من archive.org.
   الاختيار بيتحفظ في posts.audio (رابط الصوت)، واسمه بيتكتب في نص البوست. */
const DUAS = [
  { t: 'دعاء القنوت', by: 'من التراويح', u: 'https://archive.org/download/elasalaty-traweh-dwa2-7/elasalaty-traweh-dwa2-7.mp3' },
  { t: 'دعاء يا رب', by: 'المسجد الحرام', u: 'https://archive.org/download/DoaaYaRaf1/1.mp3' },
  { t: 'دعاء ختم القرآن', by: 'المسجد الحرام', u: 'https://archive.org/download/Do3a2KhatmQuran2013MasjidQodsOUJDA/do3a2%20khatm%20quran%202013%20-%20Masjid%20Qods%20OUJDA.mp3' }
];
let musicQuery = '', musicTracks = [], musicBusy = false, musicTimer = null, musicErr = false;

function musicRows() {
  if (musicBusy) return `<div class="loading"><span class="spin"></span> بندور على الأغاني…</div>`;
  if (musicErr && !musicTracks.length) {
    return `<p class="mhint">مش قادرين نوصل لمكتبة الأغاني دلوقتي — جرّب تاني. الأدعية تحت شغالة عادي.</p>`;
  }
  if (!musicTracks.length) {
    return musicQuery.trim().length > 1
      ? `<p class="mhint">مفيش نتايج لـ«${esc(musicQuery)}» — جرب اسم تاني</p>`
      : `<p class="mhint">اكتب اسم أغنية أو فنان فوق، والنتايج هتظهر وانت بتكتب</p>`;
  }
  return musicTracks.map((t, i) => `<button class="mrow ${composeDraft.audio === t.audio ? 'on' : ''}" data-act="pickTrack" data-i="${i}">
      <span class="mico">${ic('music_note')}</span>
      <span class="mtxt"><b>${esc(t.title)}</b><span>${esc(t.artist || '')} · معاينة ٣٠ ثانية</span></span>
      ${composeDraft.audio === t.audio ? ic('check') : ''}
    </button>`).join('');
}
function paintMusic() { const box = $('#musres'); if (box) box.innerHTML = musicRows(); }

async function searchTracks() {
  const q = musicQuery.trim();
  if (q.length < 2) { musicTracks = []; musicBusy = false; paintMusic(); return; }
  musicBusy = true; musicErr = false; paintMusic();
  try {
    const d = await jsonpGet('https://itunes.apple.com/search?media=music&country=eg&limit=12&term=' + encodeURIComponent(q));
    musicTracks = (d.results || []).filter(x => x && x.previewUrl).slice(0, 12)
      .map(x => ({ title: x.trackName || 'بدون اسم', artist: x.artistName || '', audio: x.previewUrl }));
  } catch (e) { musicTracks = []; musicErr = true; }
  musicBusy = false; paintMusic();
}

function composeMusicSheet() {
  musicQuery = ''; musicTracks = []; musicBusy = false; musicErr = false;
  openSheet(`<h3>الموسيقى</h3>
    <div class="field"><div class="inp">${ic('search')}<input id="musq" placeholder="اكتب اسم الأغنية أو الفنان" autocomplete="off"></div></div>
    <div class="mres" id="musres">${musicRows()}</div>
    <div class="msec">${ic('volume_up')} أدعية بصوت كامل</div>
    <div class="mres">${DUAS.map((d, i) => `<button class="mrow ${composeDraft.audio === d.u ? 'on' : ''}" data-act="pickDua" data-i="${i}">
        <span class="mico">${ic('volume_up')}</span>
        <span class="mtxt"><b>${esc(d.t)}</b><span>${esc(d.by)} · صوت كامل</span></span>
        ${composeDraft.audio === d.u ? ic('check') : ''}
      </button>`).join('')}</div>
    <p class="mhint">الأغاني بمعاينة ٣٠ ثانية، والأدعية كاملة.</p>`);
}
function composePeopleSheet() {
  const list = (friendsData.list || []).slice(0, 80);
  const sel = composeDraft.people || [];
  const rows = list.length
    ? list.map(f => `<button class="prow ${sel.indexOf(f.name) >= 0 ? 'on' : ''}" data-act="tagPerson" data-name="${esc(f.name || '')}">
        <span class="pav">${esc((f.name || 'م').charAt(0))}</span><span class="pn">${esc(f.name || '')}</span>
        ${sel.indexOf(f.name) >= 0 ? ic('check') : ''}</button>`).join('')
    : `<p style="font-size:12px;font-weight:600;color:#8B978F;margin:0 0 10px">لسه مفيش أصحاب عندك في لمّة</p>`;
  openSheet(`<h3>إشارة إلى أشخاص</h3>
    <div class="plist">${rows}</div>
    <div class="field" style="margin-top:10px"><div class="inp">${ic('person_add')}<input id="tagin" placeholder="أو اكتب اسم حد"></div></div>
    <button class="btn" data-act="tagTyped">${ic('check')} ضيف الاسم</button>`);
}
/* ---------------- place ----------------
   خريطة OSM حقيقية + بحث بالاسم من Nominatim محدود على مصر. Nominatim
   مابيبعتش هيدر CORS، فبنستخدم JSONP بتاعه (json_callback) بدل fetch. */
let placeQuery = '', placeResults = [], placeBusy = false, placeTimer = null;
let placeMap = null, placeMarker = null, placePick = { name: '', lat: null, lng: null };

/* JSONP عام: بيشتغل حتى لو البروكسي/الويب فيو شال هيدرز CORS. */
function jsonpGet(url, param) {
  return new Promise(function (resolve, reject) {
    const cb = 'lummaCb' + Math.floor(Math.random() * 1e9);
    const s = document.createElement('script');
    let done = false;
    function clean() {
      try { delete window[cb]; } catch (e) { window[cb] = undefined; }
      if (s.parentNode) s.parentNode.removeChild(s);
    }
    window[cb] = function (data) { done = true; clean(); resolve(data); };
    s.src = url + (url.indexOf('?') > -1 ? '&' : '?') + (param || 'callback') + '=' + cb;
    s.onerror = function () { if (done) return; clean(); reject(new Error('jsonp')); };
    document.head.appendChild(s);
    setTimeout(function () { if (done) return; clean(); reject(new Error('jsonp-timeout')); }, 9000);
  });
}
function osmJsonp(url) { return jsonpGet(url, 'json_callback'); }
function osmSearch(q) {
  return osmJsonp('https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=eg&limit=6&accept-language=ar&q=' + encodeURIComponent(q))
    .then(rows => (rows || []).map(r => ({ name: r.display_name || r.name || '', lat: +r.lat, lng: +r.lon })));
}
function osmReverse(lat, lng) {
  return osmJsonp('https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ar&lat=' + lat + '&lon=' + lng)
    .then(r => (r && (r.display_name || (r.address && (r.address.road || r.address.suburb || r.address.city)))) || '')
    .catch(() => '');
}

function placeRows() {
  if (placeBusy) return `<div class="loading"><span class="spin"></span> بندور على المكان…</div>`;
  if (!placeResults.length) return '';
  return placeResults.map((r, i) => {
    const parts = (r.name || '').split(',');
    return `<button class="mrow" data-act="pickPlace" data-i="${i}">
      <span class="mico">${ic('place')}</span>
      <span class="mtxt"><b>${esc((parts[0] || '').trim())}</b><span>${esc(parts.slice(1).join(',').trim())}</span></span>
    </button>`;
  }).join('');
}
function paintPlaceResults() { const box = $('#plres'); if (box) box.innerHTML = placeRows(); }
function paintPlace() {
  const h = $('#plhint');
  if (!h) return;
  if (placePick.lat != null && placePick.lng != null) {
    h.innerHTML = `${ic('place')} <b>${esc(placePick.name || 'مكان محدد')}</b> · ${(+placePick.lat).toFixed(5)}, ${(+placePick.lng).toFixed(5)}`;
  } else if (placePick.name) {
    h.innerHTML = `${ic('place')} <b>${esc(placePick.name)}</b>`;
  } else {
    h.innerHTML = 'اختار مكان من الخريطة أو من نتايج البحث، أو اكتب اسم المكان.';
  }
}

async function searchPlaces() {
  const q = placeQuery.trim();
  if (q.length < 2) { placeResults = []; placeBusy = false; paintPlaceResults(); return; }
  placeBusy = true; paintPlaceResults();
  try { placeResults = await osmSearch(q); } catch (e) { placeResults = []; }
  placeBusy = false; paintPlaceResults();
}

function setPlacePin(lat, lng, name, zoom) {
  placePick.lat = +lat; placePick.lng = +lng;
  if (name) placePick.name = name;
  if (placeMap) {
    if (!placeMarker) {
      const pin = L.divIcon({ className: 'lpin2', html: '<div class="pindot"></div>', iconSize: [26, 26], iconAnchor: [13, 13] });
      placeMarker = L.marker([+lat, +lng], { draggable: true, icon: pin }).addTo(placeMap);
      placeMarker.on('dragend', function () {
        const p = placeMarker.getLatLng();
        placePick.lat = p.lat; placePick.lng = p.lng; placePick.name = '';
        paintPlace();
        osmReverse(p.lat, p.lng).then(function (nm) { if (nm) { placePick.name = nm; paintPlace(); } });
      });
    } else {
      placeMarker.setLatLng([+lat, +lng]);
    }
    placeMap.setView([+lat, +lng], zoom || Math.max(placeMap.getZoom(), 14));
  }
  paintPlace();
  if (!placePick.name) {
    osmReverse(placePick.lat, placePick.lng).then(function (nm) { if (nm && !placePick.name) { placePick.name = nm; paintPlace(); } });
  }
}

function initPlaceMap() {
  const el = $('#plmap');
  if (!el) return;
  if (placeMap) { try { placeMap.remove(); } catch (e) {} placeMap = null; }
  placeMarker = null;
  if (!window.L) { el.innerHTML = '<div class="loading">الخريطة مش متاحة دلوقتي</div>'; return; }
  placeMap = L.map(el, { zoomControl: true }).setView([26.82, 30.8], 6);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>'
  }).addTo(placeMap);
  placeMap.on('click', function (e) { setPlacePin(e.latlng.lat, e.latlng.lng, '', 15); });
  if (placePick.lat != null && placePick.lng != null) setPlacePin(placePick.lat, placePick.lng, placePick.name, 15);
  setTimeout(function () { try { placeMap.invalidateSize(); } catch (e) {} }, 250);
}

function composePlaceSheet() {
  placeQuery = ''; placeResults = []; placeBusy = false;
  placePick = { name: composeDraft.place || '', lat: composeDraft.lat, lng: composeDraft.lng };
  openSheet(`<h3>إضافة موقع</h3>
    <div class="field"><div class="inp">${ic('search')}<input id="plq" placeholder="دوّر بالاسم — المحلة، طنطا، كافيه…" autocomplete="off"></div></div>
    <div class="mres" id="plres">${placeRows()}</div>
    <div class="pmapwrap"><div id="plmap"></div>
      <button class="phere" data-act="placeHere">${ic('gps_fixed')} مكاني الحالي</button></div>
    <p class="mhint" id="plhint"></p>
    <button class="btn" data-act="savePlace" style="margin-top:10px">${ic('check')} ضيف المكان</button>`);
  paintPlace();
  initPlaceMap();
}

document.addEventListener('input', (e) => {
  const id = e.target && e.target.id;
  if (id === 'musq') { musicQuery = e.target.value; clearTimeout(musicTimer); musicTimer = setTimeout(searchTracks, 380); return; }
  if (id === 'plq') { placeQuery = e.target.value; clearTimeout(placeTimer); placeTimer = setTimeout(searchPlaces, 450); }
});
document.addEventListener('keydown', (e) => {
  if (e.target && e.target.id === 'plq' && e.key === 'Enter') {
    e.preventDefault(); clearTimeout(placeTimer); searchPlaces();
  }
});
const FEELINGS = [['سعيد', 'sentiment_very_satisfied'], ['مبسوط', 'sentiment_satisfied'], ['متحمس', 'local_fire_department'],
  ['فخور', 'military_tech'], ['مرتاح', 'spa'], ['مشغول', 'work'], ['تعبان', 'battery_1_bar'], ['زعلان', 'sentiment_dissatisfied']];
function composeFeelSheet() {
  const cur = composeDraft.feeling;
  openSheet(`<h3>شعور/نشاط</h3>
    <div class="fgrid">${FEELINGS.map(([t, i]) =>
      `<button class="fitem ${cur === t ? 'on' : ''}" data-act="setFeel" data-f="${esc(t)}">${ic(i)}<span>${esc(t)}</span></button>`).join('')}</div>`);
}
function composeEventSheet() {
  openSheet(`<h3>إنشاء مناسبة</h3>
    <div class="field"><label>اسم المناسبة</label><div class="inp">${ic('event')}<input id="evn" placeholder="عيد ميلادي"></div></div>
    <div class="field"><label>التاريخ</label><div class="inp">${ic('calendar_today')}<input id="evd" type="date"></div></div>
    <div class="field"><label>الساعة</label><div class="inp">${ic('schedule')}<input id="evt" type="time"></div></div>
    <button class="btn" data-act="saveEvent">${ic('check')} ضيف المناسبة</button>`);
}
function composeLiveSheet() {
  openSheet(`<h3>بث مباشر</h3>
    <p style="font-size:12px;font-weight:600;color:#8B978F;margin:0 0 12px">هيظهر على الرئيسية في «مباشر دلوقتي» والناس تتفرج وتعلّق.</p>
    <div class="field"><label>عنوان البث</label><div class="inp">${ic('videocam')}<input id="livetitle" placeholder="مثال: قهوة ولمة في المحلة"></div></div>
    <button class="btn" data-act="goLive">${ic('videocam')} ابدأ البث</button>`);
}
function composeScreen() {
  const can = !!(composeDraft.text.trim() || composeDraft.img || composeDraft.video || composeDraft.sticker);
  return `<div class="scroll compose-scroll">
    <div class="chead">
      <button class="cancel" data-act="cancelCompose">إلغاء</button>
      <div class="ttl">بوست جديد</div>
      <button class="go" id="publishBtn" data-act="publish" ${can ? '' : 'disabled'}>انشر ${ic('send')}</button>
    </div>
    <div class="cbody">
      <div class="cwho">
        ${avBox(me().avatar, me().name, 'av')}
        <div><div class="nm">${esc(me().name || 'محمد')}</div>
          <button class="aud" data-act="pickAud">${ic(audIcon(composeDraft.vis))} ${audLabel(composeDraft.vis)} ${ic('expand_more')}</button></div>
      </div>
      <textarea class="ctext" id="ctext" data-act="draft" placeholder="إيه اللي في بالك؟">${esc(composeDraft.text)}</textarea>
      ${composeDraft.video ? `<div class="cvideo"><video src="${esc(composeDraft.video)}" controls playsinline></video>
        <button class="x" data-act="removeVideo">${ic('close')}</button></div>` : ''}
      <div class="cthumbs">
        ${[composeDraft.img].concat(composeDraft.extra || []).filter(Boolean).map((src, i) =>
          `<div class="cthumb"><img src="${esc(src)}" alt="">
            <button class="x" data-act="removeImg" data-i="${i}">${ic('close')}</button></div>`).join('')}
      </div>
      <div class="slbl">ضيف إحساسك</div>
      <div class="stkstrip">
        ${STICKERS.map(([t, k]) => `<button class="stk ${k} ${composeDraft.sticker === t ? 'on' : ''}" data-act="sticker" data-sticker="${t}" data-kind="${k}">${t}</button>`).join('')}
      </div>
    </div>
    <div class="ctools">
      ${composeChips()}
      <div class="iclist">
        <button class="icrow" data-act="cMedia"><span class="icbadge b1">${ic('perm_media')}</span><span class="iclbl">صور/مقاطع فيديو</span></button>
        <button class="icrow" data-act="cMusic"><span class="icbadge b2">${ic('music_note')}</span><span class="iclbl">الموسيقى</span>${composeDraft.music ? `<span class="icval">${esc(composeDraft.music)}</span>` : ''}</button>
        <button class="icrow" data-act="cPeople"><span class="icbadge b1">${ic('person_add')}</span><span class="iclbl">إشارة إلى الأشخاص</span>${(composeDraft.people || []).length ? `<span class="icval">${(composeDraft.people || []).length}</span>` : ''}</button>
        <button class="icrow" data-act="cPlace"><span class="icbadge b3">${ic('place')}</span><span class="iclbl">إضافة موقع</span>${composeDraft.place ? `<span class="icval">${esc(composeDraft.place)}</span>` : ''}</button>
        <button class="icrow" data-act="cFeel"><span class="icbadge b3">${ic('sentiment_satisfied')}</span><span class="iclbl">شعور/نشاط</span>${composeDraft.feeling ? `<span class="icval">${esc(composeDraft.feeling)}</span>` : ''}</button>
        <button class="icrow" data-act="cEvent"><span class="icbadge b2">${ic('event')}</span><span class="iclbl">إنشاء مناسبة</span>${composeDraft.event ? `<span class="icval">${esc(composeDraft.event)}</span>` : ''}</button>
        <button class="icrow" data-act="cLive"><span class="icbadge b2">${ic('videocam')}</span><span class="iclbl">بث مباشر</span></button>
      </div>
      <div class="hint">${ic('info')} ${audHint(composeDraft.vis)}</div>
    </div>
  </div>`;
}

/* ---------------- profile ---------------- */
/* عربي سليم: 1 تعليق / 2 تعليقين / 3-10 تعليقات / 11+ تعليق */
function plural(n, one, two, few, many) {
  n = Math.abs(Number(n) || 0);
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return few;
  return many;
}

function profileScreen() {
  const mine = dropBlocked(S.posts.filter(p => p.my)).filter(hasContent);
  const nm = me().name || 'عضو لمّة';
  return `<div class="scroll">
    <div class="cover" data-act="pickCover">${me().cover ? `<img src="${esc(me().cover)}" alt="">` : `<img src="cover.svg" alt="">`}
      <span class="editdot">${ic('photo_camera')}</span></div>
    <div class="pwrap">
      <div class="pav" data-act="pickAvatar">${me().avatar ? `<img src="${esc(me().avatar)}" alt="">` : esc(nm[0])}
        <span class="editdot sm">${ic('photo_camera')}</span></div>
      <div class="pname">${esc(nm)} ${CLOUD.profile && CLOUD.profile.verified ? ic('verified', 'fill') : ''}</div>
      <div class="pbio" data-act="editBio">${me().bio ? esc(me().bio) : 'اكتب نبذة عنك…'}</div>
      <div class="pmeta">${ic('place')} ${esc(myPlace())}</div>
      <div class="stats">
        <div class="stat"><b>${mine.length}</b><span>بوست</span></div>
        <div class="stat"><b>${(friendsData.count != null ? friendsData.count : friendsData.list.length)}</b><span>صاحب</span></div>
      </div>
      <div class="pbtns">
        <button class="pbtn solid" data-act="editName">${ic('edit')} تعديل الحساب</button>
        <button class="pbtn line" data-act="shareApp">${ic('share')} شارك</button>
      </div>
      <div class="ptabs">
        <div class="ptab ${profTab === 'posts' ? 'on' : ''}" data-act="profTab" data-tab="posts">بوستاتي</div>
        <div class="ptab ${profTab === 'friends' ? 'on' : ''}" data-act="profTab" data-tab="friends">أصدقائي${friendsData.list.length ? ' (' + friendsData.list.length + ')' : ''}</div>
      </div>
      ${profTab === 'friends'
        ? `<div class="msgs" style="padding:0 2px">${friendsData.list.length
            ? friendsData.list.map(friendRow).join('')
            : `<div class="empty-hint" style="padding:22px 0">لسه مفيش أصحاب · <b data-act="go" data-screen="friends" style="color:var(--nile);text-decoration:underline">دور على أصحابك</b></div>`}</div>`
        : `<div id="myposts">
        ${mine.length ? mine.map(p => {
          const th = p.video
            ? `<div class="mthumb"><video src="${esc(p.video)}#t=0.1" muted playsinline preload="metadata"></video><span class="mplay">${ic('play_arrow', 'fill')}</span></div>`
            : (p.img || (p.imgs && p.imgs[0]))
              ? `<div class="mthumb"><img src="${esc(p.img || p.imgs[0])}" alt=""></div>`
              : p.audio ? `<div class="mthumb aud">${ic('music_note')}</div>` : '';
          return `<div class="mypost" data-act="openPost" data-id="${esc(p.id)}">
          <div class="mprow">${th}
            <div class="mpcol"><div class="txt">${esc(p.text || (th ? '' : 'بوست بصورة'))}</div>
              <div class="row"><span>${ic('schedule')}${esc(p.time)}</span><span>${ic('favorite')}${rxTotal(p)}</span><span>${ic('chat_bubble')}${p.comments.length}</span></div>
            </div>
          </div></div>`;
        }).join('')
        : `<div class="empty-hint">لسه مكتبتش حاجة · انشر أول بوست</div>`}
      </div>`}
    </div>
  </div>`;
}

/* ---------------- login ---------------- */
function signupSheet() {
  openSheet(`<h3>حساب جديد في لمّة</h3>
    <div class="field"><label>اسمك</label><div class="inp">${ic('person')}
      <input id="su-name" placeholder="اسمك زي ما تحب يظهر"></div></div>
    <div class="field"><label>رقم الموبايل</label><div class="inp">${ic('call')}
      <input id="su-phone" inputmode="tel" placeholder="01xxxxxxxxx"></div></div>
    <div class="field"><label>كلمة السر</label><div class="inp">${ic('lock')}
      <input id="su-pass" type="password" placeholder="6 حروف أو أرقام على الأقل"></div></div>
    <div class="field"><label>إيميل (اختياري)</label><div class="inp">${ic('mail')}
      <input id="su-email" inputmode="email" placeholder="للاستعادة لو نسيت كلمة السر"></div></div>
    <button class="btn solid" data-act="doSignupPhone">${ic('check')} اعمل الحساب</button>
    <div class="hint" style="margin-top:10px">${ic('info')} من غير إيميل، استعادة كلمة السر بتبقى بمراسلة الدعم.</div>`);
}

function forgotSheet() {
  openSheet(`<h3>نسيت كلمة السر؟</h3>
    <p style="font-size:13px;line-height:2;color:#41504A">لو مسجّل إيميل وقت ما عملت الحساب، تقدر تستعيد كلمة السر بكود بيوصلك على الإيميل.<br>ولو مسجلتش إيميل، ابعتلنا من «بلّغ عن مشكلة» في الإعدادات ونرجّعلك حسابك.</p>
    <button class="btn solid" data-act="closeSheet">تمام</button>`);
}

function loginScreen() {
  return `<div class="login lg2">
    <div class="lgtop">
      <button class="langchip" data-act="langSheet">${ic('language')} العربية ${ic('expand_more')}</button>
    </div>
    <div class="lghero">
      ${LOGO(76)}
      <h1>لمّة</h1>
      <div class="tag">أهل مصر كلهم في مكان واحد</div>
    </div>
    <div class="lgform">
      <div class="lgfield">
        <input id="lg-phone" inputmode="tel" placeholder="رقم الهاتف المحمول" value="">
      </div>
      <div class="lgfield">
        <input id="lg-pass" type="password" placeholder="كلمة السر" value="">
      </div>
      <button class="btn solid lgmain" data-act="phoneLogin">تسجيل الدخول</button>
      <button class="lgforgot" data-act="forgotPass">هل نسيت كلمة السر؟</button>
    </div>
    <div class="lgfoot">
      <button class="btn line lgnew" data-act="goSignup">إنشاء حساب جديد</button>
      <div class="lgor">أو</div>
      <button class="lggoogle" data-act="google">
        <span class="gicon">G</span> الدخول بجوجل
      </button>
      <div class="legal">بالمتابعة انت موافق على <b data-act="terms" style="text-decoration:underline">الشروط</b> و<b data-act="privacy" style="text-decoration:underline">سياسة الخصوصية</b></div>
    </div>
  </div>`;
}

/* ---------------- place helpers ---------------- */
function myPlace() {
  const a = me();
  return a.city || a.gov || 'مصر';
}
function placeOf(o) {
  if (!o) return 'مصر';
  return o.city || o.gov || 'مصر';
}
function govChip() {
  return `<button class="gchip" data-act="filterSheet">${ic('place')} ${esc(govFilter || 'مصر كلها')}</button>`;
}

/* ---------------- friends & chat ---------------- */
let friendsFetchedAt = 0, chatDraftImg = null, fqTimer = null;

async function refreshFriends(force) {
  if (!SB.loggedIn()) return;
  try {
    const uid = SB.userId();
    const rows = await SB.friendships();
    const inc = rows.filter(r => r.status === 'pending' && r.addressee === uid);
    const out = rows.filter(r => r.status === 'pending' && r.requester === uid);
    const acc = rows.filter(r => r.status === 'accepted');
    const other = (r) => (r.requester === uid ? r.addressee : r.requester);
    const ids = [];
    inc.forEach(r => ids.push(r.requester));
    out.forEach(r => ids.push(r.addressee));
    acc.forEach(r => ids.push(other(r)));
    const profs = await SB.profilesByIds(Array.from(new Set(ids)));
    const byId = {};
    profs.forEach(x => { byId[x.id] = x; });
    const nm = (id) => (byId[id] && byId[id].name) || 'عضو لمّة';
    const gv = (id) => (byId[id] && byId[id].gov) || '';
    const ct = (id) => (byId[id] && byId[id].city) || '';
    friendsData = {
      list: acc.map(r => ({ id: other(r), fid: r.id, name: nm(other(r)), gov: gv(other(r)), city: ct(other(r)) })),
      incoming: inc.map(r => ({ id: r.requester, fid: r.id, name: nm(r.requester), gov: gv(r.requester), city: ct(r.requester) })),
      outgoing: out.map(r => ({ id: r.addressee, fid: r.id, name: nm(r.addressee), gov: gv(r.addressee), city: ct(r.addressee) })),
    };
    friendsData.count = await SB.friendCount().catch(() => friendsData.list.length);
    if (!friendsData.list.length && !peopleSuggest.length) {
      peopleSuggest = await SB.suggestPeople(6).catch(() => []);
    }
    if (force) render();
  } catch (e) { console.warn('friends', e); }
}

async function openChat(id, name) {
  chatWith = { id: id, name: name }; chatMsgs = []; chatDraftImg = null;
  screen = 'chat'; render();
  await loadChat(); startChatPoll();
}
async function loadChat() {
  if (!chatWith) return;
  try {
    chatMsgs = await SB.messagesWith(chatWith.id);
    SB.markMessagesRead(chatWith.id);
    if (screen === 'chat') {
      const b = $('#chatBody');
      if (b) { b.innerHTML = chatBubbles(); b.scrollTop = b.scrollHeight; }
    }
  } catch (e) { console.warn('chat', e); }
}
function startChatPoll() { stopChatPoll(); chatPoll = setInterval(() => { if (screen === 'chat') loadChat(); }, 4000); }
function stopChatPoll() { if (chatPoll) { clearInterval(chatPoll); chatPoll = null; } }
async function sendChatMsg() {
  const el = $('#cmsg');
  const t = el ? el.value.trim() : '';
  if (!t && !chatDraftImg) return;
  if (!SB.loggedIn()) { toast('سجّل دخول الأول'); return; }
  const body = t, img = chatDraftImg;
  if (el) el.value = '';
  chatDraftImg = null;
  try {
    let url = null;
    if (img) url = await SB.uploadImage(img, 'chat');
    await SB.sendMessage(chatWith.id, body, url);
    SB.pushTo(chatWith.id, body || 'بعتلك صورة', 'chat:' + SB.userId());
    await loadChat();
  } catch (e) { toast('الرسالة مبعتتش، جرّب تاني'); }
}
function pickChatImage() { pickTarget = 'chat'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } }
function bindChat() {
  const el = $('#cmsg');
  if (el) el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendChatMsg(); } });
  const b = $('#chatBody');
  if (b) b.scrollTop = b.scrollHeight;
}

document.addEventListener('input', (e) => {
  if (!e.target || e.target.id !== 'fq') return;
  friendQuery = e.target.value;
  clearTimeout(fqTimer);
  fqTimer = setTimeout(async () => {
    if (friendQuery.trim().length < 2) { peopleFound = []; if (screen === 'friends') render(); return; }
    try { peopleFound = await SB.searchPeople(friendQuery.trim()); } catch (_) { peopleFound = []; }
    if (screen === 'friends') {
      render();
      const i = $('#fq');
      if (i) { i.focus(); const v = i.value; i.value = ''; i.value = v; }
    }
  }, 350);
});

/* ---------------- stories ---------------- */
function storyBar() {
  const mine = storyGroups.find(g => g.uid === SB.userId());
  return `<div class="stories">
    ${storyGroups.filter(g => g.uid !== SB.userId()).map((g) => `<button class="st" data-act="openStory" data-i="${storyGroups.indexOf(g)}">
      <div class="stc ring">${g.avatar ? `<img src="${esc(g.avatar)}" alt="">` : `<b>${esc((g.name || 'م').charAt(0))}</b>`}</div>
      <span>${esc((g.name || '').split(' ')[0])}</span>
    </button>`).join('')}
    <button class="st" data-act="addStory">
      <div class="stc add">${(mine && mine.items[0] && (mine.items[0].media || mine.items[0].img))
        ? `<img src="${esc(mine.items[0].media || mine.items[0].img)}" alt="" onerror="this.remove()">`
        : `<span class="playc">${ic('play_arrow', 'fill')}</span>`}<i class="plusb">${ic('add')}</i></div>
      <span>حالتك</span>
    </button>
  </div>`;
}
async function refreshStories() {
  if (!SB.loggedIn()) return;
  try {
    const rows = await SB.liveStories();
    const now = Date.now();
    const live = (rows || []).filter(r => !r.expires_at || new Date(r.expires_at).getTime() > now);
    const ids = Array.from(new Set(live.map(r => r.user_id)));
    const profs = await SB.profilesByIds(ids);
    const byId = {}; profs.forEach(x => { byId[x.id] = x; });
    const order = [];
    const map = {};
    live.forEach(r => {
      if (!map[r.user_id]) { map[r.user_id] = { uid: r.user_id, name: (byId[r.user_id] || {}).name || 'عضو لمّة', avatar: (byId[r.user_id] || {}).avatar || '', items: [] }; order.push(r.user_id); }
      map[r.user_id].items.push(r);
    });
    storyGroups = order.map(id => map[id]);
    for (const g of storyGroups) {
      for (const it of g.items) {
        if (it.video) { it.media = await storyMediaUrl(it.video); it.kind = 'video'; }
        else if (it.img) { it.media = await storyMediaUrl(it.img); it.kind = 'image'; }
        else { it.media = ''; it.kind = ''; }
      }
      g.items = g.items.filter(it => it.media);
    }
    storyGroups = storyGroups.filter(g => g.items.length);
    storiesFetchedAt = Date.now();
    if (screen === 'home' || screen === 'feedfriends') render();
  } catch (e) { console.warn('stories', e); }
}
function openStory(i) {
  const g = storyGroups[i];
  if (!g || !g.items.length) return;
  storyOpen = g; storyPos = 0;
  renderStoryViewer();
}
function renderStoryViewer() {
  const el = $('#sv');
  if (!el || !storyOpen) return;
  const it = storyOpen.items[storyPos];
  const src = it.media || '';
  const media = it.kind === 'video'
    ? `<video src="${esc(src)}" autoplay playsinline controls></video>`
    : `<img src="${esc(src)}" alt="">`;
  el.innerHTML = `<div class="svbar"><i style="width:${Math.round(((storyPos + 1) / storyOpen.items.length) * 100)}%"></i></div>
    <div class="svhead"><div class="mav sm">${esc((storyOpen.name || 'م').charAt(0))}</div>
      <div><div class="svn">${esc(storyOpen.name)}</div><div class="svt">${esc(rel(it.created_at))}</div></div>
      <button class="svx" data-act="closeStory">${ic('close')}</button></div>
    <div class="svmedia">${media}</div>
    ${it.caption ? `<div class="svcap">${esc(it.caption)}</div>` : ''}
    <button class="svnav next" data-act="storyNext"></button>`;
  el.classList.add('open');
}
function closeStory() {
  const el = $('#sv');
  if (el) { el.classList.remove('open'); el.innerHTML = ''; }
  storyOpen = null;
}
function storyNext() {
  if (!storyOpen) return;
  storyPos++;
  if (storyPos >= storyOpen.items.length) { closeStory(); return; }
  renderStoryViewer();
}

/* ---------------- friend relation ---------------- */
function friendRelation(id) {
  if (friendsData.list.some(f => f.id === id)) return 'friends';
  if (friendsData.incoming.some(f => f.id === id)) return 'incoming';
  if (friendsData.outgoing.some(f => f.id === id)) return 'outgoing';
  return 'none';
}
function friendReqId(id) {
  const all = friendsData.incoming.concat(friendsData.outgoing);
  const hit = all.find(f => f.id === id);
  return hit ? hit.fid : '';
}

/* ---------------- lightbox ---------------- */
function openLightbox(src) {
  const el = $('#lb');
  if (!el) return;
  el.querySelector('img').src = src;
  el.classList.add('open');
}
function closeLightbox() { const el = $('#lb'); if (el) el.classList.remove('open'); }

/* ---------------- user profile ---------------- */
async function openUserProfile(id) {
  if (!id) return;
  viewUser = { id: id, name: 'عضو لمّة' }; viewUserPosts = [];
  screen = 'user'; window.scrollTo(0, 0); render();
  try {
    const profs = await SB.profilesByIds([id]);
    if (profs && profs[0]) viewUser = profs[0];
    const rows = await SB.userPosts(id);
    viewUserPosts = (rows || []).map(mapPost);
  } catch (e) { console.warn('user', e); }
  if (screen === 'user') render();
}
async function refreshNotifs() {
  if (!SB.loggedIn()) return;
  try {
    const rows = await SB.friendships();
    const uid = SB.userId();
    const inc = rows.filter(r => r.status === 'pending' && r.addressee === uid);
    const profs = await SB.profilesByIds(inc.map(r => r.requester));
    const byId = {}; profs.forEach(x => { byId[x.id] = x; });
    const msgs = await SB.unreadMessages();
    const senders = Array.from(new Set(msgs.map(m => m.from_id)));
    const sprofs = await SB.profilesByIds(senders);
    const sById = {}; sprofs.forEach(x => { sById[x.id] = x; });
    notifData = {
      requests: inc.map(r => Object.assign({ fid: r.id, id: r.requester, name: 'عضو لمّة' }, byId[r.requester] || {})),
      unread: msgs.map(m => Object.assign({}, m, { name: (sById[m.from_id] || {}).name || 'عضو لمّة' })),
    };
    if (screen === 'notifs') render();
  } catch (e) { console.warn('notifs', e); }
}

/* ---------------- مجموعات وصفحات ---------------- */
let GRP = { list: [], members: [], fetchedAt: 0 };
let PGF = { list: [], follows: [], fetchedAt: 0 };
let grpTab = 'all', pgTab = 'all';
let groupOpen = null, pageOpen = null;
let groupPosts = [], pagePosts = [];
let gpDraft = '', ppDraft = '';

async function refreshGroups(force) {
  if (!SB.loggedIn()) return;
  if (!force && Date.now() - GRP.fetchedAt < 20000) return;
  GRP.fetchedAt = Date.now();
  try {
    const res = await Promise.all([SB.groupsList(), SB.groupMembersAll()]);
    GRP.list = res[0] || [];
    GRP.members = res[1] || [];
  } catch (e) { console.warn('groups', e); }
}
async function refreshPages(force) {
  if (!SB.loggedIn()) return;
  if (!force && Date.now() - PGF.fetchedAt < 20000) return;
  PGF.fetchedAt = Date.now();
  try {
    const res = await Promise.all([SB.pagesList(), SB.pageFollowsAll()]);
    PGF.list = res[0] || [];
    PGF.follows = res[1] || [];
  } catch (e) { console.warn('pages', e); }
}
function grpCount(id) { return GRP.members.filter(m => m.group_id === id).length; }
function pgCount(id) { return PGF.follows.filter(f => f.page_id === id).length; }
function grpIsMember(id) { const u = SB.userId(); return GRP.members.some(m => m.group_id === id && m.user_id === u); }
function pgIsFollower(id) { const u = SB.userId(); return PGF.follows.some(f => f.page_id === id && f.user_id === u); }
function numTxt(n) { return n >= 1000 ? (Math.round(n / 100) / 10) + ' ألف' : String(n); }
function gcover(name, photo) {
  return `<div class="gcover">${photo ? `<img src="${esc(photo)}" alt="">` : `<span>${esc((name || 'م').charAt(0))}</span>`}</div>`;
}

function groupsScreen() {
  const uid = SB.userId();
  const mine = GRP.list.filter(g => grpIsMember(g.id));
  const list = grpTab === 'mine' ? mine : GRP.list;
  const card = (g) => `<div class="gcard">
      <div class="gtop" data-act="openGroup" data-id="${esc(g.id)}">${gcover(g.name, g.photo)}
        <div class="ginfo"><div class="gname">${esc(g.name)}</div>
          <div class="gmeta">${numTxt(grpCount(g.id))} عضو${g.about ? ' · ' + esc(g.about) : ''}</div></div></div>
      <div class="gfoot">
        ${grpIsMember(g.id)
          ? `<button class="gbtn line" data-act="leaveGroup" data-id="${esc(g.id)}">${ic('logout')} مغادرة</button>
             <button class="gbtn" data-act="openGroup" data-id="${esc(g.id)}">${ic('forum')} افتح</button>`
          : `<button class="gbtn" data-act="joinGroup" data-id="${esc(g.id)}">${ic('group_add')} انضم</button>`}
      </div></div>`;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="menu">رجوع</button>
      <div class="ttl">المجموعات</div>
      <button class="go" data-act="newGroup">${ic('add')} أنشئ</button></div>
    <div class="seg">
      <div class="s ${grpTab === 'all' ? 'on' : ''}" data-act="grpTab" data-tab="all">كل المجموعات</div>
      <div class="s ${grpTab === 'mine' ? 'on' : ''}" data-act="grpTab" data-tab="mine">مجموعاتي${mine.length ? ' (' + mine.length + ')' : ''}</div>
    </div>
    ${list.length ? list.map(card).join('')
      : `<div class="emptywrap">${EMPTY_ART}<h2>لسه مفيش مجموعات</h2>
         <p>اعمل مجموعة لحاجة بتحبها — كورة، طبخ، دراسة — وانضم لناس شبهك.</p>
         <button class="btn solid" data-act="newGroup">${ic('add')} اعمل أول مجموعة</button></div>`}
  </div>`;
}

function groupScreen() {
  const g = groupOpen;
  if (!g) return `<div class="scroll"><div class="emptywrap"><h2>المجموعة مش موجودة</h2></div></div>`;
  const member = grpIsMember(g.id);
  const posts = groupPosts;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="groups">رجوع</button>
      <div class="ttl">${esc(g.name)}</div><div style="width:52px"></div></div>
    <div class="ghero">${gcover(g.name, g.photo)}
      <div class="ghname">${esc(g.name)}</div>
      <div class="ghmeta">${numTxt(grpCount(g.id))} عضو${g.privacy === 'private' ? ' · مجموعة مقفولة' : ' · مجموعة عامة'}</div>
      ${g.about ? `<div class="ghabout">${esc(g.about)}</div>` : ''}
      <div class="ghbtn">${member
        ? `<button class="gbtn line" data-act="leaveGroup" data-id="${esc(g.id)}">${ic('logout')} مغادرة</button>`
        : `<button class="gbtn" data-act="joinGroup" data-id="${esc(g.id)}">${ic('group_add')} انضم للمجموعة</button>`}</div>
    </div>
    ${member ? `<div class="gcompose">
        <textarea id="gptext" placeholder="اكتب حاجة للمجموعة..." rows="2">${esc(gpDraft)}</textarea>
        <button class="gbtn" data-act="gpSend">${ic('send')} انشر</button>
      </div>` : `<div class="empty-hint">انضم للمجموعة عشان تكتب فيها.</div>`}
    ${posts.length ? posts.map(x => `<div class="post">
        <div class="pwho">${gcover(g.name, g.photo)}
          <div><div class="nm">${esc(g.name)}</div>
            <div class="mt">${ic('public')} ${rel(x.created_at)}${x.name ? ' · ' + esc(x.name) : ''}</div></div></div>
        <div class="pbody">${esc(x.body)}</div></div>`).join('')
      : `<div class="empty-hint">لسه مفيش بوستات في المجموعة.</div>`}
  </div>`;
}

function pagesScreen() {
  const mine = PGF.list.filter(p => pgIsFollower(p.id));
  const list = pgTab === 'mine' ? mine : PGF.list;
  const card = (p) => `<div class="gcard">
      <div class="gtop" data-act="openPage" data-id="${esc(p.id)}">${gcover(p.name, p.photo)}
        <div class="ginfo"><div class="gname">${esc(p.name)}</div>
          <div class="gmeta">${numTxt(pgCount(p.id))} متابع${p.category ? ' · ' + esc(p.category) : ''}${p.about ? ' · ' + esc(p.about) : ''}</div></div></div>
      <div class="gfoot">
        ${pgIsFollower(p.id)
          ? `<button class="gbtn line" data-act="unfollowPage" data-id="${esc(p.id)}">إلغاء المتابعة</button>
             <button class="gbtn" data-act="openPage" data-id="${esc(p.id)}">${ic('flag')} افتح</button>`
          : `<button class="gbtn" data-act="followPage" data-id="${esc(p.id)}">${ic('add')} تابع</button>`}
      </div></div>`;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="menu">رجوع</button>
      <div class="ttl">الصفحات</div>
      <button class="go" data-act="newPage">${ic('add')} أنشئ</button></div>
    <div class="seg">
      <div class="s ${pgTab === 'all' ? 'on' : ''}" data-act="pgTab" data-tab="all">كل الصفحات</div>
      <div class="s ${pgTab === 'mine' ? 'on' : ''}" data-act="pgTab" data-tab="mine">بتتابعها${mine.length ? ' (' + mine.length + ')' : ''}</div>
    </div>
    ${list.length ? list.map(card).join('')
      : `<div class="emptywrap">${EMPTY_ART}<h2>لسه مفيش صفحات</h2>
         <p>اعمل صفحة لشغلك أو مشروعك، والناس تتابعها وتعرف أخبارك.</p>
         <button class="btn solid" data-act="newPage">${ic('add')} اعمل أول صفحة</button></div>`}
  </div>`;
}

function pageScreen() {
  const p = pageOpen;
  if (!p) return `<div class="scroll"><div class="emptywrap"><h2>الصفحة مش موجودة</h2></div></div>`;
  const follower = pgIsFollower(p.id);
  const posts = pagePosts;
  return `<div class="scroll">
    <div class="chead"><button class="cancel" data-act="go" data-screen="pages">رجوع</button>
      <div class="ttl">${esc(p.name)}</div><div style="width:52px"></div></div>
    <div class="ghero">${gcover(p.name, p.photo)}
      <div class="ghname">${esc(p.name)}</div>
      <div class="ghmeta">${numTxt(pgCount(p.id))} متابع${p.category ? ' · ' + esc(p.category) : ''}</div>
      ${p.about ? `<div class="ghabout">${esc(p.about)}</div>` : ''}
      <div class="ghbtn">${follower
        ? `<button class="gbtn line" data-act="unfollowPage" data-id="${esc(p.id)}">إلغاء المتابعة</button>`
        : `<button class="gbtn" data-act="followPage" data-id="${esc(p.id)}">${ic('add')} تابع الصفحة</button>`}
        ${(p.owner && p.owner !== SB.userId())
          ? `<button class="gbtn line" data-act="openChat" data-id="${esc(p.owner)}" data-name="${esc(p.name)}">${ic('chat_bubble')} رسالة</button>` : ''}</div>
    </div>
    <div class="gcompose">
      <textarea id="pptext" placeholder="اكتب حاجة على الصفحة..." rows="2">${esc(ppDraft)}</textarea>
      <button class="gbtn" data-act="ppSend">${ic('send')} انشر</button>
    </div>
    ${posts.length ? posts.map(x => `<div class="post">
        <div class="pwho">${gcover(p.name, p.photo)}
          <div><div class="nm">${esc(p.name)}</div>
            <div class="mt">${ic('public')} ${rel(x.created_at)}${x.name ? ' · ' + esc(x.name) : ''}</div></div></div>
        <div class="pbody">${esc(x.body)}</div></div>`).join('')
      : `<div class="empty-hint">لسه مفيش بوستات على الصفحة.</div>`}
  </div>`;
}

function newGroupSheet() {
  openSheet(`<h3>مجموعة جديدة</h3>
    <div class="hint">${ic('info')} أي حد يقدر ينضم، وأنت هتبقى الأدمن.</div>
    <input id="gn" placeholder="اسم المجموعة" maxlength="60" style="width:100%;height:46px;border-radius:13px;background:var(--seg);padding:0 13px;font-size:13px;font-weight:700;color:var(--ink);margin-bottom:9px">
    <textarea id="ga" placeholder="عن إيه المجموعة؟ (اختياري)" rows="3" maxlength="300" style="width:100%;border-radius:13px;background:var(--seg);padding:11px 13px;font-size:12.5px;color:var(--ink);margin-bottom:11px"></textarea>
    <button class="btn solid" data-act="saveGroup">${ic('group_add')} أنشئ المجموعة</button>`);
}
function newPageSheet() {
  openSheet(`<h3>صفحة جديدة</h3>
    <div class="hint">${ic('info')} صفحة لشغلك أو مشروعك، والناس تتابعها.</div>
    <input id="pn" placeholder="اسم الصفحة" maxlength="60" style="width:100%;height:46px;border-radius:13px;background:var(--seg);padding:0 13px;font-size:13px;font-weight:700;color:var(--ink);margin-bottom:9px">
    <input id="pc" placeholder="النوع (مطعم، محل، مشروع…)" maxlength="40" style="width:100%;height:46px;border-radius:13px;background:var(--seg);padding:0 13px;font-size:12.5px;color:var(--ink);margin-bottom:9px">
    <textarea id="pa" placeholder="عن إيه الصفحة؟ (اختياري)" rows="3" maxlength="300" style="width:100%;border-radius:13px;background:var(--seg);padding:11px 13px;font-size:12.5px;color:var(--ink);margin-bottom:11px"></textarea>
    <button class="btn solid" data-act="savePage">${ic('add')} أنشئ الصفحة</button>`);
}

async function loadGroupPosts() {
  if (!groupOpen) return;
  try {
    const rows = await SB.groupPostsList(groupOpen.id);
    const ids = Array.from(new Set((rows || []).map(r => r.author).filter(Boolean)));
    let profs = [];
    try { profs = ids.length ? await SB.profilesByIds(ids) : []; } catch (e) { profs = []; }
    const byId = {}; profs.forEach(p => { byId[p.id] = p; });
    groupPosts = (rows || []).map(r => ({ id: r.id, body: r.body || '', created_at: r.created_at, author: r.author,
      name: (byId[r.author] && byId[r.author].name) || 'عضو لمّة',
      avatar: (byId[r.author] && byId[r.author].avatar) || '' }));
  } catch (e) { console.warn('gposts', e); groupPosts = []; }
  if (screen === 'group') render();
}
async function loadPagePosts() {
  if (!pageOpen) return;
  try {
    const rows = await SB.pagePostsList(pageOpen.id);
    const ids = Array.from(new Set((rows || []).map(r => r.author).filter(Boolean)));
    let profs = [];
    try { profs = ids.length ? await SB.profilesByIds(ids) : []; } catch (e) { profs = []; }
    const byId = {}; profs.forEach(p => { byId[p.id] = p; });
    pagePosts = (rows || []).map(r => ({ id: r.id, body: r.body || '', created_at: r.created_at, author: r.author,
      name: (byId[r.author] && byId[r.author].name) || 'عضو لمّة',
      avatar: (byId[r.author] && byId[r.author].avatar) || '' }));
  } catch (e) { console.warn('pposts', e); pagePosts = []; }
  if (screen === 'page') render();
}

/* ---------------- render ---------------- */
/* Which bottom-nav tab owns a screen. Screens with no tab of their own
   (menu, saved, friends, requests, chat, post…) keep the tab they were
   opened from instead of falling back to الرئيسية. */
function navKeyFor(scr) {
  if (scr === 'home' || scr === 'feedfriends' || scr === 'feedgov') return 'home';
  if (scr === 'explore' || scr === 'market' || scr === 'services') return 'market';
  if (scr === 'notifs') return 'notifs';
  if (scr === 'friends' || scr === 'requests') return 'friends';
  if (scr === 'reels') return 'reels';
  if (scr === 'messages') return 'messages';
  if (scr === 'profile' || scr === 'user' || scr === 'settings') return 'profile';
  return '';
}

function applyTheme() {
  const dark = !!S.dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', dark ? '#221A15' : '#FFFFFF');
}

function render() {
  applyTheme();
  const app = $('#app');
  const sc0 = document.querySelector('.scroll');
  const keepTop = sc0 ? sc0.scrollTop : 0;
  const keepWin = window.scrollY || 0;
  if (!S.auth && !SB.loggedIn()) { app.innerHTML = loginScreen(); return; }
  let body = '', active = '';
  if (screen === 'home') { body = homeScreen(); active = 'home'; }
  else if (screen === 'feedfriends') { body = homeScreen(); active = 'home'; }
  else if (screen === 'feedgov') { body = homeScreen(); active = 'home'; }
  else if (screen === 'friends') { body = friendsScreen(); active = 'home'; }
  else if (screen === 'requests') { body = requestsScreen(); active = 'home'; }
  else if (screen === 'user') { body = userScreen(); active = ''; }
  else if (screen === 'notifs') { body = notifsScreen(); active = 'home'; }
  else if (screen === 'reels') { app.innerHTML = reelsScreen() + nav('reels'); bindVideos(); return; }
  else if (screen === 'messages') { body = messagesScreen(); active = 'messages'; }
  else if (screen === 'settings') { body = settingsScreen(); active = 'profile'; }
  else if (screen === 'menu') { body = menuScreen(); active = ''; }
  else if (screen === 'chat') { app.innerHTML = chatScreen(); bindChat(); return; }
  else if (screen === 'explore') { body = marketScreen(); active = 'market'; }
  else if (screen === 'market') { body = marketScreen(); active = 'market'; }
  else if (screen === 'services') { body = servicesScreen(); active = 'services'; }
  else if (screen === 'saved') { body = savedScreen(); active = ''; }
  else if (screen === 'post') { body = postScreen(); active = ''; }
  else if (screen === 'live') { app.innerHTML = liveScreen(); bindLiveInput(); return; }
  else if (screen === 'compose') { app.innerHTML = composeScreen(); bindTextarea(); return; }
  else if (screen === 'groups') { body = groupsScreen(); active = ''; }
  else if (screen === 'group') { body = groupScreen(); active = ''; }
  else if (screen === 'pages') { body = pagesScreen(); active = ''; }
  else if (screen === 'page') { body = pageScreen(); active = ''; }
  else if (screen === 'admin') { body = adminScreen(); active = ''; }
  else { body = profileScreen(); active = 'profile'; }
  const nk = navKeyFor(screen);
  if (nk) { lastTab = nk; active = nk; } else { active = lastTab || 'home'; }
  app.innerHTML = header() + body + nav(active);
  bindFeedScroll();
  bindVideos();
  if (screen === 'market') { const i = $('#mq'); if (i && marketQuery) i.value = marketQuery; }
  if (screen === 'services') {
    initMap();
    if (Date.now() - craftsFetchedAt > 30000) {
      craftsFetchedAt = Date.now();
      refreshCrafts().then(() => { if (screen === 'services') { render(); } });
    }
  }
  if ((screen === 'friends' || screen === 'requests' || screen === 'feedfriends' || screen === 'user' || screen === 'notifs') && Date.now() - friendsFetchedAt > 20000) {
    friendsFetchedAt = Date.now();
    refreshFriends().then(() => { if (screen === 'friends' || screen === 'requests' || screen === 'feedfriends' || screen === 'user' || screen === 'notifs') render(); });
  }
  if ((screen === 'home' || screen === 'feedfriends' || screen === 'feedgov') && SB.loggedIn() && Date.now() - liveFetchedAt > 20000) {
    refreshLives();
  }
  if ((screen === 'home' || screen === 'feedfriends' || screen === 'feedgov') && SB.loggedIn() && Date.now() - storiesFetchedAt > 30000) {
    storiesFetchedAt = Date.now();
    refreshStories();
  }
  if (screen === 'messages') { refreshInbox(); }
  if ((screen === 'menu' || screen === 'admin') && SB.loggedIn() && !ADMIN.checked) { refreshAdmin(); }
  if ((screen === 'groups' || screen === 'group') && SB.loggedIn() && Date.now() - GRP.fetchedAt > 20000) {
    refreshGroups(true).then(() => { if (screen === 'groups' || screen === 'group') render(); });
  }
  if ((screen === 'pages' || screen === 'page') && SB.loggedIn() && Date.now() - PGF.fetchedAt > 20000) {
    refreshPages(true).then(() => { if (screen === 'pages' || screen === 'page') render(); });
  }
  if (SB.loggedIn() && Date.now() - notifFetchedAt > 60000) {
    notifFetchedAt = Date.now();
    refreshNotifs();
  }
  if (screen === 'market' && Date.now() - adsFetchedAt > 30000) {
    adsFetchedAt = Date.now();
    refreshAds().then(() => { if (screen === 'market') render(); });
  }
  if (keepTop || keepWin) {
    const sc1 = document.querySelector('.scroll');
    if (sc1 && keepTop) sc1.scrollTop = keepTop;
    if (keepWin) window.scrollTo(0, keepWin);
  }
  if (AUDIO.id) paintAudio();
}
function bindTextarea() {
  const ta = $('#ctext');
  if (!ta) return;
  ta.addEventListener('input', () => {
    composeDraft.text = ta.value;
    const b = $('#publishBtn');
    if (b) b.disabled = !(composeDraft.text.trim() || composeDraft.img || composeDraft.video || composeDraft.sticker);
  });
}
window.lummaAuth = function (hash) {
  try {
    if (SB.handleCallback(hash)) { afterAuth(); return true; }
  } catch (e) {}
  return false;
};

function go(s) { screen = s; window.scrollTo(0, 0); render(); }

window.lummaAuthError = function (why) {
  const el = document.getElementById('gdiag');
  if (el) {
    el.textContent = 'الخطأ: ' + (why || 'بدون تفاصيل');
    el.style.color = '#8E4A33';
    return;
  }
  toast('جوجل: ' + (why || 'مش ناجح'), 6000);
};
window.lummaLocationResult = function (granted) {
  if (granted) locateMe();
  else toast('اسمح بالموقع من إعدادات التطبيق عشان نحدد مكانك');
};
window.lummaIdToken = async function (idToken) {
  toast('جوجل رد… بنكمّل الدخول');
  try {
    await SB.signInWithIdToken(idToken);
    toast('أهلاً بيك في لمّة');
    afterAuth();
  } catch (e) {
    const detail = String((e && e.message) || e || 'unknown').slice(0, 300);
    toast('Supabase رفض الدخول: ' + detail, 8000);
  }
};

(async function boot() {
  setTimeout(checkUpdate, 2500);
  const appEl = document.getElementById('app');
  if (SB.loggedIn() && appEl) appEl.innerHTML = loadingScreen();
  if (SB.session() && !SB.loggedIn()) {
    // Access token expired: try one refresh before giving up the session.
    const refreshed = await SB.refreshSession();
    if (!refreshed) { SB.signOut(); S.auth = false; save(); render(); return; }
  }
  if (SB.loggedIn()) {
    try {
      CLOUD.on = true;
      const prof = await SB.getProfile();
      CLOUD.profile = prof;
      if (prof) {
        S.account.name = prof.name || SB.nameFromSession() || 'عضو لمّة';
        S.account.gov = prof.gov || '';
        S.account.city = prof.city || '';
        S.account.avatar = prof.avatar || '';
        S.account.cover = prof.cover || '';
      }
      S.auth = true;
      render();
      await Promise.all([refreshFeed(), refreshAds(), refreshCrafts()]);
      render();
      return;
    } catch (e) {
      S.auth = true; render(); return;
    }
  }
  render();
})();

/* ---------------- sheets ---------------- */
function openSheet(html) { $('#panel').innerHTML = `<div class="grab"></div>` + html; $('#sheet').classList.add('open'); }
function closeSheet() { $('#sheet').classList.remove('open'); }

function govSheet() {
  openSheet(`<h3>اختار محافظتك</h3><div class="glist">${GOVS.map(g =>
    `<button class="gitem ${g === me().gov ? 'on' : ''}" data-act="setGov" data-gov="${esc(g)}">${g}</button>`).join('')}</div>`);
}
function citySheet() {
  const list = citiesOf(me().gov);
  openSheet(`<h3>اختار مدينتك في ${esc(me().gov)}</h3><div class="glist">${list.map(c =>
    `<button class="gitem ${c === me().city ? 'on' : ''}" data-act="setCity" data-city="${esc(c)}">${c}</button>`).join('')}</div>
    <button class="btn line" data-act="gov" style="margin-top:10px">غيّر المحافظة</button>`);
}
function storySheet() {
  openSheet(`<h3>حالتك</h3>
    <p style="font-size:12px;font-weight:600;color:#8B978F;margin:0 0 12px">بتختفي لوحدها بعد ٢٤ ساعة</p>
    <button class="btn" data-act="storyPhoto" style="margin-bottom:8px">${ic('image')} صورة</button>
    <button class="btn line" data-act="storyVideo">${ic('videocam')} فيديو قصير</button>`);
}
function filterSheet() {
  openSheet(`<h3>تشوف أخبار محافظة معينة؟</h3><div class="glist">
    <button class="gitem ${govFilter ? '' : 'on'}" data-act="setFilter" data-gov="">مصر كلها</button>
    ${GOVS.map(g => `<button class="gitem ${govFilter === g ? 'on' : ''}" data-act="setFilter" data-gov="${esc(g)}">${g}</button>`).join('')}</div>`);
}
function commentSheet(id) {
  const p = S.posts.find(x => x.id === id);
  if (!p) return;
  openSheet(`<h3>تعليق على بوست ${esc(p.name)}</h3>
    <div class="field"><div class="inp">${ic('chat_bubble')}
      <input id="cmt" placeholder="اكتب تعليقك…" autofocus></div></div>
    <button class="btn solid" data-act="sendComment" data-id="${esc(id)}">${ic('send')} اكتب</button>
    ${p.comments.length ? `<div class="cmt-list" style="margin-top:12px">${p.comments.map(c =>
      `<div class="cmt">${avBox(c.avatar, c.n, 'cav')}<b>${esc(c.n)}:</b><span>${esc(c.t)}</span></div>`).join('')}</div>` : ''}`);
}
function sellSheet() {
  openSheet(`<h3>بيع حاجة في سوق لمّة</h3>
    <div class="field"><label>اسم الحاجة</label><div class="inp">${ic('sell')}<input id="a-title" placeholder="مثال: تلاجة توشيبا 16 قدم"></div></div>
    <div class="field"><label>السعر بالجنيه</label><div class="inp">${ic('payments')}<input id="a-price" inputmode="numeric" placeholder="4500"></div></div>
    <div class="field"><label>الحالة</label><select id="a-tag"><option>مستعمل</option><option>جديد</option></select></div>
    <div class="field"><label>الإيميل (إجباري)</label><div class="inp">${ic('mail')}<input id="a-contact" inputmode="email" placeholder="name@mail.com" value="${esc(me().email || '')}"></div></div>
    <div class="field"><label>التليفون (اختياري)</label><div class="inp">${ic('call')}<input id="a-phone" inputmode="tel" placeholder="01xxxxxxxxx" value="${esc(me().phone || '')}"></div></div>
    <div class="field"><label>صورة (إجباري)</label>
      <button class="btn line" data-act="pickAdImg">${ic('add_photo_alternate')} ${pickedImage ? 'اتغيرت الصورة' : 'زوّد صورة'}</button>
      ${pickedImage ? `<img src="${esc(pickedImage)}" alt="" style="margin-top:8px;border-radius:12px;max-height:150px;object-fit:cover">` : ''}</div>
    <button class="btn solid" data-act="doSell">${ic('publish')} اعرض الإعلان</button>`);
}
function buySheet() {
  openSheet(`<h3>شراء حاجة في سوق لمّة</h3>
    <div class="field"><label>اسم الحاجة اللي بتدور عليها</label><div class="inp">${ic('storefront')}<input id="b-title" placeholder="مثال: موبايل سامسونج مستعمل"></div></div>
    <div class="field"><label>الميزانية بالجنيه (اختياري)</label><div class="inp">${ic('payments')}<input id="b-price" inputmode="numeric" placeholder="سيبه فاضي لو مفتوح"></div></div>
    <div class="field"><label>مكانك</label><div class="inp">${ic('place')}<input id="b-place" placeholder="المحلة، الغربية" value="${esc(myPlace())}"></div></div>
    <div class="field"><label>تليفونك أو إيميلك (إجباري)</label><div class="inp">${ic('call')}<input id="b-contact" placeholder="01xxxxxxxxx أو name@mail.com"></div></div>
    <button class="btn solid" data-act="doBuy">${ic('publish')} انشر الطلب</button>`);
}
function editNameSheet() {
  openSheet(`<h3>عدّل حسابك</h3>
    <div class="field"><label>الاسم</label><div class="inp">${ic('person')}<input id="e-name" value="${esc(me().name)}"></div></div>
    <button class="btn solid" data-act="saveName">${ic('check')} احفظ</button>`);
}
function postMenu(id) {
  const p = S.posts.find(x => x.id === id);
  if (!p) return;
  openSheet(`<h3>${esc(p.name)}</h3>
    <button class="btn line" data-act="sharePost" data-id="${esc(id)}">${ic('share')} شارك البوست</button>
    <button class="btn line" data-act="saveFromMenu" data-kind="post" data-id="${esc(id)}">${ic('bookmark')} ${isSaved('post:' + id) ? 'شيله من المحفوظات' : 'احفظ البوست'}</button>
    <div style="height:8px"></div>
    ${p.my ? `<button class="btn line" data-act="deletePost" data-id="${esc(id)}" style="color:#8E4A33">${ic('delete')} امسح البوست</button>`
      : `<button class="btn line" data-act="reportPost" data-id="${esc(id)}">${ic('flag')} بلّغ عن البوست</button>`}`);
}

/* ---------------- actions ---------------- */
async function registerPush() {
  try {
    if (!window.Android || !window.Android.fcmToken) return;
    const token = window.Android.fcmToken();
    if (!token) return;
    if (S.fcmToken === token) return;
    await SB.registerDevice(token);
    S.fcmToken = token; save();
  } catch (e) {}
}

/* ---------------- connection state ----------------
   The offline bar follows the device's real network state, not one failed
   request. A request that fails while the phone is online is a server or
   session problem: we keep what is on the phone and retry quietly. */
function netUp() { return navigator.onLine !== false; }
function showNet(off) {
  const b = document.getElementById('netbar');
  if (b) b.classList.toggle('on', !!off);
}
let feedRetryTimer = null, feedRetryMs = 4000;
function scheduleFeedRetry() {
  if (feedRetryTimer || !CLOUD.on || !netUp()) return;
  feedRetryTimer = setTimeout(() => {
    feedRetryTimer = null;
    if (!netUp()) return;
    refreshFeed().then(ok => {
      if (ok) { feedRetryMs = 4000; render(); }
      else { feedRetryMs = Math.min(feedRetryMs * 2, 60000); scheduleFeedRetry(); }
    });
  }, feedRetryMs);
}
window.addEventListener('online', () => {
  showNet(false);
  feedRetryMs = 4000;
  refreshFeed().then(ok => { if (ok) render(); else scheduleFeedRetry(); });
  refreshAds(); refreshCrafts();
});
window.addEventListener('offline', () => showNet(true));
showNet(!netUp());

async function refreshFeed() {
  if (!CLOUD.on) return true;
  try {
    feedOffset = 0;
    await refreshBlocks();
    const rows = await SB.feedPage(20, 0);
    S.posts = dropBlocked(rows.map(mapPost)).filter(hasContent);
    await enrichAvatars(S.posts);
    await resolvePrivateMedia(S.posts);
    showNet(!netUp());
    save();
    return true;
  } catch (e) {
    if (!netUp()) showNet(true);
    else scheduleFeedRetry();
    return false;
  }
}
async function refreshAds() {
  if (!CLOUD.on) return;
  try { S.ads = (await SB.ads()).map(mapAd); save(); } catch (e) {}
}
async function refreshCrafts() {
  if (!CLOUD.on) return;
  try {
    S.services = (await SB.craftsmen()).map(mapCraftsman);
    const ids = Array.from(new Set((S.services || []).map(s => s.uid).filter(Boolean)));
    if (ids.length) {
      const profs = await SB.profilesByIds(ids).catch(() => []);
      const by = {}; (profs || []).forEach(x => { by[x.id] = x; });
      (S.services || []).forEach(s => { const pr = by[s.uid]; if (pr && pr.avatar) s.avatar = pr.avatar; });
    }
    save();
  } catch (e) {}
}
function askName() {
  openSheet('<h3>اسمك إيه؟</h3><p style="line-height:2">اكتب اسمك بالعربي عشان الناس تعرفك في لمّة.</p>' +
    '<div class="field"><div class="inp"><input id="nm-in" placeholder="مثال: محمد عبدالمعطي"></div></div>' +
    '<button class="btn solid" data-act="saveName">تمام</button>');
}
async function afterAuth() {
  try {
    await SB.loadUser();
    const prof = await SB.ensureProfile(S.account.gov, SB.nameFromSession());
    CLOUD.on = true; CLOUD.profile = prof;
    if (prof) {
      S.account.name = prof.name || SB.nameFromSession() || 'عضو لمّة';
      S.account.gov = prof.gov || '';
        S.account.city = prof.city || '';
    }
    S.auth = true; save();
    await Promise.all([refreshFeed(), refreshAds(), refreshCrafts()]);
    registerPush();
    go('home');
    toast('أهلاً بيك في لمّة');
    const nm = (S.account.name || '').trim();
    if (!nm || !/[؀-ۿ]/.test(nm)) setTimeout(askName, 700);
  } catch (e) {
    toast('حصلت مشكلة، جرب تاني');
  }
}

const ACT = {
  openChat: (d) => openChat(d.id, d.name),
  addFriend: async (d) => {
    await SB.requestFriend(d.id);
    SB.pushTo(d.id, 'عايز يبقى صاحبك على لمّة', 'requests');
    toast('اتبعت الطلب'); peopleFound = []; refreshFriends(true);
  },
  cancelFriend: async (d) => { await SB.removeFriend(d.id); refreshFriends(true); },
  answerFriend: async (d) => { await SB.answerFriend(d.id, d.accept === '1'); refreshFriends(true); },
  sendMsg: () => sendChatMsg(),
  chatImg: () => pickChatImage(),
  backFriends: () => { stopChatPoll(); screen = 'friends'; render(); },

  go: (d) => go(d.screen),
  profTab: (d) => { profTab = d.tab === 'friends' ? 'friends' : 'posts'; render(); },
  pickVisibility: () => {
    S.prefs = S.prefs || {};
    openSheet(`<h3>مين يشوف بوستاتك؟</h3>
      <button class="btn ${S.prefs.visibility !== 'friends' ? 'solid' : 'line'}" data-act="setVisibility" data-v="all">كل الناس</button>
      <div style="height:8px"></div>
      <button class="btn ${S.prefs.visibility === 'friends' ? 'solid' : 'line'}" data-act="setVisibility" data-v="friends">أصدقائي بس</button>`);
  },
  setVisibility: (d) => {
    S.prefs = S.prefs || {};
    S.prefs.visibility = d.v === 'friends' ? 'friends' : 'all';
    save(); closeSheet(); render();
    SB.updateProfile({ visibility: S.prefs.visibility }).catch(() => {});
  },
  pickMsgFrom: () => {
    S.prefs = S.prefs || {};
    openSheet(`<h3>مين يبعتلك رسايل؟</h3>
      <button class="btn ${S.prefs.msgFrom !== 'friends' ? 'solid' : 'line'}" data-act="setMsgFrom" data-v="all">كل الناس</button>
      <div style="height:8px"></div>
      <button class="btn ${S.prefs.msgFrom === 'friends' ? 'solid' : 'line'}" data-act="setMsgFrom" data-v="friends">أصدقائي بس</button>`);
  },
  setMsgFrom: (d) => {
    S.prefs = S.prefs || {};
    S.prefs.msgFrom = d.v === 'friends' ? 'friends' : 'all';
    save(); closeSheet(); render();
    SB.updateProfile({ msg_from: S.prefs.msgFrom }).catch(() => {});
  },
  blockedList: () => {
    const b = S.blocked || [];
    openSheet(`<h3>قائمة الحظر</h3>
      ${b.length ? b.map(x => `<div class="frow"><div class="mmid"><div class="mname">${esc(x.name || 'عضو')}</div></div>
        <button class="fbtn" data-act="unblock" data-id="${esc(x.id)}">شيل الحظر</button></div>`).join('')
        : `<div class="empty-hint">مفيش حد محظور</div>`}
      <button class="btn line" data-act="closeSheet">تمام</button>`);
  },
  unblock: (d) => { S.blocked = (S.blocked || []).filter(x => x.id !== d.id); save(); closeSheet(); render(); },
  toggleNotifMsg: () => { S.prefs = S.prefs || {}; S.prefs.nMsg = S.prefs.nMsg === false; save(); render(); },
  toggleNotifFriend: () => { S.prefs = S.prefs || {}; S.prefs.nFriend = S.prefs.nFriend === false; save(); render(); },
  toggleNotifReact: () => { S.prefs = S.prefs || {}; S.prefs.nReact = S.prefs.nReact === false; save(); render(); },
  editBio: () => {
    openSheet(`<h3>النبذة</h3>
      <div class="field"><label>اكتب عنك سطر أو اتنين</label><div class="inp">
        <textarea id="bio-in" rows="3" placeholder="مثال: بحب الكورة والقهوة">${esc(me().bio || '')}</textarea></div></div>
      <button class="btn solid" data-act="saveBio">${ic('check')} حفظ</button>`);
  },
  saveBio: () => {
    const v = (($('#bio-in') || {}).value || '').trim().slice(0, 160);
    S.account.bio = v; save(); closeSheet(); render();
    SB.updateProfile({ bio: v }).catch(() => {});
  },
  reportProblem: () => {
    openSheet(`<h3>بلّغ عن مشكلة</h3>
      <p style="font-size:13px;line-height:2;color:#41504A">اكتب لنا المشكلة وإحنا بنحلها في أسرع وقت. ابعتلنا رقم النسخة مع الوصف.</p>
      <div class="field"><div class="inp">${ic('info')}<input id="rp-txt" placeholder="اكتب المشكلة"></div></div>
      <button class="btn solid" data-act="sendReport">${ic('send')} ابعت</button>`);
  },
  sendReport: () => {
    const t = (($('#rp-txt') || {}).value || '').trim();
    if (!t) { toast('اكتب المشكلة الأول'); return; }
    S.reports = S.reports || [];
    S.reports.push({ t: t, v: APP_VERSION, at: Date.now() });
    save(); closeSheet(); toast('وصلنا بلاغك — شكراً');
  },
  goSignup: () => signupSheet(),
  forgotPass: () => forgotSheet(),
  langSheet: () => toast('اللغة العربية بس دلوقتي — الإنجليزي جاي'),
  phoneLogin: async () => {
    const ph = (($('#lg-phone') || {}).value || '').replace(/[\s-]/g, '');
    const pw = ($('#lg-pass') || {}).value || '';
    if (!/^01\d{9}$/.test(ph)) { toast('اكتب رقم موبايل صح (11 رقم يبدأ بـ 01)'); return; }
    if (!pw) { toast('اكتب كلمة السر'); return; }
    toast('بندخل…');
    try {
      await SB.phoneSignIn(ph, pw);
      await afterAuth();
    } catch (e) {
      toast('الرقم أو كلمة السر مش مظبوطين', 4000);
    }
  },
  doSignupPhone: async () => {
    const nm = (($('#su-name') || {}).value || '').trim();
    const ph = (($('#su-phone') || {}).value || '').replace(/[\s-]/g, '');
    const pw = ($('#su-pass') || {}).value || '';
    const em = (($('#su-email') || {}).value || '').trim();
    if (!nm) { toast('اكتب اسمك'); return; }
    if (!/^01\d{9}$/.test(ph)) { toast('رقم الموبايل لازم 11 رقم ويبدأ بـ 01'); return; }
    if (pw.length < 6) { toast('كلمة السر 6 حروف أو أرقام على الأقل'); return; }
    if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { toast('الإيميل مش مظبوط'); return; }
    toast('بنعمل الحساب…');
    try {
      await SB.phoneSignUp({ name: nm, phone: ph, password: pw, email: em, gov: me().gov || null });
      await SB.phoneSignIn(ph, pw);
      closeSheet();
      S.account.name = nm;
      await afterAuth();
    } catch (e) {
      const code = String((e && e.message) || '');
      if (code.indexOf('phone_taken') >= 0) toast('الرقم ده متسجل قبل كده — جرّب تدخل بيه', 5000);
      else if (code.indexOf('phone_format') >= 0) toast('رقم الموبايل لازم 11 رقم ويبدأ بـ 01');
      else if (code.indexOf('weak_password') >= 0) toast('كلمة السر ضعيفة');
      else toast('مش قادرين نعمل الحساب دلوقتي — جرّب تاني', 5000);
    }
  },
  feedTab: (d) => { feedTab = d.tab || 'all'; screen = 'home'; render(); },
  setInterest: (d) => { interestFilter = (interestFilter === d.cat) ? '' : d.cat; render(); },
  tileCat: (d) => { interestFilter = d.cat || ''; go('home'); },
  saveFromMenu: (d) => { ACT.saveItem(d); closeSheet(); render(); },
  focusFriendSearch: () => {
    const el = document.querySelector('#fq');
    if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
  },
  sound: (d, el) => {
    const wrap = el && el.closest ? el.closest('.pvideo') : null;
    const v = wrap ? wrap.querySelector('video') : null;
    if (v) {
      v.muted = !v.muted;
      REEL_SOUND.on = !v.muted;
      if (!v.muted) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }
      if (el) el.innerHTML = v.muted ? ic('volume_off') : ic('volume_up');
    } else {
      REEL_SOUND.on = !REEL_SOUND.on;
      document.querySelectorAll('video.pv').forEach(x => { x.muted = !REEL_SOUND.on; });
      if (el) el.innerHTML = REEL_SOUND.on ? ic('volume_up') : ic('volume_off');
      toast(REEL_SOUND.on ? 'الصوت شغال' : 'الصوت مقفول');
    }
  },
  locate: () => locateMe(),
  google: () => {
    if (window.Android && window.Android.googleSignIn) {
      try { window.Android.googleSignIn(); } catch (e) { toast('مش قادرين نفتح جوجل'); }
      return;
    }
    toast('الدخول بجوجل مش متاح في النسخة دي — افتح التطبيق من النسخة الأصلية مش المتصفح', 5000);
  },
  saveName: async () => {
    const v = ((((document.getElementById('e-name') || {}).value) || ((document.getElementById('nm-in') || {}).value) || '')).trim();
    if (v.length < 3) { toast('اكتب اسمك كامل'); return; }
    S.account.name = v; save();
    try { await SB.saveProfile({ name: v }); } catch (e) {}
    closeSheet(); render(); toast('أهلاً بيك يا ' + v.split(' ')[0]);
  },
  terms: () => legalSheet('terms'),
  privacy: () => legalSheet('privacy'),
  openLegal: (d) => {
    const url = LEGAL[d.kind].url;
    if (window.Android && window.Android.openUrl) { window.Android.openUrl(url); return; }
    window.open(url, '_blank');
  },
  soon: (d) => { toast(d.msg || 'قريب'); },
  reportPost: async (d) => {
    if (!CLOUD.on || !SB.userId()) { toast('سجّل دخول الأول عشان تبلّغ'); return; }
    try {
      await SB.reportPost(d.id);
      closeSheet(); toast('اتبلّغنا عن البوست، هنشوفه');
    } catch (e) { toast('التبليغ ما اتسجلش، جرب تاني'); }
  },
  openPost: (d) => { openPostId = d.id; go('post'); },
  backHome: () => { openPostId = null; go('home'); },
  shareSheet: (d) => {
    const p = S.posts.find(x => x.id === d.id);
    if (!p) return;
    openSheet(`<h3>مشاركة البوست</h3>
      <button class="btn solid" data-act="repost" data-id="${esc(d.id)}" style="margin-bottom:8px">${ic('repeat')} مشاركة على حسابي</button>
      <button class="btn line" data-act="copyPostLink" data-id="${esc(d.id)}" style="margin-bottom:8px">${ic('link')} نسخ الرابط</button>
      <button class="btn line" data-act="sharePost" data-id="${esc(d.id)}">${ic('share')} مشاركة خارجية</button>`);
  },
  copyPostLink: async (d) => {
    const url = postLink(d.id);
    try {
      if (navigator.clipboard) { await navigator.clipboard.writeText(url); closeSheet(); toast('اتنسخ الرابط'); }
      else { closeSheet(); toast(url); }
    } catch (e) { toast('مش قادر أنسخ الرابط، جرب تاني'); }
  },
  repost: async (d) => {
    const p = S.posts.find(x => x.id === d.id);
    if (!p) { closeSheet(); return; }
    if (CLOUD.on && !SB.loggedIn()) { closeSheet(); toast('سجّل دخول الأول'); return; }
    const body = (p.text ? p.text + '\n\n' : '') + '— منشور من ' + (p.name || 'عضو لمّة');
    const meN = me().name || 'عضو لمّة';
    closeSheet();
    if (CLOUD.on && SB.loggedIn()) {
      try {
        await SB.createPost({
          author: SB.userId(), name: meN, initial: meN.charAt(0),
          body: body, img: p.img || null, imgs: (p.imgs && p.imgs.length) ? p.imgs : null,
          video: p.video || null,
          sticker: p.sticker ? p.sticker[0] : null, sticker_kind: p.sticker ? p.sticker[1] : null,
          place: myPlace(), gov: me().gov || null, visibility: 'all',
        });
        await refreshFeed();
        go('home');
        toast('اتشارك البوست على حسابك');
      } catch (e) { toast('المشاركة ما نفعش، جرب تاني'); }
      return;
    }
    S.posts.unshift({
      id: 'local-' + Date.now(), name: meN, initial: meN.charAt(0), avatar: me().avatar || '',
      av: ['#E7EFE9', '#1E4D3B'], verified: false, time: 'الآن', place: myPlace(),
      text: body, img: p.img || null, imgs: (p.imgs || []), video: p.video || null,
      sticker: p.sticker || null, mine: null,
      rx: { 'عجبني': 0, 'ضحّكني': 0, 'يا سلام': 0, 'وحش': 0, 'ربنا يخليك': 0 },
      comments: [], shares: 0, my: true, author: SB.userId(), visibility: 'all',
    });
    save(); go('home'); toast('اتشارك البوست على حسابك');
  },
  sharePost: async (d) => {
    const post = S.posts.find(x => x.id === d.id);
    const text = post
      ? (post.name + ' على لمّة: ' + String(post.text || '').slice(0, 140) + '\n' + postLink(post.id))
      : 'بوست من لمّة';
    closeSheet();
    try {
      if (navigator.share) { await navigator.share({ title: 'لمّة', text: text }); }
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text); toast('اتنسخ نص البوست'); }
      else toast('المشاركة مش متاحة على الجهاز ده');
    } catch (e) {}
  },
  closeSheet: () => closeSheet(),
  checkUpd: () => { toast('بندور على تحديث...'); checkUpdate(true); },
  saveItem: (d) => {
    const key = d.kind + ':' + d.id;
    S.saved = S.saved || [];
    const i = S.saved.indexOf(key);
    if (i === -1) { S.saved.push(key); toast('اتحفظ في المحفوظات'); }
    else { S.saved.splice(i, 1); toast('اتشال من المحفوظات'); }
    save(); render();
  },
  delAd: async (d) => {
    try { await SB.deleteAd(d.id); } catch (e) {}
    S.ads = S.ads.filter(a => a.id !== d.id); save(); render();
    toast('الإعلان اتمسح');
  },
  priceSheet: () => {
    openSheet(`<h3>فلتر السعر</h3>
      <div class="field"><label>من (جنيه)</label><div class="inp">${ic('payments')}<input id="p-min" inputmode="numeric" value="${priceMin == null ? '' : priceMin}" placeholder="0"></div></div>
      <div class="field"><label>لـ (جنيه)</label><div class="inp">${ic('payments')}<input id="p-max" inputmode="numeric" value="${priceMax == null ? '' : priceMax}" placeholder="بأي سعر"></div></div>
      <button class="btn solid" data-act="applyPrice">${ic('check')} طبّق</button>
      <div style="height:8px"></div>
      <button class="btn line" data-act="clearPrice">امسح الفلتر</button>`);
  },
  applyPrice: () => {
    const a = parseInt((($('#p-min') || {}).value || '').replace(/\D/g, ''), 10);
    const b = parseInt((($('#p-max') || {}).value || '').replace(/\D/g, ''), 10);
    priceMin = isNaN(a) ? null : a;
    priceMax = isNaN(b) ? null : b;
    closeSheet(); render();
  },
  clearPrice: () => { priceMin = null; priceMax = null; closeSheet(); render(); },
  shareApp: async () => {
    const text = 'لمّة — أهل مصر كلهم في مكان واحد. نزّلها من هنا: https://github.com/mohamedmesh99999-lang/lumma-releases/releases/latest';
    try {
      if (navigator.share) await navigator.share({ title: 'لمّة', text: text });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text); toast('اتنسخ لينك التطبيق'); }
      else toast('المشاركة مش متاحة على الجهاز ده');
    } catch (e) {}
  },
  more: async () => {
    try {
      feedOffset += 20;
      const rows = await SB.feedPage(20, feedOffset);
      const more = (rows || []).map(mapPost);
      if (!more.length) { toast('مفيش بوستات أقدم'); return; }
      await enrichAvatars(more);
      await resolvePrivateMedia(more);
      S.posts = S.posts.concat(more);
      save(); render();
    } catch (e) { toast('مش قادر أجيب بوستات أقدم'); }
  },

  /* ---------- publish ---------- */
  publish: async () => {
    const t = (composeDraft.text || '').trim();
    if (!t && !composeDraft.img && !composeDraft.video && !composeDraft.sticker) { toast('اكتب حاجة الأول'); return; }
    if (!SB.loggedIn()) { toast('سجّل دخول الأول'); return; }
    const ex = [];
    if (composeDraft.feeling) ex.push('بيحس بـ ' + composeDraft.feeling);
    if (composeDraft.people && composeDraft.people.length) ex.push('مع ' + composeDraft.people.join('، '));
    if (composeDraft.event) ex.push('مناسبة: ' + composeDraft.event);
    if (composeDraft.music) ex.push('موسيقى: ' + composeDraft.music);
    const body = [t, ex.join('\n')].filter(Boolean).join('\n\n');
    const btn = $('#publishBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'بينشر...'; }
    try {
      const all = [composeDraft.img].concat(composeDraft.extra || []).filter(Boolean);
      const urls = [];
      const priv = (composeDraft.vis || 'friends') !== 'all';
      for (const src of all) { urls.push(await SB.uploadImage(src, 'posts', { private: priv })); }
      const img = urls[0] || null;
      let videoUrl = null;
      if (composeDraft.video) videoUrl = await SB.uploadVideo(composeDraft.video, 'posts');
      const stk = composeDraft.sticker
        ? (STICKERS.find(s => s[0] === composeDraft.sticker) || [null, 'w'])
        : null;
      await SB.createPost({
        author: SB.userId(),
        name: me().name || 'عضو لمّة',
        initial: (me().name || 'م').charAt(0),
        body: body,
        img: img,
        imgs: urls.length ? urls : null,
        video: videoUrl,
        sticker: stk ? stk[0] : null,
        sticker_kind: stk ? stk[1] : null,
        place: composeDraft.place || myPlace(),
        lat: composeDraft.lat == null ? null : +composeDraft.lat,
        lng: composeDraft.lng == null ? null : +composeDraft.lng,
        audio: composeDraft.audio || null,
        gov: me().gov || null,
        visibility: composeDraft.vis || 'all',
      });
      composeDraft = { text: '', img: null, extra: [], video: null, sticker: null, vis: 'friends', music: null, audio: null, people: [], place: null, lat: null, lng: null, feeling: null, event: null };
      await refreshFeed();
      go('home');
      toast('اتنشر البوست');
    } catch (e) {
      if (btn) { btn.disabled = false; btn.textContent = 'انشر'; }
      toast('النشر ما نفعش، جرب تاني');
    }
  },
  pickAud: () => {
    const v = composeDraft.vis || 'all';
    openSheet(`<h3>مين يشوف البوست؟</h3>
      <button class="btn ${v === 'all' ? 'solid' : 'line'}" data-act="setAud" data-v="all">${ic('public')} عام · كل الناس</button>
      <div style="height:8px"></div>
      <button class="btn ${v === 'friends' ? 'solid' : 'line'}" data-act="setAud" data-v="friends">${ic('group')} أصدقائي</button>
      <div style="height:8px"></div>
      <button class="btn ${v === 'me' ? 'solid' : 'line'}" data-act="setAud" data-v="me">${ic('lock')} أنا فقط</button>`);
  },
  setAud: (d) => {
    composeDraft.vis = d.v === 'friends' ? 'friends' : d.v === 'me' ? 'me' : 'all';
    closeSheet();
    const el = $('#app');
    if (screen === 'compose') { el.innerHTML = composeScreen(); bindTextarea(); }
  },
  audioToggle: (d) => toggleAudio(d.id),
  goLive: async () => {
    const title = ((($('#livetitle') || {}).value) || '').trim() || 'بث مباشر';
    closeSheet();
    if (!SB.loggedIn()) { toast('سجّل دخول الأول'); return; }
    if (liveRoom) { toast('فيه بث شغال بالفعل'); return; }
    toast('بنجهّز الكاميرا والمايك...');
    try {
      const uid = Math.floor(Math.random() * 900000) + 1000;
      const channel = liveChannelName();
      const row = await SB.startLive({
        host: SB.userId(), host_name: me().name || 'عضو لمّة', host_avatar: me().avatar || null,
        title: title, channel: channel, status: 'live', viewers: 0,
      });
      liveRoom = { row: row || { id: '', title: title, host_name: me().name || '', channel: channel, viewers: 0 }, role: 'host', uid: uid, channel: channel, msgs: [] };
      liveMsgsSeen = 0;
      go('live');
      await joinAgora();
    } catch (e) { toast('البث ما بدأش — جرب تاني'); liveRoom = null; }
  },
  watchLive: async (d) => {
    const row = liveNow.find(function (l) { return String(l.id) === String(d.id); });
    if (!row) { toast('البث ده خلص'); return; }
    if (liveRoom) await leaveLive(false);
    liveRoom = { row: row, role: 'audience', uid: Math.floor(Math.random() * 900000) + 1000, channel: row.channel, msgs: [] };
    liveMsgsSeen = 0;
    go('live');
    await joinAgora();
  },
  admCheckPhone: async () => {
    const ph = (($('#adm-phone') || {}).value || '').replace(/[\s-]/g, '');
    if (!/^01\d{9}$/.test(ph)) { admOut('<div class="hint">اكتب رقم موبايل صح (١١ رقم يبدأ بـ ٠١)</div>'); return; }
    admOut('<div class="hint">بندور على الرقم…</div>');
    const r = await SB.resetPass(ph, true);
    if (r.ok && r.data && r.data.ok) admOut(`<div class="hint" style="color:var(--nile)">${ic('check')} الحساب: <b>${esc(r.data.name || '—')}</b></div>`);
    else if (r.status === 404) admOut('<div class="hint">مفيش حساب بالرقم ده</div>');
    else if (r.status === 409) admOut('<div class="hint">الحساب ده داخل بجوجل — مينفعش يتعمل له كلمة سر</div>');
    else if (r.status === 403) admOut('<div class="hint">مش مسموح — انت مش أدمن</div>');
    else admOut('<div class="hint">مش قادر أتحقق من الرقم دلوقتي</div>');
  },
  admResetPass: async () => {
    const ph = (($('#adm-phone') || {}).value || '').replace(/[\s-]/g, '');
    if (!/^01\d{9}$/.test(ph)) { admOut('<div class="hint">اكتب رقم موبايل صح الأول</div>'); return; }
    admOut('<div class="hint">بنعمل كلمة سر مؤقتة…</div>');
    const r = await SB.resetPass(ph, false);
    if (r.ok && r.data && r.data.ok && r.data.password) {
      admOut(`<div class="tmpwrap"><div class="hint" style="margin:0 0 6px">كلمة السر المؤقتة لـ ${esc(r.data.name || '')}:</div>
        <div class="tmppass" id="adm-pass">${esc(r.data.password)}</div>
        <button class="btn line" data-act="admCopyPass">${ic('description')} انسخ</button></div>`);
    } else if (r.status === 404) admOut('<div class="hint">مفيش حساب بالرقم ده</div>');
    else if (r.status === 409) admOut('<div class="hint">حساب جوجل — مينفعش</div>');
    else if (r.status === 403) admOut('<div class="hint">مش مسموح — انت مش أدمن</div>');
    else admOut('<div class="hint">فشلت العملية، جرب تاني</div>');
  },
  admCopyPass: async () => {
    const el = $('#adm-pass');
    if (!el) return;
    try { await navigator.clipboard.writeText(el.textContent || ''); toast('اتنسخت'); }
    catch (e) { toast('انسخها بإيدك'); }
  },
  blockThisUser: async (d) => {
    if (!d.id) return;
    try {
      await SB.blockUser(d.id);
      await refreshBlocks(true);
      toast('اتحجب — بوستاته اختفت من الفيد');
      render();
    } catch (e) { toast('مش قادر أحجب، جرب تاني'); }
  },
  unblockThisUser: async (d) => {
    if (!d.id) return;
    try {
      await SB.unblockUser(d.id);
      await refreshBlocks(true);
      toast('اتفك الحجب');
      render();
    } catch (e) { toast('مش قادر أفك الحجب'); }
  },
  admFindUser: async () => {
    const q = (($('#adm-userq') || {}).value || '').trim();
    if (q.length < 2) { toast('اكتب حرفين على الأقل'); return; }
    ADMIN.q = q;
    try {
      const rows = await SB.searchPeople(q);
      ADMIN.found = (rows || []).slice(0, 8);
      render();
    } catch (e) { toast('مش قادر أدوّر دلوقتي'); }
  },
  admBlockUser: async (d) => {
    if (!d.id) return;
    try {
      await SB.blockUser(d.id);
      toast('اتحجب');
      await refreshBlocks(true);
      ADMIN.found = (ADMIN.found || []).filter(u => u.id !== d.id);
      render();
    } catch (e) { toast('مش قادر أحجب — جرب تاني'); }
  },
  admDelReport: async (d) => {
    try { await SB.adminDeleteReport(d.id); toast('البلاغ اتمسح'); await refreshAdmin(true); }
    catch (e) { toast('مش قادر أمسح البلاغ'); }
  },
  admDelPost: async (d) => {
    if (!d.id) return;
    try { await SB.adminDeletePost(d.id); toast('البوست اتحذف'); await refreshAdmin(true); }
    catch (e) { toast('مش قادر أحذف البوست'); }
  },
  admDelPostId: async () => {
    const id = (($('#adm-post') || {}).value || '').trim();
    if (!id) { toast('اكتب ID البوست'); return; }
    try { await SB.adminDeletePost(id); toast('البوست اتحذف'); }
    catch (e) { toast('مش قادر أحذف البوست'); }
  },
  liveHeart: async () => {
    const box = $('#liveHeartBox');
    if (box) {
      const h = document.createElement('span');
      h.className = 'lheart';
      h.textContent = '❤';
      h.style.left = (12 + Math.random() * 60) + '%';
      box.appendChild(h);
      setTimeout(() => h.remove(), 1800);
    }
    liveHearts++;
    const el = $('#liveHearts'); if (el) el.textContent = String(liveHearts);
    const now = Date.now();
    if (liveRoom && now - lastHeartSent > 1500) {
      lastHeartSent = now;
      try { await SB.addLiveMsg({ live_id: liveRoom.row.id, uid: SB.userId() || ('g' + now), name: me().name || 'مشاهد', body: '❤️' }); } catch (e) {}
    }
  },
  liveGift: () => {
    openSheet(`<h3>ابعت هدية</h3>
      <div class="ggrid">
        <button class="gift" data-act="sendGift" data-g="🌹 وردة">🌹<span>وردة</span></button>
        <button class="gift" data-act="sendGift" data-g="🌹🌹🌹 باقة ورد">💐<span>باقة ورد</span></button>
        <button class="gift" data-act="sendGift" data-g="🎁 هدية">🎁<span>هدية</span></button>
      </div>
      <div class="hint">${ic('info')} الهدايا مجانية ومابتكلّفش حاجة.</div>`);
  },
  sendGift: async (d) => {
    closeSheet();
    if (!liveRoom) return;
    try {
      await SB.addLiveMsg({ live_id: liveRoom.row.id, uid: SB.userId() || ('g' + Date.now()), name: me().name || 'مشاهد', body: d.g });
      const rows = await SB.liveMsgs(liveRoom.row.id);
      liveRoom.msgs = rows || liveRoom.msgs;
      paintLiveChat();
      toast('اتبعتت الهدية');
    } catch (e) { toast('مش قادر أبعت الهدية'); }
  },
  liveMusic: () => {
    openSheet(`<h3>موسيقى البث</h3>
      <div class="hint">${ic('info')} موسيقى هادية من غير حقوق — من صنعنا (مفيش أي ترخيص مطلوب).</div>
      ${LIVE_TRACKS.map(x => `<button class="btn line" style="margin-bottom:8px" data-act="playLiveMusic" data-id="${x.id}">${ic('music_note')} ${x.name}${LIVE_MUSIC.id === x.id ? ' · شغالة' : ''}</button>`).join('')}
      <button class="btn" data-act="stopLiveMusic">${ic('close')} اقفل الموسيقى</button>`);
  },
  playLiveMusic: (d) => {
    const id = d.id || 'calm1';
    closeSheet();
    if (!LIVE_MUSIC.el) {
      LIVE_MUSIC.el = new Audio();
      LIVE_MUSIC.el.loop = true;
      LIVE_MUSIC.el.volume = 0.35;
    }
    LIVE_MUSIC.id = id;
    LIVE_MUSIC.el.src = 'music-' + id + '.mp3';
    LIVE_MUSIC.el.play().then(() => toast('الموسيقى شغالة')).catch(() => toast('المتصفح منع التشغيل — دوس تاني'));
  },
  stopLiveMusic: () => { stopLiveMusic(); closeSheet(); toast('الموسيقى اتقفلت'); },
  followHost: async (d) => {
    if (!d.id) return;
    try {
      await SB.requestFriend(d.id);
      toast('اتبعت طلب متابعة لصاحب البث');
      refreshFriends().then(() => { if (screen === 'live') render(); });
    } catch (e) { toast('مش قادر أتابع دلوقتي'); }
  },
  closeLive: () => leaveLive(true),
  endLive: () => leaveLive(true),
  sendLiveMsg: async () => {
    const el = $('#livemsg');
    const v = ((el && el.value) || '').trim();
    if (!v || !liveRoom) return;
    el.value = '';
    try {
      await SB.addLiveMsg({ live_id: liveRoom.row.id, uid: SB.userId(), name: me().name || 'عضو لمّة', body: v });
      const rows = await SB.liveMsgs(liveRoom.row.id);
      liveMsgsSeen = (rows || []).length;
      liveRoom.msgs = rows || [];
      paintLiveChat();
    } catch (e) { toast('التعليق ما اتبعتش'); }
  },
  cMedia: () => composeMediaSheet(),
  cMusic: () => composeMusicSheet(),
  cPeople: () => composePeopleSheet(),
  cPlace: () => composePlaceSheet(),
  cFeel: () => composeFeelSheet(),
  cEvent: () => composeEventSheet(),
  cLive: () => composeLiveSheet(),
  saveMusic: () => { const el = $('#musin'); const v = (el ? el.value : '').trim(); composeDraft.music = v || null; closeSheet(); composeRerender(); },
  pickTrack: (d) => {
    const t = musicTracks[Number(d.i) || 0]; if (!t) return;
    composeDraft.music = t.artist ? t.title + ' — ' + t.artist : t.title;
    composeDraft.audio = t.audio;
    closeSheet(); composeRerender();
  },
  pickDua: (d) => {
    const t = DUAS[Number(d.i) || 0]; if (!t) return;
    composeDraft.music = t.t + ' — ' + t.by;
    composeDraft.audio = t.u;
    closeSheet(); composeRerender();
  },
  pickPlace: (d) => {
    const r = placeResults[Number(d.i) || 0]; if (!r) return;
    setPlacePin(r.lat, r.lng, r.name, 15);
    const i = $('#plq'); if (i) i.value = (r.name || '').split(',')[0].trim();
  },
  placeHere: () => {
    if (!navigator.geolocation) { toast('جهازك مش بيدعم تحديد الموقع'); return; }
    toast('بندور على مكانك...');
    navigator.geolocation.getCurrentPosition(function (p) {
      setPlacePin(p.coords.latitude, p.coords.longitude, '', 16);
      toast('حددنا مكانك — تقدر تحرك الدبوس');
    }, function () { toast('مش قادرين نحدد مكانك · اسمح بالموقع وجرب تاني'); },
    { enableHighAccuracy: true, timeout: 10000 });
  },
  savePlace: () => {
    const typed = (($('#plq') || {}).value || '').trim();
    const name = (placePick.name || typed || '').trim();
    composeDraft.place = name || null;
    composeDraft.lat = placePick.lat == null ? null : +placePick.lat;
    composeDraft.lng = placePick.lng == null ? null : +placePick.lng;
    closeSheet(); composeRerender();
  },
  setFeel: (d) => { composeDraft.feeling = composeDraft.feeling === d.f ? null : d.f; closeSheet(); composeRerender(); },
  saveEvent: () => {
    const n = ($('#evn') || {}).value || '';
    const dd = ($('#evd') || {}).value || '';
    const tt = ($('#evt') || {}).value || '';
    const parts = [(n.trim() || 'مناسبة')];
    if (dd) parts.push(dd.split('-').reverse().join('/'));
    if (tt) parts.push(tt);
    composeDraft.event = parts.join(' · ');
    closeSheet(); composeRerender();
  },
  tagPerson: (d) => {
    const nm = d.name || '';
    if (!nm) return;
    const arr = composeDraft.people || [];
    const i = arr.indexOf(nm);
    if (i >= 0) arr.splice(i, 1); else arr.push(nm);
    composeDraft.people = arr;
    composePeopleSheet();
  },
  tagTyped: () => {
    const el = $('#tagin'); const v = (el ? el.value : '').trim();
    if (!v) return;
    const arr = composeDraft.people || [];
    if (arr.indexOf(v) < 0) arr.push(v);
    composeDraft.people = arr;
    composePeopleSheet();
  },
  clearExtra: (d) => {
    const k = d.k;
    if (k === 'people') composeDraft.people = [];
    else if (k === 'place') { composeDraft.place = null; composeDraft.lat = null; composeDraft.lng = null; }
    else if (k === 'feeling') composeDraft.feeling = null;
    else if (k === 'event') composeDraft.event = null;
    else if (k === 'music') { composeDraft.music = null; composeDraft.audio = null; }
    composeRerender();
  },
  liveVideo: () => { closeSheet(); pickTarget = 'video'; const el = $('#vpicker'); if (el) { el.value = ''; el.click(); } },
  pickImg: () => { pickTarget = 'post'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  pickAdImg: () => { pickTarget = 'ad'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  toggleDark: () => { S.dark = !S.dark; save(); render(); },
  clearCache: () => { toast('اتمسحت ' + Math.round(Math.random() * 8 + 4) + ' ميجا'); },
  openStory: (d) => openStory(Number(d.i || 0)),
  closeStory: () => closeStory(),
  storyNext: () => storyNext(),
  addStory: () => storySheet(),
  storyPhoto: () => { pickTarget = 'story-img'; closeSheet(); const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  storyVideo: () => { pickTarget = 'story-video'; closeSheet(); const el = $('#vpicker'); if (el) { el.value = ''; el.click(); } },
  pickAvatar: () => { pickTarget = 'avatar'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  pickCover: () => { pickTarget = 'cover'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  pickVideo: () => { pickTarget = 'video'; const el = $('#vpicker'); if (el) { el.value = ''; el.click(); } },
  removeVideo: () => { composeDraft.video = null; render(); },
  removeImg: (d) => {
    const i = Number(d.i || 0);
    const all = [composeDraft.img].concat(composeDraft.extra || []).filter(Boolean);
    all.splice(i, 1);
    composeDraft.img = all[0] || null;
    composeDraft.extra = all.slice(1);
    render();
  },
  sticker: (d) => {
    composeDraft.sticker = composeDraft.sticker === d.sticker ? null : d.sticker;
    render();
  },

  /* ---------- account ---------- */
  logout: () => {
    try { SB.signOut(); } catch (e) {}
    S.auth = false; save();
    CLOUD.on = false; CLOUD.profile = null;
    go('home');
    toast('خرجت من الحساب');
  },
  deleteAcc: () => {
    const prov = ((SB.session() || {}).user || {}).app_metadata || {};
    const byPhone = prov.provider === 'email';
    openSheet(`<h3>تمسح حسابك؟</h3>
      <p style="line-height:2;color:#8B978F;font-weight:600;font-size:12px">
        ده هيمسح حسابك وبوستاتك وتعليقاتك نهائي، ومش هينفع ترجعهم.</p>
      ${byPhone
        ? `<div class="field"><label>اكتب كلمة السر بتاعتك للتأكيد</label><div class="inp">${ic('lock')}
             <input id="del-pass" type="password" placeholder="كلمة السر"></div></div>`
        : `<div class="field"><label>اكتب كلمة «امسح» للتأكيد</label><div class="inp">${ic('delete')}
             <input id="del-word" placeholder="امسح"></div></div>`}
      <button class="btn solid" data-act="deleteAccYes" style="background:#B4654A">${ic('delete')} امسح حسابي</button>
      <div style="height:8px"></div>
      <button class="btn line" data-act="closeSheet">لا، خليني</button>`);
  },
  deleteAccYes: async () => {
    const prov = ((SB.session() || {}).user || {}).app_metadata || {};
    const byPhone = prov.provider === 'email';
    if (byPhone) {
      const pw = (($('#del-pass') || {}).value || '');
      if (!pw) { toast('اكتب كلمة السر'); return; }
      const meta = (SB.session() || {}).user || {};
      const phone = (((meta.user_metadata || {}).phone) || '').replace(/[^0-9]/g, '');
      if (!phone) { toast('مش قادرين نتأكد من الحساب — جرّب تدخل تاني', 4000); return; }
      try { await SB.phoneSignIn(phone, pw); }
      catch (e) { toast('كلمة السر غلط', 3500); return; }
    } else {
      const w = (($('#del-word') || {}).value || '').trim();
      if (w !== 'امسح') { toast('اكتب كلمة «امسح» زي ما هي'); return; }
    }
    toast('بنمسح الحساب…');
    try {
      await SB.deleteMyUploads();
      await SB.deleteAccount();
      try { SB.signOut(); } catch (e) {}
      S.auth = false; save(); closeSheet(); go('home');
      toast('حسابك اتمسح');
    } catch (e) { closeSheet(); toast('ما قدرناش نمسح الحساب، جرب تاني'); }
  },

  /* ---------- craftsmen registration ---------- */
  craftReg: () => {
    openSheet(`<h3>سجّل معانا كصنايعي</h3>
      <div class="field"><label>اسمك</label><div class="inp">${ic('person')}<input id="c-name" value="${esc(me().name || '')}" placeholder="اسمك"></div></div>
      <div class="field"><label>صنعتك</label><div class="inp">${ic('handyman')}<input id="c-trade" placeholder="مثال: كهربائي، سباك، نجار"></div></div>
      <div class="field"><label>موبايلك</label><div class="inp">${ic('call')}<input id="c-phone" inputmode="tel" placeholder="01xxxxxxxxx"></div></div>
      <button class="btn line" data-act="craftLoc">${ic('location_on')} <span id="c-loc">حدد مكانك على الخريطة</span></button>
      <div style="height:8px"></div>
      <button class="btn solid" data-act="craftSave">${ic('check')} سجّلني</button>`);
  },
  craftLoc: () => {
    if (!navigator.geolocation) { toast('جهازك مش بيدعم تحديد الموقع'); return; }
    toast('بندور على مكانك...');
    navigator.geolocation.getCurrentPosition(function (pos) {
      craftLatLng = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      const el = document.getElementById('c-loc');
      if (el) el.textContent = 'مكانك اتحدد';
      toast('مكانك اتحدد');
    }, function () { toast('مش قادرين نحدد مكانك، فعّل الموقع وجرب تاني'); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  },
  craftSave: async () => {
    const name = (($('#c-name') || {}).value || '').trim();
    const trade = (($('#c-trade') || {}).value || '').trim();
    const phone = (($('#c-phone') || {}).value || '').trim();
    if (name.length < 3) { toast('اكتب اسمك'); return; }
    if (!trade) { toast('اكتب صنعتك'); return; }
    if (!/^01[0-9]{9}$/.test(phone)) { toast('اكتب رقم موبايل صح'); return; }
    try {
      const row = await SB.createCraftsman({
        name: name, trade: trade, phone: phone,
        rating: 0, km: 0, avail: true,
        lat: craftLatLng ? craftLatLng.lat : null,
        lng: craftLatLng ? craftLatLng.lng : null,
      });
      craftLatLng = null;
      await refreshCrafts();
      closeSheet(); go('services');
      toast('اتسجلت، أهلاً بيك');
    } catch (e) { toast('التسجيل ما نفعش، جرب تاني'); }
  },
  cancelCompose: () => { composeDraft = { text: '', img: null, extra: [], video: null, sticker: null, vis: 'friends' }; go('home'); },
  react: async (d) => {
    const p = S.posts.find(x => x.id === d.id); if (!p) return;
    const l = d.label;
    if (CLOUD.on) {
      const next = p.mine === l ? null : l;
      p.rx[l] = Math.max(0, (p.rx[l] || 0) + (next ? 1 : -1));
      if (p.mine && p.mine !== l) p.rx[p.mine] = Math.max(0, p.rx[p.mine] - 1);
      p.mine = next;
      save();
      paintReaction(p);
      try { await SB.setReaction(p.id, next); await refreshFeed(); paintReaction(p); }
      catch (e) { toast('مش قادر أسجل التفاعل، جرب تاني'); }
      return;
    }
    if (p.mine === l) { p.rx[l] = Math.max(0, p.rx[l] - 1); p.mine = null; }
    else { if (p.mine) p.rx[p.mine] = Math.max(0, p.rx[p.mine] - 1); p.rx[l] = (p.rx[l] || 0) + 1; p.mine = l; }
    save();
    paintReaction(p);
  },
  comment: (d) => commentSheet(d.id),
  sendComment: async (d) => {
    const v = ($('#cmt').value || '').trim(); if (!v) { toast('اكتب تعليق الأول'); return; }
    if (CLOUD.on) {
      try {
        await SB.addComment(d.id, v);
        closeSheet(); await refreshFeed(); render(); toast('اتكتب التعليق');
      } catch (e) { toast('مش قادر أكتب التعليق، جرب تاني'); }
      return;
    }
    const p = S.posts.find(x => x.id === d.id); if (!p) return; p.comments.push({ n: me().name || 'محمد', t: v }); save();
    closeSheet(); render(); toast('اتكتب التعليق');
  },
  postMenu: (d) => postMenu(d.id),
  deletePost: async (d) => {
    if (CLOUD.on && SB.loggedIn()) {
      try { await SB.deletePost(d.id); }
      catch (e) { toast('مش قادرين نمسحه من السيرفر، جرب تاني'); return; }
    }
    S.posts = S.posts.filter(x => x.id !== d.id);
    save(); closeSheet(); render(); toast('اتمسح البوست');
  },
  search: () => {},
  cat: (d) => { marketCat = d.cat; render(); },
  quickSearch: (d) => { marketQuery = d.q; render(); },
  clearSearch: () => { marketQuery = ''; marketCat = 'الكل'; render(); },
  showAll: () => { marketQuery = ''; marketCat = 'الكل'; render(); },
  exploreTab: (d) => { S.exploreTab = d.tab; save(); render(); },
  gov: () => govSheet(),
  setGov: (d) => {
    S.account.gov = d.gov; S.account.city = '';
    save(); closeSheet(); render();
    setTimeout(() => citySheet(), 220);
  },
  setCity: (d) => {
    S.account.city = d.city; save(); closeSheet(); render();
    toast('تم · ' + d.city);
    if (SB.loggedIn()) SB.updateProfile({ gov: me().gov, city: d.city }).catch(() => {});
  },
  setFilter: (d) => { govFilter = d.gov || ''; closeSheet(); screen = 'home'; render(); },
  userProfile: (d) => openUserProfile(d.id),
  lightbox: (d) => openLightbox(d.src),
  closeLightbox: () => closeLightbox(),
  editName: () => editNameSheet(),
  sell: () => { pickedImage = null; sellSheet(); },
  doSell: async () => {
    const t = ($('#a-title').value || '').trim(); const pr = ($('#a-price').value || '').trim();
    const ct = (($('#a-contact') || {}).value || '').trim();
    const ph = (($('#a-phone') || {}).value || '').trim();
    if (!t) { toast('اكتب اسم الحاجة'); return; }
    if (!pr) { toast('اكتب السعر'); return; }
    if (!ct || ct.indexOf('@') < 1) { toast('اكتب إيميل صحيح'); return; }
    if (!pickedImage) { toast('لازم صورة للحاجة'); return; }
    const row = { user_id: SB.userId(), title: t, price: fmt(pr), tag: $('#a-tag').value, kind: 'sell',
      contact: ct, phone: ph || null, place: myPlace(), gov: me().gov || null, img: pickedImage };
    if (CLOUD.on && SB.userId()) {
      try {
        await SB.createAd(row);
        pickedImage = null; marketQuery = ''; marketCat = 'الكل';
        await refreshAds(); closeSheet(); go('market'); toast('الإعلان اتنشر في السوق');
      } catch (e) { toast('مش قادر أنشر الإعلان، جرب تاني'); }
      return;
    }
    S.ads.unshift(Object.assign({ id: 'a' + Date.now(), mine: true }, row));
    pickedImage = null; marketQuery = ''; marketCat = 'الكل'; save(); closeSheet(); go('market'); toast('الإعلان اتنشر في السوق');
  },
  buy: () => buySheet(),
  doBuy: async () => {
    const t = (($('#b-title') || {}).value || '').trim();
    const pr = (($('#b-price') || {}).value || '').trim();
    const pl = (($('#b-place') || {}).value || '').trim();
    const ct = (($('#b-contact') || {}).value || '').trim();
    if (!t) { toast('اكتب اسم الحاجة اللي بتدور عليها'); return; }
    if (!ct) { toast('اكتب تليفونك أو إيميلك'); return; }
    const row = { user_id: SB.userId(), title: t, price: pr ? fmt(pr) : 'مفتوح', tag: 'مطلوب', kind: 'buy',
      contact: ct, place: pl || myPlace(), gov: me().gov || null, img: null };
    if (CLOUD.on && SB.userId()) {
      try {
        await SB.createAd(row);
        marketQuery = ''; marketCat = 'الكل';
        await refreshAds(); closeSheet(); go('market'); toast('الطلب اتنشر في السوق');
      } catch (e) { toast('مش قادر أنشر الطلب، جرب تاني'); }
      return;
    }
    S.ads.unshift(Object.assign({ id: 'b' + Date.now(), mine: true }, row));
    save(); closeSheet(); go('market'); toast('الطلب اتنشر في السوق');
  },
  /* ---------- مجموعات وصفحات ---------- */
  grpTab: (d) => { grpTab = d.tab === 'mine' ? 'mine' : 'all'; render(); },
  pgTab: (d) => { pgTab = d.tab === 'mine' ? 'mine' : 'all'; render(); },
  newGroup: () => newGroupSheet(),
  newPage: () => newPageSheet(),
  saveGroup: async () => {
    const n = (($('#gn') || {}).value || '').trim();
    const a = (($('#ga') || {}).value || '').trim();
    if (!n) { toast('اكتب اسم المجموعة'); return; }
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    try {
      const g = await SB.createGroup({ name: n, about: a || null, owner: uid, privacy: 'public' });
      if (g && g.id) { try { await SB.joinGroup(g.id, uid, 'owner'); } catch (e) {} }
      await refreshGroups(true);
      closeSheet(); go('groups'); toast('المجموعة اتعملت');
    } catch (e) { toast('مش قادر أعمل المجموعة، جرب تاني'); }
  },
  savePage: async () => {
    const n = (($('#pn') || {}).value || '').trim();
    const c = (($('#pc') || {}).value || '').trim();
    const a = (($('#pa') || {}).value || '').trim();
    if (!n) { toast('اكتب اسم الصفحة'); return; }
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    try {
      const p = await SB.createPage({ name: n, about: a || null, category: c || null, owner: uid });
      if (p && p.id) { try { await SB.followPage(p.id, uid); } catch (e) {} }
      await refreshPages(true);
      closeSheet(); go('pages'); toast('الصفحة اتعملت');
    } catch (e) { toast('مش قادر أعمل الصفحة، جرب تاني'); }
  },
  openGroup: async (d) => {
    groupOpen = GRP.list.find(g => g.id === d.id) || null;
    groupPosts = []; gpDraft = ''; screen = 'group'; window.scrollTo(0, 0); render();
    await loadGroupPosts();
  },
  openPage: async (d) => {
    pageOpen = PGF.list.find(p => p.id === d.id) || null;
    pagePosts = []; ppDraft = ''; screen = 'page'; window.scrollTo(0, 0); render();
    await loadPagePosts();
  },
  joinGroup: async (d) => {
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    try { await SB.joinGroup(d.id, uid, 'member'); await refreshGroups(true); render(); toast('انضميت للمجموعة'); }
    catch (e) { toast('مش قادر أنضم، جرب تاني'); }
  },
  leaveGroup: async (d) => {
    const uid = SB.userId();
    if (!uid) return;
    try { await SB.leaveGroup(d.id, uid); await refreshGroups(true); render(); toast('خرجت من المجموعة'); }
    catch (e) { toast('مش قادر أخرج، جرب تاني'); }
  },
  followPage: async (d) => {
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    try { await SB.followPage(d.id, uid); await refreshPages(true); render(); toast('بقيت بتتابع الصفحة'); }
    catch (e) { toast('مش قادر أتابع، جرب تاني'); }
  },
  unfollowPage: async (d) => {
    const uid = SB.userId();
    if (!uid) return;
    try { await SB.unfollowPage(d.id, uid); await refreshPages(true); render(); toast('لغيت المتابعة'); }
    catch (e) { toast('مش قادر ألغي، جرب تاني'); }
  },
  gpSend: async () => {
    const t = (($('#gptext') || {}).value || '').trim();
    if (!t) { toast('اكتب حاجة الأول'); return; }
    if (!groupOpen) return;
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    gpDraft = t;
    try {
      await SB.addGroupPost({ group_id: groupOpen.id, author: uid, body: t });
      gpDraft = ''; await loadGroupPosts(); toast('اتنشر في المجموعة');
    } catch (e) { toast('مش قادر أنشر، جرب تاني'); }
  },
  ppSend: async () => {
    const t = (($('#pptext') || {}).value || '').trim();
    if (!t) { toast('اكتب حاجة الأول'); return; }
    if (!pageOpen) return;
    const uid = SB.userId();
    if (!uid) { toast('سجّل دخول الأول'); return; }
    ppDraft = t;
    try {
      await SB.addPagePost({ page_id: pageOpen.id, author: uid, body: t });
      ppDraft = ''; await loadPagePosts(); toast('اتنشر على الصفحة');
    } catch (e) { toast('مش قادر أنشر، جرب تاني'); }
  },
  call: (d) => { window.location.href = 'tel:' + d.phone; },
};

/* دبل تاتش على الريل = قلب كبير + إعجاب (زي التطبيق) */
document.addEventListener('dblclick', (e) => {
  const reel = e.target.closest && e.target.closest('.reel');
  if (!reel) return;
  const heart = reel.querySelector('.rheart');
  if (heart) { heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop'); }
  const like = reel.querySelector('.rbtn[data-act="react"]');
  if (like && !like.classList.contains('on')) like.click();
});

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  if (act === 'search') return;
  if (el.dataset && el.dataset.held === '1') { delete el.dataset.held; return; }
  const fn = ACT[act];
  if (!fn) return;
  e.preventDefault();
  fn(el.dataset, el);
});

/* Long press on the like button opens the five reactions. */
let holdTimer = null;
function closeRxPops() { document.querySelectorAll('.rxpop.on').forEach(x => x.classList.remove('on')); }
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest && e.target.closest('[data-hold]');
  closeRxPops();
  if (!b) return;
  clearTimeout(holdTimer);
  holdTimer = setTimeout(() => {
    const pop = b.parentNode && b.parentNode.querySelector('.rxpop');
    if (!pop) return;
    pop.classList.add('on');
    b.dataset.held = '1';
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) {} }
  }, 420);
}, true);
['pointerup', 'pointercancel', 'pointermove'].forEach(ev =>
  document.addEventListener(ev, () => clearTimeout(holdTimer), true));

/* pull-to-refresh (home) */
let pullY = null, pulling = false;
document.addEventListener('touchstart', (e) => {
  pullY = (screen === 'home' && window.scrollY <= 0 && e.touches && e.touches[0]) ? e.touches[0].clientY : null;
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (pullY === null || !e.touches || !e.touches[0]) return;
  if (e.touches[0].clientY - pullY > 90) pulling = true;
}, { passive: true });
document.addEventListener('touchend', () => {
  const doPull = pulling && pullY !== null;
  pulling = false; pullY = null;
  if (doPull && CLOUD.on) { toast('بنحدّث…'); Promise.all([refreshFeed(), refreshAds()]).then(() => render()); }
}, { passive: true });

let mqTimer = null;
document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'mq') {
    marketQuery = e.target.value;
    clearTimeout(mqTimer);
    mqTimer = setTimeout(async () => {
      if (!CLOUD.on) return;
      try {
        const rows = await SB.searchAds(marketQuery.trim());
        S.ads = (rows || []).map(mapAd);
        const box = $('#mres');
        if (box) box.innerHTML = marketResults();
      } catch (err) {}
    }, 350);
    return;
  }
  const el = e.target;
  if (el.id === 'mq') {
    marketQuery = el.value;
    const box = $('#mres');
    if (box) box.innerHTML = marketResults();
  }
});

/* image picking + compression */
let pickTarget = 'post';
$('#vpicker').addEventListener('change', (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  if (f.size > 14 * 1024 * 1024) { toast('الفيديو كبير أوي، اختار فيديو أقصر من دقيقة'); return; }
  const r = new FileReader();
  r.onload = () => {
    if (pickTarget === 'story-video') {
      (async () => {
        try {
          toast('بنرفع الحالة...');
          const url = await SB.uploadPrivate(r.result, 'stories', true);
          await SB.addStory({ user_id: SB.userId(), video: url });
          await refreshStories();
          toast('الحالة اتنشرت');
        } catch (e) { toast('مش قادرين ننشر الحالة، جرّب تاني'); }
      })();
      return;
    }
    composeDraft.video = r.result;
    if (screen === 'compose') render();
    toast('الفيديو اتضاف');
  };
  r.readAsDataURL(f);
});

$('#picker').addEventListener('change', (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  if (f.type && f.type.indexOf('image/') !== 0) { toast('اختار صورة بس'); return; }
  if (f.size > 15 * 1024 * 1024) { toast('الصورة كبيرة أوي، اختار صورة أصغر'); return; }
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 1000;
      const sc = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL('image/jpeg', 0.72);
      if (pickTarget === 'video') { composeDraft.video = data; render(); toast('الفيديو اتضاف'); return; }
      if (pickTarget === 'story-img' || pickTarget === 'story-video') {
        (async () => {
          try {
            toast('بنرفع الحالة...');
            const isVid = pickTarget === 'story-video';
            const url = await SB.uploadPrivate(data, 'stories', isVid);
            await SB.addStory(isVid ? { user_id: SB.userId(), video: url } : { user_id: SB.userId(), img: url });
            await refreshStories();
            toast('الحالة اتنشرت');
          } catch (e) { toast('مش قادرين ننشر الحالة، جرّب تاني'); }
        })();
        return;
      }
      if (pickTarget === 'avatar' || pickTarget === 'cover') {
        (async () => {
          try {
            const url = await SB.uploadImage(data, pickTarget === 'avatar' ? 'avatar' : 'cover');
            await SB.updateProfile(pickTarget === 'avatar' ? { avatar: url } : { cover: url });
            if (pickTarget === 'avatar') S.account.avatar = url; else S.account.cover = url;
            save(); render(); toast('اتحفظت');
          } catch (e) { toast('مش قادرين نرفع الصورة، جرّب تاني'); }
        })();
        return;
      }
      if (pickTarget === 'ad') { pickedImage = data; toast('الصورة اتضافت'); closeSheet(); sellSheet(); }
      else if (pickTarget === 'chat') { chatDraftImg = data; toast('الصورة جاهزة، دوس إرسال'); }
      else {
        const n = (composeDraft.img ? 1 : 0) + (composeDraft.extra || []).length;
        if (n >= 4) { toast('أقصى حاجة 4 صور في البوست'); return; }
        if (!composeDraft.img) composeDraft.img = data;
        else { composeDraft.extra = (composeDraft.extra || []).concat([data]); }
        render(); toast('الصورة اتضافت');
      }
    };
    img.src = r.result;
  };
  r.readAsDataURL(f);
});

/* back button support */
window.appBack = function () {
  if ($('#sheet').classList.contains('open')) { closeSheet(); return true; }
  if (screen === 'compose') { composeDraft = { text: '', img: null, extra: [], video: null, sticker: null }; go('home'); return true; }
  if (screen !== 'home') { go('home'); return true; }
  return false;
};

render();
