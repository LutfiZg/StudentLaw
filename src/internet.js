const academicHost = 'baa.telkomuniversity.ac.id';
const deskHost = 'servicedesk.telkomuniversity.ac.id';
const studentHost = 'studentaffairs.telkomuniversity.ac.id';
const developmentHost = 'bpa.telkomuniversity.ac.id';
const informaticsHost = 'laak-fif.telkomuniversity.ac.id';
const techHost = 'it.telkomuniversity.ac.id';
const livePublishers = new Map([
  ['peraturan.bpk.go.id','JDIH BPK'],
  ['www.peraturan.go.id','Direktorat Jenderal Peraturan Perundang-undangan'],
  ['peraturan.go.id','Direktorat Jenderal Peraturan Perundang-undangan'],
  [academicHost,'Bagian Kerja Sama & Administrasi Akademik Telkom University'],
  [deskHost,'IT Service Desk Telkom University'],
  [studentHost,'Direktorat Kemahasiswaan Telkom University'],
  [developmentHost,'Bagian Pengembangan Akademik Telkom University'],
  [informaticsHost,'SEKAWAN Fakultas Informatika Telkom University'],
  [techHost,'Direktorat Pusat Teknologi Informasi Telkom University'],
  ['openlibrary.telkomuniversity.ac.id','Tel-U Open Library'],
  ['finance.telkomuniversity.ac.id','Direktorat Keuangan Telkom University'],
  ['orgs.telkomuniversity.ac.id','Portal Organisasi Kemahasiswaan Telkom University'],
  ['informatics.labs.telkomuniversity.ac.id','Informatics Lab FIF Telkom University'],
  ['fit.labs.telkomuniversity.ac.id','Laboratorium FIT Telkom University'],
  ['lac.telkomuniversity.ac.id','Language Center Telkom University'],
  ['dormitory.telkomuniversity.ac.id','Telkom University Students Dormitory'],
  ['btp.telkomuniversity.ac.id','Bandung Techno Park Telkom University'],
  ['telkomuniversity.ac.id','Telkom University']
]);
const liveTopics = [
  ['cuti', /\b(cuti|berhenti sementara)\b/i, [deskHost,academicHost]],
  ['registrasi', /\b(registrasi|daftar ulang|krs|sirama|nonaktif|mangkir)\b/i, [academicHost,deskHost]],
  ['beasiswa', /\b(beasiswa|scholarship|bantuan biaya|kip)\b/i, [studentHost,'telkomuniversity.ac.id']],
  ['konseling', /\b(konseling|psikolog|telkomedika|klinik|kesehatan)\b/i, [studentHost,'telkomuniversity.ac.id']],
  ['pelindungan data pribadi', /\b(foto|izin publikasi|privasi|data pribadi|uu pdp)\b/i, [techHost]],
  ['rokok', /\b(merokok|rokok|vape|vaping|ktr)\b/i, [informaticsHost,'telkomuniversity.ac.id']],
  ['parkir', /\b(parkir|kendaraan|stiker|helm|telutizen|tsc)\b/i, [deskHost]],
  ['kalender', /\b(kalender|jadwal|prs|perwalian)\b/i, [academicHost]],
  ['pedoman akademik', /\b(sks|ips|ipk|masa studi|pedoman|yudisium|skripsi|tugas akhir|cumlaude|fast track|plagiat)\b/i, [academicHost,developmentHost]],
  ['mbkm', /\b(mbkm|magang|simka|kampus merdeka|wrap|kerja praktik|rpl)\b/i, [developmentHost,studentHost]],
  ['wisuda', /\b(wisuda|ijazah|skpi|skl)\b/i, [academicHost]],
  ['pembayaran', /\b(bpp|tagihan|ukt|pembayaran|cicilan|up3|sdp2)\b/i, [academicHost,'finance.telkomuniversity.ac.id']],
  ['laboratorium', /\b(lab|laboratorium|praktikum|aslab|asprak)\b/i, ['informatics.labs.telkomuniversity.ac.id','fit.labs.telkomuniversity.ac.id','telkomuniversity.ac.id']],
  ['ukm', /\b(ukm|ormawa|organisasi|tak|poin tak)\b/i, ['orgs.telkomuniversity.ac.id','telkomuniversity.ac.id',studentHost]],
  ['asrama', /\b(asrama|dorm|dormitory)\b/i, ['dormitory.telkomuniversity.ac.id','telkomuniversity.ac.id']],
  ['eprt', /\b(eprt|toefl|ecct|bahasa inggris|lac)\b/i, ['lac.telkomuniversity.ac.id','telkomuniversity.ac.id']],
  ['ppkpt', /\b(ppkpt|ppks|bullying|perundungan|kekerasan|perpeloncoan)\b/i, ['telkomuniversity.ac.id',studentHost]],
  ['layanan', /\b(iGracias|akun|sso|mfa|celoe|surat mahasiswa|dispen|dispensasi|layanan akademik|perpustakaan|bebas pustaka|btp|cdc)\b/i, [deskHost,academicHost,'openlibrary.telkomuniversity.ac.id']]
];

