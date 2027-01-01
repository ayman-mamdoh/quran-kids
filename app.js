/* ============ أهل الذكر ============ */
const RECITERS = {
  alafasy:   { id: 'ar.alafasy', name: 'العفاسي',   q: 64 },
  husary:    { id: 'ar.husary', name: 'الحصري', q: 64 },
  abdulbasit:{ id: 'ar.abdulbasitmurattal', name: 'عبد الباسط', q: 64 },
  tablawi:   { name: 'الطبلاوي', code: 'muhammad-tablawi/r1', surahBase: 'https://server12.mp3quran.net/tblawi/' },
  minshawi:  { id: 'ar.minshawi', name: 'المنشاوي', q: 128 },
  mustafa:   { name: 'مصطفى إسماعيل', code: 'mustafa-ismail/r1', surahBase: 'https://server8.mp3quran.net/mustafa/' },
  banna:     { name: 'البنا', code: 'mahmoud-banna/r1', surahBase: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r1/' },
    jibreel:   { name: 'محمد جبريل', code: 'muhammad-jibreel/r1', surahBase: 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/' },
    dossari:   { name: 'ياسر الدوسري', code: 'yasser-dosari/r1', surahBase: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/' },
    muaiqly:   { name: 'ماهر المعيقلي', code: 'maher-muaiqly/r1', surahBase: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/' },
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
  last: parseInt(localStorage.getItem('qk.last') || '0', 10),
  lastAyah: (() => { try { const v = JSON.parse(localStorage.getItem('qk.lastAyah') || 'null'); return (v && v.surah && v.ayah) ? v : null; } catch (e) { return null; } })(),
  focusAyah: null, pendingAyahScroll: false
};

if (!RECITERS[state.reciter]) state.reciter = 'alafasy';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const audio = new Audio();
audio.preload = 'auto';
/* صوت واحد فقط في كل مرة: التلاوة والراديو والأذان والأذكار والحديث لا تتداخل.
   claimAudio يوقف كل صوت آخر ويرفع عدّاد الجيل حتى لا يبدأ صوت قديم متأخر
   (بعد تحميل توقيتات مثلًا) فوق الصوت الجديد. */
let audioGen = 0;
let readPlaying = false;
function stopAdhanAudio(){try{adhanAudio.pause();adhanAudio.currentTime=0;adhanAudio.ontimeupdate=null;}catch(e){}}
function claimAudio(except){
  audioGen++;
  if(except!=='recitation')stopAll();
  if(except!=='radio'&&typeof radioAudio!=='undefined')stopRadio();
  if(except!=='adhan'&&typeof adhanAudio!=='undefined')stopAdhanAudio();
  if(except!=='adhkar'&&typeof adhkarAudio!=='undefined')stopAdhkarAudio();
  if(except!=='speech'&&window.speechSynthesis)speechSynthesis.cancel();
  return audioGen;
}

function save(k, v) { localStorage.setItem('qk.' + k, typeof v === 'string' ? v : JSON.stringify(v)); }
function saveLastAyah(surahN, ayahI) {
  if (!surahN || !ayahI) return;
  const name = (state.surah && state.surah.n === surahN) ? state.surah.name
    : (state.lastAyah && state.lastAyah.surah === surahN ? state.lastAyah.name : '');
  state.lastAyah = { surah: surahN, ayah: ayahI, name: name || '' };
  state.focusAyah = state.lastAyah;
  state.last = surahN;
  try { save('lastAyah', state.lastAyah); save('last', surahN); } catch (e) { }
}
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


/* ---------------- أبواب القرآن المزخرفة ---------------- */
let openDoorId = null; // الباب المفتوح حاليًا (واحد فقط)
const DOOR_COLORS = { amma:['#0e7c61','#0a5c48','#ffd54f'], tabarak:['#1565c0','#0d47a1','#ffe082'], qadsamia:['#6a1b9a','#4a148c','#ffcc80'], rest:['#ad1457','#880e4f','#ffe082'] };
function doorSVG(sec){
  const c = DOOR_COLORS[sec.id] || DOOR_COLORS.amma;
  const leaf = (side) => `
    <g class="qdoor-leaf leaf-${side}">
      <path d="${side==='r' ? 'M100 18 L158 34 L158 142 L100 142 Z' : 'M100 18 L42 34 L42 142 L100 142 Z'}" fill="${c[0]}" stroke="${c[2]}" stroke-width="2.5"/>
      <path d="${side==='r' ? 'M108 34 L148 44 L148 84 L108 84 Z' : 'M92 34 L52 44 L52 84 L92 84 Z'}" fill="none" stroke="${c[2]}" stroke-width="2" opacity=".85"/>
      <path d="${side==='r' ? 'M108 94 L148 94 L148 132 L108 132 Z' : 'M92 94 L52 94 L52 132 L92 132 Z'}" fill="none" stroke="${c[2]}" stroke-width="2" opacity=".85"/>
      ${[58,74].map(y=>`<circle cx="${side==='r'?128:72}" cy="${y-14}" r="5" fill="none" stroke="${c[2]}" stroke-width="1.8" opacity=".9"/>`).join('')}
      <path d="M${side==='r'?128:72} 100 l9 13 l-9 13 l-9 -13 Z" fill="none" stroke="${c[2]}" stroke-width="1.8" opacity=".9"/>
      ${[44,70,96,122].map(y=>`<circle cx="${side==='r'?152:48}" cy="${y}" r="2.6" fill="${c[2]}"/>`).join('')}
      <circle cx="${side==='r'?106:94}" cy="92" r="7" fill="none" stroke="${c[2]}" stroke-width="3"/>
      <circle cx="${side==='r'?106:94}" cy="84" r="3" fill="${c[2]}"/>
    </g>`;
  return `<svg class="qdoor-svg" viewBox="0 0 200 150" aria-hidden="true">
    <path d="M100 4 L168 24 L168 146 L32 146 L32 24 Z" fill="${c[1]}"/>
    <path d="M100 10 L162 28 L162 144 L38 144 L38 28 Z" fill="#fff8e1"/>
    <path class="qdoor-glow" d="M100 18 L158 34 L158 142 L42 142 L42 34 Z" fill="#ffecb3"/>
    <g class="qdoor-glow"><circle cx="100" cy="70" r="17" fill="#ffe082"/><path d="M100 38v-8M100 110v-8M68 70h-8M140 70h-8M78 48l-6-6M128 98l-6-6M122 48l6-6M72 98l6-6" stroke="#ffb300" stroke-width="3.4" stroke-linecap="round"/></g>
    ${leaf('r')}${leaf('l')}
    <path d="M100 4 l7 12 l-7 12 l-7 -12 Z" fill="${c[2]}" stroke="${c[1]}" stroke-width="1.6"/>
    <rect x="26" y="143" width="148" height="6" rx="3" fill="${c[1]}"/>
  </svg>`;
}
function surahGridHTML(surahs){
  const doneCount = surahs.filter(x => state.done[x.n]).length;
  return `<div class="qdoor-panel-head">اختر سورة <span>أتممت ${doneCount} من ${surahs.length}</span></div>
  <div class="grid">${surahs.map((x,i)=>`
    <div class="card c${(i%5)+1}" data-surah="${x.n}">
      <div class="num">${x.n}</div>
      ${state.done[x.n] ? '<div class="done">تم ⭐</div>' : ''}
      <div class="ic">${iconFor(x.n)}</div>
      <div class="nm">${esc(x.name)}</div>
      <div class="sub">${ayahCount(x.ayahs.length)}</div>
    </div>`).join('')}</div>`;
}
function bindSurahCards(root){ root.querySelectorAll('.card').forEach(c=>c.onclick=()=>openSurah(+c.dataset.surah)); }
function mountDoors(){
  const host = $('#qdoors'); if(!host) return;
  if(openDoorId === null) openDoorId = state.section;
  host.innerHTML = SECTIONS.map(sec=>{
    const open = openDoorId === sec.id;
    return `<section class="qdoor${open?' open':''}" data-door="${sec.id}">
      <button class="qdoor-btn" aria-expanded="${open}" aria-label="${sec.title}">
        ${doorSVG(sec)}
        <span class="qdoor-label"><span class="qdoor-title">${sec.title}</span>
        <span class="qdoor-meta">${sectionDoneCount(sec)} من ${sec.surahs} سورة · ${sec.ayahs} آية</span></span>
        <span class="qdoor-hint">${open?'اضغط للإغلاق':'اضغط للفتح'} ${open?'▴':'▾'}</span>
      </button>
      <div class="qdoor-panel"><div class="qdoor-panel-in">${open && state.section===sec.id ? surahGridHTML(state.data.surahs) : ''}</div></div>
    </section>`;
  }).join('');
  bindSurahCards(host);
  host.querySelectorAll('.qdoor-btn').forEach(btn=>{
    btn.onclick = async ()=>{
      const secId = btn.closest('.qdoor').dataset.door;
      if(openDoorId === secId){ // إغلاق الباب المفتوح
        openDoorId = '';
        const el = btn.closest('.qdoor'); el.classList.remove('open');
        btn.setAttribute('aria-expanded','false');
        el.querySelector('.qdoor-hint').textContent = 'اضغط للفتح ▾';
        setTimeout(()=>{ if(openDoorId!==secId) el.querySelector('.qdoor-panel-in').innerHTML=''; }, 570);
        return;
      }
      btn.disabled = true;
      const hint = btn.querySelector('.qdoor-hint'); const oldHint = hint.textContent;
      hint.textContent = 'جارٍ فتح الباب…';
      try{
        await loadSection(secId); stopAll();
        openDoorId = secId;
        // إغلاق كل الأبواب الأخرى وتفريغ سورها، وفتح هذا الباب بسوره تحته
        host.querySelectorAll('.qdoor').forEach(el=>{
          const isThis = el.dataset.door === secId;
          el.classList.toggle('open', isThis);
          el.querySelector('.qdoor-btn').setAttribute('aria-expanded', isThis?'true':'false');
          el.querySelector('.qdoor-hint').textContent = isThis ? 'اضغط للإغلاق ▴' : 'اضغط للفتح ▾';
          if(!isThis) setTimeout(()=>{ if(openDoorId!==el.dataset.door) el.querySelector('.qdoor-panel-in').innerHTML=''; }, 570);
        });
        const panel = btn.closest('.qdoor').querySelector('.qdoor-panel-in');
        panel.innerHTML = surahGridHTML(state.data.surahs);
        bindSurahCards(panel);
        btn.disabled = false;
        setTimeout(()=>btn.closest('.qdoor').scrollIntoView({behavior:'smooth',block:'start'}), 60);
      }catch(e){
        btn.disabled = false; hint.textContent = oldHint;
        toast('تعذّر تحميل هذا الباب، تحقق من الاتصال');
      }
    };
  });
}

/* ---------------- الصفحة الرئيسية ---------------- */
function renderHome() {
  const surahs = state.data.surahs;
  const lastAyah = state.lastAyah;
  const last = lastAyah
    ? (surahs.find(s => s.n === lastAyah.surah) || { n: lastAyah.surah, name: lastAyah.name || '' })
    : surahs.find(s => s.n === state.last);
  const doneCount = surahs.filter(s => state.done[s.n]).length;
  app.innerHTML = `
  <div class="hero">
    ${MASCOT}
    <div>
      <h1>أهل الذكر</h1>
      <p>قراءة وتلاوة وحفظ وتفسير بإذن الله</p>
    </div>
    <button class="iconbtn" id="homeSettings" aria-label="إعدادات" style="margin-inline-start:auto;flex:0 0 auto">⚙️</button>
  </div>
  <div class="today-strip" id="todayStrip"><span>🌙</span><span id="todayStripTxt">جارٍ حساب تاريخ اليوم والصلاة القادمة…</span></div>
  <div class="home-search-wrap">
  <div class="home-search" role="search">
    <input id="homeQuranSearch" type="search" enterkeyhint="search" autocomplete="off"
      placeholder="🔍 ابحث عن سورة أو آية أو جزء… مثال: الكهف، البقرة 255، الجزء 30">
    <button id="homeQuranSearchBtn" type="button">بحث</button>
        <button id="homeMarksBtn" type="button" aria-label="علاماتي" title="علاماتي">🔖</button>
  </div>
  <div class="sugg-box" id="homeSugg"></div>
  </div>
  <div class="sect-title"><span class="dot"></span> يومك مع القرآن</div>
  <div class="icon-row">
    <button class="icon-tile prayer-home" id="prayerHome"><span class="it-ic">🕌</span><span class="it-t">المواقيت والقبلة</span></button>
    <button class="icon-tile adhkar-home" id="adhkarHome"><span class="it-ic">🤲</span><span class="it-t">الأذكار</span></button>
    <button class="icon-tile card-home" id="cardHome"><span class="it-ic">💌</span><span class="it-t">بطاقة اليوم</span></button>
    <button class="icon-tile hijri-home" id="hijriHome"><span class="it-ic">🌙</span><span class="it-t">التقويم الهجري</span></button>
    <button class="icon-tile radio-home" id="radioHome"><span class="it-ic">📻</span><span class="it-t">إذاعة القرآن</span></button>
    <button class="icon-tile" data-feat="tasbih"><span class="it-ic">📿</span><span class="it-t">المسبحة</span></button>
    <button class="icon-tile" data-feat="khatma"><span class="it-ic">📖</span><span class="it-t">خطة ختمة</span></button>
    <button class="icon-tile" data-feat="hadith"><span class="it-ic">📜</span><span class="it-t">حديث اليوم</span></button>
    <button class="icon-tile" data-feat="ramadan"><span class="it-ic">🌙</span><span class="it-t">وضع رمضان</span></button>
    <button class="icon-tile" data-feat="zakat"><span class="it-ic">💰</span><span class="it-t">حاسبة الزكاة</span></button>
    <button class="icon-tile" data-feat="quiz"><span class="it-ic">🧩</span><span class="it-t">اختبار حفظ</span></button>
    <button class="icon-tile" data-feat="appearance"><span class="it-ic">🌗</span><span class="it-t">المظهر والخط</span></button>
  </div>
  <div class="sect-title"><span class="dot"></span> القرآن والحفظ</div>
  ${last ? `<div class="resume" id="resume">
      <div><div class="t">تابع من حيث توقفت</div><div class="s">سورة ${esc(last.name)}${lastAyah && lastAyah.surah === last.n ? ` — الآية ${lastAyah.ayah}` : ''}</div></div>
      <button class="go">تابع ▶</button>
    </div>` : ''}
  <div class="sect-title"><span class="dot"></span> أبواب القرآن <span style="margin-inline-start:auto;font-size:13px;color:#4a6a86">اضغط بابًا ليفتح</span></div>
  <div id="qdoors" class="qdoors"></div>
  <p class="foot">
    نص المصحف: مصحف حفص — الموسوعة القرآنية quranpedia.net<br>
    التلاوة: cdn.islamic.network وMP3Quran (مصطفى إسماعيل والطبلاوي والبنا ومحمد جبريل وياسر الدوسري وماهر المعيقلي ورفعت) · معاني الكلمات: السراج في بيان غريب القرآن · التفسير: المختصر وابن كثير والقرطبي والطبري والسعدي وغيرهم عبر Quran.com · الترجمة الإنجليزية: Sahih International عبر AlQuran Cloud
  </p>`;
  mountDoors();
  const r = $('#resume');
  if (r) r.onclick = async () => {
    const target = state.lastAyah;
    const n = target ? target.surah : state.last;
    try { await loadSection(sectionOfSurah(n)); } catch (e) { toast('تعذّر تحميل السورة، تحقق من الاتصال'); return; }
    openSurah(n, undefined, target ? target.ayah : null);
  };
  const hs = $('#homeSettings'); if (hs) hs.onclick = openSettings;
  const ph = $('#prayerHome'); if (ph) ph.onclick = renderPrayer;
  const hh = $('#hijriHome'); if (hh) hh.onclick = () => renderHijri();
  const ah = $('#adhkarHome'); if (ah) ah.onclick = () => renderAdhkar();
  const ch = $('#cardHome'); if (ch) ch.onclick = () => renderCard();
  const rh = $('#radioHome'); if (rh) rh.onclick = () => renderRadio();
  const hsInp = $('#homeQuranSearch'), hsBtn = $('#homeQuranSearchBtn');
  const runHomeSearch = () => renderSearch('search', hsInp ? hsInp.value.trim() : '');
  if (hsBtn) hsBtn.onclick = runHomeSearch;
  if (hsInp) hsInp.onkeydown = e => { if (e.key === 'Enter') runHomeSearch(); };
const hmBtn = $('#homeMarksBtn'); if (hmBtn) hmBtn.onclick = () => renderSearch('marks');
  attachSuggestions(hsInp, $('#homeSugg'), act => pickSuggestion(act, q => renderSearch('search', q)));
  ensureWordIndex();
  app.querySelectorAll('[data-feat]').forEach(b => b.onclick = () => openFeature(b.dataset.feat));
  setTimeout(fillTodayStrip, 0);
}

/* ---------------- شاشة السورة ---------------- */
const MODES = [
  { id: 'read', label: 'قراءة', ic: '📖' },
  { id: 'listen', label: 'سماع', ic: '🎧' },
  { id: 'repeat', label: 'ترديد', ic: '🎤' },
  { id: 'write', label: 'كتابة', ic: '✏️' },
  { id: 'mean', label: 'معاني', ic: '💡' }
];

function openSurah(n, mode, ayahI) {
  state.surah = state.data.surahs.find(s => s.n === n);
  if (!state.surah) return;
  state.mode = mode || state.mode || 'read';
  if (isLite() && !['read','listen','mean'].includes(state.mode)) state.mode = 'read';
  state.trace.wi = 0;
  state.last = n; save('last', n);
  if (ayahI && state.surah.ayahs.some(a => a.i === ayahI)) {
    saveLastAyah(n, ayahI);
    state.pendingAyahScroll = true;
  } else if (!state.focusAyah || state.focusAyah.surah !== n) {
    state.focusAyah = (state.lastAyah && state.lastAyah.surah === n) ? state.lastAyah : null;
    state.pendingAyahScroll = false;
  }
  const scrollToAyah = state.pendingAyahScroll;
  stopAll();
  renderSurah();
  if (!scrollToAyah) window.scrollTo({ top: 0 });
}
function applyFocusAyah() {
  const f = state.focusAyah, s = state.surah;
  if (!f || !s || f.surah !== s.n) return;
  if (state.mode === 'listen' || state.mode === 'repeat') {
    const idx = s.ayahs.findIndex(a => a.i === f.ayah);
    if (idx >= 0) setNow(idx);
    const player = $('#player');
    if (player) {
      player.classList.add('now');
      if (state.pendingAyahScroll) setTimeout(() => player.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    }
  } else if (state.mode === 'read' && mushafView) {
    // التمييز والتمرير يتمّان داخل renderReadMushaf بعد تحميل الصفحة
  } else if (state.mode === 'read' || state.mode === 'mean') {
    const el = app.querySelector(`[data-ayah="${f.ayah}"]`);
    if (el) {
      el.classList.add('now');
      if (state.pendingAyahScroll) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    }
  }
  state.pendingAyahScroll = false;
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
  applyFocusAyah();
}

function basmalaHTML() {
  const s = state.surah;
  if (s.n === 1 || s.n === 9) return '';
  return `<div class="basmala">${esc(state.data.basmala)}</div>`;
}

/* ---------- قراءة ---------- */
function viewToggleHTML() {
  return `<div class="view-toggle" role="group" aria-label="شكل عرض الآيات">
    <button type="button" data-view="ayahs" aria-pressed="${!mushafView}" class="${!mushafView ? 'on' : ''}">☰ آيات منفصلة</button>
    <button type="button" data-view="mushaf" aria-pressed="${mushafView}" class="${mushafView ? 'on' : ''}">📖 صفحة مصحف</button>
  </div>`;
}
function mushafBoxHTML(idPrefix) {
  return `<div id="${idPrefix}MushafBox">
    <div class="mushaf-nav">
      <button class="round" id="${idPrefix}MushafPrev" aria-label="الصفحة السابقة">⏭</button>
      <span class="chip mushaf-lbl" id="${idPrefix}MushafLbl">صفحة ${mushafPage} من 604</span>
      <button class="round" id="${idPrefix}MushafNext" aria-label="الصفحة التالية">⏮</button>
    </div>
    <div class="mushaf-body" id="${idPrefix}MushafBody" dir="rtl">جارٍ تحميل الصفحة…</div>
    <div id="${idPrefix}MushafActions" style="display:none;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px"><span id="${idPrefix}MushafSel" style="font-weight:bold"></span><button class="chip" data-maction="listen">🔊 استمع</button><button class="chip" data-maction="continuous">▶ تلاوة مستمرة</button><button class="chip" data-maction="tafsir">📚 التفسير</button><button class="chip" data-maction="save">🔖 احفظ</button></div>     <p class="hint">اضغط أي آية في الصفحة لتحديدها، فتظهر خيارات: استمع، ▶ تلاوة مستمرة، التفسير، احفظ.</p>
  </div>`;
}
function readPlayHTML() {
  return '<div class="read-play-bar" style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:8px 0">'
    + '<button class="bigbtn small green" id="readPlayBtn" type="button">▶ تلاوة مستمرة</button>'
    + '<span id="readPlayLbl" style="font-weight:800;color:#2e7d32"></span></div>';
}
function readHTML() {
  const s = state.surah;
  if (mushafView) return viewToggleHTML() + readPlayHTML() + mushafBoxHTML('read');
  return viewToggleHTML() + readPlayHTML() + basmalaHTML() + s.ayahs.map(a => `
    <div class="ayah" data-ayah="${a.i}">
      <div class="head">
        <span class="badge">${a.i}</span>
        <button class="play" data-play="${a.i}">🔊 استمع</button>
        <button class="play tafbtn" data-tafsir="${a.i}">📚 التفسير</button>
        <button class="play" data-bookmark="${a.i}" aria-label="علامة مرجعية">${isBookmarked(s.n, a.i) ? '🔖 محفوظة' : '🔖 احفظ'}</button>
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
    ${viewToggleHTML()}
    <div id="mushafBox" style="display:none">${mushafBoxHTML('')}</div>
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


/* ---------- صفحة المصحف الكاملة (604 صفحات، مصحف المدينة) ----------
   خريطة الصفحات: نطاقات الآيات لكل صفحة من بيانات AlQuran Cloud (quran-uthmani).
   النص نفسه من بيانات التطبيق المحلية، فلا صور خارجية ولا حقوق نشر. */
const MUSHAF_PAGES=[[[1,1,7]],[[2,1,5]],[[2,6,16]],[[2,17,24]],[[2,25,29]],[[2,30,37]],[[2,38,48]],[[2,49,57]],[[2,58,61]],[[2,62,69]],[[2,70,76]],[[2,77,83]],[[2,84,88]],[[2,89,93]],[[2,94,101]],[[2,102,105]],[[2,106,112]],[[2,113,119]],[[2,120,126]],[[2,127,134]],[[2,135,141]],[[2,142,145]],[[2,146,153]],[[2,154,163]],[[2,164,169]],[[2,170,176]],[[2,177,181]],[[2,182,186]],[[2,187,190]],[[2,191,196]],[[2,197,202]],[[2,203,210]],[[2,211,215]],[[2,216,219]],[[2,220,224]],[[2,225,230]],[[2,231,233]],[[2,234,237]],[[2,238,245]],[[2,246,248]],[[2,249,252]],[[2,253,256]],[[2,257,259]],[[2,260,264]],[[2,265,269]],[[2,270,274]],[[2,275,281]],[[2,282,282]],[[2,283,286]],[[3,1,9]],[[3,10,15]],[[3,16,22]],[[3,23,29]],[[3,30,37]],[[3,38,45]],[[3,46,52]],[[3,53,61]],[[3,62,70]],[[3,71,77]],[[3,78,83]],[[3,84,91]],[[3,92,100]],[[3,101,108]],[[3,109,115]],[[3,116,121]],[[3,122,132]],[[3,133,140]],[[3,141,148]],[[3,149,153]],[[3,154,157]],[[3,158,165]],[[3,166,173]],[[3,174,180]],[[3,181,186]],[[3,187,194]],[[3,195,200]],[[4,1,6]],[[4,7,11]],[[4,12,14]],[[4,15,19]],[[4,20,23]],[[4,24,26]],[[4,27,33]],[[4,34,37]],[[4,38,44]],[[4,45,51]],[[4,52,59]],[[4,60,65]],[[4,66,74]],[[4,75,79]],[[4,80,86]],[[4,87,91]],[[4,92,94]],[[4,95,101]],[[4,102,105]],[[4,106,113]],[[4,114,121]],[[4,122,127]],[[4,128,134]],[[4,135,140]],[[4,141,147]],[[4,148,154]],[[4,155,162]],[[4,163,170]],[[4,171,175]],[[4,176,176],[5,1,2]],[[5,3,5]],[[5,6,9]],[[5,10,13]],[[5,14,17]],[[5,18,23]],[[5,24,31]],[[5,32,36]],[[5,37,41]],[[5,42,45]],[[5,46,50]],[[5,51,57]],[[5,58,64]],[[5,65,70]],[[5,71,76]],[[5,77,82]],[[5,83,89]],[[5,90,95]],[[5,96,103]],[[5,104,108]],[[5,109,113]],[[5,114,120]],[[6,1,8]],[[6,9,18]],[[6,19,27]],[[6,28,35]],[[6,36,44]],[[6,45,52]],[[6,53,59]],[[6,60,68]],[[6,69,73]],[[6,74,81]],[[6,82,90]],[[6,91,94]],[[6,95,101]],[[6,102,110]],[[6,111,118]],[[6,119,124]],[[6,125,131]],[[6,132,137]],[[6,138,142]],[[6,143,146]],[[6,147,151]],[[6,152,157]],[[6,158,165]],[[7,1,11]],[[7,12,22]],[[7,23,30]],[[7,31,37]],[[7,38,43]],[[7,44,51]],[[7,52,57]],[[7,58,67]],[[7,68,73]],[[7,74,81]],[[7,82,87]],[[7,88,95]],[[7,96,104]],[[7,105,120]],[[7,121,130]],[[7,131,137]],[[7,138,143]],[[7,144,149]],[[7,150,155]],[[7,156,159]],[[7,160,163]],[[7,164,170]],[[7,171,178]],[[7,179,187]],[[7,188,195]],[[7,196,206]],[[8,1,8]],[[8,9,16]],[[8,17,25]],[[8,26,33]],[[8,34,40]],[[8,41,45]],[[8,46,52]],[[8,53,61]],[[8,62,69]],[[8,70,75]],[[9,1,6]],[[9,7,13]],[[9,14,20]],[[9,21,26]],[[9,27,31]],[[9,32,36]],[[9,37,40]],[[9,41,47]],[[9,48,54]],[[9,55,61]],[[9,62,68]],[[9,69,72]],[[9,73,79]],[[9,80,86]],[[9,87,93]],[[9,94,99]],[[9,100,106]],[[9,107,111]],[[9,112,117]],[[9,118,122]],[[9,123,129]],[[10,1,6]],[[10,7,14]],[[10,15,20]],[[10,21,25]],[[10,26,33]],[[10,34,42]],[[10,43,53]],[[10,54,61]],[[10,62,70]],[[10,71,78]],[[10,79,88]],[[10,89,97]],[[10,98,106]],[[10,107,109],[11,1,5]],[[11,6,12]],[[11,13,19]],[[11,20,28]],[[11,29,37]],[[11,38,45]],[[11,46,53]],[[11,54,62]],[[11,63,71]],[[11,72,81]],[[11,82,88]],[[11,89,97]],[[11,98,108]],[[11,109,117]],[[11,118,123],[12,1,4]],[[12,5,14]],[[12,15,22]],[[12,23,30]],[[12,31,37]],[[12,38,43]],[[12,44,52]],[[12,53,63]],[[12,64,69]],[[12,70,78]],[[12,79,86]],[[12,87,95]],[[12,96,103]],[[12,104,111]],[[13,1,5]],[[13,6,13]],[[13,14,18]],[[13,19,28]],[[13,29,34]],[[13,35,42]],[[13,43,43],[14,1,5]],[[14,6,10]],[[14,11,18]],[[14,19,24]],[[14,25,33]],[[14,34,42]],[[14,43,52]],[[15,1,15]],[[15,16,31]],[[15,32,51]],[[15,52,70]],[[15,71,90]],[[15,91,99],[16,1,6]],[[16,7,14]],[[16,15,26]],[[16,27,34]],[[16,35,42]],[[16,43,54]],[[16,55,64]],[[16,65,72]],[[16,73,79]],[[16,80,87]],[[16,88,93]],[[16,94,102]],[[16,103,110]],[[16,111,118]],[[16,119,128]],[[17,1,7]],[[17,8,17]],[[17,18,27]],[[17,28,38]],[[17,39,49]],[[17,50,58]],[[17,59,66]],[[17,67,75]],[[17,76,86]],[[17,87,96]],[[17,97,104]],[[17,105,111],[18,1,4]],[[18,5,15]],[[18,16,20]],[[18,21,27]],[[18,28,34]],[[18,35,45]],[[18,46,53]],[[18,54,61]],[[18,62,74]],[[18,75,83]],[[18,84,97]],[[18,98,110]],[[19,1,11]],[[19,12,25]],[[19,26,38]],[[19,39,51]],[[19,52,64]],[[19,65,76]],[[19,77,95]],[[19,96,98],[20,1,12]],[[20,13,37]],[[20,38,51]],[[20,52,64]],[[20,65,76]],[[20,77,87]],[[20,88,98]],[[20,99,113]],[[20,114,125]],[[20,126,135]],[[21,1,10]],[[21,11,24]],[[21,25,35]],[[21,36,44]],[[21,45,57]],[[21,58,72]],[[21,73,81]],[[21,82,90]],[[21,91,101]],[[21,102,112]],[[22,1,5]],[[22,6,15]],[[22,16,23]],[[22,24,30]],[[22,31,38]],[[22,39,46]],[[22,47,55]],[[22,56,64]],[[22,65,72]],[[22,73,78]],[[23,1,17]],[[23,18,27]],[[23,28,42]],[[23,43,59]],[[23,60,74]],[[23,75,89]],[[23,90,104]],[[23,105,118]],[[24,1,10]],[[24,11,20]],[[24,21,27]],[[24,28,31]],[[24,32,36]],[[24,37,43]],[[24,44,53]],[[24,54,58]],[[24,59,61]],[[24,62,64],[25,1,2]],[[25,3,11]],[[25,12,20]],[[25,21,32]],[[25,33,43]],[[25,44,55]],[[25,56,67]],[[25,68,77]],[[26,1,19]],[[26,20,39]],[[26,40,60]],[[26,61,83]],[[26,84,111]],[[26,112,136]],[[26,137,159]],[[26,160,183]],[[26,184,206]],[[26,207,227]],[[27,1,13]],[[27,14,22]],[[27,23,35]],[[27,36,44]],[[27,45,55]],[[27,56,63]],[[27,64,76]],[[27,77,88]],[[27,89,93],[28,1,5]],[[28,6,13]],[[28,14,21]],[[28,22,28]],[[28,29,35]],[[28,36,43]],[[28,44,50]],[[28,51,59]],[[28,60,70]],[[28,71,77]],[[28,78,84]],[[28,85,88],[29,1,6]],[[29,7,14]],[[29,15,23]],[[29,24,30]],[[29,31,38]],[[29,39,45]],[[29,46,52]],[[29,53,63]],[[29,64,69],[30,1,5]],[[30,6,15]],[[30,16,24]],[[30,25,32]],[[30,33,41]],[[30,42,50]],[[30,51,60]],[[31,1,11]],[[31,12,19]],[[31,20,28]],[[31,29,34]],[[32,1,11]],[[32,12,20]],[[32,21,30]],[[33,1,6]],[[33,7,15]],[[33,16,22]],[[33,23,30]],[[33,31,35]],[[33,36,43]],[[33,44,50]],[[33,51,54]],[[33,55,62]],[[33,63,73]],[[34,1,7]],[[34,8,14]],[[34,15,22]],[[34,23,31]],[[34,32,39]],[[34,40,48]],[[34,49,54],[35,1,3]],[[35,4,11]],[[35,12,18]],[[35,19,30]],[[35,31,38]],[[35,39,44]],[[35,45,45],[36,1,12]],[[36,13,27]],[[36,28,40]],[[36,41,54]],[[36,55,70]],[[36,71,83]],[[37,1,24]],[[37,25,51]],[[37,52,76]],[[37,77,102]],[[37,103,126]],[[37,127,153]],[[37,154,182]],[[38,1,16]],[[38,17,26]],[[38,27,42]],[[38,43,61]],[[38,62,83]],[[38,84,88],[39,1,5]],[[39,6,10]],[[39,11,21]],[[39,22,31]],[[39,32,40]],[[39,41,47]],[[39,48,56]],[[39,57,67]],[[39,68,74]],[[39,75,75],[40,1,7]],[[40,8,16]],[[40,17,25]],[[40,26,33]],[[40,34,40]],[[40,41,49]],[[40,50,58]],[[40,59,66]],[[40,67,77]],[[40,78,85]],[[41,1,11]],[[41,12,20]],[[41,21,29]],[[41,30,38]],[[41,39,46]],[[41,47,54]],[[42,1,10]],[[42,11,15]],[[42,16,22]],[[42,23,31]],[[42,32,44]],[[42,45,51]],[[42,52,53],[43,1,10]],[[43,11,22]],[[43,23,33]],[[43,34,47]],[[43,48,60]],[[43,61,73]],[[43,74,89]],[[44,1,18]],[[44,19,39]],[[44,40,59]],[[45,1,13]],[[45,14,22]],[[45,23,32]],[[45,33,37],[46,1,5]],[[46,6,14]],[[46,15,20]],[[46,21,28]],[[46,29,35]],[[47,1,11]],[[47,12,19]],[[47,20,29]],[[47,30,38]],[[48,1,9]],[[48,10,15]],[[48,16,23]],[[48,24,28]],[[48,29,29],[49,1,4]],[[49,5,11]],[[49,12,18]],[[50,1,15]],[[50,16,35]],[[50,36,45],[51,1,6]],[[51,7,30]],[[51,31,51]],[[51,52,60],[52,1,14]],[[52,15,31]],[[52,32,49]],[[53,1,26]],[[53,27,44]],[[53,45,62],[54,1,6]],[[54,7,27]],[[54,28,49]],[[54,50,55],[55,1,16]],[[55,17,40]],[[55,41,67]],[[55,68,78],[56,1,16]],[[56,17,50]],[[56,51,76]],[[56,77,96],[57,1,3]],[[57,4,11]],[[57,12,18]],[[57,19,24]],[[57,25,29]],[[58,1,6]],[[58,7,11]],[[58,12,21]],[[58,22,22],[59,1,3]],[[59,4,9]],[[59,10,16]],[[59,17,24]],[[60,1,5]],[[60,6,11]],[[60,12,13],[61,1,5]],[[61,6,14]],[[62,1,8]],[[62,9,11],[63,1,4]],[[63,5,11]],[[64,1,9]],[[64,10,18]],[[65,1,5]],[[65,6,12]],[[66,1,7]],[[66,8,12]],[[67,1,12]],[[67,13,26]],[[67,27,30],[68,1,15]],[[68,16,42]],[[68,43,52],[69,1,8]],[[69,9,34]],[[69,35,52],[70,1,10]],[[70,11,39]],[[70,40,44],[71,1,10]],[[71,11,28]],[[72,1,13]],[[72,14,28]],[[73,1,19]],[[73,20,20],[74,1,17]],[[74,18,47]],[[74,48,56],[75,1,19]],[[75,20,40],[76,1,5]],[[76,6,25]],[[76,26,31],[77,1,19]],[[77,20,50]],[[78,1,30]],[[78,31,40],[79,1,15]],[[79,16,46]],[[80,1,42]],[[81,1,29]],[[82,1,19],[83,1,6]],[[83,7,34]],[[83,35,36],[84,1,25]],[[85,1,22]],[[86,1,17],[87,1,15]],[[87,16,19],[88,1,26]],[[89,1,23]],[[89,24,30],[90,1,20]],[[91,1,15],[92,1,14]],[[92,15,21],[93,1,11],[94,1,8]],[[95,1,8],[96,1,19]],[[97,1,5],[98,1,7]],[[98,8,8],[99,1,8],[100,1,9]],[[100,10,11],[101,1,11],[102,1,8]],[[103,1,3],[104,1,9],[105,1,5]],[[106,1,4],[107,1,7],[108,1,3]],[[109,1,6],[110,1,3],[111,1,5]],[[112,1,4],[113,1,5],[114,1,6]]];
const SURAH_NAMES=["ٱلْفَاتِحَةِ", "البَقَرَةِ", "آلِ عِمۡرَانَ", "النِّسَاءِ", "المَائـِدَةِ", "الأَنۡعَامِ", "الأَعۡرَافِ", "الأَنفَالِ", "التَّوۡبَةِ", "يُونُسَ", "هُودٍ", "يُوسُفَ", "الرَّعۡدِ", "إِبۡرَاهِيمَ", "الحِجۡرِ", "النَّحۡلِ", "الإِسۡرَاءِ", "الكَهۡفِ", "مَرۡيَمَ", "طه", "الأَنبِيَاءِ", "الحَجِّ", "المُؤۡمِنُونَ", "النُّورِ", "الفُرۡقَانِ", "الشُّعَرَاءِ", "النَّمۡلِ", "القَصَصِ", "العَنكَبُوتِ", "الرُّومِ", "لُقۡمَانَ", "السَّجۡدَةِ", "الأَحۡزَابِ", "سَبَإٍ", "فَاطِرٍ", "يسٓ", "الصَّافَّاتِ", "صٓ", "الزُّمَرِ", "غَافِرٍ", "فُصِّلَتۡ", "الشُّورَىٰ", "الزُّخۡرُفِ", "الدُّخَانِ", "الجَاثِيَةِ", "الأَحۡقَافِ", "مُحَمَّدٍ", "الفَتۡحِ", "الحُجُرَاتِ", "قٓ", "الذَّارِيَاتِ", "الطُّورِ", "النَّجۡمِ", "القَمَرِ", "الرَّحۡمَٰن", "الوَاقِعَةِ", "الحَدِيدِ", "المُجَادلَةِ", "الحَشۡرِ", "المُمۡتَحنَةِ", "الصَّفِّ", "الجُمُعَةِ", "المُنَافِقُونَ", "التَّغَابُنِ", "الطَّلَاقِ", "التَّحۡرِيمِ", "المُلۡكِ", "القَلَمِ", "الحَاقَّةِ", "المَعَارِجِ", "نُوحٍ", "الجِنِّ", "المُزَّمِّلِ", "المُدَّثِّرِ", "القِيَامَةِ", "الإِنسَانِ", "المُرۡسَلَاتِ", "النَّبَإِ", "النَّازِعَاتِ", "عَبَسَ", "التَّكۡوِيرِ", "الانفِطَارِ", "المُطَفِّفِينَ", "الانشِقَاقِ", "البُرُوجِ", "الطَّارِقِ", "الأَعۡلَىٰ", "الغَاشِيَةِ", "الفَجۡرِ", "البَلَدِ", "الشَّمۡسِ", "اللَّيۡلِ", "الضُّحَىٰ", "الشَّرۡحِ", "التِّينِ", "العَلَقِ", "القَدۡرِ", "البَيِّنَةِ", "الزَّلۡزَلَةِ", "العَادِيَاتِ", "القَارِعَةِ", "التَّكَاثُرِ", "العَصۡرِ", "الهُمَزَةِ", "الفِيلِ", "قُرَيۡشٍ", "المَاعُونِ", "الكَوۡثَرِ", "الكَافِرُونَ", "النَّصۡرِ", "المَسَدِ", "الإِخۡلَاصِ", "الفَلَقِ", "النَّاسِ"];
let mushafView=localStorage.getItem('qk.mushafView')==='1';
let mushafPage=Math.min(604,Math.max(1,parseInt(localStorage.getItem('qk.mushafPage')||'1',10)||1));
function pageOfAyah(surahN,ayahI){for(let p=0;p<604;p++)for(const r of MUSHAF_PAGES[p])if(r[0]===surahN&&ayahI>=r[1]&&ayahI<=r[2])return p+1;return 1;}
async function sectionData(id){
  if(state.dataBySection[id])return state.dataBySection[id];
  const sec=sectionById(id);const r=await fetch(sec.file,{cache:'force-cache'});
  if(!r.ok)throw new Error(sec.file);
  const d=await r.json();state.dataBySection[id]=d;return d;
}
async function mushafPageHTML(page){
  let html='';
  for(const r of MUSHAF_PAGES[page-1]){
    const d=await sectionData(sectionOfSurah(r[0]));
    const surah=d.surahs.find(x=>x.n===r[0]);if(!surah)continue;
    if(r[1]===1){
      html+=`<div style="text-align:center;background:#1a237e;color:#ffd54f;border-radius:10px;padding:6px;margin:14px 0 8px;font-weight:700">سورة ${esc(SURAH_NAMES[r[0]-1])}</div>`;
      if(r[0]!==1&&r[0]!==9)html+=`<div style="text-align:center;margin:6px 0">${esc(d.basmala||'')}</div>`;
    }
    for(let i=r[1];i<=r[2];i++){
      const a=surah.ayahs.find(x=>x.i===i);if(!a)continue;
      const cur=(state.focusAyah&&state.focusAyah.surah===r[0]&&state.focusAyah.ayah===i)||(state.mode!=='read'&&state.surah&&state.surah.n===r[0]&&state.surah.ayahs[nowIdx]&&state.surah.ayahs[nowIdx].i===i);
      html+=`<span data-mayah="${r[0]}:${i}" class="mushaf-ayah${cur?' cur':''}" title="سورة ${esc(SURAH_NAMES[r[0]-1])} — الآية ${i}">${esc(a.text)} <span style="color:#b8860b">﴿${i}﴾</span> </span>`;
    }
  }
  return html;
}
let mushafSel=null; async function mushafAyahData(sn,ai){const d=await sectionData(sectionOfSurah(sn)); const surah=d.surahs.find(x=>x.n===sn); if(!surah)return null; const ayah=surah.ayahs.find(x=>x.i===ai); return ayah?{surah,ayah}:null;} function bindMushafActions(body,idPrefix){const bar=$('#'+idPrefix+'MushafActions'),sel=$('#'+idPrefix+'MushafSel'); mushafSel=null; if(bar)bar.style.display='none'; if(!body)return; const saveBtn=bar?bar.querySelector('[data-maction="save"]'):null; const refreshSave=()=>{if(saveBtn&&mushafSel)saveBtn.textContent=isBookmarked(mushafSel.surah.n,mushafSel.ayah.i)?'🔖 محفوظة':'🔖 احفظ';}; body.querySelectorAll('[data-mayah]').forEach(el=>el.onclick=async()=>{const [sn,ai]=el.dataset.mayah.split(':').map(Number); saveLastAyah(sn,ai); body.querySelectorAll('.mushaf-ayah.cur').forEach(x=>x.classList.remove('cur')); el.classList.add('cur'); try{mushafSel=await mushafAyahData(sn,ai);}catch(e){mushafSel=null;} if(!mushafSel){if(bar)bar.style.display='none'; return;} if(sel)sel.textContent='سورة '+(mushafSel.surah.name||SURAH_NAMES[sn-1])+' — الآية '+ai; refreshSave(); if(bar)bar.style.display='flex';}); if(bar)bar.querySelectorAll('[data-maction]').forEach(b=>b.onclick=()=>{if(!mushafSel)return; const {surah,ayah}=mushafSel; if(b.dataset.maction==='continuous'){if(readPlaying)stopAll();else runReadSequence(surah.n,ayah.i);}else if(b.dataset.maction==='listen')playSingle(ayah,surah.n); else if(b.dataset.maction==='tafsir')openTafsir(ayah,surah); else if(b.dataset.maction==='save'){toggleBookmark(surah,ayah); refreshSave();}});} async function renderMushafPage(){
  const box=$('#mushafBox');if(!box)return;
  box.style.display=mushafView?'block':'none';
  const pt=$('#ptxt');if(pt)pt.style.display=mushafView?'none':'';
  document.querySelectorAll('[data-view]').forEach(b=>{const on=(b.dataset.view==='mushaf')===mushafView;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  if(!mushafView)return;
  const lbl=$('#MushafLbl');if(lbl)lbl.textContent='صفحة '+mushafPage+' من 604';
  const body=$('#MushafBody');if(body)body.innerHTML='جارٍ تحميل الصفحة…';
  try{const html=await mushafPageHTML(mushafPage);if(body&&mushafView){body.innerHTML=html;bindMushafActions(body,'');}}
  catch(e){if(body)body.textContent='تعذّر تحميل الصفحة، تحقق من الاتصال';}
  const pv=$('#MushafPrev'),nx=$('#MushafNext');
  if(pv)pv.disabled=mushafPage<=1;if(nx)nx.disabled=mushafPage>=604;
}
async function gotoMushafPage(page){
  mushafPage=Math.min(604,Math.max(1,page));
  try{localStorage.setItem('qk.mushafPage',String(mushafPage));}catch(e){}
  const r=MUSHAF_PAGES[mushafPage-1][0];
  stopAll();
  if(!state.surah||state.surah.n!==r[0]){
    try{await loadSection(sectionOfSurah(r[0]));}catch(e){toast('تعذّر تحميل السورة، تحقق من الاتصال');return;}
    openSurah(r[0],'listen',r[1]);
  }else{
    const idx=state.surah.ayahs.findIndex(a=>a.i===r[1]);
    if(idx>=0)setNow(idx);
  }
  renderMushafPage();
}


let readMushafToken = 0;
async function renderReadMushaf() {
  const body = $('#readMushafBody'); if (!body) return;
  const token = ++readMushafToken;
  const lbl = $('#readMushafLbl'); if (lbl) lbl.textContent = 'صفحة ' + mushafPage + ' من 604';
  const pv = $('#readMushafPrev'), nx = $('#readMushafNext');
  if (pv) pv.disabled = mushafPage <= 1;
  if (nx) nx.disabled = mushafPage >= 604;
  body.textContent = 'جارٍ تحميل الصفحة…';
  try {
    const html = await mushafPageHTML(mushafPage);
    if (token !== readMushafToken || state.mode !== 'read' || !mushafView) return;
    body.innerHTML = html; bindMushafActions(body,'read');
    if (state.pendingAyahScroll && state.focusAyah) {
      const el = body.querySelector(`[data-mayah="${state.focusAyah.surah}:${state.focusAyah.ayah}"]`);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
      state.pendingAyahScroll = false;
    }
  } catch (e) {
    if (token === readMushafToken) body.textContent = 'تعذّر تحميل الصفحة، تحقق من الاتصال';
  }
}
async function gotoReadMushafPage(page) {
  mushafPage = Math.min(604, Math.max(1, page));
  try { localStorage.setItem('qk.mushafPage', String(mushafPage)); } catch (e) {}
  const r = MUSHAF_PAGES[mushafPage - 1][0];
  stopAll();
  if (!state.surah || state.surah.n !== r[0]) {
    try { await loadSection(sectionOfSurah(r[0])); } catch (e) { toast('تعذّر تحميل السورة، تحقق من الاتصال'); return; }
    state.keepMushafPage = true;
    openSurah(r[0], 'read', r[1]);
  } else {
    saveLastAyah(r[0], r[1]);
    renderReadMushaf();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function bindViewToggle(root, onChange) {
  root.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
    const next = b.dataset.view === 'mushaf';
    if (next === mushafView) return;
    mushafView = next;
    try { localStorage.setItem('qk.mushafView', mushafView ? '1' : '0'); } catch (e) {}
    onChange();
  });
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
    <div class="mgroup" data-ayah="${a.i}">الآية ${a.i} <button class="play tafbtn" data-tafsir="${a.i}">📚 التفسير والترجمة</button></div>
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
    const rpb=document.getElementById('readPlayBtn'); if(rpb) rpb.onclick=toggleReadPlay; updateReadPlayUI();
    bindViewToggle(app, () => {
      if (mushafView) {
        const f = (state.focusAyah && state.focusAyah.surah === s.n) ? state.focusAyah.ayah : s.ayahs[0].i;
        if (!state.keepMushafPage) mushafPage = pageOfAyah(s.n, f);
        state.keepMushafPage = false;
        try { localStorage.setItem('qk.mushafPage', String(mushafPage)); } catch (e) {}
      }
      renderPane();
    });
    if (mushafView) {
      if (!state.keepMushafPage) {
        const f = (state.focusAyah && state.focusAyah.surah === s.n) ? state.focusAyah.ayah : s.ayahs[0].i;
        mushafPage = pageOfAyah(s.n, f);
      }
      state.keepMushafPage = false;
      const mp = $('#readMushafPrev'), mn = $('#readMushafNext');
      if (mp) mp.onclick = () => gotoReadMushafPage(mushafPage - 1);
      if (mn) mn.onclick = () => gotoReadMushafPage(mushafPage + 1);
      renderReadMushaf();
    }
    app.querySelectorAll('.word').forEach(w => w.onclick = () => {
      app.querySelectorAll('.word.sel').forEach(x => x.classList.remove('sel'));
      w.classList.add('sel');
      const a = s.ayahs.find(x => x.i === +w.dataset.ayah);
      saveLastAyah(s.n, a.i);
      showWord(a, +w.dataset.w);
    });
    app.querySelectorAll('[data-tafsir]').forEach(b => b.onclick = () => {
      const a = s.ayahs.find(x => x.i === +b.dataset.tafsir);
      saveLastAyah(s.n, a.i);
      openTafsir(a);
    });
    app.querySelectorAll('[data-play]').forEach(b => b.onclick = () => {
      const a = s.ayahs.find(x => x.i === +b.dataset.play);
      saveLastAyah(s.n, a.i);
      stopAll();
      b.textContent = '⏸ يعمل';
      playSingle(a, s.n).then(() => { b.textContent = '🔊 استمع'; });
    });
    app.querySelectorAll('[data-bookmark]').forEach(b => b.onclick = () => {
      const a = s.ayahs.find(x => x.i === +b.dataset.bookmark);
      saveLastAyah(s.n, a.i);
      const on = toggleBookmark(s, a);
      b.textContent = on ? '🔖 محفوظة' : '🔖 احفظ';
      toast(on ? 'حُفظت العلامة المرجعية 🔖' : 'أُزيلت العلامة');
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
    if (!state.focusAyah || state.focusAyah.surah !== s.n) nowIdx = 0;
    $('#playBtn').onclick = togglePlay;
    bindViewToggle(pane, () => {
      if (mushafView) { const a = s.ayahs[nowIdx]; if (a) mushafPage = pageOfAyah(s.n, a.i); }
      renderMushafPage();
    });
    const mp=$('#MushafPrev'),mn=$('#MushafNext');
    if(mp)mp.onclick=()=>gotoMushafPage(mushafPage-1);
    if(mn)mn.onclick=()=>gotoMushafPage(mushafPage+1);
    if(mushafView){const a=s.ayahs[nowIdx];if(a)mushafPage=pageOfAyah(s.n,a.i);renderMushafPage();}
    $('#prev').onclick = () => { stopAll(); setNow(Math.max(0, nowIdx - 1)); };
    $('#next').onclick = () => { stopAll(); setNow(Math.min(s.ayahs.length - 1, nowIdx + 1)); };
    $('#dl').onclick = downloadSurah;
    $('#playerTafsir').onclick = () => { saveLastAyah(s.n, s.ayahs[nowIdx].i); openTafsir(s.ayahs[nowIdx]); };
    audio.playbackRate = state.speed;
  }

  if (state.mode === 'write') initTrace();

  if (state.mode === 'mean') {
    app.querySelectorAll('[data-tafsir]').forEach(b => b.onclick = () => {
      const a = s.ayahs.find(x => x.i === +b.dataset.tafsir);
      saveLastAyah(s.n, a.i);
      openTafsir(a);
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
  if (h) h.onclick = () => { saveLastAyah(state.surah.n, a.i); stopAll(); playSingle(a, state.surah.n); };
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
let tafsirAyah = null; let tafsirSurah=null;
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

function openTafsir(a,surah) {
  if (!a || !state.surah) return;
  tafsirAyah = a; tafsirSurah=surah||state.surah;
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
  const a = tafsirAyah, s = tafsirSurah||state.surah;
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
  if (a) saveLastAyah(s.n, a.i);
  const ptxt = $('#ptxt');
  if (ptxt) {
    ptxt.textContent = a.text;
    $('#pmeta').textContent = `الآية ${a.i} من ${s.ayahs.length}`;
    $('#dots')?.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k <= i));
  }
  if(mushafView&&a){const pg=pageOfAyah(s.n,a.i);if(pg!==mushafPage){mushafPage=pg;try{localStorage.setItem('qk.mushafPage',String(pg));}catch(e){}}renderMushafPage();}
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
async function playSegment(ayah, surahN, gen) {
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
  if(gen!==undefined&&gen!==audioGen)return;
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
  const gen=claimAudio('recitation');
  saveLastAyah(surahN, ayah.i);
  if (!reciterAvailable(surahN)) noteReciterFallback(surahN);
  if (usesSurahAudio(surahN)) {
    return ayahFallback(ayah, surahN).then(fb => {
      if(gen!==audioGen)return;
      if (!fb) return playSegment(ayah, surahN, gen);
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
  claimAudio('recitation');
  runSequence(nowIdx);
}

let readPos = null;
function updateReadPlayUI() {
  const btn = document.getElementById('readPlayBtn');
  if (btn) btn.textContent = readPlaying ? '⏸ إيقاف التلاوة' : '▶ تلاوة مستمرة';
  const lbl = document.getElementById('readPlayLbl');
  if (!lbl) return;
  const p = readPos || state.focusAyah || state.lastAyah || (state.surah ? { surah: state.surah.n, ayah: 1 } : null);
  lbl.textContent = p ? ('سورة ' + (SURAH_NAMES[p.surah - 1] || p.surah) + ' — الآية ' + p.ayah) : '';
}
function readStartPos() {
  if (typeof mushafSel !== 'undefined' && mushafSel && mushafSel.surah && mushafSel.ayah) return { surah: mushafSel.surah.n, ayah: mushafSel.ayah.i };
  if (state.focusAyah && (mushafView || !state.surah || state.focusAyah.surah === state.surah.n)) return { surah: state.focusAyah.surah, ayah: state.focusAyah.ayah };
  if (state.lastAyah && (mushafView || !state.surah || state.lastAyah.surah === state.surah.n)) return { surah: state.lastAyah.surah, ayah: state.lastAyah.ayah };
  return { surah: state.surah ? state.surah.n : 1, ayah: 1 };
}
async function showReadPosition(surahNum, ayahIndex) {
  readPos = { surah: surahNum, ayah: ayahIndex };
  state.focusAyah = { surah: surahNum, ayah: ayahIndex };
  saveLastAyah(surahNum, ayahIndex);
  if (state.mode !== 'read') { updateReadPlayUI(); return; }
  const surahChanged = !state.surah || state.surah.n !== surahNum;
  if (mushafView) {
    const page = pageOfAyah(surahNum, ayahIndex);
    if (page !== mushafPage || surahChanged) {
      /* Flip the mushaf page so the listener follows with his eyes;
         do not use gotoReadMushafPage/openSurah here: they call stopAll(). */
      mushafPage = page;
      if (surahChanged) {
        try {
          await loadSection(sectionOfSurah(surahNum));
          const s = state.data && state.data.surahs.find(x => x.n === surahNum);
          if (s) { state.surah = s; state.last = s.n; try { localStorage.setItem('qk.last', String(s.n)); } catch (e) {} }
        } catch (e) {}
      }
      state.keepMushafPage = true;
      state.pendingAyahScroll = true;
      renderSurah();
    } else {
      document.querySelectorAll('.mushaf-ayah.cur').forEach(el => el.classList.remove('cur'));
      const el = document.querySelector('.mushaf-ayah[data-mayah="' + surahNum + ':' + ayahIndex + '"]');
      if (el) { el.classList.add('cur'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
  } else if (surahChanged) {
    try {
      await loadSection(sectionOfSurah(surahNum));
      const s = state.data && state.data.surahs.find(x => x.n === surahNum);
      if (s) { state.surah = s; state.last = s.n; try { localStorage.setItem('qk.last', String(s.n)); } catch (e) {} }
    } catch (e) {}
    state.pendingAyahScroll = true;
    renderSurah();
  } else {
    document.querySelectorAll('.ayah.now').forEach(el => el.classList.remove('now'));
    const el = document.querySelector('.ayah[data-ayah="' + ayahIndex + '"]');
    if (el) { el.classList.add('now'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }
  updateReadPlayUI();
}
async function runReadSequence(surahNum, ayahIndex) {
  if (readPlaying) return;
  stopAll();
  const token = ++seqToken;
  const gen = claimAudio('recitation');
  readPlaying = true;
  updateReadPlayUI();
  let s = surahNum, a = ayahIndex;
  const alive = () => readPlaying && token === seqToken && gen === audioGen;
  try {
    while (alive() && s <= 114) {
      const found = await mushafAyahData(s, a); const ayah = found && found.ayah;
      if (!alive()) break;
      if (!ayah) { s++; a = 1; continue; }
      await showReadPosition(s, a);
      if (!alive()) break;
      await Promise.race([playOnce(ayah, s), new Promise(res => { const t = setInterval(() => { if (!alive()) { clearInterval(t); res(); } }, 250); })]);
      a++;
    }
  } catch (e) {}
  if (token === seqToken) { readPlaying = false; updateReadPlayUI(); }
}
function toggleReadPlay() {
  if (readPlaying) { stopAll(); return; }
  const p = readStartPos();
  runReadSequence(p.surah, p.ayah);
}
function stopAll() {
  seqToken++;
  playing = false;
  readPlaying = false; updateReadPlayUI();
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
  // لا إعادة تحميل عند تحديث عامل الخدمة: كانت تعلّق شاشة بداية TWA أحيانًا؛
  // التحديث يظهر في الفتحة التالية لأن الهيكل يُقدَّم من الكاش أولًا.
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
  const ad = adhanState();
  $('#sheetBody').innerHTML = `
    <h3>الإعدادات</h3>
    <div style="font-weight:800;color:#4a6a86;margin:10px 0 6px">القارئ</div>
    <div class="tools" style="justify-content:flex-start">
      ${Object.entries(RECITERS).map(([k, v]) =>
        `<button class="chip ${k === 'abdulbasit' ? 'rec-small ' : ''}${state.reciter === k ? 'on' : ''}" data-rec="${k}">${v.name}</button>`).join('')}
    </div>
    <div style="color:#4a6a86;font-weight:700;font-size:.85rem;margin-top:6px">رفعت متاح في 36 سورة، والآية غير الموجودة بصوته تعمل بصوت المنشاوي بدلًا منه.</div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">المظهر والخط</div>
    <div class="tools" style="justify-content:flex-start"><button class="chip" id="appearanceBtn">🌗 الوضع الليلي وتكبير الخط</button></div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">التطبيق</div>
    ${dlAllBoxHtml()}
    <div class="tools" style="justify-content:flex-start;margin-top:10px"><button class="bigbtn small green" id="installBtn">📲 تثبيت التطبيق</button>
    </div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">الموقع ومواقيت الصلاة</div>
    ${locPickerHtml('set')}
    <div style="color:#4a6a86;font-weight:700;font-size:.85rem;margin-top:6px">اضغط على موقعك لتحديثه بـ GPS بضغطة واحدة، أو ابحث عن مدينة واخترها — وطريقة الحساب تتغير تلقائيًا حسب البلد.</div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">صوت الأذان</div>
    <div class="tools" style="justify-content:flex-start">
      ${MUEZZINS.map(m=>`<button class="chip ${ad.muezzin===m.id?'on':''}" data-muezzin="${m.id}">${m.name}</button>`).join('')}
    </div>
    <div class="tools" style="justify-content:flex-start;margin-top:8px">
      <button class="chip ${ad.mode!=='takbir'?'on':''}" data-admode="full">الأذان كاملًا</button>
      <button class="chip ${ad.mode==='takbir'?'on':''}" data-admode="takbir">تكبيرتين فقط</button>
      <button class="chip" id="setAdPreview">▶ استمع</button>
      <button class="chip" id="setAdStop">⏹ إيقاف</button>
    </div>
    <div style="font-weight:800;color:#4a6a86;margin:16px 0 6px">تطبيقاتنا</div>
    <div class="tools" style="justify-content:flex-start">
      <a class="chip" href="https://play.google.com/apps/testing/io.github.aymanmamdoh.omanenglish" target="_blank" rel="noopener" style="text-decoration:none">📚 Mastery Revision</a>
      <a class="chip" href="https://play.google.com/apps/testing/io.github.aymanmamdoh.stepenglish" target="_blank" rel="noopener" style="text-decoration:none">🎯 STEP</a>
      <a class="chip" href="https://play.google.com/apps/testing/io.github.aymanmamdoh.caenglish" target="_blank" rel="noopener" style="text-decoration:none" aria-label="CA — Continuous Assessment">CA <small style="font-weight:400;opacity:.75">Continuous Assessment</small></a>
      <a class="chip" href="https://play.google.com/apps/testing/io.github.aymanmamdoh.akhirkalam" target="_blank" rel="noopener" style="text-decoration:none">🌙 آخر كلام في تفسير الأحلام</a>
    </div>
    <div class="note">
      <b>أهل الذكر</b> — تطبيق مجاني بلا إعلانات ولا حسابات، وتقدّمك محفوظ على جهازك.<br>
      نص المصحف: مصحف حفص من «الموسوعة القرآنية» quranpedia.net ·
      التلاوة: cdn.islamic.network وMP3Quran (مصطفى إسماعيل والطبلاوي والبنا ومحمد جبريل وياسر الدوسري وماهر المعيقلي ورفعت) · معاني الكلمات: «السراج في بيان غريب القرآن» و«التبيان في تفسير غريب القرآن» ·
      التفسير: «المختصر» محليًا، وابن كثير والقرطبي والطبري والسعدي والبغوي والوسيط والميسر عبر Quran.com API · الترجمة الإنجليزية Sahih International عبر AlQuran Cloud. أصوات الأذان من مكتبة prayertime.live القابلة للتنزيل، وأذان محمد رفعت من Internet Archive. تُحفظ الآيات التي تفتحها للعمل بدون نت.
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
  bindLocPicker('set', () => { openSettings(); fillTodayStrip(); });
  document.querySelectorAll('[data-muezzin]').forEach(b=>b.onclick=()=>{const a=adhanState();a.muezzin=b.dataset.muezzin;saveAdhan(a);document.querySelectorAll('[data-muezzin]').forEach(x=>x.classList.toggle('on',x===b));toast('صوت الأذان: '+b.textContent);});
  document.querySelectorAll('[data-admode]').forEach(b=>b.onclick=()=>{const a=adhanState();a.mode=b.dataset.admode;saveAdhan(a);document.querySelectorAll('[data-admode]').forEach(x=>x.classList.toggle('on',x===b));toast(a.mode==='takbir'?'سيُشغَّل أول تكبيرتين فقط':'سيُشغَّل الأذان كاملًا');});
  const sap=$('#setAdPreview'); if(sap)sap.onclick=()=>{const a=adhanState();const m=MUEZZINS.find(x=>x.id===a.muezzin)||MUEZZINS[0];stopAll();startAdhan(m,a.mode).then(()=>toast('الأذان بصوت '+m.name+(a.mode==='takbir'?' — تكبيرتين فقط':''))).catch(()=>toast('تعذّر تشغيل الصوت — تحقق من الاتصال أول مرة'));};
  const sas=$('#setAdStop'); if(sas)sas.onclick=()=>{adhanAudio.pause();adhanAudio.currentTime=0;};
  const ab = $('#appearanceBtn'); if (ab) ab.onclick = () => { $('#sheet').classList.add('hidden'); openFeature('appearance'); };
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
const QIYAM_PAGES = 415; // نسخة 415 صفحة، الترقيم المطبوع = رقم صفحة PDF
async function loadQiyamIndex() {
  if (qiyamIndex) return qiyamIndex;
  const r = await fetch('data/qiyam-index.json', { cache: 'force-cache' });
  if (!r.ok) throw new Error('qiyam-index');
  qiyamIndex = await r.json();
  return qiyamIndex;
}
function normAr(s) {
  /* تطبيع بحث: تشكيل ومدّة وهمزات مركّبة (ئ/ؤ) وتنوين مفتوح (ࣰࣱࣲ) وعلامات
     المصحف (ۖۗۥۦ…) تُحذف حتى لا تقسم الكلمة، والهمزات على نبرة/واو (ئ/ؤ)
     والمفردة (ء: قرآن/شيء/ماء) تُسوّى بصورتها الشائعة في كتابة الباحث */
  return (s || '').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED\u08F0-\u08F2]/g, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
    .replace(/\s+/g, ' ').trim();
}
function qiyamPageSrc(page) {
  return `data/qiyam-pages/p-${String(page).padStart(3, '0')}.jpg`;
}
let qiyamPreloaded = false;
function preloadQiyamBook() {
  if (qiyamPreloaded) return; qiyamPreloaded = true;
  // تُجهَّز صفحة آخر قراءة في الخلفية فتظهر فورًا عند فتح الكتاب
  const page = Math.min(QIYAM_PAGES, Math.max(1, parseInt(localStorage.getItem('qk.qiyamPage') || '1', 10) || 1));
  const img = new Image(); img.src = qiyamPageSrc(page);
}
async function renderQiyamHome() {
  stopAll();
  preloadQiyamBook();
  app.innerHTML = `<div class="topbar"><button class="iconbtn" id="qBack" aria-label="رجوع">↩</button>
    <h2>📚 قيم القرآن</h2><span style="width:42px"></span></div>
    <img class="qiyam-cover" src="data/qiyam-cover.jpg" alt="غلاف كتاب قيم القرآن">
    <p class="qiyam-sub">دراسة في الألفاظ والسياق — إعداد أيمن ممدوح إمام · 41 فصلًا في قيم القرآن · 415 صفحة</p>
    <div class="qiyam-nav">
      <button class="bigbtn small" id="qPrev">◀ التالية</button>
      <span id="qPageLbl" class="qiyam-pglbl"></span>
      <button class="bigbtn small" id="qNext">السابقة ▶</button>
    </div>
    <div id="qCanvasWrap" class="qiyam-wrap"><button class="qiyam-tap tap-next" id="qTapNext" aria-label="الصفحة التالية"></button><button class="qiyam-tap tap-prev" id="qTapPrev" aria-label="الصفحة السابقة"></button></div>
    <p class="hint">الكتاب مفتوح أمامك مباشرة — قلّب بالسحب أو اضغط يمين/يسار الصفحة، أو اختر فصلًا من الأسفل.</p>
    <input id="qSearch" class="qiyam-search" type="search" placeholder="ابحث في الكتاب… (مثال: الصبر)">
    <div id="qResults"></div>
    <div class="sect-title"><span class="dot"></span> فصول الكتاب</div>
    <div id="qChapters"><p class="hint">جارٍ تحميل فهرس الكتاب…</p></div>`;
  $('#qBack').onclick = () => { renderHome(); window.scrollTo(0, 0); };
  // العرض المباشر: يفتح الكتاب فورًا دون أي زر إظهار (آخر صفحة أو الغلاف)
  qiyamPage = Math.min(QIYAM_PAGES, Math.max(1, parseInt(localStorage.getItem('qk.qiyamPage') || '1', 10) || 1));
  const flipHome = d => { const n = Math.min(QIYAM_PAGES, Math.max(1, qiyamPage + d)); if (n !== qiyamPage) { qiyamPage = n; drawQiyamPage(d); } };
  $('#qPrev').onclick = () => flipHome(1); $('#qNext').onclick = () => flipHome(-1);
  $('#qTapNext').onclick = () => flipHome(1); $('#qTapPrev').onclick = () => flipHome(-1);
  let txH = null; const wrapH = $('#qCanvasWrap');
  wrapH.addEventListener('touchstart', e => { txH = e.changedTouches[0].clientX; }, { passive: true });
  wrapH.addEventListener('touchend', e => { if (txH === null) return; const dx = e.changedTouches[0].clientX - txH; txH = null; if (Math.abs(dx) > 45) flipHome(dx > 0 ? 1 : -1); }, { passive: true });
  drawQiyamPage();
  let idx;
  try { idx = await loadQiyamIndex(); }
  catch (e) { $('#qChapters').innerHTML = '<p class="hint">تعذّر تحميل الكتاب، تحقق من الاتصال ثم أعد المحاولة.</p>'; return; }
  const lastPage = parseInt(localStorage.getItem('qk.qiyamPage') || '0', 10);
  $('#qChapters').innerHTML =
    (lastPage > 1 ? `<button class="qiyam-ch resume-ch" data-pdfpage="${lastPage}">▶ تابع القراءة من صفحة ${lastPage}</button>` : '') +
    idx.chapters.map(c =>
      `<button class="qiyam-ch" data-pdfpage="${c.pdfPage}"><span>${esc(c.title)}</span><span class="qiyam-pg">ص ${c.page}</span></button>`).join('') +
    `<div class="sect-title"><span class="dot"></span> ملحقات الكتاب</div>
     <button class="qiyam-ch" id="qTableBtn"><span>📊 جدول الحصيلة الكامل (PDF)</span><span class="qiyam-pg">صفحتان</span></button>
     <a class="qiyam-ch qiyam-dl" href="data/qiyam-coding-sheet.xlsx" download="ورقة التكويد الكاملة.xlsx"><span>📗 ورقة التكويد الكاملة (Excel)</span><span class="qiyam-pg">تنزيل ⬇</span></a>`;
  app.querySelectorAll('[data-pdfpage]').forEach(b => b.onclick = () => jumpQiyamPage(+b.dataset.pdfpage));
  $('#qTableBtn').onclick = () => openQiyamTable(1);
  const inp = $('#qSearch');
  inp.oninput = () => {
    const q = normAr(inp.value);
    const box = $('#qResults');
    if (q.length < 3) { box.innerHTML = ''; return; }
    const hits = [];
    idx.pageText.forEach((t, i) => {
      const nt = normAr(t); const at = nt.indexOf(q);
      if (at >= 0 && hits.length < 30) hits.push({ pdfPage: i + 1, printed: i + 1, snip: t.slice(Math.max(0, at - 40), at + q.length + 60) });
    });
    box.innerHTML = hits.length
      ? `<div class="sect-title"><span class="dot"></span> نتائج البحث (${hits.length}${hits.length === 30 ? '+' : ''})</div>` +
        hits.map(h => `<button class="qiyam-ch" data-hit="${h.pdfPage}"><span class="qiyam-snip">…${esc(h.snip)}…</span><span class="qiyam-pg">ص ${h.printed}</span></button>`).join('')
      : '<p class="hint">لا نتائج لهذه الكلمة في الكتاب.</p>';
    box.querySelectorAll('[data-hit]').forEach(b => b.onclick = () => jumpQiyamPage(+b.dataset.hit));
  };
  window.scrollTo(0, 0);
}
/* عارض الكتاب: صور صفحات مرسومة من الأصل (انظر drawPageImage) */
function jumpQiyamPage(pdfPage) {
  qiyamPage = Math.min(Math.max(1, pdfPage), QIYAM_PAGES);
  if ($('#qCanvasWrap')) { drawQiyamPage(); $('#qCanvasWrap').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  else openQiyamPage(qiyamPage);
}
async function openQiyamPage(pdfPage) {
  qiyamPage = Math.min(Math.max(1, pdfPage), QIYAM_PAGES);
  app.innerHTML = `<div class="topbar"><button class="iconbtn" id="qBack" aria-label="رجوع">↩</button>
    <h2>قيم القرآن</h2><span style="width:42px"></span></div>
    <div class="qiyam-nav">
      <button class="bigbtn small" id="qPrev">◀ التالية</button>
      <span id="qPageLbl" class="qiyam-pglbl"></span>
      <button class="bigbtn small" id="qNext">السابقة ▶</button>
    </div>
    <div id="qCanvasWrap" class="qiyam-wrap"><button class="qiyam-tap tap-next" id="qTapNext" aria-label="الصفحة التالية"></button><button class="qiyam-tap tap-prev" id="qTapPrev" aria-label="الصفحة السابقة"></button></div>
    <p class="hint">قلّب بالسحب أو اضغط يمين/يسار الصفحة. النص الأصلي كما هو، وبعد أول فتح يعمل بدون نت.
      <a href="data/qiyam-alquran.pdf#page=${qiyamPage}" target="_blank" rel="noopener">فتح بملء الشاشة</a></p>`;
  $('#qBack').onclick = renderQiyamHome;
  const flip = d => { const n = Math.min(QIYAM_PAGES, Math.max(1, qiyamPage + d)); if (n !== qiyamPage) { qiyamPage = n; drawQiyamPage(d); } };
  $('#qPrev').onclick = () => flip(1); $('#qNext').onclick = () => flip(-1);
  $('#qTapNext').onclick = () => flip(1); $('#qTapPrev').onclick = () => flip(-1);
  let tx = null; const wrapEl = $('#qCanvasWrap');
  wrapEl.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
  wrapEl.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 45) flip(dx > 0 ? 1 : -1); }, { passive: true });
  window.scrollTo(0, 0);
  drawQiyamPage();
}
/* صفحات الكتاب صورٌ مرسومة من PDF الأصلي: WebView داخل تطبيق أندرويد
   لا يعرض PDF في iframe أصلًا (صفحة بيضاء)، والصورة تظهر في كل مكان
   وتحفظ العربية المتصلة كما هي. تُخزَّن كل صفحة تُفتح للعمل بدون نت. */
function drawPageImage(wrap, src, title, dir, preloadSrcs) {
  if (!wrap) return;
  wrap.querySelectorAll('iframe,img.qiyam-page-img,.qiyam-loading').forEach(el => el.remove());
  const load = document.createElement('div'); load.className = 'qiyam-loading'; load.textContent = '⏳ جارٍ فتح الصفحة…'; wrap.appendChild(load);
  const img = document.createElement('img');
  img.className = 'qiyam-page-img' + (dir ? (dir > 0 ? ' flip-next' : ' flip-prev') : '');
  img.alt = title;
  img.onload = () => {
    load.remove();
    (preloadSrcs || []).forEach(s => { const p = new Image(); p.src = s; });
  };
  img.onerror = () => { load.textContent = 'تعذّر فتح الصفحة، تحقق من الاتصال ثم قلّب مرة أخرى.'; };
  wrap.appendChild(img);
  img.src = src;
}
function drawQiyamPage(dir) {
  const wrap = $('#qCanvasWrap'); if (!wrap) return;
  try { localStorage.setItem('qk.qiyamPage', String(qiyamPage)); } catch (e) { }
  const lbl = $('#qPageLbl');
  if (lbl) lbl.textContent = `صفحة ${qiyamPage} من ${QIYAM_PAGES}`;
  const around = [qiyamPage + 1, qiyamPage - 1].filter(p => p >= 1 && p <= QIYAM_PAGES).map(qiyamPageSrc);
  drawPageImage(wrap, qiyamPageSrc(qiyamPage), `قيم القرآن — صفحة ${qiyamPage}`, dir, around);
  const pv = $('#qPrev'), nx = $('#qNext'); if (pv) pv.disabled = qiyamPage >= QIYAM_PAGES; if (nx) nx.disabled = qiyamPage <= 1;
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
  drawPageImage(wrap, `data/qiyam-table-${qiyamTablePage}.jpg`, `جدول الحصيلة الكامل — صفحة ${qiyamTablePage}`);
}
/* ---------------- تشغيل ---------------- */
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  window.__installPrompt = e;
});

async function boot() {
  try {
    await Promise.race([loadSection(state.section),
      new Promise((_, rej) => setTimeout(() => rej(new Error('boot-timeout')), 6000))]);
    const res = null;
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

/* ================= مواقيت الصلاة والقبلة والأذكار ================= */
/* الطرق بمعايير الجهات الرسمية لكل بلد: مصر هيئة المساحة (فجر 19.5/عشاء 17.5)،
   عُمان وزارة الأوقاف والشؤون الدينية (18/18 + احتياط 5 دقائق للظهر والعصر والمغرب)،
   السعودية تقويم أم القرى (فجر 18.5، عشاء 90 دقيقة بعد المغرب و120 في رمضان)، وباقي البلدان بمعايير جهاتها. */
const PRAYER_METHODS = {
  EG:{name:'مصر',auth:'الهيئة المصرية العامة للمساحة — وزارة الأوقاف',fajr:19.5,isha:17.5,city:'القاهرة',lat:30.0444,lon:31.2357,tz:'Africa/Cairo'},
  OM:{name:'عُمان',auth:'وزارة الأوقاف والشؤون الدينية — عُمان',fajr:18,isha:18,adj:{dhuhr:5,asr:5,maghrib:5},city:'صلالة',lat:17.0151,lon:54.0924,tz:'Asia/Muscat'},
  SA:{name:'السعودية',auth:'تقويم أم القرى — السعودية',fajr:18.5,ishaMin:90,city:'مكة المكرمة',lat:21.4225,lon:39.8262,tz:'Asia/Riyadh'},
  AE:{name:'الإمارات',auth:'الهيئة العامة للشؤون الإسلامية والأوقاف',fajr:18.2,isha:18.2,city:'أبوظبي',lat:24.4539,lon:54.3773,tz:'Asia/Dubai'},
  KW:{name:'الكويت',auth:'وزارة الأوقاف والشؤون الإسلامية — الكويت',fajr:18,isha:17.5,city:'مدينة الكويت',lat:29.3759,lon:47.9774,tz:'Asia/Kuwait'},
  QA:{name:'قطر',auth:'وزارة الأوقاف والشؤون الإسلامية — قطر',fajr:18,ishaMin:90,city:'الدوحة',lat:25.2854,lon:51.5310,tz:'Asia/Qatar'},
  BH:{name:'البحرين',auth:'وزارة العدل والشؤون الإسلامية — البحرين',fajr:19.5,ishaMin:90,city:'المنامة',lat:26.2285,lon:50.5860,tz:'Asia/Bahrain'},
  JO:{name:'الأردن',auth:'وزارة الأوقاف والشؤون والمقدسات الإسلامية — الأردن',fajr:18,isha:18,city:'عمّان',lat:31.9454,lon:35.9284,tz:'Asia/Amman'},
  PS:{name:'فلسطين',auth:'وزارة الأوقاف والشؤون الدينية — فلسطين',fajr:18,isha:18,city:'القدس',lat:31.7683,lon:35.2137,tz:'Asia/Hebron'},
  LB:{name:'لبنان',auth:'دار الفتوى — لبنان',fajr:19.5,isha:17.5,city:'بيروت',lat:33.8938,lon:35.5016,tz:'Asia/Beirut'},
  SY:{name:'سوريا',auth:'وزارة الأوقاف — سوريا',fajr:18,isha:17,city:'دمشق',lat:33.5138,lon:36.2765,tz:'Asia/Damascus'},
  IQ:{name:'العراق',auth:'ديوان الوقف السني — العراق',fajr:18,isha:17,city:'بغداد',lat:33.3152,lon:44.3661,tz:'Asia/Baghdad'},
  YE:{name:'اليمن',auth:'وزارة الأوقاف والإرشاد — اليمن',fajr:18,isha:16,adj:{dhuhr:10,maghrib:10},city:'صنعاء',lat:15.3694,lon:44.1910,tz:'Asia/Aden'},
  LY:{name:'ليبيا',auth:'الهيئة العامة للأوقاف — ليبيا',fajr:18.5,isha:18.5,city:'طرابلس',lat:32.8966,lon:13.1300,tz:'Africa/Tripoli'},
  TN:{name:'تونس',auth:'وزارة الشؤون الدينية — تونس',fajr:18,isha:18,city:'تونس',lat:36.8065,lon:10.1815,tz:'Africa/Tunis'},
  DZ:{name:'الجزائر',auth:'وزارة الشؤون الدينية والأوقاف — الجزائر',fajr:18,isha:17,city:'الجزائر العاصمة',lat:36.7538,lon:3.0588,tz:'Africa/Algiers'},
  MA:{name:'المغرب',auth:'وزارة الأوقاف والشؤون الإسلامية — المغرب',fajr:19,isha:17,city:'الرباط',lat:34.0209,lon:-6.8416,tz:'Africa/Casablanca'},
  SD:{name:'السودان',auth:'وزارة الشؤون الدينية والأوقاف — السودان',fajr:19.5,isha:17.5,city:'الخرطوم',lat:15.5007,lon:32.5599,tz:'Africa/Khartoum'},
  TR:{name:'تركيا',auth:'رئاسة الشؤون الدينية (ديانت) — تركيا',fajr:18,isha:17,city:'أنقرة',lat:39.9334,lon:32.8597,tz:'Europe/Istanbul'},
  ID:{name:'إندونيسيا',auth:'وزارة الشؤون الدينية (كيمناغ) — إندونيسيا',fajr:20,isha:18,city:'جاكرتا',lat:-6.2088,lon:106.8456,tz:'Asia/Jakarta'},
  MY:{name:'ماليزيا',auth:'جاكيم — ماليزيا',fajr:20,isha:18,city:'كوالالمبور',lat:3.1390,lon:101.6869,tz:'Asia/Kuala_Lumpur'},
  PK:{name:'باكستان',auth:'جامعة العلوم الإسلامية كراتشي',fajr:18,isha:18,city:'إسلام آباد',lat:33.7294,lon:73.0931,tz:'Asia/Karachi'},
  IN:{name:'الهند',auth:'جامعة العلوم الإسلامية كراتشي',fajr:18,isha:18,city:'نيودلهي',lat:28.6139,lon:77.2090,tz:'Asia/Kolkata'},
  BD:{name:'بنغلاديش',auth:'المؤسسة الإسلامية — بنغلاديش',fajr:18,isha:18,city:'دكا',lat:23.8103,lon:90.4125,tz:'Asia/Dhaka'},
  US:{name:'أمريكا الشمالية',auth:'الجمعية الإسلامية لأمريكا الشمالية ISNA',fajr:15,isha:15,city:'نيويورك',lat:40.7128,lon:-74.0060,tz:'America/New_York'},
  GB:{name:'بريطانيا وأوروبا',auth:'رابطة العالم الإسلامي',fajr:18,isha:17,city:'لندن',lat:51.5074,lon:-0.1278,tz:'Europe/London'},
  MWL:{name:'رابطة العالم الإسلامي',auth:'رابطة العالم الإسلامي',fajr:18,isha:17,city:'مكة المكرمة',lat:21.4225,lon:39.8262,tz:'Asia/Riyadh'}
};
/* حدود تقريبية لاكتشاف البلد من GPS (الأصغر أولًا) */
const COUNTRY_BOXES=[['QA',24.4,26.3,50.7,51.7],['BH',25.5,26.5,50.3,50.9],['KW',28.5,30.2,46.5,48.5],['LB',33.0,34.7,35.1,36.7],['PS',29.4,33.4,34.2,35.6],['AE',22.5,26.5,51.5,56.5],['OM',16.5,26.5,51.9,60.0],['JO',29.0,33.4,34.9,39.3],['EG',22.0,31.7,24.7,36.9],['SA',16.0,32.2,34.5,55.7],['IQ',29.0,37.4,38.8,48.6],['SY',32.0,37.3,35.7,42.4],['YE',12.0,19.0,42.5,55.0],['TR',35.8,42.2,25.7,45.0],['LY',19.5,33.2,9.3,25.2],['TN',30.2,37.4,7.5,11.6],['DZ',18.9,37.1,-8.7,12.0],['MA',27.6,35.9,-17.0,-1.0],['SD',8.7,22.2,21.8,38.6],['ID',-11,6,95,141],['MY',0.8,7.4,99.6,119.3],['PK',23.5,37.1,60.9,77.8],['BD',20.6,26.6,88.0,92.7],['IN',6.7,35.5,68.1,97.4],['US',24,50,-125,-66],['GB',49.8,58.7,-8.6,1.8]];
function countryFromCoords(lat,lon){for(const b of COUNTRY_BOXES){if(lat>=b[1]&&lat<=b[2]&&lon>=b[3]&&lon<=b[4])return b[0];}return 'MWL';}

/* مدن سريعة للبحث والاختيار (العواصم تُضاف تلقائيًا من PRAYER_METHODS) */
const QUICK_CITIES_EXTRA=[
['مسقط','OM',23.588,58.3829],['نزوى','OM',22.9333,57.5333],['صحار','OM',24.346,56.709],['عبري','OM',23.225,56.515],['صور','OM',22.566,59.528],['الرستاق','OM',23.39,57.424],['إبراء','OM',22.69,58.55],['خصب','OM',26.178,56.248],['الدقم','OM',19.66,57.7],['السيب','OM',23.67,58.19],['مطرح','OM',23.62,58.57],['بهلاء','OM',22.97,57.3],['ثمريت','OM',17.67,54.03],['مرباط','OM',16.99,54.69],['طاقة','OM',17.04,54.4],['رخيوت','OM',16.75,53.42],['ضلكوت','OM',16.7,53.25],['سدح','OM',17.05,55.07],
['الإسكندرية','EG',31.2001,29.9187],['الجيزة','EG',30.0131,31.2089],['المنصورة','EG',31.0409,31.3785],['طنطا','EG',30.7865,31.0004],['أسيوط','EG',27.1783,31.1859],['الأقصر','EG',25.6872,32.6396],['أسوان','EG',24.0889,32.8998],['بورسعيد','EG',31.2653,32.3019],['الزقازيق','EG',30.5877,31.502],['المنيا','EG',28.1099,30.7503],['سوهاج','EG',26.557,31.6948],['بني سويف','EG',29.0661,31.0994],['الفيوم','EG',29.3084,30.8428],['الإسماعيلية','EG',30.5965,32.2715],['دمياط','EG',31.4175,31.8144],['قنا','EG',26.1642,32.7267],['بنها','EG',30.4667,31.1833],['شبين الكوم','EG',30.5549,31.0136],['كفر الشيخ','EG',31.1107,30.9388],['دمنهور','EG',31.0364,30.4682],
['الرياض','SA',24.7136,46.6753],['جدة','SA',21.4858,39.1925],['المدينة المنورة','SA',24.5247,39.5692],['الدمام','SA',26.4207,50.0888],['الخبر','SA',26.2172,50.1971],['الطائف','SA',21.4373,40.5127],['تبوك','SA',28.3838,36.555],['أبها','SA',18.2164,42.5053],['بريدة','SA',26.3592,43.9818],['حائل','SA',27.5114,41.7208],['جيزان','SA',16.8892,42.5706],['نجران','SA',17.5656,44.2289],['ينبع','SA',24.0895,38.0618],
['دبي','AE',25.2048,55.2708],['الشارقة','AE',25.3463,55.4209],['العين','AE',24.2075,55.7447],['عجمان','AE',25.4052,55.5136],['رأس الخيمة','AE',25.8007,55.9762],['الفجيرة','AE',25.1288,56.3265],
['الجهراء','KW',29.3375,47.6581],['حولي','KW',29.332,48.028],['الأحمدي','KW',29.0769,48.0838],
['الريان','QA',25.2919,51.4244],['الوكرة','QA',25.1659,51.5975],['الخور','QA',25.68,51.497],
['المحرق','BH',26.2572,50.6119],['الرفاع','BH',26.13,50.555],
['إربد','JO',32.5556,35.85],['الزرقاء','JO',32.0728,36.088],['العقبة','JO',29.5267,35.0078],
['غزة','PS',31.5017,34.4668],['نابلس','PS',32.2211,35.2544],['الخليل','PS',31.5326,35.095],['رام الله','PS',31.898,35.2043],
['طرابلس','LB',33.8969,35.5016],['صيدا','LB',33.5575,35.3729],['صور','LB',33.2705,35.2038],
['حلب','SY',36.2021,37.1343],['حمص','SY',34.7324,36.7137],['اللاذقية','SY',35.5317,35.7915],
['البصرة','IQ',30.5085,47.7804],['الموصل','IQ',36.34,43.13],['أربيل','IQ',36.1901,44.0094],['النجف','IQ',31.99,44.3463],['كربلاء','IQ',32.616,44.0249],
['عدن','YE',12.7855,45.0187],['تعز','YE',13.5795,44.02],['الحديدة','YE',14.7979,42.9545],['المكلا','YE',14.5425,49.1243],
['بنغازي','LY',32.1167,20.0667],['مصراتة','LY',32.3754,15.0925],
['صفاقس','TN',34.7406,10.7603],['سوسة','TN',35.8256,10.6411],
['وهران','DZ',35.6969,-0.6331],['قسنطينة','DZ',36.365,-6.6147],['عنابة','DZ',36.9,7.7667],
['الدار البيضاء','MA',33.5731,-7.5898],['مراكش','MA',31.6295,-7.9811],['فاس','MA',34.0181,-5.0078],['طنجة','MA',35.7595,-5.834],
['أم درمان','SD',15.6445,32.4777],['بورتسودان','SD',19.6158,37.2164],
['إسطنبول','TR',41.0082,28.9784],['إزمير','TR',38.4237,27.1428],['أنطاليا','TR',36.8969,30.7133],
['سورابايا','ID',-7.2575,112.7521],['لاهور','PK',31.5204,74.3587],['كراتشي','PK',24.8608,67.0011],
['مومباي','IN',19.076,72.8777],['حيدر آباد','IN',17.385,78.4867],['شيتاغونغ','BD',22.3569,91.7832],
['لوس أنجلوس','US',34.0522,-118.2437],['شيكاغو','US',41.8781,-87.6298],['هيوستن','US',29.7604,-95.3698],
['برمنغهام','GB',52.4808,-1.8998],['مانشستر','GB',53.4808,-2.2426]
];
function allQuickCities(){
  const caps=Object.keys(PRAYER_METHODS).filter(k=>k!=='MWL')
    .map(k=>({name:PRAYER_METHODS[k].city,cc:k,lat:PRAYER_METHODS[k].lat,lon:PRAYER_METHODS[k].lon}));
  const seen=new Set(caps.map(c=>c.name+'|'+c.cc));
  const extra=QUICK_CITIES_EXTRA.map(a=>({name:a[0],cc:a[1],lat:a[2],lon:a[3]}))
    .filter(c=>!seen.has(c.name+'|'+c.cc));
  return caps.concat(extra);
}
function nearestQuickCity(lat,lon){
  let best=null,bd=1e9;
  for(const c of allQuickCities()){
    const dy=(lat-c.lat)*111,dx=(lon-c.lon)*111*Math.cos(lat*Math.PI/180);
    const d=Math.sqrt(dx*dx+dy*dy);
    if(d<bd){bd=d;best=c;}
  }
  return {city:best,km:bd};
}
function setQuickCity(c,done){
  const m=PRAYER_METHODS[c.cc]||PRAYER_METHODS.MWL;const old=prayerState();
  savePrayer({lat:c.lat,lon:c.lon,cc:c.cc,tz:m.tz,label:c.name+'، '+m.name,asr:old.asr||1,gps:false});
  toast('📍 '+c.name+'، '+m.name+' — طريقة الحساب: '+m.auth,3500);
  if(done)done();
}
/* تغيير موقع سريع: ضغطة على الموقع = تحديث GPS، وبحث مدينة فوري */
function locPickerHtml(prefix){
  const p=prayerState();
  return `<div class="loc-quick">
    <button type="button" class="loc-current" id="${prefix}LocBtn" title="اضغط لتحديث موقعك بـ GPS">📍 ${esc(p.label)} <span class="loc-refresh">⟳ GPS</span></button>
    <input type="search" class="loc-search" id="${prefix}CitySearch" placeholder="🔎 ابحث عن مدينة… صلالة، القاهرة، دبي" autocomplete="off" enterkeyhint="search">
    <div class="loc-results" id="${prefix}CityResults"></div>
  </div>`;
}
function bindLocPicker(prefix,done){
  const btn=document.getElementById(prefix+'LocBtn');
  const input=document.getElementById(prefix+'CitySearch');
  const box=document.getElementById(prefix+'CityResults');
  if(!btn||!input||!box)return;
  btn.onclick=()=>{
    btn.disabled=true;btn.innerHTML='📡 جارٍ تحديد موقعك…';
    gpsLocate(done,()=>{btn.disabled=false;btn.innerHTML='📍 '+esc(prayerState().label)+' <span class="loc-refresh">⟳ GPS</span>';});
  };
  const cities=allQuickCities();
  const popular=['صلالة','مسقط','القاهرة','مكة المكرمة','المدينة المنورة','الرياض','دبي','الدوحة'];
  function render(list){
    box.innerHTML=list.map((c,i)=>`<button type="button" class="loc-city" data-i="${i}">${esc(c.name)} <small>${esc((PRAYER_METHODS[c.cc]||{}).name||'')}</small></button>`).join('')
      ||'<span class="loc-none">لا توجد مدينة بهذا الاسم — جرّب اسمًا آخر أو اضغط GPS</span>';
    box.querySelectorAll('.loc-city').forEach(b=>b.onclick=()=>setQuickCity(list[+b.dataset.i],done));
  }
  render(popular.map(n=>cities.find(c=>c.name===n)).filter(Boolean));
  input.oninput=()=>{
    const q=normAr(input.value);
    if(!q){render(popular.map(n=>cities.find(c=>c.name===n)).filter(Boolean));return;}
    const hits=cities.filter(c=>normAr(c.name).includes(q)||normAr((PRAYER_METHODS[c.cc]||{}).name||'').includes(q));
    hits.sort((a,b)=>(normAr(a.name).startsWith(q)?0:1)-(normAr(b.name).startsWith(q)?0:1));
    render(hits.slice(0,10));
  };
}
function prayerState(){
  try{const p=JSON.parse(localStorage.getItem('qk.prayer')||'null');if(p&&p.lat)return p;}catch(e){}
  return {lat:17.0151,lon:54.0924,label:'صلالة، عُمان (افتراضي — فعّل GPS لموقعك)',cc:'OM',tz:'Asia/Muscat',asr:1,gps:false};
}
function savePrayer(p){try{localStorage.setItem('qk.prayer',JSON.stringify(p));}catch(e){}}
const D2R=Math.PI/180;
function sunPos(jd){const D=jd-2451545.0;const g=(357.529+0.98560028*D)%360;const q=(280.459+0.98564736*D)%360;
  const L=(q+1.915*Math.sin(g*D2R)+0.020*Math.sin(2*g*D2R))%360;const e=23.439-0.00000036*D;
  const RA=Math.atan2(Math.cos(e*D2R)*Math.sin(L*D2R),Math.cos(L*D2R))/D2R/15;
  const decl=Math.asin(Math.sin(e*D2R)*Math.sin(L*D2R))/D2R;
  let eqT=q/15-((RA%24)+24)%24;if(eqT>12)eqT-=24;if(eqT<-12)eqT+=24;
  return {decl:decl,eqT:eqT};}
function tzOffsetH(tz,date){
  try{const s=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(date);
  const m=s.match(/(\d+)\/(\d+)\/(\d+), (\d+):(\d+):(\d+)/);
  const asUTC=Date.UTC(+m[3],+m[1]-1,+m[2],+m[4]%24,+m[5],+m[6]);
  return (asUTC-date.getTime())/3600000;}catch(e){return -date.getTimezoneOffset()/60;}
}
function isRamadan(date){try{const p=prayerState();return hijriToday(p.cc,p.tz).month===9;}catch(e){return false;}}
/* حساب المواقيت فلكيًا محليًا (يعمل بدون نت) بمعايير جهة البلد */
function calcPrayerTimes(date,lat,lon,tz,method,asrFactor){
  const off=tzOffsetH(tz,date);
  const y=date.getFullYear(),mo=date.getMonth()+1,d=date.getDate();
  const jd=Date.UTC(y,mo-1,d)/86400000+2440587.5-lon/360;
  const sp=sunPos(jd);
  const noon=12-off-sp.eqT-lon/15+off; /* الظهر بالتوقيت المحلي */
  const dhuhr=12-sp.eqT-lon/15+off;
  function hourAngle(angle){ /* angle: ارتفاع الشمس بالدرجات (سالب تحت الأفق) */
    const cosH=(Math.sin(angle*D2R)-Math.sin(lat*D2R)*Math.sin(sp.decl*D2R))/(Math.cos(lat*D2R)*Math.cos(sp.decl*D2R));
    if(cosH<-1||cosH>1)return null;
    return Math.acos(cosH)/D2R/15;
  }
  const fajrH=hourAngle(-method.fajr), sunH=hourAngle(-0.833);
  const asrAngle=Math.atan(1/(asrFactor+Math.tan(Math.abs(lat-sp.decl)*D2R)))/D2R;
  const asrH=hourAngle(asrAngle);
  const t={};
  t.fajr=fajrH==null?null:dhuhr-fajrH;
  t.sunrise=sunH==null?null:dhuhr-sunH;
  t.dhuhr=dhuhr;
  t.asr=asrH==null?null:dhuhr+asrH;
  t.maghrib=sunH==null?null:dhuhr+sunH;
  if(method.ishaMin){const mins=(method.ishaMin===90&&isRamadan(date))?120:method.ishaMin;t.isha=t.maghrib==null?null:t.maghrib+mins/60;}
  else{const ih=hourAngle(-method.isha);t.isha=ih==null?null:dhuhr+ih;}
  if(method.adj)for(const k in method.adj)if(t[k]!=null)t[k]+=method.adj[k]/60;
  return t;
}
function fmtTime(h){if(h==null||isNaN(h))return '—';h=((h%24)+24)%24;let hh=Math.floor(h),mm=Math.round((h-hh)*60);
  if(mm===60){mm=0;hh=(hh+1)%24;}
  const suf=hh<12?'ص':'م';let h12=hh%12;if(h12===0)h12=12;
  return h12+':'+String(mm).padStart(2,'0')+' '+suf;}
function qiblaBearing(lat,lon){const kLat=21.4225*D2R,kLon=39.8262*D2R,phi=lat*D2R,dL=kLon-lon*D2R;
  const y=Math.sin(dL),x=Math.cos(phi)*Math.tan(kLat)-Math.sin(phi)*Math.cos(dL);
  return ((Math.atan2(y,x)/D2R)+360)%360;}
function distToKaaba(lat,lon){const R=6371,dLa=(21.4225-lat)*D2R,dLo=(39.8262-lon)*D2R;
  const a=Math.sin(dLa/2)**2+Math.cos(lat*D2R)*Math.cos(21.4225*D2R)*Math.sin(dLo/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(a)));}
/* ---------------- التقويم الهجري حسب الموقع ----------------
   السعودية: تقويم أم القرى الرسمي. مصر وعُمان وأكثر البلدان: ثبوت الشهر بالرؤية
   وإعلان الجهة الرسمية، فلا يمكن الجزم بيوم بداية الشهر قبل إعلانه؛ لذلك نعرض
   حساب أم القرى أساسًا مع إمكان تقديم/تأخير يوم أو يومين لكل بلد بعد إعلان وزارته،
   ويُحفظ التعديل على الجهاز. التاريخ يُحسب بتوقيت موقعك لا توقيت جهازك إن اختلفا. */
const HIJRI_METHODS={
  SA:'تقويم أم القرى الرسمي — السعودية',
  EG:'دار الإفتاء المصرية — الحساب الفلكي ورؤية الهلال',
  OM:'وزارة الأوقاف والشؤون الدينية — عُمان: رؤية الهلال',
  QA:'وزارة الأوقاف — قطر: رؤية الهلال',
  AE:'الهيئة العامة للشؤون الإسلامية والأوقاف — رؤية الهلال',
  KW:'وزارة الأوقاف — الكويت: رؤية الهلال',
  JO:'دائرة الإفتاء العام — الأردن: رؤية الهلال',
  MA:'وزارة الأوقاف — المغرب: رؤية الهلال'
};
const HIJRI_MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
const HIJRI_OCCASIONS={'1-1':'رأس السنة الهجرية','1-9':'تاسوعاء','1-10':'عاشوراء','3-12':'المولد النبوي','7-27':'الإسراء والمعراج','8-15':'النصف من شعبان','9-1':'أول رمضان','9-21':'بدء العشر الأواخر','10-1':'عيد الفطر','12-8':'يوم التروية','12-9':'يوم عرفة','12-10':'عيد الأضحى','12-11':'أيام التشريق','12-12':'أيام التشريق','12-13':'أيام التشريق'};
function hijriAdj(cc){try{const o=JSON.parse(localStorage.getItem('qk.hijriAdj')||'{}');return o[cc]||0;}catch(e){return 0;}}
function setHijriAdj(cc,v){try{const o=JSON.parse(localStorage.getItem('qk.hijriAdj')||'{}');o[cc]=v;localStorage.setItem('qk.hijriAdj',JSON.stringify(o));}catch(e){}}
/* تاريخ اليوم بتوقيت الموقع، ممثلًا بظهر UTC حتى لا يتدخل توقيت الجهاز */
function locDate(tz,offsetDays){
  try{const p=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const o={};p.forEach(x=>o[x.type]=+x.value);
    return new Date(Date.UTC(o.year,o.month-1,o.day+(offsetDays||0),12));}
  catch(e){const n=new Date();return new Date(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()+(offsetDays||0),12));}
}
function hijriPartsAdj(gregDate,cc){
  const shifted=new Date(gregDate.getTime()+hijriAdj(cc)*86400000);
  try{const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{timeZone:'UTC',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(shifted);
    const o={};p.forEach(x=>o[x.type]=parseInt(x.value,10));return o;}catch(e){return {};}
}
function hijriToday(cc,tz){return hijriPartsAdj(locDate(tz),cc);}
function hijriString(cc,tz){
  const h=hijriToday(cc,tz);if(!h.month)return '';
  return h.day+' '+HIJRI_MONTHS[h.month-1]+' '+h.year+' هـ';
}
function fillTodayStrip(){
  const el=document.getElementById('todayStripTxt');if(!el)return;
  try{
    const p=prayerState();const method=PRAYER_METHODS[p.cc]||PRAYER_METHODS.MWL;
    const t=calcPrayerTimes(new Date(),p.lat,p.lon,p.tz,method,p.asr||1);
    const names=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
    const nowH=locNowHours(p.tz);
    let next=names.find(n=>t[n[0]]!=null&&t[n[0]]>nowH)||names[0];
    el.textContent=hijriString(p.cc,p.tz)+' · '+(PRAYER_METHODS[p.cc]?PRAYER_METHODS[p.cc].name:'')+' · الصلاة القادمة: '+next[1]+' '+fmtTime(t[next[0]]);
  }catch(e){el.textContent='';}
}
function locNowHours(tz){
  try{const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(new Date());
    const o={};p.forEach(x=>o[x.type]=+x.value);return (o.hour%24)+o.minute/60+o.second/3600;}
  catch(e){const n=new Date();return n.getHours()+n.getMinutes()/60+n.getSeconds()/3600;}
}
let hijriView=null;
function renderHijri(view){
  stopAll();stopPrayerTimers();stopAdhkarAudio();
  const p=prayerState();const cc=p.cc;
  const todayG=locDate(p.tz);const todayH=hijriPartsAdj(todayG,cc);
  if(view)hijriView=view;
  if(!hijriView||hijriView.cc!==cc)hijriView={y:todayH.year,m:todayH.month,cc:cc};
  /* إيجاد أول يوم ميلادي في الشهر الهجري المعروض بالبحث حول اليوم */
  let first=null;
  for(let off=-45;off<=45;off++){
    const g=new Date(todayG.getTime()+off*86400000);const h=hijriPartsAdj(g,cc);
    if(h.year===hijriView.y&&h.month===hijriView.m&&h.day===1){first=g;break;}
  }
  if(!first){hijriView={y:todayH.year,m:todayH.month,cc:cc};return renderHijri();}
  const cells=[];let g=new Date(first);
  while(true){const h=hijriPartsAdj(g,cc);
    if(h.month!==hijriView.m||h.year!==hijriView.y)break;
    cells.push({g:new Date(g),h:h});g=new Date(g.getTime()+86400000);
    if(cells.length>31)break;}
  const lead=(first.getUTCDay()+0)%7; /* الأسبوع يبدأ الأحد */
  const adj=hijriAdj(cc);
  const occList=cells.filter(c=>HIJRI_OCCASIONS[c.h.month+'-'+c.h.day]);
  app.innerHTML=`
  <div class="topbar"><button class="iconbtn" id="hBack" aria-label="رجوع">↩</button><h2>🌙 التقويم الهجري</h2><span style="width:44px"></span></div>
  <div class="prayer-head">
    ${locPickerHtml('h')}
    <div class="hijri-today">${esc(hijriString(cc,p.tz))}</div>
    <div class="prayer-hijri">${esc(new Intl.DateTimeFormat('ar-EG',{timeZone:p.tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date()))} ميلادي</div>
    <p class="hint">طريقة بلدك: ${esc(HIJRI_METHODS[cc]||'الجهة الرسمية في بلدك — رؤية الهلال')}.
    ${cc==='SA'?'هذا هو التقويم الرسمي المعتمد في السعودية.':'بداية الشهر في بلدك تثبت بإعلان الجهة الرسمية بعد رؤية الهلال، فقد تختلف يومًا عن حساب أم القرى المعروض. إذا أعلنت وزارتك يومًا مختلفًا قدّم أو أخّر التاريخ من الأسفل وسيُحفظ لبلدك.'}</p>
    <div class="hijri-adj">
      <span>تعديل بلدك: <b>${adj===0?'بدون تعديل':(adj>0?'تقديم '+adj+' يوم':'تأخير '+(-adj)+' يوم')}</b></span>
      <button class="chip" id="hAdjMinus" ${adj<=-2?'disabled':''}>− يوم</button>
      <button class="chip" id="hAdjPlus" ${adj>=2?'disabled':''}>+ يوم</button>
      ${adj!==0?'<button class="chip" id="hAdjReset">تصفير</button>':''}
    </div>
    <div class="prayer-opts"><label>البلد
      <select id="hCountry">${Object.keys(PRAYER_METHODS).map(k=>`<option value="${k}" ${k===cc?'selected':''}>${PRAYER_METHODS[k].name}</option>`).join('')}</select></label></div>
  </div>
  <div class="hijri-nav">
    <button class="chip" id="hPrev">▶ الشهر السابق</button>
    <b>${HIJRI_MONTHS[hijriView.m-1]} ${hijriView.y} هـ</b>
    <button class="chip" id="hNext">الشهر التالي ◀</button>
  </div>
  <div class="hijri-grid hijri-dow">${['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'].map(d=>`<div>${d}</div>`).join('')}</div>
  <div class="hijri-grid">
    ${Array.from({length:lead},()=>'<div class="hcell empty"></div>').join('')}
    ${cells.map(c=>{const isToday=c.g.getTime()===todayG.getTime();const occ=HIJRI_OCCASIONS[c.h.month+'-'+c.h.day];
      return `<div class="hcell ${isToday?'today':''} ${occ?'occ':''}"><b>${c.h.day}</b><span>${c.g.getUTCDate()}/${c.g.getUTCMonth()+1}</span>${occ?'<i>★</i>':''}</div>`;}).join('')}
  </div>
  ${occList.length?`<div class="hijri-occ">${occList.map(c=>`<div>★ ${c.h.day} ${HIJRI_MONTHS[c.h.month-1]} — ${HIJRI_OCCASIONS[c.h.month+'-'+c.h.day]}</div>`).join('')}</div>`:''}
  <p class="hint">الرقم الصغير هو التاريخ الميلادي. اليوم الهجري شرعًا يبدأ من غروب الشمس، والتقويم المدني يبدأ من منتصف الليل بتوقيت موقعك.</p>
  <button class="qiyam-home prayer-home" id="hPrayer"><span class="qiyam-home-t">🕌 مواقيت الصلاة والقبلة والأذان</span></button>`;
  $('#hBack').onclick=()=>{renderHome();window.scrollTo(0,0);};
  $('#hPrayer').onclick=renderPrayer;
  $('#hPrev').onclick=()=>{let m=hijriView.m-1,y=hijriView.y;if(m<1){m=12;y--;}renderHijri({y:y,m:m,cc:cc});};
  $('#hNext').onclick=()=>{let m=hijriView.m+1,y=hijriView.y;if(m>12){m=1;y++;}renderHijri({y:y,m:m,cc:cc});};
  $('#hAdjPlus').onclick=()=>{setHijriAdj(cc,Math.min(2,adj+1));hijriView=null;renderHijri();};
  $('#hAdjMinus').onclick=()=>{setHijriAdj(cc,Math.max(-2,adj-1));hijriView=null;renderHijri();};
  const hr=$('#hAdjReset');if(hr)hr.onclick=()=>{setHijriAdj(cc,0);hijriView=null;renderHijri();};
  $('#hCountry').onchange=e=>{const ncc=e.target.value;const m=PRAYER_METHODS[ncc];
    savePrayer({lat:m.lat,lon:m.lon,cc:ncc,tz:m.tz,label:m.city+'، '+m.name,asr:p.asr||1,gps:false});hijriView=null;renderHijri();};
  bindLocPicker('h',()=>{hijriView=null;renderHijri();});
  window.scrollTo(0,0);
}
function gpsLocate(done,fail){
  if(!navigator.geolocation){toast('الموقع غير متاح على هذا الجهاز');if(fail)fail();return;}
  toast('جارٍ تحديد الموقع…',4000);
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat=pos.coords.latitude,lon=pos.coords.longitude;
    const cc=countryFromCoords(lat,lon);const m=PRAYER_METHODS[cc];const old=prayerState();
    const near=nearestQuickCity(lat,lon);
    const label=(near.city&&near.km<=80)
      ? (near.km<=15?near.city.name:'قرب '+near.city.name)+'، '+m.name
      : 'موقعك الحالي — '+m.name+' ('+lat.toFixed(3)+'، '+lon.toFixed(3)+')';
    savePrayer({lat:lat,lon:lon,cc:cc,tz:Intl.DateTimeFormat().resolvedOptions().timeZone||m.tz,
      label:label,asr:old.asr||1,gps:true});
    toast('📍 '+label+' — طريقة الحساب: '+m.auth,3500);if(done)done();
  },()=>{toast('تعذّر تحديد الموقع — فعّل إذن الموقع أو ابحث عن مدينتك',3500);if(fail)fail();},
  {enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
/* ---------------- الأذان ---------------- */
const MUEZZINS=[
  {id:'makkah',name:'مكة — الحرم المكي (علي بن أحمد ملا)',url:'https://prayertime.live/audio/adhan/093-ali-ibn-ahmad-mala-1.mp3',takbir:17},
  {id:'madinah',name:'المدينة — المسجد النبوي',url:'https://prayertime.live/audio/adhan/031-adhan-al-haram-al-madani-1.mp3',takbir:15},
  {id:'refaat-cairo',name:'القاهرة — محمد رفعت',url:'https://archive.org/download/Encyclopedia-of-Sheikh.Mohammed-Rifat/00-%D8%A7%D9%84%D8%A7%D8%B0%D8%A7%D9%86/00-1-%D8%A7%D9%84%D8%A7%D8%B0%D8%A7%D9%86%20%D8%A7%D9%84%D8%A7%D9%88%D9%84%20%D8%A7%D9%84%D9%85%D8%B4%D9%87%D9%88%D8%B1%20%D9%86%D8%B3%D8%AE%D8%A9%20%D8%A7%D8%B5%D9%84%D9%8A%D8%A9.mp3',takbir:22},
  {id:'mishary-alafasy',name:'مشاري راشد العفاسي',url:'https://prayertime.live/audio/adhan/155-mishary-rashid-alafasy-1.mp3',takbir:17},
  {id:'minshawi',name:'محمد صديق المنشاوي',url:'https://prayertime.live/audio/adhan/160-mohamed-siddiq-el-minshawi-1.mp3',takbir:18},
  {id:'abdulbasit',name:'عبد الباسط عبد الصمد',url:'https://prayertime.live/audio/adhan/021-abdulbasit-abdusamad-5.mp3',takbir:14},
];
function adhanState(){
  try{const a=JSON.parse(localStorage.getItem('qk.adhan')||'null');if(a){if(!MUEZZINS.some(m=>m.id===a.muezzin))a.muezzin='makkah';if(a.mode!=='takbir')a.mode='full';a.prayers=a.prayers||{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true};return a;}}catch(e){}
  return {on:false,muezzin:'makkah',mode:'full',prayers:{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true},notify:false};
}
function saveAdhan(a){try{localStorage.setItem('qk.adhan',JSON.stringify(a));}catch(e){}}
const adhanAudio=new Audio();adhanAudio.preload='auto';
function startAdhan(m,mode){
  claimAudio('adhan');
  adhanAudio.ontimeupdate=null;
  adhanAudio.src=m.url;adhanAudio.currentTime=0;
  if(mode==='takbir'){const limit=m.takbir||15;
    adhanAudio.ontimeupdate=()=>{if(adhanAudio.currentTime>=limit){adhanAudio.pause();adhanAudio.currentTime=0;adhanAudio.ontimeupdate=null;}};}
  return adhanAudio.play();
}
function playAdhan(prayerName){
  const a=adhanState();const m=MUEZZINS.find(x=>x.id===a.muezzin)||MUEZZINS[0];
  stopAll();stopAdhkarAudio();
  startAdhan(m,a.mode).then(()=>toast('🕌 حان وقت صلاة '+prayerName+' — الأذان بصوت '+m.name,6000))
    .catch(()=>toast('🕌 حان وقت صلاة '+prayerName+' — اضغط تشغيل الأذان في صفحة المواقيت',6000));
  if(a.notify&&'Notification' in window&&Notification.permission==='granted'){
    const title='حان وقت صلاة '+prayerName;
    const opts={body:'الأذان بصوت '+m.name+' — أهل الذكر',icon:'icons/icon-192.png',tag:'qk-adhan',dir:'rtl',lang:'ar'};
    if(navigator.serviceWorker&&navigator.serviceWorker.ready)
      navigator.serviceWorker.ready.then(reg=>reg.showNotification(title,opts)).catch(()=>{try{new Notification(title,opts);}catch(e){}});
    else try{new Notification(title,opts);}catch(e){}
  }
}
let adhanTimer=null;
function adhanTick(){
  const a=adhanState();if(!a.on)return;
  const p=prayerState();const method=PRAYER_METHODS[p.cc]||PRAYER_METHODS.MWL;
  const t=calcPrayerTimes(new Date(),p.lat,p.lon,p.tz,method,p.asr||1);
  const names=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
  const nowH=locNowHours(p.tz);
  const todayKey=locDate(p.tz).toISOString().slice(0,10);
  for(const n of names){
    if(!a.prayers[n[0]]||t[n[0]]==null)continue;
    const diffSec=(nowH-t[n[0]])*3600;
    if(diffSec>=0&&diffSec<100){
      const key=todayKey+'-'+n[0];
      if(localStorage.getItem('qk.adhanLast')!==key){
        try{localStorage.setItem('qk.adhanLast',key);}catch(e){}
        playAdhan(n[1]);
      }
    }
  }
}
function initAdhanScheduler(){
  if(adhanTimer)clearInterval(adhanTimer);
  adhanTick();adhanTimer=setInterval(adhanTick,20000);
}
setTimeout(initAdhanScheduler,0);
/* تحديث الموقع تلقائيًا عند فتح التطبيق إذا كان إذن GPS ممنوحًا — بصمت، وبدون طلب إذن جديد، والبديل هو الموقع المحفوظ */
async function autoUpdateLocation(){
  try{
    if(!navigator.geolocation||!navigator.permissions)return;
    const perm=await navigator.permissions.query({name:'geolocation'});
    if(perm.state!=='granted')return;
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat=pos.coords.latitude,lon=pos.coords.longitude;
      const cc=countryFromCoords(lat,lon);const m=PRAYER_METHODS[cc];const old=prayerState();
      const near=nearestQuickCity(lat,lon);
      const label=(near.city&&near.km<=80)
        ? (near.km<=15?near.city.name:'قرب '+near.city.name)+'، '+m.name
        : 'موقعك الحالي — '+m.name+' ('+lat.toFixed(3)+'، '+lon.toFixed(3)+')';
      savePrayer({lat:lat,lon:lon,cc:cc,tz:Intl.DateTimeFormat().resolvedOptions().timeZone||m.tz,
        label:label,asr:old.asr||1,gps:true});
      fillTodayStrip();initAdhanScheduler();
    },()=>{},{enableHighAccuracy:false,timeout:10000,maximumAge:600000});
  }catch(e){}
}
setTimeout(autoUpdateLocation,0);
let prayerTimer=null,compassHandler=null,adhkarAudio=new Audio(),adhkarQueue=[];
function stopPrayerTimers(){if(prayerTimer){clearInterval(prayerTimer);prayerTimer=null;}
  if(compassHandler){window.removeEventListener('deviceorientationabsolute',compassHandler);window.removeEventListener('deviceorientation',compassHandler);compassHandler=null;}}
function renderPrayer(){
  stopAll();stopPrayerTimers();
  const p=prayerState();const method=PRAYER_METHODS[p.cc]||PRAYER_METHODS.MWL;
  const now=new Date();const t=calcPrayerTimes(now,p.lat,p.lon,p.tz,method,p.asr||1);
  const names=[['fajr','الفجر','🌄'],['sunrise','الشروق','🌅'],['dhuhr','الظهر','☀️'],['asr','العصر','🌤️'],['maghrib','المغرب','🌇'],['isha','العشاء','🌙']];
  const nowH=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  let next=null;for(const n of names){if(n[0]==='sunrise')continue;if(t[n[0]]!=null&&t[n[0]]>nowH){next=n;break;}}
  if(!next)next=names[0];
  const hijri=hijriString(p.cc,p.tz);const ad=adhanState();
  const qb=qiblaBearing(p.lat,p.lon);
  app.innerHTML=`
  <div class="topbar"><button class="iconbtn" id="pBack" aria-label="رجوع">↩</button><h2>🕌 مواقيت الصلاة والقبلة</h2><span style="width:44px"></span></div>
  <div class="prayer-head">
    ${locPickerHtml('p')}
    <div class="prayer-hijri">${esc(hijri)}</div>
    <div class="prayer-next">الصلاة القادمة: <b>${next[1]}</b> ${fmtTime(t[next[0]])} <span id="pCountdown"></span></div>
    <div class="prayer-opts">
      <label>البلد وطريقة الحساب
        <select id="pCountry">${Object.keys(PRAYER_METHODS).map(k=>`<option value="${k}" ${k===p.cc?'selected':''}>${PRAYER_METHODS[k].name} — ${PRAYER_METHODS[k].auth}</option>`).join('')}</select></label>
      <label>العصر
        <select id="pAsr"><option value="1" ${(p.asr||1)===1?'selected':''}>الجمهور (الشافعي والمالكي والحنبلي)</option><option value="2" ${p.asr===2?'selected':''}>الحنفي</option></select></label>
    </div>
    <p class="hint">طريقة الحساب: ${esc(method.auth)} (فجر ${method.fajr}°، عشاء ${method.ishaMin?method.ishaMin+' دقيقة بعد المغرب':method.isha+'°'}${method.adj?'، احتياط '+Object.values(method.adj)[0]+' دقائق للظهر والعصر والمغرب':''}). تُحسب المواقيت على جهازك من موقعك وتعمل بدون نت، وقد تختلف دقيقة عن تقويم مسجدك.</p>
  </div>
  <div class="prayer-list">${names.map(n=>`<div class="prayer-row ${next[0]===n[0]?'next':''}"><span>${n[2]} ${n[1]}</span><b>${fmtTime(t[n[0]])}</b></div>`).join('')}</div>
  <div class="qibla-box">
    <h3>🧭 اتجاه القبلة</h3>
    <div class="compass"><div class="compass-dial" id="cDial">
      <span class="c-n">شمال</span><span class="c-e">شرق</span><span class="c-s">جنوب</span><span class="c-w">غرب</span>
      <div class="qibla-needle" id="qNeedle" style="transform:rotate(${qb}deg)"><span>🕋</span></div>
      <div class="compass-center"></div>
    </div></div>
    <p>القبلة على بُعد <b>${Math.round(qb)}°</b> من الشمال · المسافة إلى مكة ≈ <b>${distToKaaba(p.lat,p.lon).toLocaleString('ar-EG')} كم</b></p>
    <button class="bigbtn small" id="cEnable">تفعيل البوصلة</button>
    <p class="hint" id="cHint">بدون بوصلة: السهم يشير للقبلة إذا وجّهت أعلى الهاتف نحو الشمال. فعّل البوصلة وحرّك الهاتف حتى تشير الكعبة للأعلى.</p>
  </div>
  <div class="adhan-box">
    <h3>🔊 الأذان عند دخول الوقت</h3>
    <label class="adhan-row"><input type="checkbox" id="adOn" ${ad.on?'checked':''}> تشغيل الأذان تلقائيًا عند وقت الصلاة</label>
    <label class="adhan-row">المؤذن
      <select id="adMuezzin">${MUEZZINS.map(m=>`<option value="${m.id}" ${m.id===ad.muezzin?'selected':''}>${m.name}</option>`).join('')}</select></label>
    <label class="adhan-row">مدة الأذان
      <select id="adMode"><option value="full" ${ad.mode!=='takbir'?'selected':''}>الأذان كاملًا</option><option value="takbir" ${ad.mode==='takbir'?'selected':''}>أول تكبيرتين فقط</option></select></label>
    <div class="adhan-prayers">${[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']].map(n=>`<label><input type="checkbox" data-adp="${n[0]}" ${ad.prayers[n[0]]?'checked':''}> ${n[1]}</label>`).join('')}</div>
    <div class="adhan-btns">
      <button class="bigbtn small" id="adPreview">▶ استمع للمؤذن</button>
      <button class="bigbtn small" id="adStop">⏹ إيقاف</button>
      <button class="bigbtn small" id="adNotify">🔔 تفعيل التنبيهات</button>
    </div>
    <p class="hint" id="adNote">بصراحة: الأذان يعمل ما دام التطبيق مفتوحًا أو في الخلفية على هاتفك. إذا أُغلق التطبيق تمامًا فالمتصفح لا يسمح لأي موقع بتشغيل صوت في وقت محدد، فلا نعدك بأذان والتطبيق مغلق — لذلك فعّل التنبيهات أيضًا، واترك التطبيق مفتوحًا في الخلفية وقت الصلاة. الأذان يُنزَّل مرة واحدة ثم يعمل بدون نت.</p>
  </div>
  <button class="qiyam-home hijri-home" id="pHijri"><span class="qiyam-home-t">🌙 التقويم الهجري حسب موقعك</span>
    <span class="qiyam-home-s">${esc(hijri)} — ${esc(HIJRI_METHODS[p.cc]||'رؤية الهلال في بلدك')}</span></button>
  <button class="qiyam-home" id="pAdhkar"><span class="qiyam-home-t">🤲 أذكار الصباح والمساء</span>
    <span class="qiyam-home-s">مكتوبة وصوتية مع عدّاد للتكرار</span></button>`;
  $('#pBack').onclick=()=>{stopPrayerTimers();renderHome();window.scrollTo(0,0);};
  $('#pAdhkar').onclick=()=>renderAdhkar();
  $('#pHijri').onclick=()=>renderHijri();
  bindLocPicker('p',renderPrayer);
  $('#adOn').onchange=e=>{const a=adhanState();a.on=e.target.checked;saveAdhan(a);
    if(a.on){/* فتح الصوت بإيماءة المستخدم حتى يسمح المتصفح بالتشغيل لاحقًا */
      const m=MUEZZINS.find(x=>x.id===a.muezzin)||MUEZZINS[0];
      adhanAudio.src=m.url;adhanAudio.play().then(()=>{adhanAudio.pause();adhanAudio.currentTime=0;}).catch(()=>{});
      toast('الأذان مفعّل — اترك التطبيق مفتوحًا أو في الخلفية',3500);initAdhanScheduler();}
    else toast('أُوقف الأذان التلقائي');};
  $('#adMuezzin').onchange=e=>{const a=adhanState();a.muezzin=e.target.value;saveAdhan(a);};
  $('#adMode').onchange=e=>{const a=adhanState();a.mode=e.target.value;saveAdhan(a);toast(e.target.value==='takbir'?'سيُشغَّل أول تكبيرتين فقط':'سيُشغَّل الأذان كاملًا');};
  app.querySelectorAll('[data-adp]').forEach(cb=>cb.onchange=()=>{const a=adhanState();a.prayers[cb.dataset.adp]=cb.checked;saveAdhan(a);});
  $('#adPreview').onclick=()=>{const a=adhanState();const m=MUEZZINS.find(x=>x.id===a.muezzin)||MUEZZINS[0];
    stopAll();stopAdhkarAudio();
    startAdhan(m,a.mode).then(()=>toast('الأذان بصوت '+m.name+(a.mode==='takbir'?' — أول تكبيرتين فقط':''))).catch(()=>toast('تعذّر تشغيل الصوت — تحقق من الاتصال أول مرة'));};
  $('#adStop').onclick=()=>{adhanAudio.pause();adhanAudio.currentTime=0;};
  $('#adNotify').onclick=async()=>{
    if(!('Notification' in window)){toast('هذا المتصفح لا يدعم التنبيهات',3500);return;}
    const perm=await Notification.requestPermission();
    const a=adhanState();a.notify=(perm==='granted');saveAdhan(a);
    toast(perm==='granted'?'التنبيهات مفعّلة — تصل ما دام التطبيق يعمل في الخلفية':'لم يُسمح بالتنبيهات',4000);};
  if(ad.notify&&'Notification' in window&&Notification.permission==='granted')
    $('#adNote').textContent='التنبيهات مفعّلة ✓. بصراحة: الأذان والتنبيه يعملان ما دام التطبيق مفتوحًا أو في الخلفية؛ إذا أُغلق تمامًا فالمتصفح لا يسمح لأي موقع بتشغيل صوت أو تنبيه في وقت محدد. الأذان يُنزَّل مرة واحدة ثم يعمل بدون نت.';
  $('#pCountry').onchange=e=>{const cc=e.target.value;const m=PRAYER_METHODS[cc];
    savePrayer({lat:m.lat,lon:m.lon,cc:cc,tz:m.tz,label:m.city+'، '+m.name,asr:p.asr||1,gps:false});renderPrayer();};
  $('#pAsr').onchange=e=>{p.asr=parseInt(e.target.value,10);savePrayer(p);renderPrayer();};
  function tick(){const el=$('#pCountdown');if(!el){stopPrayerTimers();return;}
    const n2=new Date();let target=t[next[0]];let cur=n2.getHours()+n2.getMinutes()/60+n2.getSeconds()/3600;
    let diff=target-cur;if(diff<0)diff+=24;
    const hh=Math.floor(diff),mm=Math.floor((diff-hh)*60),ss=Math.floor(((diff-hh)*60-mm)*60);
    el.textContent='— بعد '+(hh?hh+' ساعة و':'')+mm+' دقيقة'+(hh?'':' و'+ss+' ثانية');}
  tick();prayerTimer=setInterval(tick,1000);
  $('#cEnable').onclick=async()=>{
    try{if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission){
      const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){toast('لم يُسمح بالبوصلة');return;}}}catch(e){}
    let got=false;
    compassHandler=e=>{
      let heading=null;
      if(e.webkitCompassHeading!=null)heading=e.webkitCompassHeading;
      else if(e.alpha!=null)heading=(360-e.alpha)%360;
      if(heading==null)return;got=true;
      const dial=$('#cDial');if(!dial)return;
      dial.style.transform='rotate('+(-heading)+'deg)';
      const hint=$('#cHint');if(hint)hint.textContent='البوصلة تعمل — أدر الهاتف حتى تصبح الكعبة 🕋 في الأعلى تمامًا، فذلك اتجاه القبلة.';
    };
    window.addEventListener('deviceorientationabsolute',compassHandler);
    window.addEventListener('deviceorientation',compassHandler);
    setTimeout(()=>{if(!got)toast('لا توجد بوصلة في هذا الجهاز — استخدم الدرجة من الشمال',3500);},2500);
  };
  window.scrollTo(0,0);
}
/* ---------------- الأذكار ---------------- */
let adhkarData=null,adhkarType=null;
async function renderAdhkar(type){
  stopAll();stopPrayerTimers();
  const hour=new Date().getHours();
  adhkarType=type||(hour>=4&&hour<16?'m':'e');
  if(!adhkarData){try{const r=await fetch('data/adhkar.json',{cache:'force-cache'});adhkarData=(await r.json()).adhkar;}
    catch(e){toast('تعذّر تحميل الأذكار');return;}}
  const today=new Date().toISOString().slice(0,10);
  let prog={};try{prog=JSON.parse(localStorage.getItem('qk.adhkar')||'{}');}catch(e){}
  if(prog.date!==today)prog={date:today,m:{},e:{}};
  const list=adhkarData.filter(a=>!a.only||a.only===adhkarType);
  const doneN=list.filter(a=>(prog[adhkarType][a.id]||0)>=a.count).length;
  app.innerHTML=`
  <div class="topbar"><button class="iconbtn" id="aBack" aria-label="رجوع">↩</button><h2>🤲 أذكار ${adhkarType==='m'?'الصباح':'المساء'}</h2><span style="width:44px"></span></div>
  <div class="tabs">
    <button class="tab ${adhkarType==='m'?'on':''}" id="aM"><span class="ti">🌅</span><span>الصباح</span></button>
    <button class="tab ${adhkarType==='e'?'on':''}" id="aE"><span class="ti">🌙</span><span>المساء</span></button>
  </div>
  <div class="adhkar-tools">
    <button class="bigbtn" id="aPlayAll">▶ استمع للأذكار كلها</button>
    <button class="bigbtn small" id="aStop">⏹ إيقاف</button>
    <span class="adhkar-prog">أتممت ${doneN} من ${list.length}</span>
  </div>
  <p class="hint">من حصن المسلم. اضغط عدّاد كل ذكر بعد قراءته، أو استمع إليه بالصوت. الآيات بصوت العفاسي.</p>
  ${list.map((a,i)=>{const c=prog[adhkarType][a.id]||0;const txt=a.text||a[adhkarType];
    return `<div class="dhikr ${c>=a.count?'done':''}" id="dh-${a.id}">
    ${a.title?`<div class="dhikr-title">${esc(a.title)}</div>`:''}
    <p class="dhikr-text">${esc(txt)}</p>
    <div class="dhikr-row">
      <button class="dhikr-play" data-play="${i}" aria-label="استمع">🔊 استمع</button>
      <button class="dhikr-count" data-count="${i}">${c>=a.count?'تم ✓':c+' / '+a.count}</button>
    </div></div>`;}).join('')}`;
  $('#aBack').onclick=()=>{stopAdhkarAudio();renderHome();window.scrollTo(0,0);};
  $('#aM').onclick=()=>{stopAdhkarAudio();renderAdhkar('m');};
  $('#aE').onclick=()=>{stopAdhkarAudio();renderAdhkar('e');};
  $('#aStop').onclick=stopAdhkarAudio;
  $('#aPlayAll').onclick=()=>playAdhkarList(list,0);
  app.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>playDhikr(list[+b.dataset.play],true));
  app.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{
    const a=list[+b.dataset.count];let c=(prog[adhkarType][a.id]||0)+1;
    if(c>a.count)c=0;prog[adhkarType][a.id]=c;
    try{localStorage.setItem('qk.adhkar',JSON.stringify(prog));}catch(e){}
    b.textContent=c>=a.count?'تم ✓':c+' / '+a.count;
    const card=$('#dh-'+a.id);if(card)card.classList.toggle('done',c>=a.count);
    if(navigator.vibrate)navigator.vibrate(c>=a.count?[60,40,60]:25);
  });
  window.scrollTo(0,0);
}
function dhikrAudioUrls(a){
  if(a.quran)return a.quran.map(g=>'https://cdn.islamic.network/quran/audio/128/ar.alafasy/'+g+'.mp3');
  return ['data/adhkar/'+(a.text?a.id:a.id+'_'+adhkarType)+'.mp3'];
}
function playUrls(urls,repeats,done){
  adhkarQueue=[];
  for(let r=0;r<repeats;r++)adhkarQueue.push.apply(adhkarQueue,urls);
  const next=()=>{const u=adhkarQueue.shift();
    if(!u){if(done)done();return;}
    adhkarAudio.src=u;adhkarAudio.onended=next;
    adhkarAudio.onerror=()=>{toast('تعذّر تشغيل الصوت');next();};
    adhkarAudio.play().catch(()=>toast('اضغط استمع مرة أخرى'));};
  next();
}
function playDhikr(a,single){
  claimAudio('adhkar');
  app.querySelectorAll('.dhikr').forEach(x=>x.classList.remove('playing'));
  const card=$('#dh-'+a.id);if(card){card.classList.add('playing');card.scrollIntoView({behavior:'smooth',block:'center'});}
  const reps=single?Math.min(a.count,3):Math.min(a.count,3);
  playUrls(dhikrAudioUrls(a),reps,()=>{if(card)card.classList.remove('playing');});
}
function playAdhkarList(list,i){
  if(i===0)claimAudio('adhkar');
  if(i>=list.length){toast('تقبل الله — أتممت الأذكار 🤲',3000);return;}
  const a=list[i];
  app.querySelectorAll('.dhikr').forEach(x=>x.classList.remove('playing'));
  const card=$('#dh-'+a.id);if(card){card.classList.add('playing');card.scrollIntoView({behavior:'smooth',block:'center'});}
  playUrls(dhikrAudioUrls(a),Math.min(a.count,3),()=>playAdhkarList(list,i+1));
}
function stopAdhkarAudio(){adhkarQueue=[];try{adhkarAudio.pause();adhkarAudio.removeAttribute('src');}catch(e){}
  app.querySelectorAll('.dhikr.playing').forEach(x=>x.classList.remove('playing'));}


