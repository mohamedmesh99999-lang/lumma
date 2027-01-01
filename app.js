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

// كلمات دارجة في البلد — من غير أرقام مزيفة
const TRENDS = {
  'القاهرة': [['المترو الجديد', 0], ['كورنيش المعادي', 0], ['سوق العتبة', 0], ['مولد السيدة', 0], ['زحمة الدائري', 0]],
  'الإسكندرية': [['كورنيش البحر', 0], ['محطة الرمل', 0], ['سيدي بشر', 0], ['أسعار السمك', 0], ['ترام المدينة', 0]],
  'المنوفية': [['شبين الكوم', 0], ['جامعة المنوفية', 0], ['طريق طنطا', 0], ['سوق الخضار', 0], ['كوبري الباجور', 0]],
};
const EGYPT_TRENDS = [['المترو الجديد', 0], ['كورنيش البحر', 0], ['أسعار السمك', 0], ['الدوري المصري', 0], ['مولد السيد البدوي', 0], ['شقق الإسكان', 0]];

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

const APP_VERSION = '1.2.6';
const APP_CODE = 26;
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
let composeDraft = { text: '', img: null, extra: [], video: null, sticker: null };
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
const ic = (n, cls) => (window.LUMMA_ICONS && window.LUMMA_ICONS[n])
  ? `<span class="msym ${cls || ''}" aria-hidden="true"><svg viewBox="0 -960 960 960" width="1em" height="1em" fill="currentColor" style="display:block">${window.LUMMA_ICONS[n]}</svg></span>`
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
function mapPost(p) {
  const uid = SB.userId();
  const mine = (p.reactions || []).find(r => r.user_id === uid);
  const rx = { 'عجبني': 0, 'ضحّكني': 0, 'يا سلام': 0, 'وحش': 0, 'ربنا يخليك': 0 };
  (p.reactions || []).forEach(r => { rx[r.label] = (rx[r.label] || 0) + 1; });
  return {
    id: p.id, name: p.name, initial: p.initial || (p.name || 'م')[0],
    av: ['#E7EFE9', '#1E4D3B'], verified: false, time: rel(p.created_at),
    place: p.place || '', text: p.body || '', img: p.img || null,
    imgs: (p.imgs && p.imgs.length) ? p.imgs : (p.img ? [p.img] : []),
    video: p.video || null,
    sticker: p.sticker ? [p.sticker, p.sticker_kind || 'w'] : null,
    mine: mine ? mine.label : null, rx: rx,
    comments: (p.comments || []).sort((a, b) => (a.created_at > b.created_at ? 1 : -1))
      .map(c => ({ n: c.name, t: c.body })),
    shares: 0, my: p.author === uid, author: p.author,
  };
}
function mapAd(a) {
  return { id: a.id, title: a.title, price: a.price, tag: a.tag, place: a.place || 'مصر', img: a.img, mine: a.user_id === SB.userId() };
}
function mapCraftsman(c) {
  return { id: c.id, name: c.name, trade: c.trade, rating: c.rating, km: c.km, avail: !!c.avail, initial: (c.name || 'م')[0], av: ['#E7EFE9', '#1E4D3B'], phone: c.phone };
}
function rxTotal(p) { return Object.values(p.rx).reduce((a, b) => a + b, 0); }

/* ---------------- shell ---------------- */
function header() {
  return `<div class="header">
    <div class="brand">${LOGO(34)}<div class="wordmark">لمّة</div></div>
    <div class="hicons">
      <button class="hi bell" data-act="go" data-screen="notifs">${ic('notifications')}${notifCount() ? `<i class="dot">${notifCount()}</i>` : ''}</button>
      <button class="hi" data-act="go" data-screen="saved">${ic('bookmark')}</button>
      <button class="hi" data-act="go" data-screen="explore">${ic('search')}</button>
    </div>
  </div>`;
}
function nav(active) {
  const items = [['home', 'home', 'الرئيسية'], ['market', 'storefront', 'السوق'], ['services', 'handyman', 'الصنايعية'], ['profile', 'person', 'حسابي']];
  return `<div class="nav">` + items.map(([s, i, l]) =>
    `<button class="item ${active === s ? 'on' : ''}" data-act="go" data-screen="${s}">
      <span class="ic">${ic(i)}</span><span class="lbl">${l}</span></button>`).join('') + `</div>`;
}

