/* ============ تعليم القرآن ============ */
const RECITERS = {
  alafasy:   { id: 'ar.alafasy', name: 'العفاسي',   q: 64 },
  husary:    { id: 'ar.husary', name: 'الحصري', q: 64 },
  abdulbasit:{ id: 'ar.abdulbasitmurattal', name: 'عبد الباسط', q: 64 },
  tablawi:   { name: 'الطبلاوي', code: 'muhammad-tablawi/r1', surahBase: 'https://server12.mp3quran.net/tblawi/' },
  minshawi:  { id: 'ar.minshawi', name: 'المنشاوي', q: 128 },
  mustafa:   { name: 'مصطفى إسماعيل', code: 'mustafa-ismail/r1', surahBase: 'https://server8.mp3quran.net/mustafa/' },
  banna:     { name: 'البنا', code: 'mahmoud-banna/r1', surahBase: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r1/' },
  /* رفعت: لا يوجد مصحف كامل؛ 15 سورة عبر MP3Quran + 21 سورة محلية في data/refaat (منها جزئية: الواقعة 1-38، الحاقة 1-24، المرسلات 1-23، التكوير 1-21، الانشقاق 1-15، التين 4-8).
     الآية غير الموجودة بصوت رفعت (علامة رابعة في التوقيتات) تعمل بصوت المنشاوي، أقرب القراء إليه في التطبيق، وخارج هذه السور يعمل المنشاوي كاملًا مع تنبيه. */
  refaat:    { name: 'رفعت', code: 'muhammad-refaat/r1', surahBase: 'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/', localSurahs: [55, 56, 69, 76, 77, 78, 81, 83, 84, 90, 93, 94, 95, 97, 99, 101, 102, 103, 104, 105, 106], availableSurahs: [1, 54, 55, 56, 69, 72, 73, 75, 76, 77, 78, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106] }
};
function reciterAvailable(surahN) {
  const r = RECITERS[state.reciter];
  return !r.availableSurahs || r.availableSurahs.includes(surahN);
}
let fallbackNoticeSurah = 0;
function noteReciterFallback(surahN) {
  if (fallbackNoticeSurah === surahN) return;
  fallbackNoticeSurah = surahN;
  toast('رفعت غير متاح لهذه السورة، يعمل المنشاوي بدلًا منه', 2600);
}
const AUDIO_CACHE = 'qk-audio-v1'; const SECTIONS=[{id:'amma',title:'باب جزء عمّ',short:'جزء عمّ',file:'data/quran.json',surahs:38,ayahs:571},{id:'tabarak',title:'باب جزء تبارك',short:'جزء تبارك',file:'data/tabarak.json',surahs:11,ayahs:431},{id:'qadsamia',title:'باب جزء قد سمع',short:'جزء قد سمع',file:'data/qadsamia.json',surahs:9,ayahs:137},{id:'rest',title:'باب باقي القرآن',short:'باقي القرآن',file:'data/rest.json',surahs:56,ayahs:5097,lite:true}]; function sectionById(id){return SECTIONS.find(function(s){return s.id===id;})||SECTIONS[0];} function sectionOfSurah(n){if(n>=67&&n<=77)return 'tabarak';if(n>=58&&n<=66)return 'qadsamia';if(n>=2&&n<=57)return 'rest';return 'amma';} function sectionDoneCount(sec){var c=0;for(var k in state.done){if(state.done[k]&&sectionOfSurah(+k)===sec.id)c++;}return c;} async function loadSection(id){var sec=sectionById(id);state.section=sec.id;try{localStorage.setItem('qk.section',sec.id);}catch(e){} if(state.dataBySection[sec.id]){state.data=state.dataBySection[sec.id];return state.data;} var r=await fetch(sec.file,{cache:'force-cache'});if(!r.ok)throw new Error(sec.file);var d=await r.json();state.dataBySection[sec.id]=d;state.data=d;return d;} function mountSectionTabs(){var host=document.createElement('div');host.className='sect-tabs';host.setAttribute('role','tablist');SECTIONS.forEach(function(sec){var b=document.createElement('button');b.className='sect-tab'+(state.section===sec.id?' on':'');b.setAttribute('role','tab');b.innerHTML='<span class="sect-tab-title">'+sec.title+'</span><span class="sect-tab-meta">'+sectionDoneCount(sec)+' من '+sec.surahs+' سورة · '+sec.ayahs+' آية</span>';b.onclick=async function(){if(state.section===sec.id)return;b.disabled=true;b.querySelector('.sect-tab-meta').textContent='جارٍ فتح الباب…';try{await loadSection(sec.id);stopAll();renderHome();window.scrollTo(0,0);}catch(e){b.disabled=false;toast('تعذّر تحميل هذا الباب، تحقق من الاتصال');}};host.appendChild(b);});var anchor=app.querySelector('.sect-title');if(anchor)anchor.parentNode.insertBefore(host,anchor);else app.appendChild(host);var st=app.querySelector('.sect-title');if(st){var cur=sectionById(state.section);st.innerHTML=cur.title+' <span>'+sectionDoneCount(cur)+' من '+cur.surahs+' سورة</span>';}}
/* اسم كاش الصوت — يطابق AUDIO في sw.js، ولا يتغير حتى لا يضيع الصوت المنزَّل */

const state = {
  data: null, dataBySection: {}, section: localStorage.getItem('qk.section') || 'amma',
  surah: null,
  mode: 'read',
  reciter: localStorage.getItem('qk.reciter') || 'alafasy',
  speed: parseFloat(localStorage.getItem('qk.speed') || '1'),
  repeat: parseInt(localStorage.getItem('qk.repeat') || '2', 10),
  gapSec: parseInt(localStorage.getItem('qk.gap') || '3', 10),
  trace: { byWord: true, wi: 0, color: '#2e7d32', width: 16, erasing: false },
  done: JSON.parse(localStorage.getItem('qk.done') || '{}'),
  last: parseInt(localStorage.getItem('qk.last') || '0', 10)
};

if (!RECITERS[state.reciter]) state.reciter = 'alafasy';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const audio = new Audio();
audio.preload = 'auto';

function save(k, v) { localStorage.setItem('qk.' + k, typeof v === 'string' ? v : JSON.stringify(v)); }
function audioUrl(ayah, surahN) {
  const r = reciterAvailable(surahN) ? RECITERS[state.reciter] : RECITERS.minshawi;
  if (r.localSurahs && r.localSurahs.includes(surahN)) return 'data/refaat/' + String(surahN).padStart(3, '0') + '.mp3';
  if (r.surahBase) return r.surahBase + String(surahN).padStart(3, '0') + '.mp3';
  return `https://cdn.islamic.network/quran/audio/${r.q}/${r.id}/${ayah.g}.mp3`;
}
function timingsUrl(surahN) {
  const r = RECITERS[state.reciter];
  if (r.localSurahs && r.localSurahs.includes(surahN)) return 'data/refaat/' + String(surahN).padStart(3, '0') + '.json';
  return (r.code && reciterAvailable(surahN)) ? `https://api.mp3quran.net/v4/recitations/${r.code}/surahs/${surahN}/ayah-timings` : null;
}
function usesSurahAudio(surahN) {
  return !!(RECITERS[state.reciter].surahBase && reciterAvailable(surahN));
}
function toast(msg, ms = 1800) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden'), ms);
}
function esc(s) { return (s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function ayahCount(n) {
  if (n === 1) return 'آية واحدة';
  if (n === 2) return 'آيتان';
  if (n >= 3 && n <= 10) return n + ' آيات';
  return n + ' آية';
}
function short(t, max = 240) {
  if (!t) return '';
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const dot = Math.max(cut.lastIndexOf('.'), cut.lastIndexOf('،'));
  return (dot > max * 0.55 ? cut.slice(0, dot + 1) : cut) + ' …';
}

/* ---------------- رسوم كارتونية ---------------- */
const ICONS = {
  star: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 6l7.6 15.6L56 24l-12 11.6L47 52 32 44.4 17 52l3-16.4L8 24l16.4-2.4z" fill="#ffd54f" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/><circle cx="26" cy="28" r="2.4" fill="#8d6e1f"/><circle cx="38" cy="28" r="2.4" fill="#8d6e1f"/><path d="M27 34c2 2.4 8 2.4 10 0" stroke="#8d6e1f" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 64 64" fill="none"><path d="M40 8a24 24 0 100 48 20 20 0 010-48z" fill="#ffe082" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="26" r="2.2" fill="#8d6e1f"/><circle cx="30" cy="38" r="2.2" fill="#8d6e1f"/><path d="M22 32h.01" stroke="#8d6e1f"/><path d="M46 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#4fc3f7"/></svg>`,
  sun: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/><g stroke="#f9a825" stroke-width="3.4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13 13l5 5M46 46l5 5M51 13l-5 5M18 46l-5 5"/></g><circle cx="27" cy="30" r="2" fill="#8d6e1f"/><circle cx="37" cy="30" r="2" fill="#8d6e1f"/><path d="M27 36c2 2 8 2 10 0" stroke="#8d6e1f" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  cloud: `<svg viewBox="0 0 64 64" fill="none"><path d="M20 40a10 10 0 010-20 13 13 0 0124-3 9 9 0 011 23z" fill="#e1f5fe" stroke="#4fc3f7" stroke-width="3" stroke-linejoin="round"/><g stroke="#4fc3f7" stroke-width="3.4" stroke-linecap="round"><path d="M24 47l-2 6M34 47l-2 6M44 47l-2 6"/></g></svg>`,
  palm: `<svg viewBox="0 0 64 64" fill="none"><path d="M30 56c0-14 1-22 4-30" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/><path d="M34 24c-6-8-16-8-22-4 8-2 14 1 18 6z" fill="#66bb6a"/><path d="M34 24c6-8 16-8 22-4-8-2-14 1-18 6z" fill="#4caf50"/><path d="M34 22c-2-9 3-15 8-17-4 5-5 11-4 17z" fill="#81c784"/><circle cx="30" cy="30" r="3.4" fill="#ff8a65"/><circle cx="39" cy="30" r="3.4" fill="#ff8a65"/></svg>`,
  bird: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="36" rx="16" ry="13" fill="#90caf9" stroke="#1e88e5" stroke-width="3"/><circle cx="44" cy="26" r="9" fill="#90caf9" stroke="#1e88e5" stroke-width="3"/><path d="M52 26l7 3-7 3z" fill="#ffb300"/><circle cx="46" cy="24" r="1.8" fill="#0d47a1"/><path d="M20 34c-8 0-12-4-13-8 6 0 11 3 13 8z" fill="#64b5f6"/><path d="M26 46l-3 8M38 46l3 8" stroke="#ffb300" stroke-width="3" stroke-linecap="round"/></svg>`,
  flower: `<svg viewBox="0 0 64 64" fill="none"><g fill="#f48fb1"><circle cx="32" cy="18" r="9"/><circle cx="32" cy="42" r="9"/><circle cx="19" cy="30" r="9"/><circle cx="45" cy="30" r="9"/></g><circle cx="32" cy="30" r="8" fill="#ffd54f" stroke="#f9a825" stroke-width="2.4"/><path d="M32 44v14" stroke="#66bb6a" stroke-width="4" stroke-linecap="round"/></svg>`,
  book: `<svg viewBox="0 0 64 64" fill="none"><path d="M8 14h20a4 4 0 014 4v34a4 4 0 00-4-4H8z" fill="#fff" stroke="#8d6e63" stroke-width="3" stroke-linejoin="round"/><path d="M56 14H36a4 4 0 00-4 4v34a4 4 0 014-4h20z" fill="#fff" stroke="#8d6e63" stroke-width="3" stroke-linejoin="round"/><path d="M14 24h10M14 32h10M40 24h10M40 32h10" stroke="#4fc3f7" stroke-width="3" stroke-linecap="round"/><path d="M32 6l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/></svg>`,
  heart: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 54S10 40 10 25a11 11 0 0122-4 11 11 0 0122 4c0 15-22 29-22 29z" fill="#ff8a80" stroke="#e53935" stroke-width="3" stroke-linejoin="round"/><circle cx="25" cy="24" r="2.2" fill="#fff"/><circle cx="39" cy="24" r="2.2" fill="#fff"/><path d="M26 31c2 2.6 10 2.6 12 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  lantern: `<svg viewBox="0 0 64 64" fill="none"><path d="M26 8h12" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><path d="M32 8v5" stroke="#8d6e63" stroke-width="3"/><path d="M20 18h24l-3 26H23z" fill="#ffe082" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/><path d="M23 44h18l-2 8H25z" fill="#ffb300" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/><path d="M32 24v10M27 29h10" stroke="#ff7043" stroke-width="3" stroke-linecap="round"/></svg>`
};
const MASCOT = `<svg class="mascot" viewBox="0 0 100 100" fill="none" aria-hidden="true">
<path d="M50 8l10.4 21.2L84 32l-16.4 16 3.9 22.4L50 59.6 28.5 70.4 32.4 48 16 32l23.6-2.8z" fill="#ffd54f" stroke="#f9a825" stroke-width="4" stroke-linejoin="round"/>
<circle cx="41" cy="40" r="4" fill="#6d4c00"/><circle cx="59" cy="40" r="4" fill="#6d4c00"/>
<circle cx="34" cy="48" r="3.4" fill="#ffab91" opacity=".9"/><circle cx="66" cy="48" r="3.4" fill="#ffab91" opacity=".9"/>
<path d="M42 50c3 4.4 13 4.4 16 0" stroke="#6d4c00" stroke-width="3.6" stroke-linecap="round"/>
<path d="M84 12l2.4 5 5 2.4-5 2.4-2.4 5-2.4-5-5-2.4 5-2.4z" fill="#4fc3f7"/>
<path d="M14 70l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#b39ddb"/></svg>`;

const SURAH_ICON = {
  1: 'book', 78: 'cloud', 79: 'bird', 80: 'sun', 81: 'moon', 82: 'star', 83: 'heart', 84: 'cloud',
  85: 'star', 86: 'star', 87: 'sun', 88: 'flower', 89: 'lantern', 90: 'palm', 91: 'sun', 92: 'moon',
  93: 'sun', 94: 'heart', 95: 'flower', 96: 'book', 97: 'lantern', 98: 'book', 99: 'palm', 100: 'bird',
  101: 'star', 102: 'heart', 103: 'lantern', 104: 'star', 105: 'bird', 106: 'palm', 107: 'heart',
  108: 'flower', 109: 'moon', 110: 'star', 111: 'heart', 112: 'star', 113: 'lantern', 114: 'moon'
};
function iconFor(n) { return ICONS[SURAH_ICON[n] || 'star']; }
function isLite() { return !!sectionById(state.section).lite; }
function ayahWords(a) { return a.w || a.text.split(/\s+/).filter(t => t.replace(/[^\u0621-\u064A]/g, '').length > 0).map(t => ({ t: t.replace(/\u0640/g, '').replace(/[\u06D6-\u06DC]/g, ''), m: '' })); }

/* ---------------- الصفحة الرئيسية ---------------- */
function renderHome() {
  const surahs = state.data.surahs;
  const last = surahs.find(s => s.n === state.last);
  const doneCount = surahs.filter(s => state.done[s.n]).length;
  app.innerHTML = `
  <div class="hero">
    ${MASCOT}
    <div>
      <h1>تعليم القرآن</h1>
      <p>قراءة وتلاوة وحفظ وتفسير بإذن الله</p>
    </div>
  </div>
  ${last ? `<div class="resume" id="resume">
      <div><div class="t">تابع من حيث توقفت</div><div class="s">سورة ${esc(last.name)}</div></div>
      <button class="go">تابع ▶</button>
    </div>` : ''}
  ${dlAllBoxHtml()}
  <button class="qiyam-home" id="qiyamHome"><span class="qiyam-home-t">📚 قيم القرآن</span>
    <span class="qiyam-home-s">كتاب: دراسة في الألفاظ والسياق — 41 فصلًا في قيم القرآن، مع بحث داخل الكتاب</span></button>
    <div class="sect-title"><span class="dot"></span> اختر سورة <span style="margin-inline-start:auto;font-size:13px;color:#4a6a86">أتممت ${doneCount} من ${surahs.length}</span></div>
  <div class="grid">
    ${surahs.map((s, i) => `
      <div class="card c${(i % 5) + 1}" data-surah="${s.n}">
        <div class="num">${s.n}</div>
        ${state.done[s.n] ? '<div class="done">تم ⭐</div>' : ''}
        <div class="ic">${iconFor(s.n)}</div>
        <div class="nm">${esc(s.name)}</div>
        <div class="sub">${ayahCount(s.ayahs.length)}</div>
      </div>`).join('')}
  </div>
  <p class="foot">
    نص المصحف: مصحف حفص — الموسوعة القرآنية quranpedia.net<br>
    التلاوة: cdn.islamic.network وMP3Quran (مصطفى إسماعيل والطبلاوي والبنا ورفعت) · معاني الكلمات: السراج في بيان غريب القرآن · التفسير: المختصر وابن كثير والقرطبي والطبري والسعدي وغيرهم عبر Quran.com · الترجمة الإنجليزية: Sahih International عبر AlQuran Cloud
  </p>`;
  app.querySelectorAll('.card').forEach(c => c.onclick = () => openSurah(+c.dataset.surah)); mountSectionTabs();
  const r = $('#resume');
  if (r) r.onclick = () => openSurah(state.last);
  bindDlAll();
  const qh = $('#qiyamHome'); if (qh) { qh.onclick = renderQiyamHome; qh.addEventListener('pointerdown', preloadQiyamBook); }
}

/* ---------------- شاشة السورة ---------------- */
const MODES = [
  { id: 'read', label: 'قراءة', ic: '📖' },
  { id: 'listen', label: 'سماع', ic: '🎧' },
  { id: 'repeat', label: 'ترديد', ic: '🎤' },
  { id: 'write', label: 'كتابة', ic: '✏️' },
  { id: 'mean', label: 'معاني', ic: '💡' }
];

function openSurah(n, mode) {
  state.surah = state.data.surahs.find(s => s.n === n);
  state.mode = mode || state.mode || 'read';
  if (isLite() && !['read','listen','mean'].includes(state.mode)) state.mode = 'read';
  state.trace.wi = 0;
  state.last = n; save('last', n);
  stopAll();
  renderSurah();
  window.scrollTo({ top: 0 });
}

function renderSurah() {
  const s = state.surah;
  app.innerHTML = `
  <div class="topbar">
    <button class="iconbtn" id="back" aria-label="رجوع">↩</button>
    <h2>سورة ${esc(s.name)}</h2>
    <button class="iconbtn" id="settings" aria-label="إعدادات">⚙️</button>
  </div>
  <div class="tabs">
    ${MODES.filter(m => !isLite() || ['read','listen','mean'].includes(m.id)).map(m => `<button class="tab ${state.mode === m.id ? 'on' : ''}" data-mode="${m.id}">
      <span class="ti">${m.ic}</span><span>${isLite() && m.id === 'mean' ? 'تفسير' : m.label}</span></button>`).join('')}
  </div>
  <div id="pane"></div>`;
  $('#back').onclick = () => { stopAll(); renderHome(); window.scrollTo({ top: 0 }); };
  $('#settings').onclick = openSettings;
  app.querySelectorAll('.tab').forEach(t => t.onclick = () => {
    if (state.mode === t.dataset.mode) return;
    stopAll();
    state.mode = t.dataset.mode;
    renderSurah();
  });
  renderPane();
}

function renderPane() {
  const p = $('#pane');
  if (state.mode === 'read') p.innerHTML = readHTML();
  else if (state.mode === 'listen' || state.mode === 'repeat') p.innerHTML = playerHTML();
  else if (state.mode === 'write') p.innerHTML = writeHTML();
  else p.innerHTML = meanHTML();
  bindPane();
}

function basmalaHTML() {
  const s = state.surah;
  if (s.n === 1 || s.n === 9) return '';
  return `<div class="basmala">${esc(state.data.basmala)}</div>`;
}

/* ---------- قراءة ---------- */
function readHTML() {
  const s = state.surah;
  return basmalaHTML() + s.ayahs.map(a => `
    <div class="ayah" data-ayah="${a.i}">
      <div class="head">
        <span class="badge">${a.i}</span>
        <button class="play" data-play="${a.i}">🔊 استمع</button>
        <button class="play tafbtn" data-tafsir="${a.i}">📚 التفسير</button>
      </div>
      <div class="txt">${ayahWords(a).map((w, i) =>
        `<span class="word" data-w="${i}" data-ayah="${a.i}">${esc(w.t)}</span>`).join(' ')}</div>
    </div>`).join('') +
    `<p class="hint">اضغط «التفسير» أسفل أي آية، أو اضغط أي كلمة لمعناها 💡</p>`;
}

/* ---------- سماع / ترديد ---------- */
function playerHTML() {
  const s = state.surah;
  const isRepeat = state.mode === 'repeat';
  return `
  ${basmalaHTML()}
  <div class="player" id="player">
    <div class="pmeta" id="pmeta">الآية ١</div>
    <div class="ptxt" id="ptxt">${esc(s.ayahs[0].text)}</div>
    <div class="dots" id="dots">${s.ayahs.map((a, i) => `<i data-d="${i}"></i>`).join('')}</div>
    <div class="row">
      <button class="round" id="prev" aria-label="السابقة">⏭</button>
      <button class="bigbtn" id="playBtn">▶ ابدأ</button>
      <button class="round" id="next" aria-label="التالية">⏮</button>
    </div>
    ${isRepeat ? `
    <div class="row" style="margin-top:14px">
      <span class="chip" style="pointer-events:none">وقت الترديد</span>
      ${[2, 3, 5, 7].map(g => `<button class="chip ${state.gapSec === g ? 'on' : ''}" data-gap="${g}">${g} ثانية</button>`).join('')}
    </div>` : ''}
    <div class="row" style="margin-top:10px">
      <span class="chip" style="pointer-events:none">التكرار</span>
      ${[1, 2, 3].map(r => `<button class="chip ${state.repeat === r ? 'on' : ''}" data-rep="${r}">${r}×</button>`).join('')}
      <span class="chip" style="pointer-events:none">السرعة</span>
      ${[0.75, 1, 1.25].map(sp => `<button class="chip ${state.speed === sp ? 'on' : ''}" data-speed="${sp}">${sp}×</button>`).join('')}
    </div>
    <div class="row" style="margin-top:10px">
      <button class="chip" id="dl">⬇ تحميل هذه السورة بدون نت</button>
      <button class="chip" id="playerTafsir">📚 تفسير الآية</button>
    </div>
    <div class="turnbanner" id="banner"><div><span class="mic">🎤</span>دورك الآن… اقرأ الآية</div></div>
  </div>
  <p class="hint">${isRepeat ? 'اسمع الآية، ثم اقرأها في وقت الترديد، ثم اسمعها مرة أخرى' : 'اسمع الآية وتابع القراءة بعينك'}</p>`;
}

/* ---------- كتابة ---------- */
function writeHTML() {
  return `
  <div class="trace-info" id="traceInfo"></div>
  <div class="trace-wrap" id="traceWrap">
    <div class="guide" id="guide"></div>
    <canvas id="trace"></canvas>
  </div>
  <div class="tools">
    <button class="chip on" data-tm="word">كلمة كلمة</button>
    <button class="chip" data-tm="ayah">الآية كاملة</button>
  </div>
  <div class="tools" id="colors">
    ${['#2e7d32', '#1565c0', '#c62828', '#6a1b9a', '#ef6c00'].map(c =>
      `<span class="swatch ${state.trace.color === c ? 'on' : ''}" data-color="${c}" style="background:${c}"></span>`).join('')}
    <button class="chip" id="eraser">🧽 ممحاة</button>
    <button class="chip" id="clear">🗑 امسح الكل</button>
  </div>
  <div class="tools">
    <button class="bigbtn small grape" id="prevW">◀ السابق</button>
    <button class="bigbtn small green" id="nextW">التالي ▶</button>
  </div>`;
}

/* ---------- معاني ---------- */
function meanHTML() {
  const s = state.surah;
  return basmalaHTML() + s.ayahs.map(a => {
    // اجمع الكلمات التي لها نفس المعنى (مثل: بسم الله)
    const groups = [];
    ayahWords(a).forEach(w => {
      if (!w.m) return;
      const last = groups[groups.length - 1];
      if (last && last.m === w.m) last.t.push(w.t);
      else groups.push({ m: w.m, t: [w.t] });
    });
    return `
    <div class="mgroup">الآية ${a.i} <button class="play tafbtn" data-tafsir="${a.i}">📚 التفسير والترجمة</button></div>
    ${groups.map(g => `
      <div class="mrow">
        <div class="mw">${g.t.map(esc).join(' ')}</div>
        <div class="mm">${esc(g.m)}</div>
      </div>`).join('')}
    ${a.taf ? `<div class="mrow" style="background:#f4fbff">
        <div class="mm"><b>معنى الآية:</b> ${esc(short(a.taf, 320))}</div></div>` : ''}
  `;
  }).join('');
}

/* ---------------- ربط الأحداث ---------------- */
let traceCtx = null, drawing = false;

function bindPane() {
  const s = state.surah;

  if (state.mode === 'read') {
    app.querySelectorAll('.word').forEach(w => w.onclick = () => {
      app.querySelectorAll('.word.sel').forEach(x => x.classList.remove('sel'));
      w.classList.add('sel');
      const a = s.ayahs.find(x => x.i === +w.dataset.ayah);
      showWord(a, +w.dataset.w);
    });
    app.querySelectorAll('[data-tafsir]').forEach(b => b.onclick = () => {
      openTafsir(s.ayahs.find(x => x.i === +b.dataset.tafsir));
    });
    app.querySelectorAll('[data-play]').forEach(b => b.onclick = () => {
      const a = s.ayahs.find(x => x.i === +b.dataset.play);
      stopAll();
      b.textContent = '⏸ يعمل';
      playSingle(a, s.n).then(() => { b.textContent = '🔊 استمع'; });
    });
  }

  if (state.mode === 'listen' || state.mode === 'repeat') {
    const pane = $('#pane');
    pane.querySelectorAll('[data-gap]').forEach(b => b.onclick = () => {
      state.gapSec = +b.dataset.gap; save('gap', String(state.gapSec));
      pane.querySelectorAll('[data-gap]').forEach(x => x.classList.toggle('on', x === b));
    });
    pane.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => {
      state.repeat = +b.dataset.rep; save('repeat', String(state.repeat));
      pane.querySelectorAll('[data-rep]').forEach(x => x.classList.toggle('on', x === b));
    });
    pane.querySelectorAll('[data-speed]').forEach(b => b.onclick = () => {
      state.speed = parseFloat(b.dataset.speed); save('speed', String(state.speed));
      audio.playbackRate = state.speed;
      pane.querySelectorAll('[data-speed]').forEach(x => x.classList.toggle('on', x === b));
    });
    $('#playBtn').onclick = togglePlay;
    $('#prev').onclick = () => { stopAll(); setNow(Math.max(0, nowIdx - 1)); };
    $('#next').onclick = () => { stopAll(); setNow(Math.min(s.ayahs.length - 1, nowIdx + 1)); };
    $('#dl').onclick = downloadSurah;
    $('#playerTafsir').onclick = () => openTafsir(s.ayahs[nowIdx]);
    audio.playbackRate = state.speed;
  }

  if (state.mode === 'write') initTrace();

  if (state.mode === 'mean') {
    app.querySelectorAll('[data-tafsir]').forEach(b => b.onclick = () => {
      openTafsir(s.ayahs.find(x => x.i === +b.dataset.tafsir));
    });
  }
}

/* ---------------- ورقة الكلمة ---------------- */
function showWord(a, wi) {
  const w = ayahWords(a)[wi];
  $('#sheetBody').innerHTML = `
    <h3>${isLite() ? 'تفسير الآية' : 'معنى الكلمة'}</h3>
    <div class="bigword">${esc(w.t)}</div>
    <div class="meaning">${w.m ? esc(w.m) : (isLite() ? '' : 'اسأل معلّمك عن معناها 🌟')}</div>
    ${a.taf ? `<div class="note"><b>معنى الآية (المختصر):</b> ${esc(a.taf)}</div>` : ''}
    <div class="tools" style="margin-top:16px">
      <button class="bigbtn small" id="hearAyah">🔊 اسمع الآية</button>
      <button class="bigbtn small green" id="wordTafsir">📚 التفسير والترجمة</button>
    </div>`;
  $('#sheet').classList.remove('hidden');
  const h = $('#hearAyah');
  if (h) h.onclick = () => { stopAll(); playSingle(a, s.n); };
  const wt = $('#wordTafsir');
  if (wt) wt.onclick = () => { $('#sheet').classList.add('hidden'); openTafsir(a); };
}
$('#sheetClose').onclick = () => $('#sheet').classList.add('hidden');
$('#sheet').onclick = e => { if (e.target.id === 'sheet') $('#sheet').classList.add('hidden'); };


/* ---------------- لوحة التفسير (النصف التحتاني) ---------------- */
const TAFSIR_SOURCES = [
  { id: 'mukhtasar', label: 'المختصر', local: true },
  { id: 'muyassar', label: 'الميسر', qid: 16 },
  { id: 'saadi', label: 'السعدي', qid: 91 },
  { id: 'ibnkathir', label: 'ابن كثير', qid: 14 },
  { id: 'qurtubi', label: 'القرطبي', qid: 90 },
  { id: 'tabari', label: 'الطبري', qid: 15 },
  { id: 'baghawi', label: 'البغوي', qid: 94 },
  { id: 'wasit', label: 'الوسيط', qid: 93 },
  { id: 'sahih', label: 'English', en: true }
];
const TAFSIR_CACHE = 'qk-tafsir-v1';
let tafsirAyah = null;
let tafsirSource = localStorage.getItem('qk.tafsir') || 'mukhtasar';
if (!TAFSIR_SOURCES.some(x => x.id === tafsirSource)) tafsirSource = 'mukhtasar';
let tafsirToken = 0;

function sanitizeTafsir(html) {
  const doc = new DOMParser().parseFromString(html || '', 'text/html');
  const ok = new Set(['P','SPAN','B','STRONG','I','EM','BR','UL','OL','LI','H3','H4','BLOCKQUOTE','SUP','SUB']);
  (function walk(node) {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 1) {
        if (['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','LINK','META'].includes(ch.tagName)) { ch.remove(); return; }
        walk(ch);
        if (!ok.has(ch.tagName)) { ch.replaceWith(...ch.childNodes); return; }
        [...ch.attributes].forEach(at => ch.removeAttribute(at.name));
      } else if (ch.nodeType !== 3) ch.remove();
    });
  })(doc.body);
  return doc.body.innerHTML;
}