/* ---------------- إذاعة القرآن الكريم — بث مباشر ----------------
   القاهرة والسعودية وسلطنة عُمان — بث كل إذاعة الرسمي فقط، بلا بدائل خاصة متنكرة.
   الصوت في عنصر مستقل يبقى يعمل أثناء التنقل داخل التطبيق وفي الخلفية
   ما دام التطبيق مفتوحًا؛ ومن الويدجت يعمل أصلًا في الخلفية بالكامل. */
const RADIO_STATIONS=[
 {id:'cairo',name:'إذاعة القرآن الكريم من القاهرة',place:'القاهرة · مصر',ic:'🇪🇬',
  urls:['https://service.webvideocore.net/CL1olYogIrDWvwqiIKK7eCxOS4PStqG9DuEjAr2ZjZQtvS3d4y9r0cvRhvS17SGN/a_7a4vuubc6mo8.m3u8','https://radio.xecod.com/station/quran-cairo']},
 {id:'saudi',name:'إذاعة القرآن الكريم من السعودية',place:'الرياض · السعودية',ic:'🇸🇦',
  urls:['https://icecast.saudiatv.sa/Quran']},
 {id:'oman',name:'إذاعة القرآن الكريم من سلطنة عُمان',place:'مسقط · سلطنة عُمان',ic:'🇴🇲',
  urls:['https://partwota.cdn.mgmlcdn.com/quranrdoorg/quranrdo.stream_aac/chunklist.m3u8']}
];
const radioAudio=new Audio(); radioAudio.preload='none';
/* داخل تطبيق أندرويد الإذاعة واحدة: خدمة الودجت نفسها تشغّل إذاعة التطبيق،
   فالمحطة المختارة والحالة مشتركة بين التطبيق والودجت ولا تختلف أبدًا. */