export function safeWebUrl(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password || url.port || !livePublishers.has(url.hostname)) return null;
    if (/\/(?:wp-admin|wp-login\.php|xmlrpc\.php)(?:\/|$)/i.test(url.pathname)) return null;
    return url;
  } catch { return null; }
}

function articleWebUrl(raw) {
  const url = safeWebUrl(raw);
  if (!url || url.pathname === '/' || /\/(?:wp-json|feed|category|tag|author|page)(?:\/|$)/i.test(url.pathname)) return null;
  if (url.search && !(url.hostname === 'openlibrary.telkomuniversity.ac.id' && /^\?id=\d+$/.test(url.search))) return null;
  url.hash = '';
  return url;
}

function wordpressRecordUrl(raw,host) {
  const url = safeWebUrl(raw);
  if (!url || url.hostname!==host || url.search || !/^\/wp-json\/wp\/v2\/[a-z0-9_-]+\/\d+\/?$/i.test(url.pathname)) return null;
  url.searchParams.set('_fields','content,excerpt,link,date,title');
  return url;
}

function htmlText(raw) {
  const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',rsquo:'’',lsquo:'‘'};
  return String(raw ?? '').replace(/<[^>]*>/g,' ').replace(/&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi,(_,entity) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()] ?? ' ';
    const code = entity[1].toLowerCase() === 'x' ? Number.parseInt(entity.slice(2),16) : Number(entity.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
  }).replace(/\s+/g,' ').trim();
}