/* ---------------- home ---------------- */
function postCard(p) {
  const rx = REACTIONS.map(([label, svg]) => {
    const on = p.mine === label ? ' on' : '';
    return `<button class="it${on}" data-act="react" data-id="${esc(p.id)}" data-label="${esc(label)}">${svg}<span>${label}</span></button>`;
  }).join('');
  const stickers = p.sticker ? `<div class="stkrow">${[].concat(p.sticker[0]).map((t, i) =>
    `<div class="stk ${cssClass(p.sticker[1], 'w')}">${esc(t)}</div>`).join('')}</div>` : '';
  const cmts = p.comments.length ? `<div class="cmt-list">${p.comments.map(c =>
    `<div class="cmt"><b>${esc(c.n)}:</b><span>${esc(c.t)}</span></div>`).join('')}</div>` : '';
  return `<div class="post" data-post="${esc(p.id)}">
    <div class="pwho">
      <button class="fav${isSaved('post:' + p.id) ? ' on' : ''}" data-act="saveItem" data-kind="post" data-id="${esc(p.id)}" style="margin-right:auto">${ic('bookmark')}</button>
      <div class="av" style="background:${cssColor((p.av || [])[0],'#E7EFE9')};color:${cssColor((p.av || [])[1],'#1E4D3B')}">${esc(p.initial)}</div>
      <div>
        <div class="nm" data-act="userProfile" data-id="${esc(p.author || '')}">${esc(p.name)} ${p.verified ? ic('verified', 'fill') : ''}
</div>
        <div class="mt">${ic('public')} ${esc(p.time)} · ${esc(p.place)}</div>
      </div>
      <button class="more" data-act="postMenu" data-id="${esc(p.id)}">${ic('more_horiz')}</button>
    </div>
    <div class="ptext">${esc(p.text)}</div>
    ${p.video ? `<div class="pvideo"><video src="${esc(p.video)}" controls playsinline preload="metadata"></video></div>` : ''}
    ${(p.imgs && p.imgs.length) ? `<div class="pimgs n${p.imgs.length}">${p.imgs.map((u, i) =>
      `<img src="${esc(u)}" alt="" data-act="lightbox" data-src="${esc(u)}" data-i="${i}">`).join('')}</div>` : ''}
    ${stickers}
    <div class="pmeta2"><div>${fmt(rxTotal(p))} ${plural(rxTotal(p), 'تفاعل', 'تفاعلين', 'تفاعلات', 'تفاعل')} · ${p.comments.length} ${plural(p.comments.length, 'تعليق', 'تعليقين', 'تعليقات', 'تعليق')}</div><div>${p.shares} ${plural(p.shares, 'مشاركة', 'مشاركتين', 'مشاركات', 'مشاركة')}</div></div>
    <div class="rx">${rx}</div>
    ${cmts}
    <div class="pcmt">
      <div class="av">${esc(me().name ? me().name[0] : 'م')}</div>
      <button class="box" data-act="comment" data-id="${esc(p.id)}">اكتب تعليق…</button>
      ${ic('photo_camera')}
    </div>
  </div>`;
}