const nativeRadio=(window.AhlDhikr&&typeof AhlDhikr.playRadio==='function')?window.AhlDhikr:null;
let radioStation=(nativeRadio?AhlDhikr.getRadioStation():localStorage.getItem('qk.radio'))||'cairo';
let radioPlaying=false, radioUrlIdx=0;
function syncNativeRadio(){
  if(!nativeRadio)return;
  const st=AhlDhikr.getRadioStation(), on=!!AhlDhikr.isRadioPlaying();
  if(st&&st!==radioStation){radioStation=st;try{localStorage.setItem('qk.radio',st);}catch(e){}}
  if(on!==radioPlaying)radioPlaying=on;
  updateRadioUI();
}
if(nativeRadio)setInterval(syncNativeRadio,2000);
function radioStationById(id){return RADIO_STATIONS.find(x=>x.id===id)||RADIO_STATIONS[0];}
function radioUrls(st){
  return st.urls;
}
function playRadio(id){
  const st=radioStationById(id||radioStation); radioStation=st.id;
  try{localStorage.setItem('qk.radio',st.id);}catch(e){}
  const gen=claimAudio('radio');
  if(nativeRadio){AhlDhikr.playRadio(st.id);radioPlaying=true;updateRadioUI();return;}
  radioUrlIdx=0; tryRadioUrl(st,gen);
  if('mediaSession' in navigator){
    try{
      navigator.mediaSession.metadata=new MediaMetadata({title:st.name,artist:'بث مباشر',album:'أهل الذكر'});
      navigator.mediaSession.setActionHandler('play',()=>playRadio(st.id));
      navigator.mediaSession.setActionHandler('pause',()=>stopRadio());
      navigator.mediaSession.setActionHandler('stop',()=>stopRadio());
    }catch(e){}
  }
}
function tryRadioUrl(st,gen){
  const urls=radioUrls(st);
  if(gen!==undefined&&gen!==audioGen)return;
  if(radioUrlIdx>=urls.length){radioPlaying=false;toast('تعذّر تشغيل الإذاعة، تحقق من الاتصال');updateRadioUI();return;}
  radioAudio.src=urls[radioUrlIdx];
  radioAudio.onerror=()=>{if(gen!==undefined&&gen!==audioGen)return;radioUrlIdx++;tryRadioUrl(st,gen);};
  radioAudio.play().then(()=>{if(gen!==undefined&&gen!==audioGen){radioAudio.pause();return;}radioPlaying=true;updateRadioUI();})
    .catch(()=>{if(gen!==undefined&&gen!==audioGen)return;radioUrlIdx++;tryRadioUrl(st,gen);});
}
window.__stopWebAudioOnly=function(){audioGen++;try{stopAll();}catch(e){}try{radioAudio.pause();radioAudio.removeAttribute('src');radioAudio.load();}catch(e){}try{stopAdhanAudio();}catch(e){}try{stopAdhkarAudio();}catch(e){}try{speechSynthesis.cancel();}catch(e){}radioPlaying=false;try{updateRadioUI();}catch(e){}};
function stopRadio(){
  audioGen++;
  if(nativeRadio){try{AhlDhikr.stopRadio();}catch(e){}}
  radioPlaying=false; radioAudio.onerror=null;
  try{radioAudio.pause();radioAudio.removeAttribute('src');radioAudio.load();}catch(e){}
  updateRadioUI();
}
function updateRadioUI(){
  document.querySelectorAll('[data-radio-btn]').forEach(b=>{
    const on=radioPlaying&&b.dataset.radioBtn===radioStation;
    b.textContent=on?'⏸ إيقاف':'▶ استمع مباشرة';
    b.classList.toggle('on',on);
  });
  const st=$('#radioStatus');
  if(st)st.textContent=radioPlaying?('📻 يعمل الآن: '+radioStationById(radioStation).name+' — يستمر أثناء تنقّلك في التطبيق'):'اختر إذاعة واضغط استمع مباشرة';
}
function renderRadio(){
  app.innerHTML=`
  <div class="topbar"><button class="iconbtn" id="radioBack" aria-label="رجوع">↩</button><h2>📻 إذاعة القرآن الكريم</h2><span style="width:44px"></span></div>
  <p class="hint" id="radioStatus"></p>
  ${RADIO_STATIONS.map(st=>`
  <div class="radio-card">
    <div class="radio-ic">${st.ic}</div>
    <div class="radio-meta"><div class="radio-name">${esc(st.name)}</div><div class="radio-place">${esc(st.place)} · بث مباشر</div></div>
    <button class="bigbtn small radio-btn" data-radio-btn="${st.id}">▶ استمع مباشرة</button>
  </div>`).join('')}
  <p class="hint">البث من إذاعات القاهرة والسعودية وسلطنة عُمان عبر الإنترنت، ويحتاج اتصالًا. إذاعة التطبيق والودجت واحدة بنفس المحطة المختارة، وتعمل في الخلفية حتى بعد إغلاق التطبيق، ومن إشعارها تبدّل المحطة أو توقفها.</p>`;
  $('#radioBack').onclick=()=>renderHome();
  app.querySelectorAll('[data-radio-btn]').forEach(b=>b.onclick=()=>{
    if(radioPlaying&&radioStation===b.dataset.radioBtn)stopRadio();else playRadio(b.dataset.radioBtn);
  });
  if(nativeRadio)syncNativeRadio();else updateRadioUI(); window.scrollTo(0,0);
}