async function boundedFetch(url,signal,limit,accept,allowed = safeWebUrl) {
  let next = allowed(url);
  for (let step=0; next && step<2; step += 1) {
    const response = await fetch(next.href,{signal,redirect:'manual',headers:{
      Accept:accept,'User-Agent':'StudentLaw/3 (+https://studentlaw-kampus.earthyburl16.chatgpt.site)'
    }});
    if ([301,302,303,307,308].includes(response.status)) {
      const destination = response.headers.get('location');
      await response.body?.cancel().catch(() => {});
      if (!destination) return {state:'inaccessible'};
      next = allowed(new URL(destination,next).href);
      continue;
    }
    if (!response.ok || !response.body) return {state:'inaccessible'};
    const type = response.headers.get('content-type') ?? '';
    if (!type.includes(accept)) {
      await response.body.cancel().catch(() => {});
      return {state:'unreadable'};
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let size = 0;
    let body = '';
    while (size < limit) {
      const read = await reader.read();
      if (read.done) break;
      const bytes = read.value.subarray(0,limit-size);
      body += decoder.decode(bytes,{stream:true});
      size += bytes.length;
    }
    if (size >= limit) await reader.cancel().catch(() => {});
    return {state:'ok',body:body+decoder.decode(),url:next.href};
  }
  return {state:'inaccessible'};
}

const topicTerms = value => (String(value).toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? []);
const topicWords = new Set('apa apakah bagaimana mana dari akan harus untuk saya kamu ada yang mahasiswa boleh kampus ketika agar tahun bisa karena dengan informasi universitas telkom terbaru'.split(' '));
const liveTerms = (query,topic) => [...new Set([...topicTerms(topic),...topicTerms(query).filter(term=>!topicWords.has(term))])];
const titleScore = (value,terms) => terms.reduce((score,term) => score + (value.toLowerCase().includes(term) ? 1 : 0),0);

async function discoverHost(host,keyword,signal) {
  const url = new URL('/wp-json/wp/v2/search','https://' + host);
  url.searchParams.set('search',keyword);
  url.searchParams.set('per_page','7');
  url.searchParams.set('_fields','title,url,_links');
  try {
    const data = await boundedFetch(url.href,signal,64000,'application/json');
    if (data.state !== 'ok') return {host,state:data.state,rows:[]};
    const decoded = JSON.parse(data.body);
    if (!Array.isArray(decoded)) return {host,state:'unreadable',rows:[]};
    const rows = decoded.slice(0,7).flatMap(row => {
      const target = articleWebUrl(row?.url);
      const title = htmlText(row?.title).slice(0,175);
      const record = wordpressRecordUrl(row?._links?.self?.[0]?.href,host);
      return target && title ? [{url:target.href,title,record:record?.href || ''}] : [];
    });
    return {host,state:'ok',rows};
  } catch { return {host,state:'inaccessible',rows:[]}; }
}

function liveAttr(tag,name) {
  return new RegExp('(?:^|\\s)' + name + '\\s*=\\s*["\\x27]([^"\\x27]*)["\\x27]','i').exec(tag)?.[1] ?? '';
}

function onlinePublished(html) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!['article:published_time','datepublished'].includes((liveAttr(tag,'property') || liveAttr(tag,'itemprop')).toLowerCase())) continue;
    const stamp = liveAttr(tag,'content').slice(0,10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(stamp) && Number.isFinite(+new Date(stamp))) return stamp;
  }
  return '';
}

export function readableQuote(html,terms) {
  if (/<title[^>]*>\s*(?:just a moment|access denied|attention required|forbidden|checking your browser)/i.test(html)) return '';
  const clean = html.replace(/<(script|style|noscript|nav|footer|aside|form|header)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,' ');
  const blocks = [...clean.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)]
    .map(match => htmlText(match[2]))
    .filter(value => value.length >= 43 && !/cookie|hak cipta|javascript|privacy policy|captcha/i.test(value));
  const candidates = blocks.map(value => ({
    value,score:titleScore(value,terms) - (value.length > 1200 ? 1 : 0)
  })).filter(row => row.score>0).sort((a,b)=>b.score-a.score);
  const words = candidates[0]?.value.split(/\s+/) ?? [];
  if (words.length < 7) return '';
  if (words.length <= 22) return words.join(' ');
  const first = words.findIndex(word => terms.some(term => word.toLowerCase().includes(term)));
  const start = Math.min(Math.max(0,first-5),words.length-22);
  return words.slice(start,start+22).join(' ');
}

function makeDate(value) {
  const stamp = String(value ?? '').slice(0,10);
  return /^\d{4}-\d{2}-\d{2}$/.test(stamp) && Number.isFinite(+new Date(stamp)) ? stamp : '';
}

async function readOfficialPublication(candidate,terms,signal) {
  if (candidate.record) {
    try {
      const data = await boundedFetch(candidate.record,signal,310000,'application/json');
      if (data.state==='ok') {
        const record = JSON.parse(data.body);
        const canonical = articleWebUrl(record.link);
        if (canonical?.href.replace(/\/$/,'') === candidate.url.replace(/\/$/,'')) {
          const html = record.content?.rendered || record.excerpt?.rendered || '';
          const fragment = readableQuote(html,terms);
          if (fragment) return {state:'ok',url:canonical.href,fragment,published:makeDate(record.date)};
        }
      }
    } catch {}
  }
  const page = await boundedFetch(candidate.url,signal,380000,'text/html');
  if (page.state!=='ok') return page;
  const fragment = readableQuote(page.body,terms);
  return {url:page.url,state:fragment ? 'ok' : 'unreadable',fragment,published:onlinePublished(page.body)};
}

