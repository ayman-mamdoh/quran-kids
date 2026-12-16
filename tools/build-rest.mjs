// Build data/rest.json — Surahs 2..57 (remaining ajza), recitation + tafsir only (no word meanings)
// Sources: Uthmani Hafs text quranpedia; tafsir QuranEnc arabic_mokhtasar, fallback spa5k/tafsir_api
import { readFileSync, writeFileSync } from 'node:fs';
async function getJSON(url){let last;for(let i=0;i<3;i++){try{const r=await fetch(url,{headers:{'User-Agent':'quran-kids-build'}});if(!r.ok)throw new Error(url+' HTTP '+r.status);return await r.json();}catch(e){last=e;await new Promise(s=>setTimeout(s,1500*(i+1)));}}throw last;}
const meta=(await getJSON('https://api.alquran.cloud/v1/surah')).data;
const cleanName=s=>s.replace(/^سُورَةُ\s*/,'').replace(/[\u064B-\u065F\u0670]/g,'').trim();
const existing=JSON.parse(readFileSync('data/quran.json','utf8'));
const surahs=[];let total=0;const empty=[];
for(let n=2;n<=57;n++){
  const m=meta.find(s=>s.number===n);const count=m.numberOfAyahs;const name=cleanName(m.name);
  const [textArr,mok,tafArr]=await Promise.all([
    getJSON('https://api.quranpedia.net/v1/mushafs/1/'+n),
    getJSON('https://quranenc.com/api/v1/translation/sura/arabic_mokhtasar/'+n),
    getJSON('https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/ar-tafsir-al-mukhtasar/'+n+'.json')]);
  const mokArr=mok.result||[];
  if(textArr.length!==count)throw new Error(n+' text '+textArr.length+'!='+count);
  if(mokArr.length!==count)throw new Error(n+' mok '+mokArr.length+'!='+count);
  const fb=new Map(tafArr.map(x=>[Number(x.ayah),String(x.text||'').trim()]));
  const ayahs=textArr.map((a,idx)=>{const i=Number(a.number);if(i!==idx+1)throw new Error(n+' order '+i);
    const mk=mokArr.find(x=>Number(x.aya)===i)||{};
    const taf=String(mk.translation||'').trim()||fb.get(i)||'';
    if(!taf)empty.push(n+':'+i);
    const text=String(a.text).trim();
    const w=text.split(/\s+/).filter(t=>t.replace(/[^\u0621-\u064A]/g,'').length>0)
      .map(t=>({t:t.replace(/\u0640/g,'').replace(/[\u06D6-\u06DC]/g,''),m:''}));
    return {i,g:Number(a.id),text,w,taf};});
  surahs.push({n,name,ayahs});total+=ayahs.length;
  console.log(n,name,ayahs.length,ayahs[0].g,ayahs[ayahs.length-1].g);
}
console.log('TOTAL',surahs.length,total,'emptyTafsir',empty.length,empty.slice(0,10));
writeFileSync('data/rest.json',JSON.stringify({basmala:existing.basmala,surahs}));