/* ================= بطاقة اليوم — رسائل صباح ومساء وجمعة ومناسبات ================= */
const CARD_MSGS={
morning:[
'صباح الخير 🌅\nاللهم اجعل هذا اليوم يوم خير وبركة، وافتح لنا فيه أبواب رزقك ورحمتك، واحفظنا ومن نحب من كل سوء.',
'أسعد الله صباحك بكل خير ☀️\nاللهم إني أسألك خير هذا اليوم: فتحه ونصره ونوره وبركته وهداه.',
'صباح النور والرضا 🌸\nمن قال حين يصبح: رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا، كان حقًا على الله أن يرضيه يوم القيامة.',
'صباحك طمأنينة 🤲\nاللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.',
'صباح الخير يا أغلى الناس 🌿\nاللهم ارزقنا في هذا اليوم علمًا نافعًا ورزقًا طيبًا وعملًا متقبلًا.',
'صباح الورد 🌹\nأصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له.',
'صباح مبارك ✨\nاللهم عافنا في أبداننا وأسماعنا وأبصارنا، لا إله إلا أنت.',
'صباح السعادة 🌞\nحسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم.',
'صباحك بركة 🌻\nبسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.',
'صباح الخير والتوفيق 🕊️\nاللهم إني أسألك العفو والعافية في الدنيا والآخرة، في ديني ودنياي وأهلي ومالي.',
'صباح النور 🌅\nيا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
'أسعد الله يومك 🌺\nاللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.',
'صباح الرضا واليقين 🌿\nلا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
'صباح الخير ☀️\nاللهم اجعل أول يومنا صلاحًا، وأوسطه فلاحًا، وآخره نجاحًا.',
'صباحك عافية وستر 🌸\nاللهم استر عوراتنا وآمن روعاتنا، واحفظنا من بين أيدينا ومن خلفنا.',
'صباح البركة والرزق 🤲\nاللهم اكفنا بحلالك عن حرامك، وأغننا بفضلك عمن سواك.',
'صباح النور على قلبك ✨\nسبحان الله وبحمده عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته.',
'صباح الخير يا وجه الخير 🌞\nاللهم اجعل لنا في هذا اليوم دعوة لا ترد، ورزقًا لا يعد، وبابًا إلى الجنة لا يسد.',
'صباح الطمأنينة 🌻\nأستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.',
'صباحك جميل كقلبك 🌹\nاللهم صل وسلم على نبينا محمد، واجعل يومنا هذا يوم خير وبركة وسعادة.'],
evening:[
'مساء الخير 🌙\nاللهم اجعل هذه الليلة ليلة خير وبركة، واحفظنا ومن نحب بحفظك الذي لا يرام.',
'أسعد الله مساءك ✨\nأمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له.',
'مساء النور والرضا 🌸\nاللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.',
'مساء الطمأنينة 🤲\nأعوذ بكلمات الله التامات من شر ما خلق.',
'مساء الخير يا أغلى الناس 🌿\nاللهم ما أمسى بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.',
'مساء البركة 🌙\nبسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.',
'مساء السعادة ✨\nحسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم.',
'مساء النور 🌺\nاللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت.',
'مساء الرضا 🌻\nرضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا.',
'مساء الخير والتوفيق 🕊️\nيا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
'مساء العافية والستر 🌙\nاللهم عافنا في أبداننا وأسماعنا وأبصارنا، لا إله إلا أنت.',
'أسعد الله ليلتك 🌸\nاللهم اجعل آخر كلامنا من الدنيا لا إله إلا الله، واختم لنا بالحسنى.',
'مساء النور على قلبك ✨\nسبحان الله وبحمده، سبحان الله العظيم.',
'مساء الخير 🌿\nاللهم إني أسألك العفو والعافية في الدنيا والآخرة.',
'مساء الطمأنينة والسكينة 🌙\nألا بذكر الله تطمئن القلوب.',
'مساء البركة والرزق 🤲\nاللهم ارزقنا من حيث لا نحتسب، وبارك لنا فيما رزقتنا.',
'مساء الورد 🌹\nاللهم صل وسلم على نبينا محمد، واجعل ليلتنا هذه ليلة خير وسلام.',
'مساء الخير يا وجه الخير 🌺\nاللهم احفظ أهلنا وأحبابنا، واشف مرضانا، وارحم موتانا.',
'مساء اليقين 🌻\nلا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
'تصبح على خير 🌙\nباسمك اللهم أموت وأحيا، اللهم قني عذابك يوم تبعث عبادك.'],
friday:[
'جمعة مباركة 🕌\nاللهم اجعل يومنا هذا يوم خير وبركة، وتقبل منا صالح الأعمال، واغفر لنا ولوالدينا.',
'جمعة طيبة مباركة 🌿\nأكثروا من الصلاة على النبي ﷺ في يوم الجمعة، فإن صلاتكم معروضة عليه.',
'جمعة مباركة 🤲\nاللهم في يوم الجمعة اجعل لنا دعوة لا ترد، ورزقًا لا يعد، وبابًا إلى الجنة لا يسد.',
'طابت جمعتكم بذكر الله ✨\nمن قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين.',
'جمعة مباركة 🌸\nاللهم صل على محمد وعلى آل محمد، كما صليت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد.',
'جمعة خير وبركة 🕊️\nاللهم اغفر لحينا وميتنا، وشاهدنا وغائبنا، وصغيرنا وكبيرنا، وذكرنا وأنثانا.',
'جمعة مباركة 🌞\nفي يوم الجمعة ساعة لا يوافقها عبد مسلم يسأل الله خيرًا إلا أعطاه إياه، فالتمسوها آخر ساعة بعد العصر.',
'جمعة طيبة 🌺\nاللهم اجعل جمعتنا هذه جمعة خير وفتح ونصر وبركة على المسلمين أجمعين.',
'جمعة مباركة 🤍\nاللهم ارزقنا شفاعة نبيك محمد ﷺ، واسقنا من حوضه شربة لا نظمأ بعدها أبدًا.',
'جمعة مباركة 🌿\nاللهم اجعل القرآن العظيم ربيع قلوبنا، ونور صدورنا، وجلاء أحزاننا، وذهاب همومنا.',
'طابت جمعتكم 🌻\nاللهم إنا نسألك في يوم الجمعة عفوًا يكفينا، وعافية تغنينا، ومقامًا في الفردوس يعلينا.',
'جمعة مباركة 🕌\nاللهم احفظ أهلنا وأحبابنا، وبارك لنا في أعمارنا وأعمالنا، وتقبل منا ومنكم صالح الأعمال.']};
function occasionMsg(date){
  const p=prayerState();const h=hijriToday(p.cc,p.tz);if(!h.month)return null;
  const d=h.day,m=h.month;
  if(m===9&&d===1)return 'رمضان مبارك 🌙\nكل عام وأنتم بخير، أعاننا الله وإياكم على صيامه وقيامه، وتقبل منا ومنكم صالح الأعمال.';
  if(m===9&&d>=21)return 'العشر الأواخر من رمضان 🌙\nاللهم إنك عفو تحب العفو فاعف عنا. تحروا ليلة القدر في الوتر من العشر الأواخر.';
  if(m===9)return 'رمضان كريم 🌙\nاللهم اجعل صيامنا فيه صيام الصائمين، وقيامنا فيه قيام القائمين، وتقبل منا يا أرحم الراحمين.';
  if(m===10&&d===1)return 'عيد فطر مبارك 🎉\nتقبل الله منا ومنكم صالح الأعمال، وكل عام وأنتم بخير وصحة وسعادة.';
  if(m===12&&d===9)return 'يوم عرفة 🤲\nخير الدعاء دعاء يوم عرفة. اللهم اغفر لنا ذنوبنا، وتقبل دعاءنا، واعتق رقابنا من النار.';
  if(m===12&&d===10)return 'عيد أضحى مبارك 🐑\nتقبل الله منا ومنكم، وكل عام وأنتم بخير. اللهم اجعله عيد خير وبركة على المسلمين.';
  if(m===12&&d<=10)return 'العشر الأوائل من ذي الحجة 🌿\nما من أيام العمل الصالح فيها أحب إلى الله من هذه الأيام، فأكثروا فيها من التهليل والتكبير والتحميد.';
  if(m===1&&d===1)return 'عام هجري جديد 🌙\nكل عام وأنتم بخير، اللهم اجعله عام خير وبركة وأمن وإيمان على المسلمين أجمعين.';
  if(m===1&&d===10)return 'يوم عاشوراء 🌿\nصيام يوم عاشوراء يكفر السنة التي قبله. تقبل الله منا ومنكم.';
  if(m===7&&d===27)return 'ليلة الإسراء والمعراج ✨\nسبحان الذي أسرى بعبده ليلًا من المسجد الحرام إلى المسجد الأقصى. كل عام وأنتم بخير.';
  if(m===8&&d===15)return 'ليلة النصف من شعبان 🌙\nاللهم اغفر لنا وارحمنا، وبلغنا رمضان ونحن في أحسن حال.';
  if(m===3&&d===12)return 'المولد النبوي الشريف 🌸\nاللهم صل وسلم على نبينا محمد، واجعلنا من أتباع سنته والمقتدين بهديه.';
  return null;
}
function dailyCard(type){
  const now=new Date();
  const occ=occasionMsg(now);
  let t=type;
  if(!t){if(occ)t='occasion';else if(now.getDay()===5)t='friday';else t=(now.getHours()>=4&&now.getHours()<16)?'morning':'evening';}
  let text;
  if(t==='occasion')text=occ||CARD_MSGS.morning[0];
  else{const pool=CARD_MSGS[t];
    const seed=now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate();
    text=pool[seed%pool.length];}
  return {type:t,text:text};
}
const CARD_TITLES={morning:'🌅 بطاقة الصباح',evening:'🌙 بطاقة المساء',friday:'🕌 بطاقة الجمعة',occasion:'✨ بطاقة المناسبة'};
function renderCard(type){
  stopAll();stopPrayerTimers();stopAdhkarAudio();
  const card=dailyCard(type);
  const _p=prayerState();const hijri=hijriString(_p.cc,_p.tz);
  app.innerHTML=`
  <div class="topbar"><button class="iconbtn" id="cardBack" aria-label="رجوع">↩</button><h2>💌 بطاقة اليوم</h2><span style="width:44px"></span></div>
  <div class="tabs">
    ${['morning','evening','friday','occasion'].map(k=>`<button class="tab ${card.type===k?'on':''}" data-card="${k}"><span>${CARD_TITLES[k].split(' ')[1]}</span></button>`).join('')}
  </div>
  <div class="msg-card" id="msgCard">
    <div class="msg-card-title">${CARD_TITLES[card.type]}</div>
    <div class="msg-card-text">${esc(card.text).replace(/\n/g,'<br>')}</div>
    <div class="msg-card-foot">🤲 راسل من تحب — ${esc(hijri)}<br>أهل الذكر</div>
  </div>
  <p class="hint">بطاقة جديدة كل يوم تلقائيًا. شاركها صورةً أو نصًا مع من تحب.</p>
  <div class="card-actions">
    <button class="bigbtn" id="cardShare">📤 شارك البطاقة</button>
    <button class="bigbtn wa" id="cardWa">💬 واتساب</button>
    <button class="bigbtn small" id="cardCopy">نسخ النص</button>
    <button class="bigbtn small" id="cardDl">تنزيل صورة</button>
  </div>`;
  $('#cardBack').onclick=()=>{renderHome();window.scrollTo(0,0);};
  app.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>renderCard(b.dataset.card));
  const shareText=card.text+'\n\n🤲 من تطبيق أهل الذكر\nhttps://ayman-mamdoh.github.io/quran-kids/';
  $('#cardWa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(shareText),'_blank');
  $('#cardCopy').onclick=async()=>{try{await navigator.clipboard.writeText(shareText);toast('تم نسخ النص ✓');}catch(e){toast('تعذّر النسخ');}};
  $('#cardDl').onclick=async()=>{const blob=await drawCardImage(card,hijri);downloadBlob(blob,'بطاقة-اليوم.png');};
  $('#cardShare').onclick=async()=>{
    try{const blob=await drawCardImage(card,hijri);
      const file=new File([blob],'بطاقة-اليوم.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:shareText});return;}
    }catch(e){if(e&&e.name==='AbortError')return;}
    if(navigator.share){try{await navigator.share({text:shareText});return;}catch(e){if(e&&e.name==='AbortError')return;}}
    window.open('https://wa.me/?text='+encodeURIComponent(shareText),'_blank');
  };
  window.scrollTo(0,0);
}
function downloadBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
function drawCardImage(card,hijri){
  return new Promise(resolve=>{
    const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;
    const x=c.getContext('2d');
    const grads={morning:['#fff8e1','#ffe082'],evening:['#1a237e','#4a148c'],friday:['#e8f5e9','#a5d6a7'],occasion:['#fff3e0','#ffcc80']};
    const g=x.createLinearGradient(0,0,0,H);const cols=grads[card.type]||grads.morning;
    g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
    x.globalAlpha=.18;x.fillStyle='#ffffff';
    [[120,140,90],[960,220,120],[180,1180,110],[920,1150,80],[540,90,60]].forEach(o=>{x.beginPath();x.arc(o[0],o[1],o[2],0,7);x.fill();});
    x.globalAlpha=1;
    x.strokeStyle=card.type==='evening'?'#ffd54f':'#2e7d32';x.lineWidth=10;
    x.strokeRect(36,36,W-72,H-72);
    const dark=card.type==='evening';
    x.textAlign='center';x.direction='rtl';
    x.fillStyle=dark?'#ffd54f':'#1b5e20';
    x.font='800 64px Baloo, Tahoma, sans-serif';
    x.fillText(CARD_TITLES[card.type].replace(/^\S+\s/,''),W/2,170);
    x.fillStyle=dark?'#ffffff':'#1b3550';
    x.font='600 52px Baloo, Tahoma, sans-serif';
    const lines=[];
    card.text.split('\n').forEach(para=>{
      const words=para.split(' ');let line='';
      words.forEach(w=>{const test=line?line+' '+w:w;
        if(x.measureText(test).width>W-220&&line){lines.push(line);line=w;}else line=test;});
      if(line)lines.push(line);});
    let y=330;const lh=92;
    lines.forEach(l=>{x.fillText(l,W/2,y);y+=lh;});
    x.font='700 44px Baloo, Tahoma, sans-serif';
    x.fillStyle=dark?'#ffd54f':'#2e7d32';
    x.fillText('راسل من تحب',W/2,H-190);
    x.font='600 38px Baloo, Tahoma, sans-serif';
    x.fillText(hijri,W/2,H-125);
    x.fillText('أهل الذكر',W/2,H-65);
    c.toBlob(b=>resolve(b),'image/png');
  });
}

/* ================= إضافات: مسبحة وختمة وبحث وحديث ورمضان وزكاة ومظهر واختبار ================= */
function featTop(title){return `<div class="topbar"><button class="iconbtn" id="featBack" aria-label="رجوع">↩</button><h2>${title}</h2><span style="width:46px"></span></div>`;}
function featBack(){const b=$('#featBack');if(b)b.onclick=()=>{stopAll();if(window.speechSynthesis)speechSynthesis.cancel();renderHome();window.scrollTo(0,0);};}
function openFeature(id){
  stopAll();try{stopPrayerTimers();}catch(e){}try{stopAdhkarAudio();}catch(e){}
  ({tasbih:renderTasbih,khatma:renderKhatma,search:renderSearch,hadith:renderHadith,ramadan:renderRamadan,zakat:renderZakat,quiz:renderQuiz,appearance:renderAppearance}[id]||renderHome)();
  window.scrollTo(0,0);
}
function lsGet(k,d){try{const v=JSON.parse(localStorage.getItem('qk.'+k)||'null');return v==null?d:v;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem('qk.'+k,JSON.stringify(v));}catch(e){}}

/* ---------- المسبحة وأذكار بعد الصلاة وأدعية ---------- */
const TASBIH_PHRASES=['سُبْحَانَ الله','الْحَمْدُ لِلَّه','اللهُ أَكْبَر','لَا إِلَهَ إِلَّا الله','أَسْتَغْفِرُ الله','اللَّهُمَّ صَلِّ عَلَى مُحَمَّد','سُبْحَانَ اللهِ وَبِحَمْدِه','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِالله'];
const POST_PRAYER=[
 ['أَسْتَغْفِرُ الله',3],['اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَام',1],
 ['لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِير',1],
 ['سُبْحَانَ الله',33],['الْحَمْدُ لِلَّه',33],['اللهُ أَكْبَر',33],
 ['لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِير — تمام المائة',1]];
const DUAS=['اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ','رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّار','اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَال','يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ','اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ'];
function renderTasbih(){
  let st=lsGet('tasbih',{phrase:0,target:33,count:0,total:0});
  const today=new Date().toDateString();
  let post=lsGet('postPrayer',{day:today,counts:{}});
  if(post.day!==today)post={day:today,counts:{}};
  app.innerHTML=featTop('📿 المسبحة الإلكترونية')+`
  <div class="feat-card" style="text-align:center">
    <div class="tools" style="justify-content:center">${TASBIH_PHRASES.map((p,i)=>`<button class="chip ${st.phrase===i?'on':''}" data-ph="${i}">${p}</button>`).join('')}</div>
    <button class="tasbih-btn" id="tasbihBtn" aria-label="سبّح"><span id="tasbihCount">${st.count}</span><small>من ${st.target} — اضغط للتسبيح</small></button>
    <div class="tools" style="justify-content:center">${[33,100,500,1000].map(t=>`<button class="chip ${st.target===t?'on':''}" data-target="${t}">${t}</button>`).join('')}
    <button class="chip" id="tasbihReset">تصفير</button></div>
    <p class="hint">مجموع تسبيحك المحفوظ: <b id="tasbihTotal">${st.total}</b></p>
  </div>
  <div class="sect-title"><span class="dot"></span> أذكار بعد الصلاة</div>
  <p class="hint">بعد كل صلاة: استغفر ثلاثًا، وقل «اللهم أنت السلام…»، واقرأ آية الكرسي والمعوذات (في الأذكار)، ثم سبّح ثلاثًا وثلاثين. اضغط الذكر للعدّ.</p>
  ${POST_PRAYER.map((d,i)=>`<button class="dhikr-row ${(post.counts[i]||0)>=d[1]?'done':''}" data-post="${i}"><span>${d[0]}</span><b>${post.counts[i]||0} / ${d[1]}</b></button>`).join('')}
  <div class="sect-title"><span class="dot"></span> أدعية مختارة</div>
  ${DUAS.map(d=>`<div class="feat-card dua">${d}</div>`).join('')}`;
  featBack();
  const saveSt=()=>lsSet('tasbih',st);
  app.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{st.phrase=+b.dataset.ph;st.count=0;saveSt();renderTasbih();});
  app.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{st.target=+b.dataset.target;saveSt();renderTasbih();});
  $('#tasbihReset').onclick=()=>{st.count=0;saveSt();renderTasbih();};
  $('#tasbihBtn').onclick=()=>{
    st.count++;st.total++;
    if(navigator.vibrate)navigator.vibrate(st.count>=st.target?[60,40,120]:15);
    if(st.count>=st.target){toast('أتممت '+st.target+' — تقبل الله 📿',2600);st.count=0;}
    saveSt();$('#tasbihCount').textContent=st.count;$('#tasbihTotal').textContent=st.total;
  };
  app.querySelectorAll('[data-post]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.post;post.counts[i]=Math.min(POST_PRAYER[i][1],(post.counts[i]||0)+1);
    lsSet('postPrayer',post);renderTasbih();
  });
}