function homeScreen() {
  const trends = (govFilter && TRENDS[govFilter]) ? TRENDS[govFilter] : EGYPT_TRENDS;
  const fTab = screen === 'feedfriends';
  const fIds = friendsData.list.map(f => f.id);
  let posts = fTab ? S.posts.filter(p => fIds.indexOf(p.author) >= 0) : S.posts;
  if (govFilter) posts = posts.filter(p => p.gov === govFilter);
  return `<div class="scroll">
    <div class="seg">
      <div class="s ${fTab ? '' : 'on'}" data-act="go" data-screen="home">الرئيسية</div>
      <div class="s ${fTab ? 'on' : ''}" data-act="go" data-screen="feedfriends">أصدقائي</div>
      <div class="s" data-act="go" data-screen="saved">المحفوظات</div></div>
    ${storyBar()}
    <button class="comp" data-act="go" data-screen="compose">
      <div class="av">${esc(me().name ? me().name[0] : 'م')}</div>
      <div class="ph">إيه اللي في بالك؟</div>
      ${ic('image')}${ic('sentiment_satisfied')}
    </button>
    <div class="trend">
      <div class="hd"><div class="t">${ic('local_fire_department')} اللي شاغل الناس</div>${govChip()}</div>
      <div class="row">${trends.slice(0, 2).map(([t]) => {
        const n = S.posts.filter(p => ((p.text || '') + ' ' + (p.tags || '')).indexOf(t) >= 0).length;
        return `<div class="it"><b>${esc(t)}</b>${n ? `<span>${n} بوست</span>` : ''}</div>`;
      }).join('')}</div>
    </div>
    <div class="intr">${INTERESTS.map(([n, i], idx) => `<div class="c ${idx === 0 ? 'on' : ''}">${ic(i)}${n}</div>`).join('')}</div>
    ${posts.length === 0
      ? (fTab
        ? `<div class="emptywrap">${EMPTY_ART}<h2>${friendsData.list.length ? 'أصحابك لسه ما نشروش حاجة' : 'لسه مفيش أصحاب'}</h2>
           <p>${friendsData.list.length ? 'أول ما حد منهم ينشر، هيظهر هنا.' : 'ضيف أصحابك في لمّة وشوف اللي بينشرونه هنا.'}</p>
           ${friendsData.list.length ? '' : `<button class="btn" data-act="go" data-screen="friends">ابعت طلبات صداقة</button>`}</div>`
        : `<div class="empty-hint" style="padding:44px 20px;text-align:center;line-height:2">لسه مفيش بوستات هنا<br>انشر أول حاجة في لمّة وخلي الناس تشوفها</div>`)
      : posts.map(postCard).join('') +
        `<div style="padding:4px 14px 14px"><button class="btn line" data-act="more">حمّل بوستات أقدم</button></div>`}
  </div>`;
}