async function fetchCachedJson(url) {
  let cache = null;
  try { cache = await caches.open(TAFSIR_CACHE); } catch (e) { /* بدون كاش */ }
  if (cache) {
    const hit = await cache.match(url);
    if (hit) return hit.json();
  }
  const r = await fetch(url);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  if (cache) { try { await cache.put(url, r.clone()); } catch (e) { /* مساحة */ } }
  return r.json();
}

function openTafsir(a) {
  if (!a || !state.surah) return;
  tafsirAyah = a;
  const panel = $('#tafsirPanel');
  panel.classList.remove('hidden');
  document.body.classList.add('tafsir-open');
  const card = app.querySelector(`.ayah[data-ayah="${a.i}"]`);
  if (card) setTimeout(() => card.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
  renderTafsir();
}
function closeTafsir() {
  $('#tafsirPanel').classList.add('hidden');
  document.body.classList.remove('tafsir-open');
  tafsirToken++;
}
$('#tafsirClose').onclick = closeTafsir;

async function renderTafsir() {
  const a = tafsirAyah, s = state.surah;
  if (!a || !s) return;
  const src = TAFSIR_SOURCES.find(x => x.id === tafsirSource) || TAFSIR_SOURCES[0];
  $('#tafsirTitle').textContent = `سورة ${s.name} — الآية ${a.i}`;
  $('#tafsirSources').innerHTML = TAFSIR_SOURCES.map(x =>
    `<button class="taf-src ${x.id === src.id ? 'on' : ''}" data-src="${x.id}" role="tab" aria-selected="${x.id === src.id}">${x.label}</button>`).join('');
  $('#tafsirSources').querySelectorAll('[data-src]').forEach(b => b.onclick = () => {
    tafsirSource = b.dataset.src;
    try { localStorage.setItem('qk.tafsir', tafsirSource); } catch (e) { }
    renderTafsir();
  });
  const body = $('#tafsirBody');
  const token = ++tafsirToken;
  const ref = `${s.n}:${a.i}`;
  body.dir = src.en ? 'ltr' : 'rtl';
  body.classList.toggle('en', !!src.en);
  if (src.local) {
    body.innerHTML = a.taf
      ? `<div class="taf-src-name">المختصر في تفسير القرآن الكريم</div><p>${esc(a.taf)}</p>`
      : '<p>لا يوجد تفسير مختصر محفوظ لهذه الآية، اختر تفسيرًا آخر من الأعلى.</p>';
    body.scrollTop = 0;
    return;
  }
  body.innerHTML = '<p class="taf-loading">جارٍ تحميل التفسير…</p>';
  try {
    let html, credit;
    if (src.en) {
      const j = await fetchCachedJson(`https://api.alquran.cloud/v1/ayah/${ref}/en.sahih`);
      html = `<p>${esc(j.data.text)}</p>`;
      credit = 'Sahih International — AlQuran Cloud';
    } else {
      const j = await fetchCachedJson(`https://api.quran.com/api/v4/tafsirs/${src.qid}/by_ayah/${ref}`);
      html = sanitizeTafsir(j.tafsir.text);
      credit = `${src.label} — Quran.com`;
    }
    if (token !== tafsirToken) return;
    body.innerHTML = `<div class="taf-src-name">${esc(credit)}</div>` + html;
  } catch (e) {
    if (token !== tafsirToken) return;
    body.innerHTML = '<p>تعذّر تحميل هذا التفسير الآن. تحقق من الاتصال ثم أعد المحاولة، أو اختر «المختصر» فهو يعمل بدون نت.</p>';
  }
  body.scrollTop = 0;
}

/* ---------------- مشغل الصوت ---------------- */
let nowIdx = 0;
let seqToken = 0;
let playing = false;

function setNow(i) {
  nowIdx = i;
  const s = state.surah;
  const a = s.ayahs[i];
  const ptxt = $('#ptxt');
  if (ptxt) {
    ptxt.textContent = a.text;
    $('#pmeta').textContent = `الآية ${a.i} من ${s.ayahs.length}`;
    $('#dots')?.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k <= i));
  }
}