/* ---------- خطة الختمة والورد اليومي ---------- */
function renderKhatma(){
  let k=lsGet('khatma',null);
  if(!k){
    app.innerHTML=featTop('📖 خطة ختمة')+`<div class="feat-card">
    <p class="hint">المصحف 604 صفحات (30 جزءًا). اختر مدة الختمة وسنحسب وردك اليومي بالصفحات والأجزاء، وتتابع تقدمك هنا كل يوم.</p>
    <div class="tools" style="justify-content:center">${[30,60,90,180].map(d=>`<button class="bigbtn small" data-days="${d}">${d} يومًا</button>`).join('')}</div>
    <label class="feat-label">أو مدة من اختيارك (أيام)<input class="feat-input" id="kDays" type="number" min="1" max="1000" placeholder="مثال: 45"></label>
    <button class="bigbtn" id="kStartCustom">ابدأ الختمة</button></div>`;
    featBack();
    const start=d=>{k={days:d,start:new Date().toISOString().slice(0,10),donePages:0,lastDay:''};lsSet('khatma',k);renderKhatma();};
    app.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>start(+b.dataset.days));
    $('#kStartCustom').onclick=()=>{const d=parseInt($('#kDays').value,10);if(d>=1)start(d);else toast('اكتب عدد الأيام');};
    return;
  }
  const perDay=Math.ceil(604/k.days);
  const elapsed=Math.max(0,Math.floor((Date.now()-new Date(k.start+'T12:00:00'))/86400000));
  const should=Math.min(604,perDay*(elapsed+1));
  const pct=Math.round(k.donePages/604*100);
  const todayDone=k.lastDay===new Date().toISOString().slice(0,10);
  app.innerHTML=featTop('📖 خطة ختمة')+`<div class="feat-card" style="text-align:center">
    <div class="feat-big">${k.donePages} <small>من 604 صفحات</small></div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <p class="hint">أنجزت ${pct}% — نحو ${(k.donePages/20).toFixed(1)} جزء · وردك اليومي <b>${perDay} صفحة</b> (نحو ${(perDay/20).toFixed(1)} جزء) · خطة ${k.days} يومًا بدأت ${k.start}</p>
    <p class="hint">${k.donePages>=604?'🎉 أتممت الختمة، تقبل الله!':todayDone?'✓ أتممت ورد اليوم، بارك الله فيك':(k.donePages>=should?'أنت على المسار، أكمل ورد اليوم':'المفروض حتى اليوم '+should+' صفحة — لا بأس، عوّض بهدوء')}</p>
    <label class="feat-label">صفحات قرأتها الآن<input class="feat-input" id="kPages" type="number" min="1" max="604" value="${perDay}"></label>
    <div class="tools" style="justify-content:center"><button class="bigbtn small green" id="kAdd">سجّل القراءة ✓</button>
    <button class="chip" id="kReset">ختمة جديدة</button></div>
    <p class="hint">تذكير الورد داخل التطبيق: افتح هذه الصفحة كل يوم وسجّل صفحاتك؛ لا يستطيع المتصفح تنبيهك والتطبيق مغلق تمامًا.</p>
  </div>`;
  featBack();
  $('#kAdd').onclick=()=>{const n=parseInt($('#kPages').value,10);if(!(n>=1))return toast('اكتب عدد الصفحات');
    k.donePages=Math.min(604,k.donePages+n);k.lastDay=new Date().toISOString().slice(0,10);lsSet('khatma',k);renderKhatma();};
  $('#kReset').onclick=()=>{localStorage.removeItem('qk.khatma');renderKhatma();};
}