/* ---------------- explore ---------------- */
function exploreScreen() {
  const tab = S.exploreTab;
  const gov = govFilter || 'مصر';
  const list = (govFilter && TRENDS[govFilter]) ? TRENDS[govFilter] : EGYPT_TRENDS;
  const label = govFilter ? `اللي شاغل ${govFilter}` : 'اللي شاغل مصر';
  return `<div class="scroll">
    <div class="seg">
      <div class="s ${tab === 'gov' ? 'on' : ''}" data-act="filterSheet">محافظة معينة</div>
      <div class="s ${tab === 'egypt' ? 'on' : ''}" data-act="exploreTab" data-tab="egypt">مصر كلها</div>
    </div>
    <div class="shead"><div class="t">${label}</div><div class="a">${tab === 'gov' ? esc(gov) : 'مصر'}</div></div>
    ${list.map(([t, n], i) => `<div class="trow"><div class="n">${i + 1}</div>
      <div class="tt"><b>${esc(t)}</b><span>${tab === 'gov' ? esc(gov) : 'مصر'} · ${fmt(n)} بوست</span></div>
      </div>`).join('')}
    <div class="shead" style="margin-top:14px"><div class="t">أقسام تهمك</div><div class="a">شوف الكل</div></div>
    <div class="tiles">
      ${INTERESTS.map(([n, i, c]) => `<button class="tile" data-act="soon" data-msg="${n}: قريب">
        ${ic(i)}<b>${n}</b><span>${fmt(c)} بوست</span></button>`).join('')}
    </div>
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
      : `<div class="emptywrap">${EMPTY_ART}<h2>لسه مفيش أصحاب</h2>
         <p>دوّر على اسم حد وابعتله طلب صداقة، ولما يقبل هيظهر هنا.</p></div>`}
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
  return `<div class="scroll">
    <div class="cover"><img src="${esc(u.cover || 'cover-jasmine.jpg')}" alt=""></div>
    <div class="pwrap">
      <div class="pav">${u.avatar ? `<img src="${esc(u.avatar)}" alt="">` : esc((u.name || 'م').charAt(0))}</div>
      <div class="pname">${esc(u.name || 'عضو لمّة')} ${u.verified ? ic('verified', 'fill') : ''}</div>
      <div class="pmeta">${ic('place')} ${esc(placeOf(u))}</div>
      <div class="stats">
        <div class="stat"><b>${viewUserPosts.length}</b><span>بوست</span></div>
      </div>
      <div class="pbtns">${btn}</div>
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
      <div class="sugg"><div class="t">ممكن تدور على</div>
        <div class="chips">${['تلاجة', 'غسالة', 'كنبة', 'عجلة'].map(w => `<button class="chip" data-act="quickSearch" data-q="${w}">${w}</button>`).join('')}</div>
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
    <div class="search">${ic('search')}
      <input id="mq" placeholder="بتدور على حاجة في سوق لمّة؟" value="${esc(marketQuery)}" data-act="search">
      <button data-act="priceSheet">${ic('tune')}</button>
    </div>
    <div class="chips" id="cats">
      ${['الكل', 'أجهزة', 'أثاث', 'موبايلات', 'موتور'].map(c =>
        `<button class="chip ${marketCat === c ? 'on' : ''}" data-act="cat" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div style="padding:0 14px 10px;display:flex;gap:8px">
      <button class="btn solid" data-act="sell" style="width:auto">${ic('sell')} بيع حاجة</button>
      <button class="btn line" data-act="craftReg" style="width:auto">${ic('handyman')} سجّل صنايعي</button>
    </div>
    <div id="mres">${marketResults()}</div>
  </div>`;
}

/* ---------------- services ---------------- */
function servicesScreen() {
  return `<div class="scroll">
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
        <div class="av" style="background:${cssColor((s.av || [])[0],'#E7EFE9')};color:${cssColor((s.av || [])[1],'#1E4D3B')}">${esc(s.initial)}</div>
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
        <div class="av">${esc(me().name ? me().name[0] : 'م')}</div>
        <div><div class="nm">${esc(me().name || 'محمد')}</div>
          <div class="aud">${ic('public')} عام · كل الناس</div></div>
      </div>
      <textarea class="ctext" id="ctext" data-act="draft" placeholder="إيه اللي في بالك؟">${esc(composeDraft.text)}</textarea>
      ${composeDraft.video ? `<div class="cvideo"><video src="${esc(composeDraft.video)}" controls playsinline></video>
        <button class="x" data-act="removeVideo">${ic('close')}</button></div>` : ''}
      <div class="cthumbs">
        ${[composeDraft.img].concat(composeDraft.extra || []).filter(Boolean).map((src, i) =>
          `<div class="cthumb"><img src="${esc(src)}" alt="">
            <button class="x" data-act="removeImg" data-i="${i}">${ic('close')}</button></div>`).join('')}
        ${(composeDraft.img ? 1 + (composeDraft.extra || []).length : 0) < 4
          ? `<button class="cthumb add" data-act="pickImg">${ic('add_photo_alternate')}<span>${composeDraft.img ? 'صورة تانية' : 'صورة'}</span></button>` : ''}
      </div>
      <div class="hint2">${(composeDraft.img ? 1 + (composeDraft.extra || []).length : 0)} من 4 صور</div>
      <div class="stkstrip">
        ${STICKERS.map(([t, k]) => `<button class="stk ${k} ${composeDraft.sticker === t ? 'on' : ''}" data-act="sticker" data-sticker="${t}" data-kind="${k}">${t}</button>`).join('')}
      </div>
    </div>
    <div class="ctools">
      <div class="row">
        <button class="ctool" data-act="pickImg">${ic('image')}<span>صور</span></button>
        <button class="ctool" data-act="pickVideo">${ic('videocam')}<span>فيديو</span></button>
      </div>
      <div class="hint">${ic('info')} البوست هيظهر لكل الناس في لمّة</div>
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
  const mine = S.posts.filter(p => p.my);
  return `<div class="scroll">
    <div class="cover" data-act="pickCover">${me().cover ? `<img src="${esc(me().cover)}" alt="">` : `<img src="cover-jasmine.jpg" alt="">`}
      <span class="editdot">${ic('photo_camera')}</span></div>
    <div class="pwrap">
      <div class="pav" data-act="pickAvatar">${me().avatar ? `<img src="${esc(me().avatar)}" alt="">` : esc(me().name ? me().name[0] : 'م')}
        <span class="editdot sm">${ic('photo_camera')}</span></div>
      <div class="pname">${esc(me().name || 'عضو لمّة')} ${CLOUD.profile && CLOUD.profile.verified ? ic('verified', 'fill') : ''}</div>
      <div class="pmeta">${ic('place')} ${esc(myPlace())} · عضو من ${esc(me().joined)}</div>
      <div class="pmeta" style="font-size:12px;opacity:.7">لمّة · نسخة ${APP_VERSION}</div>
      <div class="stats">
        <div class="stat"><b>${mine.length}</b><span>بوست</span></div>
        <div class="stat"><b>${(S.ads||[]).filter(a=>a.mine).length}</b><span>إعلان</span></div>
      </div>
      <div class="pbtns">
        <button class="pbtn solid" data-act="editName">${ic('edit')} عدّل حسابك</button>
        <button class="pbtn line" data-act="shareApp">${ic('share')} شارك</button>
      </div>
      <div class="setcard">
        ${window.LUMMA_WEB ? `<button class="setrow" data-act="installApp">
          <div class="ic">${ic('install_mobile')}</div>
          <div class="t">ثبّت لمّة على شاشتك</div>
          <div class="a">${ic('chevron_left')}</div>
        </button>` : `<button class="setrow" data-act="checkUpd">
          <div class="ic">${ic('system_update')}</div>
          <div class="t">تحقق من التحديث</div>
          <div class="a">${ic('chevron_left')}</div>
        </button>`}
        <button class="setrow" data-act="deleteAcc">
          <div class="ic">${ic('delete')}</div>
          <div class="t">امسح حسابي</div>
          <div class="a">${ic('chevron_left')}</div>
        </button>
        <button class="setrow" data-act="terms">
          <div class="ic">${ic('description')}</div>
          <div class="t">شروط الاستخدام</div>
          <div class="a">${ic('chevron_left')}</div>
        </button>
        <button class="setrow" data-act="privacy">
          <div class="ic">${ic('lock')}</div>
          <div class="t">سياسة الخصوصية</div>
          <div class="a">${ic('chevron_left')}</div>
        </button>
        <button class="setrow" data-act="gov">
          <div class="ic">${ic('map')}</div>
          <div class="lb"><b>المحافظة والمدينة</b><span>بتشوف ناس وترند منطقتك</span></div>
          <div class="val">${esc(me().gov || 'اختار')}${me().city ? ' · ' + esc(me().city) : ''} ${ic('chevron_left')}</div>
        </button>
      </div>
      <div class="ptabs">
        <div class="ptab on">بوستاتي</div>
        <div class="ptab" data-act="go" data-screen="saved">المحفوظات</div>
      </div>
      <div id="myposts">
        ${mine.length ? mine.map(p => `<div class="mypost"><div class="txt">${esc(p.text || 'بوست بصورة')}</div>
          <div class="row"><span>${ic('schedule')}${esc(p.time)}</span><span>${ic('favorite')}${rxTotal(p)}</span><span>${ic('chat_bubble')}${p.comments.length}</span></div></div>`).join('')
        : `<div class="empty-hint">لسه مكتبتش حاجة · انشر أول بوست</div>`}
      </div>
      <div style="margin-top:14px"><button class="btn line" data-act="logout">${ic('logout')} اطلع من الحساب</button></div>
    </div>
  </div>`;
}

/* ---------------- login ---------------- */
function loginScreen() {
  return `<div class="login">
    <div class="hero">
      ${LOGO(84)}
      <h1>لمّة</h1>
      <div class="tag">أهل مصر كلهم في مكان واحد</div>
    </div>
    <div class="form">
      <button class="btn solid" data-act="google">${ic('account_circle')} ادخل بجوجل</button>
      
      <div class="switchline" style="margin-top:12px">بتدخل أول مرة؟ نفس الخطوات بتعمل حساب جديد</div>
    </div>
    <div class="legal">بالمتابعة انت موافق على <b data-act="terms" style="text-decoration:underline">الشروط</b> و<b data-act="privacy" style="text-decoration:underline">سياسة الخصوصية</b><br>لمّة لكل محافظات مصر</div>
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
    <button class="st" data-act="addStory">
      <div class="stc add">${mine && mine.items[0] ? `<img src="${esc(mine.items[0].img || '')}" alt="">` : ic('add')}</div>
      <span>حالتك</span>
    </button>
    ${storyGroups.filter(g => g.uid !== SB.userId()).map((g, i) => `<button class="st" data-act="openStory" data-i="${storyGroups.indexOf(g)}">
      <div class="stc ring">${g.avatar ? `<img src="${esc(g.avatar)}" alt="">` : `<b>${esc((g.name || 'م').charAt(0))}</b>`}</div>
      <span>${esc((g.name || '').split(' ')[0])}</span>
    </button>`).join('')}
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
  const media = it.video
    ? `<video src="${esc(it.video)}" autoplay playsinline controls></video>`
    : `<img src="${esc(it.img)}" alt="">`;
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

/* ---------------- render ---------------- */
function render() {
  const app = $('#app');
  if (!S.auth && !SB.loggedIn()) { app.innerHTML = loginScreen(); return; }
  let body = '', active = '';
  if (screen === 'home') { body = homeScreen(); active = 'home'; }
  else if (screen === 'feedfriends') { body = homeScreen(); active = 'home'; }
  else if (screen === 'friends') { body = friendsScreen(); active = 'home'; }
  else if (screen === 'requests') { body = requestsScreen(); active = 'home'; }
  else if (screen === 'user') { body = userScreen(); active = ''; }
  else if (screen === 'notifs') { body = notifsScreen(); active = 'home'; }
  else if (screen === 'chat') { app.innerHTML = chatScreen(); bindChat(); return; }
  else if (screen === 'explore') { body = exploreScreen(); active = 'home'; }
  else if (screen === 'market') { body = marketScreen(); active = 'market'; }
  else if (screen === 'services') { body = servicesScreen(); active = 'services'; }
  else if (screen === 'saved') { body = savedScreen(); active = ''; }
  else if (screen === 'post') { body = postScreen(); active = ''; }
  else if (screen === 'compose') { app.innerHTML = composeScreen(); bindTextarea(); return; }
  else { body = profileScreen(); active = 'profile'; }
  app.innerHTML = header() + body + nav(active);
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
  if ((screen === 'home' || screen === 'feedfriends') && SB.loggedIn() && Date.now() - storiesFetchedAt > 30000) {
    storiesFetchedAt = Date.now();
    refreshStories();
  }
  if (SB.loggedIn() && Date.now() - notifFetchedAt > 60000) {
    notifFetchedAt = Date.now();
    refreshNotifs();
  }
  if (screen === 'market' && Date.now() - adsFetchedAt > 30000) {
    adsFetchedAt = Date.now();
    refreshAds().then(() => { if (screen === 'market') render(); });
  }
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
      `<div class="cmt"><b>${esc(c.n)}:</b><span>${esc(c.t)}</span></div>`).join('')}</div>` : ''}`);
}
function sellSheet() {
  openSheet(`<h3>بيع حاجة في سوق لمّة</h3>
    <div class="field"><label>اسم الحاجة</label><div class="inp">${ic('sell')}<input id="a-title" placeholder="مثال: تلاجة توشيبا 16 قدم"></div></div>
    <div class="field"><label>السعر بالجنيه</label><div class="inp">${ic('payments')}<input id="a-price" inputmode="numeric" placeholder="4500"></div></div>
    <div class="field"><label>الحالة</label><select id="a-tag"><option>مستعمل</option><option>جديد</option></select></div>
    <div class="field"><label>صورة (اختياري)</label>
      <button class="btn line" data-act="pickAdImg">${ic('add_photo_alternate')} ${pickedImage ? 'اتغيرت الصورة' : 'زوّد صورة'}</button></div>
    <button class="btn solid" data-act="doSell">${ic('publish')} اعرض الإعلان</button>`);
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

async function refreshFeed() {
  if (!CLOUD.on) return;
  try {
    feedOffset = 0;
    const rows = await SB.feedPage(20, 0);
    S.posts = rows.map(mapPost);
    const nb = document.getElementById('netbar');
    if (nb) nb.classList.remove('on');
    save();
  } catch (e) {
    const nb = document.getElementById('netbar');
    if (nb) nb.classList.add('on');
    setTimeout(() => { const b = document.getElementById('netbar'); if (b) b.classList.remove('on'); }, 4000);
  }
}
async function refreshAds() {
  if (!CLOUD.on) return;
  try { S.ads = (await SB.ads()).map(mapAd); save(); } catch (e) {}
}
async function refreshCrafts() {
  if (!CLOUD.on) return;
  try { S.services = (await SB.craftsmen()).map(mapCraftsman); save(); } catch (e) {}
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
  sharePost: async (d) => {
    const post = S.posts.find(x => x.id === d.id);
    const text = post
      ? (post.name + ' على لمّة: ' + String(post.text || '').slice(0, 140) +
         '\n' + 'https://mohamedmesh99999-lang.github.io/lumma-legal/post.html?id=' + post.id)
      : 'بوست من لمّة';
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
      S.posts = S.posts.concat(more);
      save(); render();
    } catch (e) { toast('مش قادر أجيب بوستات أقدم'); }
  },

  /* ---------- publish ---------- */
  publish: async () => {
    const t = (composeDraft.text || '').trim();
    if (!t && !composeDraft.img && !composeDraft.video && !composeDraft.sticker) { toast('اكتب حاجة الأول'); return; }
    if (!SB.loggedIn()) { toast('سجّل دخول الأول'); return; }
    const btn = $('#publishBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'بينشر...'; }
    try {
      const all = [composeDraft.img].concat(composeDraft.extra || []).filter(Boolean);
      const urls = [];
      for (const src of all) { urls.push(await SB.uploadImage(src, 'posts')); }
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
        body: t,
        img: img,
        imgs: urls.length ? urls : null,
        video: videoUrl,
        sticker: stk ? stk[0] : null,
        sticker_kind: stk ? stk[1] : null,
        place: myPlace(),
        gov: me().gov || null,
      });
      composeDraft = { text: '', img: null, extra: [], video: null, sticker: null };
      await refreshFeed();
      go('home');
      toast('اتنشر البوست');
    } catch (e) {
      if (btn) { btn.disabled = false; btn.textContent = 'انشر'; }
      toast('النشر ما نفعش، جرب تاني');
    }
  },
  pickImg: () => { pickTarget = 'post'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
  pickAdImg: () => { pickTarget = 'ad'; const el = $('#picker'); if (el) { el.value = ''; el.click(); } },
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
    openSheet(`<h3>تمسح حسابك؟</h3>
      <p style="line-height:2;color:#8B978F;font-weight:600;font-size:12px">
        ده هيمسح حسابك وبوستاتك وتعليقاتك نهائي، ومش هينفع ترجعهم.</p>
      <button class="btn solid" data-act="deleteAccYes" style="background:#B4654A">${ic('delete')} امسح حسابي</button>
      <div style="height:8px"></div>
      <button class="btn line" data-act="closeSheet">لا، خليني</button>`);
  },
  deleteAccYes: async () => {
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
  cancelCompose: () => { composeDraft = { text: '', img: null, extra: [], video: null, sticker: null }; go('home'); },
  react: async (d) => {
    const p = S.posts.find(x => x.id === d.id); if (!p) return;
    const l = d.label;
    if (CLOUD.on) {
      const next = p.mine === l ? null : l;
      p.rx[l] = Math.max(0, (p.rx[l] || 0) + (next ? 1 : -1));
      if (p.mine && p.mine !== l) p.rx[p.mine] = Math.max(0, p.rx[p.mine] - 1);
      p.mine = next;
      const card = $(`[data-post="${String(p.id).replace(/["\\]/g, '\\$&')}"]`);
      if (card) { const tmp = document.createElement('div'); tmp.innerHTML = postCard(p); card.replaceWith(tmp.firstElementChild); }
      try { await SB.setReaction(p.id, next); await refreshFeed(); }
      catch (e) { toast('مش قادر أسجل التفاعل، جرب تاني'); }
      return;
    }
    if (p.mine === l) { p.rx[l] = Math.max(0, p.rx[l] - 1); p.mine = null; }
    else { if (p.mine) p.rx[p.mine] = Math.max(0, p.rx[p.mine] - 1); p.rx[l] = (p.rx[l] || 0) + 1; p.mine = l; }
    save();
    const card = $(`[data-post="${String(p.id).replace(/["\\]/g, '\\$&')}"]`);
    if (card) { const tmp = document.createElement('div'); tmp.innerHTML = postCard(p); card.replaceWith(tmp.firstElementChild); }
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
    if (!t) { toast('اكتب اسم الحاجة'); return; }
    if (!pr) { toast('اكتب السعر'); return; }
    if (CLOUD.on && SB.userId()) {
      try {
        await SB.createAd({ user_id: SB.userId(), title: t, price: fmt(pr), tag: $('#a-tag').value, place: myPlace(), gov: me().gov || null, img: pickedImage });
        pickedImage = null; marketQuery = ''; marketCat = 'الكل';
        await refreshAds(); closeSheet(); go('market'); toast('الإعلان اتنشر في السوق');
      } catch (e) { toast('مش قادر أنشر الإعلان، جرب تاني'); }
      return;
    }
    S.ads.unshift({ id: 'a' + Date.now(), title: t, price: fmt(pr), tag: $('#a-tag').value, place: myPlace(), img: pickedImage, mine: true });
    pickedImage = null; marketQuery = ''; marketCat = 'الكل'; save(); closeSheet(); go('market'); toast('الإعلان اتنشر في السوق');
  },
  call: (d) => { window.location.href = 'tel:' + d.phone; },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  if (act === 'search') return;
  const fn = ACT[act];
  if (!fn) return;
  e.preventDefault();
  fn(el.dataset, el);
});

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
          const url = await SB.uploadVideo(r.result, 'stories');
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
            const url = isVid ? await SB.uploadVideo(data, 'stories') : await SB.uploadImage(data, 'stories');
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