const timingsCache = {};
async function getAyahTiming(ayah, surahN) {
  const key = state.reciter + ':' + surahN;
  if (!timingsCache[key]) {
    const r = await fetch(timingsUrl(surahN));
    if (!r.ok) throw new Error('timings ' + r.status);
    const j = await r.json();
    timingsCache[key] = (j.data && j.data.ayahs) || [];
  }
  const t = timingsCache[key].find(x => x[0] === ayah.i);
  if (!t) throw new Error('no timing');
  return { start: t[1] / 1000, end: t[2] / 1000, fallback: !!t[3] };
}
let segmentMonitor = null, segmentTimeout = null, segmentFinish = null;
function clearSegmentMonitor() { if (segmentMonitor) { clearInterval(segmentMonitor); segmentMonitor = null; } if (segmentTimeout) { clearTimeout(segmentTimeout); segmentTimeout = null; } }
async function playSegment(ayah, surahN) {
  const t = await getAyahTiming(ayah, surahN);
  const url = audioUrl(ayah, surahN);
  if (audio.dataset.src !== url) { audio.src = url; audio.dataset.src = url; }
  audio.playbackRate = state.speed;
  if (audio.readyState < 1) await new Promise((res, rej) => {
    const ok = () => { cleanup(); res(); };
    const bad = () => { cleanup(); rej(new Error('audio load')); };
    const cleanup = () => { audio.removeEventListener('loadedmetadata', ok); audio.removeEventListener('error', bad); };
    audio.addEventListener('loadedmetadata', ok); audio.addEventListener('error', bad);
    setTimeout(bad, 20000);
  });
  try { audio.currentTime = t.start; } catch (e) { /* يُعاد المحاولة عند التشغيل */ }
  await audio.play();
  return new Promise(resolve => {
    let done = false;
    const finish = () => { if (done) return; done = true; clearSegmentMonitor(); segmentFinish = null; audio.pause(); resolve(); };
    segmentFinish = finish;
    segmentMonitor = setInterval(() => {
      if (audio.ended || audio.currentTime >= t.end) finish();
    }, 80);
    segmentTimeout = setTimeout(finish, Math.max(5000, (t.end - t.start + 10) * 1000 / Math.max(state.speed, 0.5)));
  });
}
function minshawiUrl(ayah) { return `https://cdn.islamic.network/quran/audio/128/ar.minshawi/${ayah.g}.mp3`; }
async function ayahFallback(ayah, surahN) {
  if (!usesSurahAudio(surahN)) return false;
  try { return (await getAyahTiming(ayah, surahN)).fallback; } catch (e) { return false; }
}
function playSingle(ayah, surahN) {
  if (!reciterAvailable(surahN)) noteReciterFallback(surahN);
  if (usesSurahAudio(surahN)) {
    return ayahFallback(ayah, surahN).then(fb => {
      if (!fb) return playSegment(ayah, surahN);
      toast('هذه الآية بصوت المنشاوي، غير موجودة بصوت رفعت', 2200);
      audio.src = minshawiUrl(ayah); audio.dataset.src = audio.src;
      audio.playbackRate = state.speed;
      return audio.play();
    }).catch(() => toast('تعذّر تشغيل الصوت، تحقق من الاتصال'));
  }
  audio.src = audioUrl(ayah, surahN); audio.dataset.src = audio.src;
  audio.playbackRate = state.speed;
  return audio.play().catch(() => toast('تعذّر تشغيل الصوت، تحقق من الاتصال'));
}