/* ---------- البحث في القرآن والعلامات المرجعية ---------- */
function getBookmarks(){return lsGet('bookmarks',[]);}
function isBookmarked(s,a){return getBookmarks().some(b=>b.s===s&&b.a===a);}
function toggleBookmark(surah,ayah){
  let list=getBookmarks();const i=list.findIndex(b=>b.s===surah.n&&b.a===ayah.i);
  if(i>=0){list.splice(i,1);lsSet('bookmarks',list);return false;}
  list.unshift({s:surah.n,a:ayah.i,name:surah.name,text:ayah.text});lsSet('bookmarks',list);return true;
}
let allSurahsCache=null;
async function loadAllSurahs(){
  if(allSurahsCache)return allSurahsCache;
  const parts=await Promise.all(SECTIONS.map(async sec=>{
    if(state.dataBySection[sec.id])return state.dataBySection[sec.id].surahs;
    const r=await fetch(sec.file,{cache:'force-cache'});if(!r.ok)throw new Error(sec.file);
    const d=await r.json();state.dataBySection[sec.id]=d;return d.surahs;
  }));
  allSurahsCache=parts.flat().sort((a,b)=>a.n-b.n);return allSurahsCache;
}
async function gotoAyah(surahN,ayahI){
  try{await loadSection(sectionOfSurah(surahN));}catch(e){toast('تعذّر تحميل السورة، تحقق من الاتصال');return;}
  state.mode='read';openSurah(surahN,'read',ayahI);
}
const JUZ_STARTS=[[1,1,'الم'],[2,142,'سيقول'],[2,253,'تلك الرسل'],[3,93,'لن تنالوا'],[4,24,'والمحصنات'],[4,148,'لا يحب الله'],[5,82,'وإذا سمعوا'],[6,111,'ولو أننا'],[7,88,'قال الملأ'],[8,41,'واعلموا'],[9,93,'يعتذرون'],[11,6,'وما من دابة'],[12,53,'وما أبرئ'],[15,1,'ربما'],[17,1,'سبحان الذي'],[18,75,'قال ألم'],[21,1,'اقترب للناس'],[23,1,'قد أفلح'],[25,21,'وقال الذين'],[27,56,'أمن خلق'],[29,46,'اتل ما أوحي'],[33,31,'ومن يقنت'],[36,28,'وما لي'],[39,32,'فمن أظلم'],[41,47,'إليه يرد'],[46,1,'حم'],[51,31,'قال فما خطبكم'],[58,1,'قد سمع الله'],[67,1,'تبارك الذي'],[78,1,'عمّ يتساءلون']];
function normDigits(s){return (s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));}
function normSearch(s){return normAr(normDigits(s).replace(/\u0649\u0670/g,'\u0649').replace(/\u0670/g,'ا').replace(/\u0640/g,'').replace(/[\u0653-\u065F\u0674\u06D6-\u06ED\u08F0-\u08F2]/g,'')).replace(/[^\u0621-\u064A0-9: ]/g,' ').replace(/يي+/g,'ي').replace(/اا+/g,'ا').replace(/وو+/g,'و').replace(/\s+/g,' ').trim();}
/* قاعدة عامة لكتابة الباحث: كل كلمة/آية تُفهرس بكل صورها الشائعة، لا بمرادفات
   لكلمات بعينها — الألف المعلقة (ٰ) تُكتب ألفًا (الكتاب) أو تُحذف (الرحمن/إله/ذلك)،
   ووٰة تُكتب اة (الصلاة/الزكاة)، وىٰ تُكتب ى أو ا (موسى/موسا، حتى/حتا)،
   والهمزة على نبرة/واو (ئ/ؤ) تُكتب همزة مفردة أو تُحذف (المءمنين/ساءحات)،
   والهمزة المفردة تُكتب ي (ماي/سماي)، وتنوين ى/ة يُكتب يا/تا (هديا/رحمتا).
   بهذا تتفهم الكتابة أيًّا كانت صورتها، مع حروف زائدة قبل الكلمة (كذلك/ولكن/فأولئك). */