async function collectPage(candidate,terms,signal) {
  const target = articleWebUrl(candidate.url);
  if (!target) return null;
  let result;
  try { result = await readOfficialPublication(candidate,terms,signal); }
  catch { result = {state:'inaccessible'}; }
  const finalUrl = articleWebUrl(result.url ?? candidate.url);
  if (!finalUrl) return null;
  const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(finalUrl.href));
  const suffix = Array.from(new Uint8Array(digest).slice(0,10),byte=>byte.toString(16).padStart(2,'0')).join('');
  const date = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return {
    id:'internet-' + suffix,url:finalUrl.href,title:candidate.title,publisher:livePublishers.get(finalUrl.hostname),
    origin:'internet',scope:finalUrl.hostname===informaticsHost?'Fakultas Informatika':'',
    accessedAt:new Date().toISOString(),checked:result.state==='ok'?date:'',
    published:result.published || '',effective:'',period:'',
    state:result.state,alreadyCurated:Boolean(candidate.alreadyCurated),knownSourceId:candidate.knownSourceId || '',
    sourceType:'Publikasi web resmi',authority:'internet',
    evidence:result.fragment?[{id:'kutipan-web-' + suffix,text:result.fragment,kind:'Kutipan web',location:'Isi publikasi · cuplikan yang ditemukan'}]:[]
  };
}

async function searchCampusInternet(query,databaseSources,signal) {
  const scope = liveTopics.find(([,pattern]) => pattern.test(query));
  if (!scope) return {state:'out_of_scope',hosts:[],items:[]};
  const [keyword,,hosts] = scope;
  const requestSignal = signal;
  const terms = liveTerms(query,keyword);
  const found = await Promise.all(hosts.map(host=>discoverHost(host,keyword,requestSignal)));
  const known = new Map();
  for (const item of databaseSources) {
    for (const raw of [item.guideUrl,item.url]) {
      const target = articleWebUrl(raw);
      if (!target) continue;
      const key = target.href.replace(/\/$/,'');
      if (!known.has(key)) known.set(key,item);
    }
  }
  const list = new Map();
  for (const host of found) {
    for (const row of host.rows) {
      const score = titleScore(row.title,terms);
      if (score < 1 || !topicTerms(keyword).some(term=>row.title.toLowerCase().includes(term)) || /\b(?:pegawai|libur|cuti bersama)\b/i.test(row.title) && !/\bmahasiswa\b/i.test(row.title)) continue;
      list.set(row.url.replace(/\/$/,''),{...row,score,alreadyCurated:known.has(row.url.replace(/\/$/,'')),knownSourceId:known.get(row.url.replace(/\/$/,''))?.id});
    }
  }
  const policy = [...known.entries()].slice(0,2);
  for (const [key,item] of policy) {
    if (!list.has(key)) list.set(key,{url:key,title:item.title,score:titleScore(item.title,terms),alreadyCurated:true,knownSourceId:item.id});
  }
  const priority = [...list.values()].sort((a,b)=>b.score-a.score);
  const selected = [...priority.filter(x=>!x.alreadyCurated).slice(0,2),...priority.filter(x=>x.alreadyCurated).slice(0,2)];
  const items = (await Promise.all(selected.map(row=>collectPage(row,terms,requestSignal)))).filter(Boolean);
  return {state:items.some(item=>item.state==='ok') ? 'ok' : items.length || found.some(host=>host.state!=='ok') ? 'partial' : 'empty',
    hosts:found.map(({host,state})=>({host,state})),items,keyword};
}

