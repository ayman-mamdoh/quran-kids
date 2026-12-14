// Build data/tabarak.json (Juz 29) and data/qadsamia.json (Juz 28)
// Sources (same as existing Juz Amma data):
//  - Uthmani Hafs text: quranpedia API  /v1/mushafs/1/{surah}
//  - Word meanings (Al-Siraj): QuranEnc arabic_seraj
//  - Tafsir (Al-Mukhtasar): spa5k/tafsir_api ar-tafsir-al-mukhtasar
import { readFileSync, writeFileSync } from 'node:fs';

const SURAHS = {
  qadsamia: [[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12]],
  tabarak: [[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50]]
};
const EXPECTED = { qadsamia: 137, tabarak: 431 };

async function getJSON(url) {
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'quran-kids-build' } });
      if (!r.ok) throw new Error(url + ' HTTP ' + r.status);
      return await r.json();
    } catch (e) { last = e; await new Promise(s => setTimeout(s, 1500 * (i + 1))); }
  }
  throw last;
}

// Normalise Arabic for matching seraj words to text tokens.
function norm(s) {
  return String(s || '')
    .replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED\u08D3-\u08FF]/g, '')
    .replace(/[ٱإأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\u0621-\u064A\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
const skeleton = s => norm(s).replace(/ا/g, '');
function wordMatch(a, b) {
  const x = norm(a), y = norm(b);
  if (!x || !y) return false;
  if (x === y) return true;
  if (skeleton(x) === skeleton(y) && skeleton(x).length >= 2) return true;
  const strip = s => s.replace(/^(وال|فال|بال|كال|لل|ال|و|ف|ب|ل|ك)/, '');
  if (strip(x) === strip(y) && strip(x).length >= 2) return true;
  if (skeleton(strip(x)) === skeleton(strip(y)) && skeleton(strip(x)).length >= 2) return true;
  if (x.length >= 3 && y.length >= 3 && (x.endsWith(y) || y.endsWith(x))) return true;
  return false;
}

function parseSeraj(translation) {
  const entries = [];
  for (const raw of String(translation || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^(.+?)\s*[:：]\s*(.+)$/);
    if (m && norm(m[1]).split(' ').length <= 6) {
      entries.push({ word: m[1].replace(/[()\[\]{}«»"']/g, '').trim(), meaning: m[2].trim() });
    } else if (entries.length) {
      entries[entries.length - 1].meaning += ' ' + line;
    }
  }
  for (const e of entries) e.meaning = e.meaning.replace(/،\s*$/, '').trim();
  return entries.filter(e => e.word && e.meaning);
}

function buildWords(text, entries, report, surah, ayah) {
  const tokens = text.split(/\s+/).filter(t => norm(t).length > 0);
  const w = tokens.map(t => ({ t: t.replace(/\u0640/g, '').replace(/[\u06D6-\u06DC]/g, ''), m: '' }));
  let cursor = 0;
  for (const e of entries) {
    const parts = e.word.split(/\s+/).filter(p => norm(p));
    if (!parts.length) continue;
    let found = -1;
    for (let start = cursor; start < Math.min(w.length, cursor + 16); start++) {
      let ok = true;
      for (let k = 0; k < parts.length; k++) {
        if (!w[start + k] || !wordMatch(w[start + k].t, parts[k])) { ok = false; break; }
      }
      if (ok) { found = start; break; }
    }
    if (found < 0) { // retry from beginning (repeated / out-of-order entry)
      for (let start = 0; start < w.length; start++) {
        let ok = true;
        for (let k = 0; k < parts.length; k++) {
          if (!w[start + k] || !wordMatch(w[start + k].t, parts[k])) { ok = false; break; }
        }
        if (ok && !w[start].m) { found = start; break; }
      }
    }
    if (found < 0) {
      report.unmatched.push({ surah, ayah, word: e.word, meaning: e.meaning });
    } else {
      for (let k = 0; k < parts.length; k++) w[found + k].m = e.meaning;
      cursor = found + parts.length;
      report.matchedEntries++;
    }
    report.totalEntries++;
  }
  return w;
}

const existing = JSON.parse(readFileSync('data/quran.json', 'utf8'));
const report = {
  generatedAt: new Date().toISOString(),
  sources: {
    text: 'api.quranpedia.net/v1/mushafs/1 (Hafs Uthmani)',
    meanings: 'quranenc.com arabic_seraj (Al-Siraj fi bayan gharib al-Quran)',
    tafsir: 'spa5k/tafsir_api ar-tafsir-al-mukhtasar (Al-Mukhtasar fi al-tafsir)'
  },
  existing: {
    surahs: existing.surahs.length,
    ayahs: existing.surahs.reduce((a, s) => a + s.ayahs.length, 0)
  },
  sections: {}, unmatched: [], matchedEntries: 0, totalEntries: 0,
  emptyTafsir: [], ayahsWithoutMeanings: []
};

for (const [section, list] of Object.entries(SURAHS)) {
  const surahs = [];
  const secReport = { surahs: [], ayahs: 0, words: 0, wordsWithMeaning: 0 };
  for (const [n, name, count] of list) {
    const [textArr, seraj, tafArr] = await Promise.all([
      getJSON('https://api.quranpedia.net/v1/mushafs/1/' + n),
      getJSON('https://quranenc.com/api/v1/translation/sura/arabic_seraj/' + n),
      getJSON('https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/' + n + '.json')
    ]);
    const serajArr = seraj.result || [];
    if (textArr.length !== count) throw new Error('Surah ' + n + ' text ayahs ' + textArr.length + ' != ' + count);
    if (serajArr.length !== count) throw new Error('Surah ' + n + ' seraj ayahs ' + serajArr.length + ' != ' + count);
    const tafByAyah = new Map(tafArr.map(x => [Number(x.ayah), String(x.text || '').trim()]));
    const ayahs = textArr.map((a, idx) => {
      const i = Number(a.number);
      if (i !== idx + 1) throw new Error('Surah ' + n + ' ayah order broken at ' + i);
      const s = serajArr.find(x => Number(x.aya) === i) || {};
      const entries = parseSeraj(s.translation || s.footnotes || '');
      const w = buildWords(String(a.text).trim(), entries, report, n, i);
      const taf = tafByAyah.get(i) || '';
      if (!taf) report.emptyTafsir.push(n + ':' + i);
      if (!w.some(x => x.m)) report.ayahsWithoutMeanings.push(n + ':' + i);
      secReport.words += w.length;
      secReport.wordsWithMeaning += w.filter(x => x.m).length;
      return { i, g: Number(a.id), text: String(a.text).trim(), w, taf };
    });
    surahs.push({ n, name, ayahs });
    secReport.surahs.push({ n, name, ayahs: ayahs.length, firstGlobal: ayahs[0].g, lastGlobal: ayahs[ayahs.length - 1].g });
    secReport.ayahs += ayahs.length;
    console.log(section, n, name, ayahs.length);
  }
  if (secReport.ayahs !== EXPECTED[section]) throw new Error(section + ' total ' + secReport.ayahs + ' != ' + EXPECTED[section]);
  report.sections[section] = secReport;
  writeFileSync('data/' + section + '.json', JSON.stringify({ basmala: existing.basmala, surahs }));
}

report.meaningAlignment = report.totalEntries ? (report.matchedEntries + '/' + report.totalEntries) : '0/0';
writeFileSync('data/build-report.json', JSON.stringify(report, null, 2));
console.log('DONE', JSON.stringify(report.sections));
console.log('Seraj entries matched', report.meaningAlignment, 'unmatched', report.unmatched.length);
console.log('Empty tafsir', report.emptyTafsir.length, report.emptyTafsir.slice(0, 20));
console.log('Ayahs without meanings', report.ayahsWithoutMeanings.length, report.ayahsWithoutMeanings.slice(0, 20));