function normVariants(s){
  const raw=normDigits(s||''),forms=new Set();
  const add=x=>{const n=normSearch(x);if(n)forms.add(n);};
  add(raw);
  if(raw.includes('ٰ')){
    add(raw.replace(/وٰ(?=ة)/g,'ا').replace(/وٰا/g,'ا').replace(/ىٰ/g,'ا').replace(/ٰ/g,''));
    add(raw.replace(/وٰ(?=ة)/g,'ا').replace(/وٰا/g,'ا').replace(/ىٰ/g,'ى').replace(/ٰ/g,''));
    add(raw.replace(/وٰ(?=ة)/g,'ا').replace(/وٰا/g,'ا'));
    add(raw.replace(/ٰ/g,''));
  }
  if(/[ئؤ]/.test(raw))add(raw.replace(/[ئؤ]/g,''));
  if(raw.includes('ء'))add(raw.replace(/(.)ء/g,'$1ي'));
  if(/[ىة][\u064B\u08F0]/.test(raw))add(raw.replace(/ى(?=[\u064B\u08F0])/g,'يا').replace(/ة(?=[\u064B\u08F0])/g,'تا'));
  /* ألف تنوين النصب تُحذف في الكتابة (وطرا/وطر، ثمنا/ثمن، إحسانا/إحسان) */
  if(/[\u064B\u08F0]ا(?=$| )/.test(raw))add(raw.replace(/[\u064B\u08F0]ا(?=$| )/g,''));
  return [...forms];
}
/* صورة عرض الكلمة كما يكتبها الباحث: بلا تشكيل، مع بقاء الهمزات وى وة */
function rawDisplay(w){
  return (w||'').replace(/ىٰ/g,'ى').replace(/وٰة/g,'اة').replace(/ٰ/g,'ا')
    .replace(/ـ[ٕٔ]/g,'ئ').replace(/ٱ/g,'ا')
    .replace(/[\u064B-\u065F\u0674\u0640\u06D6-\u06ED\u08F0-\u08F2]/g,'');
}

/* ---------- بحث ذكي: اقتراحات فورية وتصحيح أخطاء الكتابة ---------- */
const QK_SURAH_NAMES=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبإ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الإنفطار','المطففين','الإنشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
const SURAH_ALIASES={'ام الكتاب':1,'السبع المثاني':1,'ياسين':36,'قلب القران':36,'تبارك':67,'قل هو الله':112,'قل هو الله احد':112,'المعوذتين':113,'بني اسرائيل':17,'الدهر':76,'القتال':47,'براءه':9,'براءة':9,'المصابيح':41,'فصلت':41,'المؤمن':40,'غافر':40,'الشريعة':45,'الاحقاف':46};
const CONFUSE=['سصث','تط','ذزظ','حخ','عغ','دض','قك','جش','بتني','اه','وي'];
function subCost(a,b){if(a===b)return 0;for(const g of CONFUSE)if(g.includes(a)&&g.includes(b))return 0.4;return 1;}
function editDist(a,b){
  const n=a.length,m=b.length;if(Math.abs(n-m)>3)return 99;
  let prev=[],cur=[];
  for(let j=0;j<=m;j++)prev[j]=j;
  for(let i=1;i<=n;i++){cur[0]=i;
    for(let j=1;j<=m;j++){
      cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+subCost(a[i-1],b[j-1]));
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])cur[j]=Math.min(cur[j],prev[j-2]+0.6);
    }
    [prev,cur]=[cur,prev];
  }
  return prev[m];
}
function stripAl(w){return w.startsWith('ال')&&w.length>3?w.slice(2):w;}
function fuzzyThreshold(len){return len<=3?1:len<=5?1.4:len<=7?2:2.6;}
/* درجة قرب كلمة مكتوبة من كلمة مرشحة: 0 = تطابق، الأصغر أقرب، 99 = بعيد */
function wordScore(q,c){
  if(!q||!c)return 99;
  if(q===c)return 0;
  const qs=stripAl(q),cs=stripAl(c);
  if(qs===cs)return 0.1;
  if(cs.startsWith(qs)&&qs.length>=2)return 0.3+(cs.length-qs.length)*0.05;
  if(qs.startsWith(cs)&&cs.length>=3)return 0.5+(qs.length-cs.length)*0.1;
  if(cs.includes(qs)&&qs.length>=3)return 0.8;
  const d=Math.min(editDist(qs,cs),editDist(q,c));
  return d<=fuzzyThreshold(Math.max(qs.length,cs.length))?1+d:99;
}
let wordIndexCache=null,wordIndexPromise=null;
function buildWordIndex(surahs){
  if(wordIndexCache)return wordIndexCache;
  const map=new Map(),tokCache=new Map();
  for(const s of surahs)for(const a of s.ayahs){
    a._norm=a._norm||normSearch(a.text);
    a._norms=a._norms||normVariants(a.text);
    for(const rawW of a.text.split(' ')){
      let tc=tokCache.get(rawW);
      if(!tc){tc={pretty:PRETTY_WORD[normSearch(rawW)]||rawDisplay(rawW),forms:normVariants(rawW)};tokCache.set(rawW,tc);}
      const pretty=tc.pretty;
      for(const w of tc.forms){
        if(w.length<3||/^\d+$/.test(w)||w.includes(' '))continue;
        let e=map.get(w);if(!e){e={w:w,count:0,refs:[],pretty:pretty};map.set(w,e);}
        e.count++;if(e.refs.length<40&&!e.refs.some(r=>r[0]===s.n&&r[1]===a.i))e.refs.push([s.n,a.i]);
      }
    }
  }
  /* مرادفات الإملاء الحديث للرسم العثماني (الرحمٰن/الرحمن، ذٰلك/ذلك، الصلوٰة/الصلاة…)
     تُفهرس بنفس مواضع الكلمة حتى يصلها الباحث بكتابتها الشائعة */
  const addAlias=(from,to,pretty)=>{
    const src=map.get(from);if(!src||from===to)return;
    let e=map.get(to);
    if(!e){e={w:to,count:src.count,refs:src.refs.slice(),pretty:pretty||displayWord(from)};map.set(to,e);}
    else if(!e.pretty)e.pretty=pretty||displayWord(from);
  };
  for(const [norm,pretty] of Object.entries(PRETTY_WORD))addAlias(norm,normSearch(pretty),pretty);
  for(const [from,to,pretty] of ALIAS_WORD)addAlias(from,to,pretty);
  /* ألف تنوين النصب: وَطَرࣰا تُبحث «وطرا» و«وطر» معًا، وكتابًا/كتاب، عليمًا/عليم،
     شيئًا/شيء، جزاءً/جزاء — مرادف بلا الألف الأخيرة بنفس المواضع.
     وتاء التأنيث المنوّنة: رحمةً تُبحث «رحمتا» أيضًا */
  const NO_STRIP=new Set(['هذا','اذا','انا','الا','كلا','لما','كما','فيما','مما','عما','هاذا']);
  for(const e of [...map.values()]){
    const w=e.w;
    if(w.length>=3&&w.endsWith('ا')&&!/(ها|نا)$/.test(w)&&!NO_STRIP.has(w))addAlias(w,w.slice(0,-1),displayWord(w));
    if(w.length>=3&&w.endsWith('ه'))addAlias(w,w.slice(0,-1)+'تا',displayWord(w));
  }
  wordIndexCache=[...map.values()];return wordIndexCache;
}
function ensureWordIndex(){
  if(wordIndexCache)return Promise.resolve(wordIndexCache);
  if(!wordIndexPromise)wordIndexPromise=loadAllSurahs().then(buildWordIndex).catch(()=>null);
  return wordIndexPromise;
}
const PRETTY_WORD={'الصلواه':'الصلاة','صلواه':'صلاة','الزكواه':'الزكاة','زكواه':'زكاة','الحيواه':'الحياة','حيواه':'حياة','المشكواه':'المشكاة','الربوا':'الربا','الغدواه':'الغداة','السيات':'السيئات','سياته':'سيئاته','سياتهم':'سيئاتهم','سياتكم':'سيئاتكم','سياتنا':'سيئاتنا','سايحات':'سائحات','تايبات':'تائبات','مومنات':'مؤمنات','مومنون':'مؤمنون','المومنون':'المؤمنون','يومنون':'يؤمنون','قران':'قرآن','القران':'القرآن','الانبيا':'الأنبياء','انبيا':'أنبياء','الما':'الماء','سما':'سماء','السما':'السماء','شيا':'شيئًا','الرحمان':'الرحمن','رحمان':'رحمن','الاه':'إله','الالاه':'الإله','حتي':'حتى','حتا':'حتى','موسي':'موسى','موسا':'موسى','عيسي':'عيسى','عيسا':'عيسى','هدي':'هدى','فتي':'فتى','سدي':'سدى','تعالي':'تعالى','ذالك':'ذلك','هاذا':'هذا','هاذه':'هذه','لاكن':'لكن','اولايك':'أولئك','هاولا':'هؤلاء'};
function displayWord(w){return PRETTY_WORD[w]||w;}
/* [صورة المصحف بعد التطبيع، كتابة الباحث الشائعة، العرض] */
const ALIAS_WORD=[['الرحمان','الرحمن','الرحمن'],['رحمان','رحمن','رحمن'],['ذالك','ذلك','ذلك'],['هاذا','هذا','هذا'],['هاذه','هذه','هذه'],['هاولا','هولا','هؤلاء'],['اولايك','اوليك','أولئك'],['لاكن','لكن','لكن'],['السماوات','السموات','السموات'],['سماوات','سموات','سموات'],['الملايكه','الملايكة','الملائكة'],['هدي','هدا','هدى'],['فتي','فتا','فتى'],['سدي','سدا','سدى']];