function playOnce(ayah, surahN, retried) {
  if (!reciterAvailable(surahN)) noteReciterFallback(surahN);
  if (usesSurahAudio(surahN)) {
    return ayahFallback(ayah, surahN).then(fb => {
      if (!fb) return playSegment(ayah, surahN);
      return new Promise(resolve => {
        const done = () => { audio.onended = null; audio.onerror = null; resolve(); };
        audio.onended = done; audio.onerror = done;
        audio.src = minshawiUrl(ayah); audio.dataset.src = audio.src;
        audio.playbackRate = state.speed;
        audio.play().catch(() => done());
        setTimeout(done, 180000);
      });
    }).catch(() => {
      if (!retried) return new Promise(res => setTimeout(() => playOnce(ayah, surahN, true).then(res), 400));
      toast('الصوت غير متاح الآن');
    });
  }
  return new Promise(resolve => {
    const done = () => { audio.onended = null; audio.onerror = null; resolve(); };
    audio.onended = done;
    audio.onerror = () => {
      if (!retried) { setTimeout(() => { playOnce(ayah, surahN, true).then(resolve); }, 400); return; }
      toast('الصوت غير متاح الآن');
      done();
    };
    audio.src = audioUrl(ayah, surahN); audio.dataset.src = audio.src;
    audio.playbackRate = state.speed;
    audio.play().catch(() => done());
    setTimeout(() => { if (audio.onended) done(); }, 180000);
  });
}