function legalPageUrl(raw) {
  const url = safeWebUrl(raw);
  if (!url || url.search || url.hash) return null;
  if (url.hostname === 'peraturan.bpk.go.id' && /^\/(?:home\/)?details\/(?:%20)?\d+(?:\/[\w-]+)?\/?$/i.test(url.pathname)) return url;
  if (['peraturan.go.id','www.peraturan.go.id'].includes(url.hostname) && /^\/id\/(?:uu|pp|perpres|permenkum|permendag|permendikbudristek|permenaker)-no-\d+-tahun-\d{4}\/?$/i.test(url.pathname)) return url;
  return null;
}

async function collectLegalPage(item,signal) {
  const version = /^(UU|PP|Permenkum|Permendag|Permendikbudristek|Permenaker) (\d+)\/(\d{4})$/i.exec(item.version);
  const canonical = legalPageUrl(item.url);
  if (!version || !canonical) return null;
  const [,kind,number,year] = version;
  const identity = new RegExp('\\b(?:nomor|no\\.?)\\s*' + number + '\\s+tahun\\s+' + year + '\\b','i');
  const alternatives = [canonical,new URL('/id/' + kind.toLowerCase() + '-no-' + number + '-tahun-' + year,'https://www.peraturan.go.id')];
  for (const target of new Map(alternatives.map(url=>[url.href,url])).values()) {
    try {
      const page = await boundedFetch(target.href,signal,200000,'text/html',legalPageUrl);
      if (page.state!=='ok') continue;
      const title = htmlText(page.body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
      const headings = [...page.body.matchAll(/<h[123]\b[^>]*>([\s\S]*?)<\/h[123]>/gi)].map(match=>htmlText(match[1]));
      const heads = [title,...headings];
      if (!heads.some(value=>identity.test(value))) continue;
      const date = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
      return {id:'internet-check-' + item.id,knownSourceId:item.id,url:page.url,title:item.title,publisher:livePublishers.get(new URL(page.url).hostname),
        origin:'internet',scope:item.scope,domain:'law',checked:date,published:'',effective:'',period:'',state:'ok',alreadyCurated:true,
        sourceType:'Metadata peraturan pada situs resmi',authority:'internet',evidence:[]};
    } catch {}
  }
  return {id:'internet-check-' + item.id,knownSourceId:item.id,url:canonical.href,title:item.title,publisher:livePublishers.get(canonical.hostname),
    origin:'internet',scope:item.scope,domain:'law',checked:'',published:'',effective:'',period:'',state:'inaccessible',alreadyCurated:true,
    sourceType:'Metadata peraturan pada situs resmi',authority:'internet',evidence:[]};
}

async function checkOfficialLaw(items,signal) {
  const selected = [...new Map(items.filter(item=>!item.historical && legalPageUrl(item.url)).map(item=>[item.id,item])).values()].slice(0,3);
  const itemsChecked = (await Promise.all(selected.map(item=>collectLegalPage(item,signal)))).filter(Boolean);
  const hosts = [...new Set(itemsChecked.map(item=>new URL(item.url).hostname))].map(host=>({host,state:itemsChecked.some(item=>item.state==='ok'&&new URL(item.url).hostname===host)?'ok':'partial'}));
  return {hosts,items:itemsChecked};
}

export async function searchOfficialInternet(query,databaseSources,signal,domain = 'campus',legalMatches = []) {
  const progress = AbortSignal.any([AbortSignal.timeout(9500),signal ?? new AbortController().signal]);
  const campusSources = databaseSources.filter(item=>item.domain!=='law');
  const lawSources = [...databaseSources.filter(item=>item.domain==='law'),...legalMatches];
  const [campus,law] = await Promise.all([
    domain==='law' ? null : searchCampusInternet(query,campusSources,progress),
    domain==='campus' || !lawSources.length ? null : checkOfficialLaw(lawSources,progress)
  ]);
  if (!law?.items.length) return campus ?? {state:'out_of_scope',hosts:[],items:[]};
  const items = [...(campus?.items ?? []),...law.items];
  const hosts = [...(campus?.hosts ?? []),...law.hosts];
  return {state:items.some(item=>item.state==='ok')?'ok':'partial',hosts,items,keyword:campus?.keyword || 'Metadata peraturan'};
}