/* ترتيب نتائج النص: الكلمة كاملة أولًا، ثم بدايتها، ثم مقطع داخل كلمة (ماء/شيء) */
function hitRank(norm,q){
  const toks=norm.split(' ');
  if(toks.includes(q)||(' '+norm+' ').includes(' '+q+' '))return 0;
  const qs=stripAl(q);
  if(toks.some(t=>stripAl(t)===qs))return 1;
  if(toks.some(t=>t.startsWith(q)||stripAl(t).startsWith(qs)))return 2;
  return 3;
}
/* اقتراحات فورية: سور وأجزاء وكلمات من المصحف، مع تصحيح الخطأ */
async function searchSuggestions(raw){
  const q=normSearch(raw);if(q.length<2)return[];
  const out=[],seen=new Set();
  const push=(label,sub,act,score)=>{const k=label+act;if(seen.has(k))return;seen.add(k);out.push({label,sub,act,score});};
  const qSurah=q.replace(/^(سورة|سوره)\s+/,'').replace(/\s+\d{1,3}$/,'').trim();
  const ayahTail=(q.match(/(\d{1,3})$/)||[])[1];
  const aliasN=SURAH_ALIASES[qSurah]||SURAH_ALIASES[Object.keys(SURAH_ALIASES).find(k=>normSearch(k)===qSurah)];
  if(aliasN){const n=aliasN;push('سورة '+QK_SURAH_NAMES[n-1],'السورة '+n,'goto:'+n+':1',0);}
  QK_SURAH_NAMES.forEach((name,i)=>{
    const sc=wordScore(qSurah,normSearch(name));
    if(sc<99)push('سورة '+name+(ayahTail&&+ayahTail>1?' — الآية '+ayahTail:''),'السورة '+(i+1),'goto:'+(i+1)+':'+(ayahTail||1),sc);
  });
  const juzQ=q.replace(/^(الجزء|جزء)\s*/,'');
  if(/جزء|الجزء/.test(q)||['عم','تبارك','قد سمع'].includes(q)){
    JUZ_STARTS.forEach((j,i)=>{const sc=juzQ?wordScore(juzQ,normSearch(j[2])):0.5;
      if(sc<99||String(i+1)===juzQ)push('الجزء '+(i+1)+' — '+j[2],'يبدأ من سورة '+QK_SURAH_NAMES[j[0]-1]+'، الآية '+j[1],'goto:'+j[0]+':'+j[1],String(i+1)===juzQ?0:sc);});
    if(juzQ==='عم')push('الجزء 30 — عمّ يتساءلون','يبدأ من سورة النبأ','goto:78:1',0);
    if(juzQ==='تبارك')push('الجزء 29 — تبارك الذي','يبدأ من سورة الملك','goto:67:1',0);
    if(juzQ==='قد سمع')push('الجزء 28 — قد سمع الله','يبدأ من سورة المجادلة','goto:58:1',0);
  }
  if(/كرسي/.test(q))push('آية الكرسي','سورة البقرة — الآية 255','goto:2:255',0);
  const pageM=q.match(/^(?:الصفحة|صفحة)\s*(\d{1,3})$/);
  if(pageM&&+pageM[1]>=1&&+pageM[1]<=604)push('صفحة المصحف '+pageM[1],'افتحها بشكل صفحة المصحف','page:'+pageM[1],0);
  /* كلمات المصحف: نصحح آخر كلمة مكتوبة */
  const tokens=q.split(' ').filter(Boolean);
  const last=tokens[tokens.length-1];
  if(last&&last.length>=2&&!/^\d+$/.test(last)&&!/^(سورة|جزء|الجزء|صفحة)$/.test(last)){
    const idx=await ensureWordIndex();
    if(idx){
      const cand=[];
      for(const e of idx){
        if(Math.abs(stripAl(e.w).length-stripAl(last).length)>3)continue;
        const sc=wordScore(last,e.w);
        if(sc<99)cand.push({e,sc});
      }
      cand.sort((a,b)=>a.sc-b.sc||b.e.count-a.e.count);
      const seenWord=new Set();
      for(const {e,sc} of cand){
        if(seenWord.size>=6)break;
        const shownWord=e.pretty||displayWord(e.w);
        if(seenWord.has(shownWord))continue; // وطرا/وطر مرادفان لنفس الكلمة
        seenWord.add(shownWord);
        const corrected=[...tokens.slice(0,-1),e.w].join(' ');
        const shown=[...tokens.slice(0,-1),shownWord].join(' ');
        if(sc<=0.15)push('«'+shown+'»','كلمة في المصحف — '+e.count+' موضع','query:'+corrected,0.4+sc);
        else push('هل تقصد: '+shown,'كلمة في المصحف — '+e.count+' موضع','query:'+corrected,sc);
      }
    }
  }
  return out.sort((a,b)=>a.score-b.score).slice(0,8);
}
/* ربط خانة بحث باقتراحات تظهر أثناء الكتابة */
function attachSuggestions(inp,box,onPick){
  if(!inp||!box)return;
  let timer=null,token=0;
  const hide=()=>{box.innerHTML='';box.classList.remove('on');};
  inp.addEventListener('input',()=>{
    clearTimeout(timer);
    const v=inp.value.trim();
    if(v.length<2){hide();return;}
    timer=setTimeout(async()=>{
      const t=++token;
      const sugg=await searchSuggestions(v);
      if(t!==token||document.activeElement!==inp)return;
      if(!sugg.length){box.innerHTML='<div class="sugg-empty">لا اقتراحات قريبة — جرّب كلمة أخرى</div>';box.classList.add('on');return;}
      box.innerHTML=sugg.map((g,i)=>`<button type="button" class="sugg-item" data-act="${esc(g.act)}"><b>${esc(g.label)}</b><span>${esc(g.sub)}</span></button>`).join('');
      box.classList.add('on');
      box.querySelectorAll('.sugg-item').forEach(b=>b.onmousedown=e=>{e.preventDefault();hide();onPick(b.dataset.act);});
    },140);
  });
  inp.addEventListener('blur',()=>setTimeout(hide,180));
  inp.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
  inp.addEventListener('focus',()=>{if(inp.value.trim().length>=2)inp.dispatchEvent(new Event('input'));});
}
function pickSuggestion(act,setQuery){
  if(act.startsWith('goto:')){const p=act.slice(5).split(':');gotoAyah(+p[0],+p[1]);}
  else if(act.startsWith('page:'))gotoMushafSearchPage(+act.slice(5));
  else if(act.startsWith('query:'))setQuery(act.slice(6));
}
async function gotoMushafSearchPage(page){
  mushafView=true;
  try{localStorage.setItem('qk.mushafView','1');}catch(e){}
  mushafPage=Math.min(604,Math.max(1,page));
  try{localStorage.setItem('qk.mushafPage',String(mushafPage));}catch(e){}
  const r=MUSHAF_PAGES[mushafPage-1][0];
  try{await loadSection(sectionOfSurah(r[0]));}catch(e){toast('تعذّر تحميل السورة، تحقق من الاتصال');return;}
  state.keepMushafPage=true;
  openSurah(r[0],'read',r[1]);
}
function renderSearch(tab,initialQuery){
  tab=tab||'search';
  const marks=getBookmarks();
  app.innerHTML=featTop('🔍 بحث في القرآن')+`
  <div class="tabs">
    <button class="tab ${tab==='search'?'on':''}" data-stab="search"><span>🔍 سورة / آية / جزء</span></button>
    <button class="tab ${tab==='marks'?'on':''}" data-stab="marks"><span>🔖 علاماتي (${marks.length})</span></button>
  </div>
  ${tab==='search'?`<div class="search-wrap"><input id="quranSearch" class="qiyam-search" type="search" enterkeyhint="search" autocomplete="off" value="${esc(initialQuery||'')}" placeholder="ابحث عن سورة أو آية أو جزء… اكتب وسنقترح عليك">
  <div class="sugg-box" id="searchSugg"></div></div>
  <div class="search-examples">
    <button type="button" data-example="الكهف">سورة الكهف</button>
    <button type="button" data-example="البقرة 255">البقرة 255</button>
    <button type="button" data-example="الجزء 30">الجزء 30</button>
    <button type="button" data-example="جزء عم">جزء عمّ</button>
    <button type="button" data-example="الصبر">كلمة: الصبر</button>
  </div>
  <div id="searchResults"><p class="hint">اكتب اسم سورة، أو كلمة من آية، أو «الجزء 30»، أو مرجعًا مثل 2:255.</p></div>`
  :(marks.length?marks.map((b,i)=>`<div class="feat-card"><button class="search-hit" data-goto="${b.s}:${b.a}"><b>سورة ${esc(b.name)} — الآية ${b.a}</b><span>${esc(b.text)}</span></button>
    <button class="chip" data-delmark="${i}">إزالة العلامة</button></div>`).join('')
    :'<p class="hint">لا علامات بعد. افتح أي سورة واضغط «🔖 احفظ» بجانب الآية.</p>')}`;
  featBack();
  app.querySelectorAll('[data-stab]').forEach(b=>b.onclick=()=>renderSearch(b.dataset.stab));
  app.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{const p=b.dataset.goto.split(':');gotoAyah(+p[0],+p[1]);});
  app.querySelectorAll('[data-delmark]').forEach(b=>b.onclick=()=>{const l=getBookmarks();l.splice(+b.dataset.delmark,1);lsSet('bookmarks',l);renderSearch('marks');});
  const inp=$('#quranSearch');if(!inp)return;
  let timer=null,searchToken=0;
  const runSearch=async()=>{
    const token=++searchToken;
    const raw=inp.value.trim(),q=normSearch(raw),box=$('#searchResults');
    if(!q){box.innerHTML='<p class="hint">اكتب اسم سورة، أو كلمة من آية، أو «الجزء 30»، أو مرجعًا مثل 2:255.</p>';return;}
    box.innerHTML='<p class="hint">جارٍ البحث في المصحف كاملًا…</p>';
    let surahs;try{surahs=await loadAllSurahs();}catch(e){if(token===searchToken)box.innerHTML='<p class="hint">تعذّر تحميل المصحف كاملًا، تحقق من الاتصال.</p>';return;}
    if(token!==searchToken)return;
    const byN=n=>surahs.find(x=>x.n===n);
    const cards=[];
    const addCard=(kind,title,sub,attrs)=>cards.push(`<button class="search-hit feat-card" ${attrs}><b>${kind} ${esc(title)}</b><span>${esc(sub)}</span></button>`);
    // مرجع رقمي: 2:255
    let m=q.match(/^(\d{1,3})\s*[: ]\s*(\d{1,3})$/);
    if(m){const s=byN(+m[1]),a=s&&s.ayahs.find(x=>x.i===+m[2]);if(s&&a)addCard('📍',`سورة ${s.name} — الآية ${a.i}`,a.text,`data-goto="${s.n}:${a.i}"`);}
    // جزء برقم أو اسم
    const juzNum=(q.match(/(?:الجزء|جزء)\s*(\d{1,2})/)||[])[1];
    let juzIdx=juzNum?+juzNum-1:-1;
    if(juzIdx<0&&/(^| )جزء( |$)|(^| )الجزء( |$)/.test(q)){
      const nameQ=q.replace(/الجزء|جزء/g,'').trim();
      juzIdx=JUZ_STARTS.findIndex(j=>{const n=normSearch(j[2]);return nameQ&&(n.includes(nameQ)||nameQ.includes(n));});
      if(nameQ==='عم')juzIdx=29;
      if(nameQ==='تبارك')juzIdx=28;
      if(nameQ==='قد سمع')juzIdx=27;
    }
    if(juzIdx>=0&&juzIdx<30){
      const [sn,ai,jn]=JUZ_STARTS[juzIdx],s=byN(sn),a=s&&s.ayahs.find(x=>x.i===ai);
      if(s&&a)addCard('📖',`الجزء ${juzIdx+1} — ${jn}`,`يبدأ من سورة ${s.name}، الآية ${ai}: ${a.text}`,`data-goto="${sn}:${ai}"`);
    }
    // صفحة مصحف
    const pageNum=(q.match(/(?:الصفحة|صفحة)\s*(\d{1,3})/)||[])[1];
    if(pageNum&&+pageNum>=1&&+pageNum<=604)addCard('📄',`صفحة المصحف ${+pageNum}`,'افتحها بشكل صفحة المصحف الكاملة',`data-page="${+pageNum}"`);
    // سورة بالاسم أو الرقم، وربما رقم آية بعدها
    const qNoSurah=q.replace(/^(سورة|سوره)\s+/,'');
    const surahQuery=qNoSurah.replace(/\s+(الاية|الآية|ايه|آية)?\s*\d{1,3}$/,'').trim();
    const ayahNum=(qNoSurah.match(/(\d{1,3})$/)||[])[1];
    const surahHits=surahs.filter(s=>{
      const n=normSearch(s.name);
      return surahQuery&&(n===surahQuery||n.startsWith(surahQuery)||surahQuery.startsWith(n)||String(s.n)===surahQuery);
    }).slice(0,8);
    for(const s of surahHits){
      const a=ayahNum?s.ayahs.find(x=>x.i===+ayahNum):null;
      if(a)addCard('📍',`سورة ${s.name} — الآية ${a.i}`,a.text,`data-goto="${s.n}:${a.i}"`);
      else addCard('📚',`سورة ${s.name}`,`السورة ${s.n} — ${ayahCount(s.ayahs.length)} — اضغط للفتح`,`data-goto="${s.n}:1"`);
    }
    if(q==='اية الكرسي'||q==='آية الكرسي'||/كرسي/.test(q)&&surahHits.length===0){const s=byN(2),a=s.ayahs.find(x=>x.i===255);addCard('📍','آية الكرسي — البقرة 255',a.text,'data-goto="2:255"');}
    // سورة قريبة الإملاء لو لم توجد مطابقة
    let didYouMean='';
    if(surahHits.length===0&&surahQuery.length>=2&&!/^\d+$/.test(surahQuery)){
      const near=surahs.map(s=>({s,sc:wordScore(surahQuery,normSearch(s.name))}))
        .filter(x=>x.sc<=2.1&&x.sc>0&&surahQuery.length>=3&&stripAl(surahQuery)[0]===stripAl(normSearch(x.s.name))[0])
        .sort((a,b)=>a.sc-b.sc).slice(0,4);
      for(const {s} of near)addCard('🤔 هل تقصد',`سورة ${s.name}`,`السورة ${s.n} — ${ayahCount(s.ayahs.length)} — اضغط للفتح`,`data-goto="${s.n}:1"`);
      if(near.length)didYouMean=near[0].s.name;
    }
    // بحث نص الآية: مطابقة أولًا، ثم تصحيح أخطاء الكتابة
    const textQ=q.replace(/^(سورة|سوره|الجزء|جزء)\s+/,'');
    const hits=[];
    if(textQ.replace(/\d/g,'').trim().length>=3){
      const qToks=textQ.split(' ').filter(Boolean);
      for(const s of surahs)for(const a of s.ayahs){a._norms=a._norms||normVariants(a.text);const m=a._norms.filter(n=>n.includes(textQ));
        if(m.length)hits.push({s:s,a:a,rank:Math.min(...m.map(n=>hitRank(n,textQ)))});
        /* عبارة بصور مختلطة (ذلك الكتاب): كل كلمة بصورتها في أي صورة من صور الآية */
        else if(qToks.length>1){const bag=new Set(a._norms.flatMap(n=>n.split(' ')));if(qToks.every(t=>bag.has(t)))hits.push({s:s,a:a,rank:2});}}
      hits.sort((x,y)=>x.rank-y.rank||x.s.n-y.s.n||x.a.i-y.a.i);
    }
    let fuzzyNote='',correctedQ='';
    if(hits.length<5){
      const idx=buildWordIndex(surahs);
      const tokens=textQ.split(' ').filter(t=>t.length>=2&&!/^\d+$/.test(t));
      const corrected=[],scoreByRef=new Map();
      for(const tok of tokens){
        let best=null;
        for(const e of idx){
          if(Math.abs(stripAl(e.w).length-stripAl(tok).length)>3)continue;
          const sc=wordScore(tok,e.w);
          if(sc<99&&(!best||sc<best.sc||(sc===best.sc&&e.count>best.e.count)))best={e,sc};
        }
        if(best){
          corrected.push(best.e.w);
          if(best.sc>0.4)correctedQ=corrected.join(' ');
          for(const [sn,ai] of best.e.refs){
            const k=sn+':'+ai,cur=scoreByRef.get(k)||{sn,ai,matched:0,pen:0};
            cur.matched++;cur.pen+=best.sc;scoreByRef.set(k,cur);
          }
        }else corrected.push(tok);
      }
      const exactRefs=new Set(hits.map(h=>h.s.n+':'+h.a.i));
      const fuzzy=[...scoreByRef.values()].filter(r=>!exactRefs.has(r.sn+':'+r.ai))
        .sort((a,b)=>b.matched-a.matched||a.pen-b.pen).slice(0,30);
      for(const r of fuzzy){const s=byN(r.sn),a=s&&s.ayahs.find(x=>x.i===r.ai);if(s&&a)hits.push({s:s,a:a,fuzzy:true});}
      if(fuzzy.length&&corrected.join(' ')!==textQ)fuzzyNote=corrected.map(displayWord).join(' ');
    }
    const hitCards=hits.slice(0,60).map(h=>`<button class="search-hit feat-card" data-goto="${h.s.n}:${h.a.i}"><b>سورة ${esc(h.s.name)} — الآية ${h.a.i}</b><span>${esc(h.a.text)}</span></button>`);
    const all=[...cards,...hitCards];
    const meanHtml=(fuzzyNote||didYouMean)?`<p class="hint did-you-mean">هل تقصد: <button type="button" class="mean-chip" data-mean="${esc(fuzzyNote?normSearch(fuzzyNote):didYouMean)}">${esc(fuzzyNote||didYouMean)}</button></p>`:'';
    box.innerHTML=all.length?meanHtml+`<p class="hint">${all.length}${hits.length>60?'+':''} نتيجة — اضغط للانتقال مباشرة</p>`+all.join('')
      :meanHtml+'<p class="hint">لا نتائج قريبة. جرّب اسم سورة، أو «الجزء 30»، أو كلمة من الآية.</p>';
    box.querySelectorAll('[data-mean]').forEach(b=>b.onclick=()=>{inp.value=b.dataset.mean;runSearch();});
    box.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{const p=b.dataset.goto.split(':');gotoAyah(+p[0],+p[1]);});
    box.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>gotoMushafSearchPage(+b.dataset.page));
  };
  inp.oninput=()=>{clearTimeout(timer);timer=setTimeout(runSearch,300);};
  attachSuggestions(inp,$('#searchSugg'),act=>pickSuggestion(act,q=>{inp.value=q;runSearch();}));
  inp.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(timer);runSearch();}};
  app.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{inp.value=b.dataset.example;runSearch();});
  if(initialQuery)runSearch();else setTimeout(()=>inp.focus(),50);
}

/* ---------- حديث اليوم والأربعون النووية ---------- */
let hadithCache=null;
async function loadHadith(){
  if(hadithCache)return hadithCache;
  const r=await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nawawi.json');
  if(!r.ok)throw new Error('hadith');
  const j=await r.json();hadithCache=j.hadiths||[];return hadithCache;
}
function speakAr(text){
  if(!window.speechSynthesis){toast('الصوت غير متاح في هذا المتصفح');return;}
  claimAudio('speech');
  const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=0.85;
  const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('ar'));if(v)u.voice=v;
  speechSynthesis.speak(u);
}
async function renderHadith(){
  app.innerHTML=featTop('📜 حديث اليوم')+'<p class="hint">جارٍ تحميل الأربعين النووية…</p>';featBack();
  let list;try{list=await loadHadith();}catch(e){app.innerHTML=featTop('📜 حديث اليوم')+'<p class="hint">تعذّر التحميل، تحقق من الاتصال ثم أعد المحاولة. بعد أول تحميل يعمل بدون نت.</p>';featBack();return;}
  const seed=Math.floor(Date.now()/86400000);
  const daily=list[seed%list.length];
  app.innerHTML=featTop('📜 حديث اليوم')+`
  <div class="feat-card hadith-daily"><div class="hadith-num">حديث اليوم — الأربعون النووية (${daily.hadithnumber} من ${list.length})</div>
    <p class="hadith-text">${esc(daily.text)}</p>
    <button class="bigbtn small green" id="hadithSpeak">🔊 استمع (صوت الجهاز)</button></div>
  <div class="sect-title"><span class="dot"></span> الأربعون النووية كاملة (${list.length} حديثًا)</div>
  ${list.map(h=>`<details class="feat-card hadith-item"><summary>الحديث ${h.hadithnumber}</summary>
    <p class="hadith-text">${esc(h.text)}</p>
    <button class="chip" data-speak="${h.hadithnumber}">🔊 استمع</button></details>`).join('')}
  <p class="hint">النص من مشروع hadith-api المفتوح (طبعة ara-nawawi، ملكية عامة). الصوت قراءة آلية بصوت جهازك وليس قارئًا بشريًا.</p>`;
  featBack();
  $('#hadithSpeak').onclick=()=>speakAr(daily.text);
  app.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>{const h=list.find(x=>String(x.hadithnumber)===b.dataset.speak);if(h)speakAr(h.text);});
}

/* ---------- وضع رمضان ---------- */
let ramadanTimer=null;
function renderRamadan(){
  if(ramadanTimer)clearInterval(ramadanTimer);
  const p=prayerState();const method=PRAYER_METHODS[p.cc]||PRAYER_METHODS.MWL;
  const h=hijriToday(p.cc,p.tz);const inRamadan=h.month===9;
  let daysTo=null;
  if(!inRamadan){for(let i=1;i<=370;i++){const hh=hijriPartsAdj(locDate(p.tz,i),p.cc);if(hh.month===9&&hh.day===1){daysTo=i;break;}}}
  const t=calcPrayerTimes(new Date(),p.lat,p.lon,p.tz,method,p.asr||1);
  let r=lsGet('ramadan',{year:h.year,fasted:{},taraweeh:0,qiyam:0});
  if(r.year!==h.year)r={year:h.year,fasted:{},taraweeh:0,qiyam:0};
  const fastedCount=Object.values(r.fasted).filter(Boolean).length;
  app.innerHTML=featTop('🌙 وضع رمضان')+`
  <div class="feat-card" style="text-align:center">
    ${inRamadan?`<div class="feat-big">رمضان مبارك 🌙</div><p class="hint">اليوم ${h.day} رمضان ${h.year} هـ — حسب تقويم بلدك (${esc(p.label||'')})</p>
    <div class="ramadan-times"><div><span>الإمساك (الفجر)</span><b>${fmtTime(t.fajr)}</b></div>
    <div><span>الإفطار (المغرب)</span><b>${fmtTime(t.maghrib)}</b></div></div>
    <p class="hint" id="ramadanCount"></p>`
    :`<div class="feat-big">${daysTo==null?'—':daysTo+' يومًا'}</div><p class="hint">على رمضان بإذن الله — حسب تقويم بلدك الحالي (${esc(hijriString(p.cc,p.tz))}). يظهر الإمساك والإفطار تلقائيًا في رمضان.</p>
    <div class="ramadan-times"><div><span>فجر اليوم</span><b>${fmtTime(t.fajr)}</b></div><div><span>مغرب اليوم</span><b>${fmtTime(t.maghrib)}</b></div></div>`}
  </div>
  <div class="sect-title"><span class="dot"></span> عدّاد التراويح والقيام</div>
  <div class="feat-card" style="text-align:center">
    <p class="hint">التراويح: <b id="taraweehN">${r.taraweeh}</b> ركعة · القيام: <b id="qiyamN">${r.qiyam}</b> ركعة (الليلة)</p>
    <div class="tools" style="justify-content:center">
      <button class="bigbtn small green" id="taraweehAdd">+ ركعتا تراويح</button>
      <button class="bigbtn small" id="qiyamAdd">+ ركعتا قيام</button>
      <button class="chip" id="ramadanReset">تصفير الليلة</button></div>
  </div>
  <div class="sect-title"><span class="dot"></span> متابعة أيام الصيام (${fastedCount} يومًا)</div>
  <div class="fast-grid">${Array.from({length:30},(_,i)=>`<button class="fast-day ${r.fasted[i+1]?'on':''}" data-fast="${i+1}">${i+1}</button>`).join('')}</div>
  <p class="hint">اضغط رقم اليوم عند إتمام صيامه. يُحفظ على جهازك لهذا العام الهجري.</p>`;
  featBack();
  const saveR=()=>lsSet('ramadan',r);
  $('#taraweehAdd').onclick=()=>{r.taraweeh+=2;saveR();$('#taraweehN').textContent=r.taraweeh;};
  $('#qiyamAdd').onclick=()=>{r.qiyam+=2;saveR();$('#qiyamN').textContent=r.qiyam;};
  $('#ramadanReset').onclick=()=>{r.taraweeh=0;r.qiyam=0;saveR();renderRamadan();};
  app.querySelectorAll('[data-fast]').forEach(b=>b.onclick=()=>{const d=b.dataset.fast;r.fasted[d]=!r.fasted[d];saveR();renderRamadan();});
  const cd=$('#ramadanCount');
  if(cd){const tick=()=>{const now=locNowHours(p.tz);
      const target=now<t.fajr?['الإمساك',t.fajr]:now<t.maghrib?['الإفطار',t.maghrib]:null;
      if(!target){cd.textContent='تقبل الله صيامك 🌙';return;}
      let diff=target[1]-now;const hh=Math.floor(diff),mm=Math.floor((diff-hh)*60),ss=Math.floor(((diff-hh)*60-mm)*60);
      cd.textContent='باقي على '+target[0]+': '+hh+' ساعة و'+mm+' دقيقة و'+ss+' ثانية';};
    tick();ramadanTimer=setInterval(()=>{if(!document.getElementById('ramadanCount')){clearInterval(ramadanTimer);return;}tick();},1000);}
}

/* ---------- حاسبة الزكاة ---------- */
function renderZakat(){
  app.innerHTML=featTop('💰 حاسبة الزكاة')+`<div class="feat-card">
  <p class="hint">زكاة المال 2.5% إذا بلغ مالك النصاب وحال عليه الحول. النصاب: 85 غرام ذهب أو 595 غرام فضة — اختر ما تقيس عليه وأدخل سعر الغرام اليوم بعملتك.</p>
  <label class="feat-label">النقود والمدخرات<input class="feat-input" id="zCash" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">عروض التجارة (قيمة البضاعة)<input class="feat-input" id="zTrade" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">الذهب (غرام)<input class="feat-input" id="zGoldG" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">سعر غرام الذهب اليوم<input class="feat-input" id="zGoldP" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">الفضة (غرام)<input class="feat-input" id="zSilverG" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">سعر غرام الفضة اليوم<input class="feat-input" id="zSilverP" type="number" min="0" inputmode="decimal" placeholder="0"></label>
  <label class="feat-label">النصاب على أساس
    <select class="feat-input" id="zBasis"><option value="gold">الذهب (85 غرامًا)</option><option value="silver">الفضة (595 غرامًا)</option></select></label>
  <label class="feat-label">العملة<input class="feat-input" id="zCur" type="text" placeholder="مثال: ريال / جنيه / درهم"></label>
  <button class="bigbtn" id="zCalc">احسب الزكاة</button>
  <div id="zResult"></div>
  <p class="hint">حاسبة مساعدة لا تغني عن سؤال أهل العلم في حالتك الخاصة (الديون، الحلي، الأسهم…).</p></div>`;
  featBack();
  const num=id=>parseFloat(document.getElementById(id).value)||0;
  $('#zCalc').onclick=()=>{
    const total=num('zCash')+num('zTrade')+num('zGoldG')*num('zGoldP')+num('zSilverG')*num('zSilverP');
    const basis=$('#zBasis').value;
    const nisab=basis==='gold'?85*num('zGoldP'):595*num('zSilverP');
    const cur=esc($('#zCur').value||'');
    const fmt=n=>n.toLocaleString('ar-EG',{maximumFractionDigits:2});
    $('#zResult').innerHTML=nisab<=0?'<p class="hint">أدخل سعر غرام '+(basis==='gold'?'الذهب':'الفضة')+' لحساب النصاب.</p>'
      :`<div class="feat-card" style="text-align:center;margin-top:12px">
        <p class="hint">مجموع مالك الزكوي: <b>${fmt(total)} ${cur}</b> · النصاب: <b>${fmt(nisab)} ${cur}</b></p>
        ${total>=nisab?`<div class="feat-big">زكاتك: ${fmt(total*0.025)} ${cur}</div><p class="hint">2.5% — تقبل الله، وتخرج عند تمام الحول.</p>`
        :'<p class="hint">مالك دون النصاب، فلا زكاة واجبة فيه الآن.</p>'}</div>`;
  };
}

/* ---------- المظهر: الوضع الليلي وتكبير الخط ---------- */
function appearanceState(){return lsGet('appearance',{dark:false,font:100});}
function applyAppearance(){
  const a=appearanceState();
  document.body.classList.toggle('dark',!!a.dark);
  document.body.classList.remove('fs-115','fs-130');
  if(a.font===115)document.body.classList.add('fs-115');
  if(a.font===130)document.body.classList.add('fs-130');
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',a.dark?'#0d1b2a':'#4fc3f7');
}
function renderAppearance(){
  const a=appearanceState();
  app.innerHTML=featTop('🌗 المظهر والخط')+`<div class="feat-card">
  <div class="sect-title"><span class="dot"></span> الوضع الليلي</div>
  <div class="tools"><button class="chip ${!a.dark?'on':''}" id="themeLight">☀️ نهاري</button>
  <button class="chip ${a.dark?'on':''}" id="themeDark">🌙 ليلي</button></div>
  <div class="sect-title"><span class="dot"></span> حجم الخط</div>
  <div class="tools">${[100,115,130].map(f=>`<button class="chip ${a.font===f?'on':''}" data-font="${f}">${f===100?'عادي':f===115?'كبير':'أكبر'} ${f}%</button>`).join('')}</div>
  <p class="hint">يُحفظ اختيارك على جهازك ويطبق على التطبيق كله، لراحة العين وكبار السن.</p>
  <div class="ayah"><div class="txt">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div></div>
  </div>`;
  featBack();
  $('#themeLight').onclick=()=>{a.dark=false;lsSet('appearance',a);applyAppearance();renderAppearance();};
  $('#themeDark').onclick=()=>{a.dark=true;lsSet('appearance',a);applyAppearance();renderAppearance();};
  app.querySelectorAll('[data-font]').forEach(b=>b.onclick=()=>{a.font=+b.dataset.font;lsSet('appearance',a);applyAppearance();renderAppearance();});
}

/* ---------- اختبارات الحفظ ---------- */
let quizState=null;
function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
async function renderQuiz(){
  app.innerHTML=featTop('🧩 اختبار حفظ')+'<p class="hint">جارٍ تجهيز الأسئلة…</p>';featBack();
  let surahs;try{surahs=await loadAllSurahs();}catch(e){app.innerHTML=featTop('🧩 اختبار حفظ')+'<p class="hint">تعذّر التحميل، تحقق من الاتصال.</p>';featBack();return;}
  const pool=surahs.filter(s=>s.ayahs.length>=5);
  const score=lsGet('quizScore',{right:0,total:0});
  app.innerHTML=featTop('🧩 اختبار حفظ')+`
  <p class="hint">نتيجتك المحفوظة: ${score.right} صح من ${score.total} سؤالًا. اختر نوع الاختبار:</p>
  <div class="feat-card" style="text-align:center">
    <button class="bigbtn" id="quizComplete">✍️ أكمل الآية</button>
    <button class="bigbtn green" id="quizOrder" style="margin-top:10px">🔢 رتّب الآيات</button>
  </div><div id="quizBox"></div>`;
  featBack();
  $('#quizComplete').onclick=()=>quizComplete(pool);
  $('#quizOrder').onclick=()=>quizOrder(pool);
}
function quizAnswer(ok,box,again){
  const score=lsGet('quizScore',{right:0,total:0});score.total++;if(ok)score.right++;lsSet('quizScore',score);
  box.insertAdjacentHTML('beforeend',`<p class="hint" style="font-size:18px">${ok?'🎉 أحسنت! إجابة صحيحة':'💪 لا بأس، راجع الآية وحاول مرة أخرى'} — نتيجتك ${score.right}/${score.total}</p>
  <button class="bigbtn small" id="quizAgain">سؤال جديد</button>`);
  $('#quizAgain').onclick=again;
}
function quizComplete(pool){
  const box=$('#quizBox');
  let s,a,words;
  for(let tries=0;tries<40;tries++){s=pool[Math.floor(Math.random()*pool.length)];
    a=s.ayahs[Math.floor(Math.random()*s.ayahs.length)];words=a.text.split(/\s+/).filter(Boolean);
    if(words.length>=6)break;}
  const cut=Math.max(2,Math.floor(words.length/2));
  const head=words.slice(0,cut).join(' '),tail=words.slice(cut,cut+4).join(' ');
  const opts=new Set([tail]);
  while(opts.size<4){const s2=pool[Math.floor(Math.random()*pool.length)];
    const a2=s2.ayahs[Math.floor(Math.random()*s2.ayahs.length)];
    const w2=a2.text.split(/\s+/).filter(Boolean);
    if(w2.length>=4)opts.add(w2.slice(0,4).join(' '));}
  box.innerHTML=`<div class="feat-card"><p class="hint">سورة ${esc(s.name)} — الآية ${a.i}: أكمل الآية</p>
    <p class="hadith-text">${esc(head)} …</p>
    ${shuffle([...opts]).map(o=>`<button class="search-hit feat-card" data-opt="${esc(o)}"><span>${esc(o)} …</span></button>`).join('')}</div>`;
  box.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
    const ok=b.dataset.opt===tail;
    box.querySelectorAll('[data-opt]').forEach(x=>{x.disabled=true;if(x.dataset.opt===tail)x.classList.add('quiz-right');});
    if(!ok)b.classList.add('quiz-wrong');
    quizAnswer(ok,box,()=>quizComplete(pool));
  });
}
function quizOrder(pool){
  const box=$('#quizBox');
  const s=pool[Math.floor(Math.random()*pool.length)];
  const start=Math.floor(Math.random()*(s.ayahs.length-3));
  const seq=s.ayahs.slice(start,start+4);
  let picked=[];
  box.innerHTML=`<div class="feat-card"><p class="hint">سورة ${esc(s.name)}: اضغط الآيات بترتيبها الصحيح في المصحف</p>
    ${shuffle(seq).map(a=>`<button class="search-hit feat-card" data-ord="${a.i}"><span>${esc(a.text)}</span></button>`).join('')}
    <p class="hint" id="ordProgress">اخترت 0 من 4</p></div>`;
  box.querySelectorAll('[data-ord]').forEach(b=>b.onclick=()=>{
    if(b.disabled)return;b.disabled=true;b.classList.add('quiz-picked');picked.push(+b.dataset.ord);
    $('#ordProgress').textContent='اخترت '+picked.length+' من 4';
    if(picked.length===4){
      const ok=seq.every((a,i)=>picked[i]===a.i);
      quizAnswer(ok,box,()=>quizOrder(pool));
    }
  });
}
applyAppearance();