function waitGap(sec, token) {
  return new Promise(resolve => {
    const banner = $('#banner');
    if (banner) banner.classList.add('on');
    const t0 = Date.now();
    const tick = setInterval(() => {
      if (token !== seqToken || Date.now() - t0 > sec * 1000) {
        clearInterval(tick);
        if (banner) banner.classList.remove('on');
        resolve();
      }
    }, 100);
  });
}

async function runSequence(fromIdx) {
  const token = ++seqToken;
  playing = true;
  const btn = $('#playBtn');
  if (btn) btn.textContent = '⏸ إيقاف';
  const s = state.surah;
  let i = fromIdx;
  while (i < s.ayahs.length && token === seqToken) {
    setNow(i);
    for (let r = 0; r < state.repeat; r++) {
      if (token !== seqToken) return;
      await playOnce(s.ayahs[i], s.n);
      if (token !== seqToken) return;
      if (state.mode === 'repeat') {
        await waitGap(state.gapSec, token);
        if (token !== seqToken) return;
      }
    }
    prefetch(i + 1);
    i++;
  }
  if (token === seqToken) {
    playing = false;
    if (btn) btn.textContent = '▶ ابدأ';
    finishSurah();
  }
}

function prefetch(i) {
  const s = state.surah;
  if (!s || i >= s.ayahs.length) return;
  fetch(audioUrl(s.ayahs[i], s.n), { mode: 'no-cors' }).catch(() => { }); if (timingsUrl(s.n)) fetch(timingsUrl(s.n)).catch(() => {});
}

function togglePlay() {
  if (playing) { stopAll(); return; }
  runSequence(nowIdx);
}

function stopAll() {
  seqToken++;
  playing = false;
  if (segmentFinish) segmentFinish(); else clearSegmentMonitor();
  audio.pause();
  audio.onended = null;
  audio.onerror = null;
  const btn = $('#playBtn');
  if (btn) btn.textContent = '▶ ابدأ';
  const banner = $('#banner');
  if (banner) banner.classList.remove('on');
}

function finishSurah() {
  const s = state.surah;
  state.done[s.n] = true;
  save('done', state.done);
  $('#sheetBody').innerHTML = `
    <h3>ما شاء الله! 🎉</h3>
    <div class="stars">⭐⭐⭐</div>
    <div class="meaning">أتممت سماع سورة ${esc(s.name)} كاملة.<br>هل تريد تجربتها في الترديد؟</div>
    <div class="tools" style="margin-top:16px">
      <button class="bigbtn small green" id="goRepeat">🎤 ترديد</button>
      <button class="bigbtn small" id="goWrite">✏️ كتابة</button>
      <button class="bigbtn small grape" id="goHome">🏠 الرئيسية</button>
    </div>`;
  $('#sheet').classList.remove('hidden');
  $('#goRepeat').onclick = () => { $('#sheet').classList.add('hidden'); state.mode = 'repeat'; renderSurah(); };
  $('#goWrite').onclick = () => { $('#sheet').classList.add('hidden'); state.mode = 'write'; renderSurah(); };
  $('#goHome').onclick = () => { $('#sheet').classList.add('hidden'); renderHome(); };
}

/* ---------------- بدون نت ---------------- */
/* ---------------- بدون نت: تنزيل كل الصوت ومؤشر الاتصال ---------------- */
let dlAllRunning = false;

function allAudioUrls(data) { data = data || state.data;
  const urls = [];
  if (!data) return urls;
  data.surahs.forEach(s => {
    if (usesSurahAudio(s.n)) { urls.push(audioUrl(s.ayahs[0], s.n)); urls.push(timingsUrl(s.n)); }
    else s.ayahs.forEach(a => urls.push(audioUrl(a, s.n)));
  });
  return urls;
}
function dlUnit() { return RECITERS[state.reciter].availableSurahs ? 'عنصر' : (RECITERS[state.reciter].surahBase ? 'ملف' : 'آية'); }

/* يجلب ملفًا صوتيًا ويخزّنه إن لم يكن مخزّنًا؛ يعيد حجمه بالبايت إن عُرف */
async function cacheAudioUrl(cache, url) {
  const hit = await cache.match(url, { ignoreVary: true });
  if (hit) {
    try { return (await hit.clone().blob()).size; } catch (e) { return 0; }
  }
  let res = null;
  try {
    res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (e) {
    res = await fetch(url, { mode: 'no-cors' }); // رد معتم يُخزَّن كما هو
  }
  let bytes = 0;
  try { bytes = (await res.clone().blob()).size; } catch (e) { bytes = 0; }
  await cache.put(url, res);
  return bytes;
}

async function cachedAudioCount(urls) {
  if (!('caches' in window)) return 0;
  const cache = await caches.open(AUDIO_CACHE);
  const keys = await cache.keys();
  const have = {};
  keys.forEach(k => { have[k.url] = true; });
  return urls.filter(u => have[u]).length;
}

function dlAllBoxHtml() {
  return '<div class="resume" style="display:block;text-align:center">' +
    '<div style="font-weight:900;font-size:1.05rem">📴 اسمع بدون إنترنت</div>' +
    '<div style="color:#4a6a86;font-weight:700;margin:4px 0 10px">نزّل صوت القارئ المختار لكل السور مرة واحدة، وبعدها يعمل التطبيق كاملًا بدون نت.</div>' +
    SECTIONS.map(function(sec){return '<button class="bigbtn dl-sect" data-dl-section="'+sec.id+'" style="margin:6px 0 0;width:100%">⬇️ تنزيل '+sec.title+' ('+sec.ayahs+' آية)</button>';}).join('') +
    '<div id="dlAllStatus" style="font-weight:800;color:#4a6a86;margin-top:8px"></div></div>';
}

function setDlAllUi(text, disabled) { document.querySelectorAll('[data-dl-section]').forEach(function(b){ b.disabled = !!disabled; b.style.opacity = disabled ? '.65' : '1'; });
  ['dlAll', 'dlAllSettings'].forEach(id => {
    const b = document.getElementById(id);
    if (b) { if (text) b.textContent = text; b.disabled = !!disabled; b.style.opacity = disabled ? '.65' : '1'; }
  });
}

function setDlAllStatus(text) {
  ['dlAllStatus', 'dlAllSettingsStatus'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  });
}

async function refreshDlAllStatus() {
  if (dlAllRunning || !state.data) return;
  const urls = allAudioUrls(typeof dlData !== 'undefined' ? dlData : state.data);
  const have = await cachedAudioCount(urls);
  const name = RECITERS[state.reciter].name;
  if (urls.length && have >= urls.length) {
    setDlAllUi('✅ جاهز للاستخدام بدون نت', false);
    setDlAllStatus('كل الصوت (' + urls.length + '/' + urls.length + ') بصوت ' + name + ' منزّلة على هذا الجهاز 🎉');
  } else if (have > 0) {
    setDlAllUi('⬇️ تنزيل للاستخدام بدون نت', false);
    setDlAllStatus('المنزّل الآن: ' + have + '/' + urls.length + ' ' + dlUnit() + ' بصوت ' + name + ' — اضغط الزر لإكمال الباقي');
  } else {
    setDlAllUi('⬇️ تنزيل للاستخدام بدون نت', false);
    setDlAllStatus(urls.length + ' ' + dlUnit() + ' بصوت ' + name + (RECITERS[state.reciter].surahBase ? '' : ' (حوالي 20 ميجابايت)'));
  }
}

function bindDlAll() {
  ['dlAll', 'dlAllSettings'].forEach(id => {
    const b = document.getElementById(id);
    if (b) { if (b.id === 'dlAllSettings') b.textContent = '⬇️ تنزيل ' + sectionById(state.section).title + ' للاستخدام بدون نت'; b.onclick = function(){ downloadAllAudio(state.section); }; } document.querySelectorAll('[data-dl-section]').forEach(function(x){ x.onclick = function(){ downloadAllAudio(x.dataset.dlSection); }; });
  });
  refreshDlAllStatus();
}

/* ينزّل كل آيات القارئ المختار (الفاتحة + جزء عمّ) مع نسبة التقدم */
async function downloadAllAudio(sectionId) { var dlSec = sectionById(sectionId || state.section); var dlData = state.dataBySection[dlSec.id]; if (!dlData) { try { var rr = await fetch(dlSec.file, { cache: 'force-cache' }); dlData = await rr.json(); state.dataBySection[dlSec.id] = dlData; } catch (e) { toast('تعذّر تحميل بيانات هذا الباب، تحقق من الاتصال'); return; } }
  if (dlAllRunning) return;
  if (!('caches' in window)) { toast('المتصفح لا يدعم التخزين بدون نت'); return; }
  if (!navigator.onLine) { toast('📴 لا يوجد إنترنت الآن — اتصل ثم حاول'); return; }
  const urls = allAudioUrls(typeof dlData !== 'undefined' ? dlData : state.data);
  if (!urls.length) return;
  const reciterKey = state.reciter;
  const name = RECITERS[reciterKey].name;
  dlAllRunning = true;
  setDlAllUi('⏳ جارٍ التنزيل… 0%', true);
  setDlAllStatus('تنزيل صوت ' + name + ': 0/' + urls.length + ' ' + dlUnit() + ' (0%)');
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* اختياري */ }
  const cache = await caches.open(AUDIO_CACHE);
  let done = 0, bytes = 0;
  let failed = [];
  const queue = urls.slice();
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      try { bytes += await cacheAudioUrl(cache, url); } catch (e) { failed.push(url); }
      done++;
      const pct = Math.round(done / urls.length * 100);
      setDlAllUi('⏳ جارٍ التنزيل… ' + pct + '%', true);
      setDlAllStatus('تنزيل ' + dlSec.title + ' بصوت ' + name + ': ' + done + '/' + urls.length + ' ' + dlUnit() + ' (' + pct + '%)' + (bytes ? ' — ' + (bytes / 1048576).toFixed(1) + ' ميجابايت' : ''));
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  if (failed.length && navigator.onLine) { // إعادة محاولة واحدة لما فشل
    const retry = failed; failed = [];
    for (const url of retry) {
      try { bytes += await cacheAudioUrl(cache, url); } catch (e) { failed.push(url); }
    }
  }
  dlAllRunning = false;
  const have = await cachedAudioCount(urls);
  if (have >= urls.length) {
    save('audioDl.' + reciterKey, Date.now());
    setDlAllUi('✅ جاهز للاستخدام بدون نت', false);
    setDlAllStatus('تم! كل الآيات (' + have + '/' + urls.length + ') بصوت ' + name + ' منزّلة' + (bytes ? ' (' + (bytes / 1048576).toFixed(1) + ' ميجابايت)' : '') + ' — جرّب إيقاف النت 🎉');
    toast('✅ صار التطبيق يعمل بدون نت');
  } else {
    setDlAllUi('⬇️ إكمال التنزيل للاستخدام بدون نت', false);
    setDlAllStatus('توقف التنزيل عند ' + have + '/' + urls.length + ' آية' + (failed.length ? ' (فشل ' + failed.length + ')' : '') + ' — تحقق من النت واضغط الزر للإكمال');
    toast('⚠️ لم يكتمل التنزيل — اضغط الزر للإكمال');
  }
}

/* مؤشر صغير يظهر عند انقطاع النت */
function initOfflineBadge() {
  const badge = document.createElement('div');
  badge.id = 'offlineBadge';
  badge.textContent = '📴 بدون نت — التطبيق يعمل من الجهاز';
  badge.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top, 0px) + 8px);right:50%;transform:translateX(50%);z-index:60;background:#37474f;color:#fff;font-weight:800;font-size:.85rem;padding:6px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25);display:none;pointer-events:none;white-space:nowrap';
  document.body.appendChild(badge);
  function sync() { badge.style.display = navigator.onLine ? 'none' : 'block'; }
  window.addEventListener('online', () => { sync(); toast('🌐 عاد الإنترنت'); });
  window.addEventListener('offline', () => { sync(); toast('📴 انقطع النت — نكمل من الجهاز'); });
  sync();
}

/* تسجيل عامل الخدمة مبكرًا + إعادة تحميل واحدة عند وصول تحديث */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return; // أول تثبيت لا يحتاج إعادة تحميل
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(reg => { reg.update().catch(() => {}); })
    .catch(() => {});
}

initOfflineBadge();
registerServiceWorker();

/* ---------------- تحميل السورة الحالية ---------------- */
async function downloadSurah() {
  const s = state.surah;
  const btn = $('#dl');
  if (!('caches' in window)) { toast('التحميل غير مدعوم في هذا المتصفح'); return; }
  btn.disabled = true;
  let ok = 0;
  try {
    const cache = await caches.open(AUDIO_CACHE);
    const dlUrls = usesSurahAudio(s.n) ? [audioUrl(s.ayahs[0], s.n), timingsUrl(s.n)] : s.ayahs.map(a => audioUrl(a, s.n));
    for (let i = 0; i < dlUrls.length; i++) {
      const u = dlUrls[i];
      btn.textContent = '⬇ جارٍ التحميل… ' + Math.round((i + 1) / dlUrls.length * 100) + '% (' + (i + 1) + '/' + dlUrls.length + ')';
      try {
        await cacheAudioUrl(cache, u);
        /* خُزّنت داخل cacheAudioUrl */
        ok++;
      } catch (e) { }
    }
    btn.textContent = `✅ محفوظة (${ok} ${dlUnit()})`;
    toast(ok === dlUrls.length ? 'تم تحميل السورة، تعمل بدون إنترنت الآن ✅' : 'حُمّلت ' + ok + ' من ' + dlUrls.length + ' ' + dlUnit() + ' — حاول مرة أخرى لإكمال الباقي'); refreshDlAllStatus();
  } catch (e) {
    btn.textContent = '⬇ تحميل هذه السورة بدون نت';
    toast('تعذّر التحميل');
  }
  btn.disabled = false;
}

/* ---------------- لوح الكتابة ---------------- */
function initTrace() {
  const s = state.surah;
  const wrap = $('#traceWrap');
  const canvas = $('#trace');
  const guide = $('#guide');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas() {
    const r = wrap.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    canvas.style.width = r.width + 'px';
    canvas.style.height = r.height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    traceCtx = ctx;
    clearCanvas();
  }

  function clearCanvas() {
    if (!traceCtx) return;
    traceCtx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function words() {
    const out = [];
    s.ayahs.forEach(a => a.w.forEach((w, i) => out.push({ a, w, i })));
    return out;
  }
  const all = words();

  function paint() {
    const byWord = state.trace.byWord;
    if (byWord) {
      const item = all[Math.min(state.trace.wi, all.length - 1)];
      guide.style.fontSize = 'clamp(96px,26vw,170px)';
      guide.textContent = item.w.t;
      $('#traceInfo').textContent = `اكتب كلمة: ${item.w.t}  (${state.trace.wi + 1} من ${all.length})`;
    } else {
      guide.style.fontSize = 'clamp(32px,9vw,56px)';
      const a = s.ayahs[Math.min(state.trace.wi, s.ayahs.length - 1)];
      guide.textContent = a.text;
      $('#traceInfo').textContent = `اكتب الآية ${a.i} من ${s.ayahs.length}`;
    }
    clearCanvas();
  }

  // events
  wrap.querySelectorAll?.('*');
  app.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => {
    state.trace.byWord = b.dataset.tm === 'word';
    state.trace.wi = 0;
    app.querySelectorAll('[data-tm]').forEach(x => x.classList.toggle('on', x === b));
    paint();
  });
  app.querySelectorAll('[data-color]').forEach(b => b.onclick = () => {
    state.trace.color = b.dataset.color;
    state.trace.erasing = false;
    $('#eraser')?.classList.remove('on');
    app.querySelectorAll('[data-color]').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#eraser').onclick = (e) => {
    state.trace.erasing = !state.trace.erasing;
    e.currentTarget.classList.toggle('on', state.trace.erasing);
  };
  $('#clear').onclick = clearCanvas;
  $('#prevW').onclick = () => {
    state.trace.wi = Math.max(0, state.trace.wi - 1);
    paint();
  };
  $('#nextW').onclick = () => {
    const max = state.trace.byWord ? all.length - 1 : s.ayahs.length - 1;
    if (state.trace.wi >= max) {
      state.done[s.n] = true; save('done', state.done);
      toast('أحسنت! أتممت الكتابة ⭐⭐⭐', 2400);
      return;
    }
    state.trace.wi++;
    paint();
  };

  let last = null;
  const pos = e => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.onpointerdown = e => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    last = pos(e);
    stroke(last, last);
  };
  canvas.onpointermove = e => {
    if (!drawing) return;
    const p = pos(e);
    stroke(last, p);
    last = p;
  };
  canvas.onpointerup = canvas.onpointercancel = () => { drawing = false; last = null; };

  function stroke(a, b) {
    if (!traceCtx) return;
    const ctx = traceCtx;
    ctx.globalCompositeOperation = state.trace.erasing ? 'destination-out' : 'source-over';
    ctx.strokeStyle = state.trace.color;
    ctx.lineWidth = state.trace.erasing ? state.trace.width * 2.2 : state.trace.width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  requestAnimationFrame(() => { sizeCanvas(); paint(); });
  window.onresize = () => { if (state.mode === 'write') { sizeCanvas(); } };
}

/* ---------------- إعدادات ---------------- */
function openSettings() {
  const dl = window.__installPrompt;
  $('#sheetBody').innerHTML = `
    <h3>الإعدادات</h3>
    <div style="font-weight:800;color:#4a6a86;margin:10px 0 6px">القارئ</div>
    <div class="tools" style="justify-content:flex-start">
      ${Object.entries(RECITERS).map(([k, v]) =>
        `<button class="chip ${k === 'abdulbasit' ? 'rec-small ' : ''}${state.reciter === k ? 'on' : ''}" data-rec="${k}">${v.name}</button>`).join('')}
    </div>
    <div style="color:#4a6a86;font-weight:700;font-size:.85rem;margin-top:6px">رفعت متاح في 36 سورة، والآية غير الموجودة بصوته تعمل بصوت المنشاوي بدلًا منه.</div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">التطبيق</div>
    <div class="tools" style="justify-content:flex-start">
      <button class="bigbtn small" id="dlAllSettings">⬇️ تنزيل للاستخدام بدون نت</button></div>
    <div id="dlAllSettingsStatus" style="font-weight:800;color:#4a6a86;margin-top:6px"></div>
    <div class="tools" style="justify-content:flex-start;margin-top:10px"><button class="bigbtn small green" id="installBtn">📲 تثبيت التطبيق</button>
    </div>
    <div class="note">
      <b>تعليم القرآن</b> — تطبيق مجاني بلا إعلانات ولا حسابات، وتقدّمك محفوظ على جهازك.<br>
      نص المصحف: مصحف حفص من «الموسوعة القرآنية» quranpedia.net ·
      التلاوة: cdn.islamic.network وMP3Quran (مصطفى إسماعيل والطبلاوي والبنا ورفعت) · معاني الكلمات: «السراج في بيان غريب القرآن» و«التبيان في تفسير غريب القرآن» ·
      التفسير: «المختصر» محليًا، وابن كثير والقرطبي والطبري والسعدي والبغوي والوسيط والميسر عبر Quran.com API · الترجمة الإنجليزية Sahih International عبر AlQuran Cloud. تُحفظ الآيات التي تفتحها للعمل بدون نت.
    </div>`;
  $('#sheet').classList.remove('hidden');
  document.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => {
    stopAll();
    state.reciter = b.dataset.rec;
    save('reciter', state.reciter);
    document.querySelectorAll('[data-rec]').forEach(x => x.classList.toggle('on', x === b));
    toast(state.reciter === 'refaat' ? 'رفعت: سور مختارة، وغيرها المنشاوي' : 'تم تغيير القارئ', 2600); refreshDlAllStatus();
  });
  bindDlAll();
  $('#installBtn').onclick = async () => {
    if (window.__installPrompt) {
      window.__installPrompt.prompt();
      const r = await window.__installPrompt.userChoice;
      if (r.outcome === 'accepted') toast('تم التثبيت، ابحث عن الأيقونة على الشاشة الرئيسية');
      window.__installPrompt = null;
    } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      toast('من سفاري: زر المشاركة ⬆ ثم «إضافة إلى الشاشة الرئيسية»', 5000);
    } else {
      toast('من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 5000);
    }
  };
}


/* ---------------- قيم القرآن (الكتاب) ---------------- */
let qiyamIndex = null, qiyamPage = 1;
async function loadQiyamIndex() {
  if (qiyamIndex) return qiyamIndex;
  const r = await fetch('data/qiyam-index.json', { cache: 'force-cache' });
  if (!r.ok) throw new Error('qiyam-index');
  qiyamIndex = await r.json();
  return qiyamIndex;
}
function normAr(s) {
  return (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
}
let qiyamPreloaded = false;
function preloadQiyamBook() {
  if (qiyamPreloaded) return; qiyamPreloaded = true;
  // يُنزَّل الكتاب في الخلفية أثناء اختيار الفصل، فيفتح النص فورًا عند الضغط
  fetch('data/qiyam-alquran.pdf').catch(() => { qiyamPreloaded = false; });
}
async function renderQiyamHome() {
  stopAll();
  preloadQiyamBook();
  app.innerHTML = `<div class="topbar"><button class="iconbtn" id="qBack" aria-label="رجوع">↩</button>
    <h2>📚 قيم القرآن</h2><span style="width:42px"></span></div>
    <p class="qiyam-sub">دراسة في الألفاظ والسياق — إعداد أيمن ممدوح إمام · 41 فصلًا في قيم القرآن</p>
    <input id="qSearch" class="qiyam-search" type="search" placeholder="ابحث في الكتاب… (مثال: الصبر)">
    <div id="qResults"></div>
    <div class="sect-title"><span class="dot"></span> فصول الكتاب</div>
    <div id="qChapters"><p class="hint">جارٍ تحميل فهرس الكتاب…</p></div>`;
  $('#qBack').onclick = () => { renderHome(); window.scrollTo(0, 0); };
  let idx;
  try { idx = await loadQiyamIndex(); }
  catch (e) { $('#qChapters').innerHTML = '<p class="hint">تعذّر تحميل الكتاب، تحقق من الاتصال ثم أعد المحاولة.</p>'; return; }
  const lastPage = parseInt(localStorage.getItem('qk.qiyamPage') || '0', 10);
  $('#qChapters').innerHTML =
    (lastPage > 1 ? `<button class="qiyam-ch resume-ch" data-pdfpage="${lastPage}">▶ تابع القراءة من صفحة ${lastPage - 1}</button>` : '') +
    idx.chapters.map(c =>
      `<button class="qiyam-ch" data-pdfpage="${c.pdfPage}"><span>${esc(c.title)}</span><span class="qiyam-pg">ص ${c.page}</span></button>`).join('') +
    `<div class="sect-title"><span class="dot"></span> ملحقات الكتاب</div>
     <button class="qiyam-ch" id="qTableBtn"><span>📊 جدول الحصيلة الكامل (PDF)</span><span class="qiyam-pg">صفحتان</span></button>
     <a class="qiyam-ch qiyam-dl" href="data/qiyam-coding-sheet.xlsx" download="ورقة التكويد الكاملة.xlsx"><span>📗 ورقة التكويد الكاملة (Excel)</span><span class="qiyam-pg">تنزيل ⬇</span></a>`;
  app.querySelectorAll('[data-pdfpage]').forEach(b => b.onclick = () => openQiyamPage(+b.dataset.pdfpage));
  $('#qTableBtn').onclick = () => openQiyamTable(1);
  const inp = $('#qSearch');
  inp.oninput = () => {
    const q = normAr(inp.value);
    const box = $('#qResults');
    if (q.length < 3) { box.innerHTML = ''; return; }
    const hits = [];
    idx.pageText.forEach((t, i) => {
      const nt = normAr(t); const at = nt.indexOf(q);
      if (at >= 0 && hits.length < 30) hits.push({ pdfPage: i + 1, printed: i, snip: t.slice(Math.max(0, at - 40), at + q.length + 60) });
    });
    box.innerHTML = hits.length
      ? `<div class="sect-title"><span class="dot"></span> نتائج البحث (${hits.length}${hits.length === 30 ? '+' : ''})</div>` +
        hits.map(h => `<button class="qiyam-ch" data-hit="${h.pdfPage}"><span class="qiyam-snip">…${esc(h.snip)}…</span><span class="qiyam-pg">ص ${h.printed}</span></button>`).join('')
      : '<p class="hint">لا نتائج لهذه الكلمة في الكتاب.</p>';
    box.querySelectorAll('[data-hit]').forEach(b => b.onclick = () => openQiyamPage(+b.dataset.hit));
  };
  window.scrollTo(0, 0);
}
/* عارض الكتاب: عارض PDF الأصلي في المتصفح (يرسم العربية المتصلة صحيحة؛
   PDF.js كان يفكك حروف الخط العربي المضغوط في هذا الملف) */
async function openQiyamPage(pdfPage) {
  qiyamPage = Math.min(Math.max(1, pdfPage), 374);
  app.innerHTML = `<div class="topbar"><button class="iconbtn" id="qBack" aria-label="رجوع">↩</button>
    <h2>قيم القرآن</h2><span style="width:42px"></span></div>
    <div class="qiyam-nav">
      <button class="bigbtn small" id="qPrev">◀ التالية</button>
      <span id="qPageLbl" class="qiyam-pglbl"></span>
      <button class="bigbtn small" id="qNext">السابقة ▶</button>
    </div>
    <div id="qCanvasWrap" class="qiyam-wrap"></div>
    <p class="hint">النص الأصلي للكتاب كما هو. بعد أول فتح يعمل بدون نت.
      <a href="data/qiyam-alquran.pdf#page=${qiyamPage}" target="_blank" rel="noopener">فتح بملء الشاشة</a></p>`;
  $('#qBack').onclick = renderQiyamHome;
  $('#qPrev').onclick = () => { if (qiyamPage < 374) { qiyamPage++; drawQiyamPage(); } };
  $('#qNext').onclick = () => { if (qiyamPage > 1) { qiyamPage--; drawQiyamPage(); } };
  window.scrollTo(0, 0);
  drawQiyamPage();
}
function drawPdfFrame(wrap, file, page, title) {
  if (!wrap) return;
  let frame = wrap.querySelector('iframe');
  const hash = `#page=${page}&toolbar=0&navpanes=0&view=FitH`;
  if (!frame) {
    wrap.innerHTML = '<div class="qiyam-loading">⏳ جارٍ فتح الصفحة…</div>';
    frame = document.createElement('iframe');
    frame.className = 'qiyam-frame';
    frame.title = title;
    frame.onload = () => { const l = wrap.querySelector('.qiyam-loading'); if (l) l.remove(); frame.dataset.loaded = '1'; };
    wrap.appendChild(frame);
    frame.src = file + hash;
    return;
  }
  // التنقل بين الصفحات بتغيير العنوان فقط دون إعادة تحميل ملف الكتاب
  let navigated = false;
  try {
    if (frame.dataset.loaded && frame.contentWindow) { frame.contentWindow.location.hash = hash; navigated = true; }
  } catch (e) { }
  if (!navigated) frame.src = file + hash;
}
function drawQiyamPage() {
  const wrap = $('#qCanvasWrap'); if (!wrap) return;
  try { localStorage.setItem('qk.qiyamPage', String(qiyamPage)); } catch (e) { }
  const lbl = $('#qPageLbl');
  if (lbl) lbl.textContent = `صفحة ${Math.max(0, qiyamPage - 1)} من 373`;
  drawPdfFrame(wrap, 'data/qiyam-alquran.pdf', qiyamPage, 'قيم القرآن');
}
/* جدول الحصيلة الكامل: PDF صفحتان يظهر مباشرة بعارض المتصفح الأصلي */
let qiyamTablePage = 1;
function openQiyamTable(page) {
  qiyamTablePage = Math.min(Math.max(1, page), 2);
  app.innerHTML = `<div class="topbar"><button class="iconbtn" id="qBack" aria-label="رجوع">↩</button>
    <h2>📊 جدول الحصيلة الكامل</h2><span style="width:42px"></span></div>
    <div class="qiyam-nav">
      <button class="bigbtn small" id="qTPrev">◀ التالية</button>
      <span id="qTPageLbl" class="qiyam-pglbl"></span>
      <button class="bigbtn small" id="qTNext">السابقة ▶</button>
    </div>
    <div id="qTWrap" class="qiyam-wrap"></div>
    <p class="hint">جدول الحصيلة الكامل لقيم القرآن. بعد أول فتح يعمل بدون نت.
      <a href="data/qiyam-values-table.pdf#page=${qiyamTablePage}" target="_blank" rel="noopener">فتح بملء الشاشة</a> ·
      <a href="data/qiyam-coding-sheet.xlsx" download="ورقة التكويد الكاملة.xlsx">تنزيل ورقة التكويد (Excel) ⬇</a></p>`;
  $('#qBack').onclick = renderQiyamHome;
  $('#qTPrev').onclick = () => { if (qiyamTablePage < 2) { qiyamTablePage++; drawQiyamTable(); } };
  $('#qTNext').onclick = () => { if (qiyamTablePage > 1) { qiyamTablePage--; drawQiyamTable(); } };
  window.scrollTo(0, 0);
  drawQiyamTable();
}
function drawQiyamTable() {
  const wrap = $('#qTWrap'); if (!wrap) return;
  const lbl = $('#qTPageLbl');
  if (lbl) lbl.textContent = `صفحة ${qiyamTablePage} من 2`;
  drawPdfFrame(wrap, 'data/qiyam-values-table.pdf', qiyamTablePage, 'جدول الحصيلة الكامل');
}
/* ---------------- تشغيل ---------------- */
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  window.__installPrompt = e;
});

async function boot() {
  try {
    await loadSection(state.section); const res = null;
    /* data loaded by loadSection */
  } catch (e) {
    app.innerHTML = '<p style="text-align:center;padding:40px;font-weight:800">تعذّر تحميل بيانات القرآن. أعد فتح التطبيق.</p>';
    return;
  }
  renderHome();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });
  }
}
window.__qk = { audio, state };
boot();
