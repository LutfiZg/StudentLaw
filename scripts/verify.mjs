import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {findSources,official,selectEvidence,mergeCatalogue,services,unsupportedClaimReason} from '../public/catalogue.js';
import {claimDomain,sourcesForDomain} from '../public/law.js';
import {createHandler} from '../src/worker.js';
import {safeWebUrl,readableQuote,searchOfficialInternet} from '../src/internet.js';
import {validateClaim,composeClaim} from '../src/claim-result.js';
import {sqliteBinding} from './sqlite.mjs';
import {postgresBinding} from '../src/postgres-db.js';
import {accessDestination,guestPath,signInPath} from '../public/entrance.js';
import {comparisonBasis,semesterMatch} from '../public/comparison.js';

const db = new DatabaseSync(':memory:');
for (const migration of ['0000_studentlaw','0001_ai_usage','0002_knowledge_sources','0003_cms_roles']) db.exec(await readFile(`drizzle/${migration}.sql`,'utf8'));
const base = 'https://studentlaw.test';
const unconfiguredEnv = {DB:sqliteBinding(db),CMS_OWNER_EMAIL:'owner@gmail.com'};
const env = {
  ...unconfiguredEnv,
  GOOGLE_CLIENT_ID:'studentlaw-test.apps.googleusercontent.com',
  GOOGLE_CLIENT_SECRET:'fixture-client-secret',
  GOOGLE_SESSION_SECRET:'fixture-session-secret-32-characters',
  GOOGLE_REDIRECT_URI:base + '/auth/google/callback'
};
const handler = createHandler(async path => path === '/index.html' ? {body:'StudentLaw',type:'text/html'} : null);
const b64url = bytes => Buffer.from(bytes).toString('base64url');
async function googleCookieFor(user, secret = env.GOOGLE_SESSION_SECRET) {
  const email = user === 'owner' ? 'owner@gmail.com' : user + '@gmail.com';
  const payload = b64url(JSON.stringify({id:'google:' + user,sub:user,email,name:'',authoritative:true,aud:env.GOOGLE_CLIENT_ID,exp:Math.floor(Date.now()/1000)+3600}));
  const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const sig = await crypto.subtle.sign('HMAC',key,new TextEncoder().encode('session.' + payload));
  return '__Host-studentlaw-google=' + payload + '.' + b64url(new Uint8Array(sig));
}
async function req(path,value,user='',origin=base,override=env) {
  const headers = {origin};
  if (value !== undefined) headers['Content-Type'] = 'application/json';
  if (user) headers.cookie = await googleCookieFor(user, override.GOOGLE_SESSION_SECRET || env.GOOGLE_SESSION_SECRET);
  return handler.fetch(new Request(base + path,{
    method:value === undefined ? 'GET' : 'POST', headers, body:value === undefined ? undefined : JSON.stringify(value)
  }),override);
}
const catalog = async (user) => (await req('/api/catalogue',undefined,user)).json();
assert.equal(findSources(official,'Bolehkah cuti semester pertama?')[0].id,'pedoman-cuti-2026');
assert.equal(findSources(official,'Berapa harga bitcoin hari ini?').length,0);
assert.equal(selectEvidence(official,'Berapa harga bitcoin hari ini?').length,0);
assert.ok(selectEvidence(official,'Berapa SKS semester awal?').some(row => row.id === 'sks-awal'));
assert.equal(findSources(official,'xyzproyek').length,0);
for (const name of ['UU 27/2022','UU Nomor 27 Tahun 2022','Undang-Undang No. 27 Tahun 2022']) {
  assert.deepEqual(findSources(official,name).map(item=>item.id),['uu-pdp']);
}
assert.deepEqual(findSources(official,'Peraturan Pemerintah Nomor 80 Tahun 2019').map(item=>item.id),['hukum-pmse']);
assert.deepEqual(findSources(official,'UU 999/2022'),[]);
assert.deepEqual(findSources(official,'Bandingkan UU 27/2022 dan UU 1/2024').map(item=>item.id).sort(),['hukum-ite','uu-pdp']);
assert.equal(selectEvidence(official,'Apakah PKWT boleh masa percobaan pada Pasal 86 UU 27/2026?')[0].id,'hukum-kerja-2026-percobaan');
assert.ok(selectEvidence(official,'Boleh mengajukan cuti akademik saat semester pertama?').some(row=>row.sourceId==='pedoman-cuti-2026'));

const cases = [
  ['Apakah barang rusak dari marketplace bisa diretur?','hukum-pmse-retur'],
  ['Apakah kontrak PKWT boleh mensyaratkan masa percobaan?','hukum-kerja-2026-percobaan'],
  ['Kapan perusahaan harus memberitahukan kebocoran data pribadi?','uu-pdp-bocor'],
  ['Apa saja syarat sah perjanjian menurut KUH Perdata?','hukum-kontrak-syarat'],
  ['Apakah polisi harus membolehkan pendampingan advokat saat diperiksa?','hukum-kuhap-hak'],
  ['Apakah helm SNI wajib untuk penumpang?','hukum-lalin-helm']
];
const practicalQueries = [
  ['KSM belum berlaku padahal BPP lunas','ksm-belum-berlaku'],
  ['Cara pengajuan penundaan pembayaran BPP','penundaan-bpp-panduan'],
  ['Bagaimana mengajukan ujian susulan UTS karena sakit?','ujian-susulan-bpa'],
  ['Apakah KIP Kuliah bisa didaftarkan sebagai mahasiswa aktif yang sudah kuliah?','kip-kuliah-faq-pendaftar'],
  ['Magang MBKM eksternal, apakah perlu persetujuan Kaprodi untuk konversi SKS?','mbkm-ekivalensi-bpa'],
  ['Berapa durasi WRAP Internship dan konversi SKS?','wrap-internship-bpa'],
  ['Bagaimana meminta salinan atau hapus data pribadi akun di situs Telkom University?','privasi-hak-akun-web-telu'],
  ['Bagaimana cara lapor pengaduan konsumen marketplace ke SIMPKTN?','pengaduan-marketplace-simpktn'],
  ['Apakah BPSK menyelesaikan sengketa konsumen melalui mediasi?','permendag-bpsk-2020'],
  ['Akomodasi yang layak bagi mahasiswa penyandang disabilitas','aturan-akomodasi-disabilitas-2023']
];
for (const [query,id] of practicalQueries) {
  const pool = sourcesForDomain(official,claimDomain('auto',query));
  const source = findSources(pool,query)[0];
  assert.equal(source?.id,id,query);
  assert.equal(selectEvidence(pool,query)[0]?.sourceId,id,query);
  assert.equal(source.checked,'2026-12-03');
  assert.equal(new URL(source.url).protocol,'https:');
  assert.ok(source.gap);
  assert.ok(source.serviceIds.length && source.serviceIds.every(serviceId=>services.some(service=>service.id===serviceId)));
}
const smokingQuestion = 'apakah boleh merokok di dalam kampus';
for (const query of [smokingQuestion,'boleh vape di area Telkom University?']) {
  const scope = claimDomain('auto',query);
  assert.equal(scope,'campus');
  const pool = sourcesForDomain(official,scope);
  assert.equal(findSources(pool,query)[0]?.id,'kode-etik-2026');
  const evidence = selectEvidence(pool,query)[0];
  assert.equal(evidence?.id,'etik-rokok-kampus');
  assert.match(evidence.location,/Pasal 19 ayat \(5\) huruf a/);
  assert.equal(evidence.kind,'Kutipan sumber');
  assert.equal(evidence.url,'https://laak-fif.telkomuniversity.ac.id/layanan/kode-etik');
}
assert.equal(selectEvidence(official,'PP 28/2024 kawasan tanpa rokok tempat belajar')[0]?.id,'hukum-kesehatan-pp-ktr');
assert.equal(findSources(official,'Permendag 72/2020')[0]?.id,'permendag-bpsk-2020');
assert.equal(findSources(official,'Permendikbudristek 48/2023')[0]?.id,'aturan-akomodasi-disabilitas-2023');

const law = sourcesForDomain(official,'law');
const evidenceIds = official.flatMap(source=>source.evidence?.map(row=>row.id) ?? []);
assert.ok(law.length >= 50);
assert.ok(law.filter(row=>row.indexed).length >= 25);
assert.equal(new Set(evidenceIds).size,evidenceIds.length);
for (const [query,expected] of cases) {
  const domain = claimDomain('auto',query);
  const results = selectEvidence(sourcesForDomain(official,domain),query);
  assert.equal(domain,'law');
  assert.equal(results[0].id,expected);
  assert.ok(results.every(row=>law.some(source=>source.id===row.sourceId && !source.historical)));
}
assert.equal(claimDomain('auto','Bolehkah cuti semester pertama?'),'campus');
assert.equal(claimDomain('campus',cases[0][0]),'campus');
assert.equal(selectEvidence(law,'Berapa harga bitcoin hari ini?').length,0);

assert.equal(official.length,new Set(official.map(row => row.id)).size);
assert.ok(official.every(row=>(row.serviceIds ?? []).every(id=>services.some(item=>item.id===id))));
assert.ok(official.every(row => new URL(row.url).protocol === 'https:'));
assert.equal((await req('/simulasi/sim-b')).headers.get('location'),base + '/informasi/pedoman-cuti-2026');
assert.equal((await req('/telusur-claim')).status,200);
for (const route of ['/','/portal','/masuk','/masuk/lanjut','/kredit-foto']) assert.equal((await req(route)).status,200);
assert.equal((await req('/missing-file.js')).status,404);
assert.equal((await req('/api/cms')).status,403);
const spoofed = await handler.fetch(new Request(base + '/api/cms',{headers:{'oai-authenticated-user-id':'owner','oai-authenticated-user-email':'owner@gmail.com'}}),unconfiguredEnv);
assert.equal(spoofed.status,403);
assert.equal((await catalog('owner')).role,'owner');
assert.deepEqual((await catalog()).identity,{signedIn:false,name:''});
assert.deepEqual((await catalog('student')).identity,{signedIn:true,name:''});
assert.equal((await catalog('student')).role,null);
assert.equal((await req('/api/cms',{action:'setup'},'visitor')).status,403);
const setRole = (email,role,actor='owner',origin=base) => req('/api/cms/roles',{action:'grant',email,role},actor,origin);
assert.equal((await req('/api/cms/roles')).status,403);
assert.equal((await setRole('editor@gmail.com','editor','student')).status,403);
assert.equal((await setRole('editor@gmail.com','editor','owner','https://elsewhere.test')).status,403);
assert.equal((await setRole('editor@gmail.com','owner')).status,400);
assert.equal((await setRole('owner@gmail.com','editor')).status,400);
assert.equal((await setRole(' EDITOR@gmail.com ','editor')).status,200);
assert.equal((await setRole('reviewer@gmail.com','reviewer')).status,200);
assert.equal((await catalog('editor')).role,'editor');
assert.equal((await catalog('reviewer')).role,'reviewer');
assert.equal((await (await req('/api/cms/roles',undefined,'owner')).json()).rows.length,2);
assert.equal((await req('/api/cms/roles',undefined,'reviewer')).status,403);
assert.equal(accessDestination('tamu','kelola',{signedIn:false},null),'/portal');
assert.equal(guestPath('kelola'),'/masuk/lanjut?peran=tamu&tujuan=portal');
assert.equal(accessDestination('mahasiswa',null,{signedIn:true},null),'/portal');
assert.equal(accessDestination('editor',null,{signedIn:true},'editor'),'/kelola');
assert.equal(accessDestination('peninjau',null,{signedIn:true},'editor'),'');
assert.equal(accessDestination('administrator',null,{signedIn:true},'reviewer'),'');
assert.equal(accessDestination('peninjau',null,{signedIn:true},'reviewer'),'/kelola');
assert.equal(accessDestination('administrator',null,{signedIn:true},'owner'),'/kelola');
assert.equal(signInPath('editor'),'/auth/google?peran=editor');
const data = {title:'Dokumen uji',publisher:'Kampus',scope:'Fakultas Informatika',url:'https://example.test/info',category:'Panduan',rights:'Tautan',description:'Informasi uji.',checked:'2026-11-30'};
assert.equal((await req('/api/cms',{action:'save',data:{...data,url:'javascript:alert(1)'}},'editor')).status,400);
const saved = await req('/api/cms',{action:'save',data},'editor');
assert.equal(saved.status,200);
const {id} = await saved.json();
const change = (action,user,revision=1,extra={}) => req('/api/cms',{action,id,revision,...extra},user);
assert.equal((await catalog()).items.length,official.length);
assert.equal((await catalog()).origin,'database');
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM knowledge_sources').get().count,official.length);
assert.equal((await change('publish','editor')).status,403);
assert.equal((await change('publish','reviewer')).status,409);
assert.equal((await change('submit','editor')).status,200);
assert.equal((await change('return','reviewer')).status,200);
assert.equal((await change('submit','editor')).status,200);
assert.equal((await change('publish','reviewer')).status,200);
assert.equal((await catalog()).items.find(row=>row.id===id).title,'Dokumen uji');
assert.equal((await change('revise','editor')).status,200);
assert.equal((await change('save','editor',2,{data:{...data,title:'Dokumen revisi'}})).status,200);
assert.equal((await change('submit','editor',2)).status,200);
assert.equal((await change('publish','reviewer',2)).status,200);
assert.equal((await catalog()).items.find(row=>row.id===id).title,'Dokumen revisi');
assert.equal(db.prepare("SELECT state FROM editorial_versions WHERE revision=1").get().state,'archived');
assert.equal((await req('/api/analyze',{query:'cuti',consent:true})).status,503);

assert.equal((await req('/api/cms',{action:'import',id:'pedoman-cuti-2026'},'reviewer')).status,403);
assert.equal((await req('/api/cms',{action:'import',id:'pedoman-cuti-2026'},'editor')).status,200);
assert.equal((await req('/api/cms',{action:'import',id:'pedoman-cuti-2026'},'editor')).status,409);
assert.equal((await req('/api/cms',{action:'submit',id:'pedoman-cuti-2026',revision:1},'editor')).status,200);
assert.equal((await req('/api/cms',{action:'publish',id:'pedoman-cuti-2026',revision:1},'reviewer')).status,200);
const merged = mergeCatalogue(official,(await catalog()).items);
assert.equal(merged.filter(item => item.id === 'pedoman-cuti-2026').length,1);
assert.ok(merged.find(item => item.id === 'pedoman-cuti-2026').evidence.length > 0);
assert.equal((await req('/api/cms/roles',{action:'remove',email:'editor@gmail.com'},'owner')).status,200);
assert.equal((await catalog('editor')).role,null);
assert.equal((await req('/api/cms',undefined,'editor')).status,403);

const ai = {...env,AI_ENABLED:'true',AI_API_KEY:'test',AI_MODEL:'test',AI_API_URL:'https://model.invalid/chat/completions'};
assert.equal((await (await req('/api/catalogue',undefined,'',base,unconfiguredEnv)).json()).aiState,'unconfigured');
assert.equal((await (await req('/api/catalogue',undefined,'',base,ai)).json()).aiState,'auth_required');
assert.equal((await (await req('/api/catalogue',undefined,'analyst',base,ai)).json()).aiState,'ready');
const realFetch = globalThis.fetch;
const payload = {query:'Apakah boleh cuti semester pertama?',scope:'Fakultas Informatika',period:'2026/2027',sourceIds:['cuti-akademik'],consent:true};
const run = (input, user = 'analyst') => req('/api/analyze',input,user,base,ai);
assert.equal((await run(payload,'')).status,401);
assert.equal((await run({...payload,consent:false})).status,400);
assert.equal((await run({...payload,query:'NIM: 123456789'})).status,400);
let calls = 0;
let expectedOrigin = 'database';
try {
  globalThis.fetch = async (url,options) => {
    calls++;
    assert.equal(url,ai.AI_API_URL);
    assert.equal(options.redirect,'manual');
    const body = JSON.parse(options.body);
    const received = JSON.parse(body.messages[1].content);
    assert.deepEqual(Object.keys(received),['query','scope','study','period','evidence']);
    assert.ok(received.evidence.some(row=>row.origin===expectedOrigin));
    const ref = received.evidence.find(row => row.id === 'cuti-jenjang');
    assert.ok(ref);
    return Response.json({choices:[{message:{content:JSON.stringify({status:'answered',summary:{text:'Lihat ketentuan cuti.',evidence_ids:[ref.id]},
      claims:[{statement:'Rujukan Pedoman 2026.',evidence_ids:[calls === 1 ? 'bukti-asing' : ref.id]}],
      requirements:[{text:'Selesaikan perkuliahan tingkat awal.',evidence_ids:[ref.id]}],
      missing_information:['Cek periode berlaku.'],confirmation_question:'Apa dokumen yang perlu disiapkan?'})}}]});
  };
  const unsupported = await run({...payload,query:'Berapa harga bitcoin hari ini?'});
  assert.equal(unsupported.status,422);
  assert.match((await unsupported.json()).message,/di luar cakupan/);
  assert.equal((await run({...payload,query:'Apa PIN ATM dan alamat rumah ketua BEM Tel-U?'})).status,422);
  assert.equal(calls,0);
  const malformed = await (await run(payload)).json();
  assert.ok(malformed.result.retrieval.warning.includes('belum dapat dicocokkan'));
  assert.ok(malformed.result.evidence.every(row=>row.id!=='bukti-asing' && row.origin==='database'));
  const analysis = await run({...payload,draft:'Draf pribadi',reason:'Alasan pribadi'});
  assert.equal(analysis.status,200);
  const result = (await analysis.json()).result;
  assert.equal(result.evidence[0].id,'cuti-jenjang');
  assert.equal(result.schemaVersion,'2.2');
  assert.equal(result.retrieval.database.origin,'database');
  assert.equal(result.requirements[0].evidenceIds[0],'cuti-jenjang');
  assert.equal(result.kt3.question,'Apa dokumen yang perlu disiapkan?');
  assert.ok(result.kt3.recipientIds.every(id=>services.some(item=>item.id===id && item.domain!=='law')));
  assert.ok(result.evidence[0].location.includes('Pasal 56'));
  for (let i=0;i<10;i++) assert.equal((await run(payload)).status,200);
  assert.equal((await run(payload)).status,429);
  assert.equal(calls,12);
  assert.equal(db.prepare('SELECT attempts FROM ai_usage').get().attempts,12);
  const guestEnv = {...ai,AI_GUEST_ENABLED:'true',AI_QUOTA_SECRET:'local-test-only'};
  const guestCatalogue = await req('/api/catalogue',undefined,'',base,guestEnv);
  assert.equal((await guestCatalogue.json()).ai,true);
  assert.equal((await req('/api/analyze',payload,'','https://elsewhere.test',guestEnv)).status,403);
  for (let i=0;i<5;i++) assert.equal((await req('/api/analyze',payload,'',base,guestEnv)).status,200);
  assert.equal((await req('/api/analyze',payload,'',base,guestEnv)).status,429);
  assert.equal(db.prepare("SELECT attempts FROM ai_usage WHERE actor LIKE 'guest-%'").get().attempts,5);
  const edgeGuestEnv = {...guestEnv,DB:null};
  expectedOrigin = 'bundle';
  assert.equal((await (await req('/api/catalogue',undefined,'',base,edgeGuestEnv)).json()).ai,true);
  const edgeFirst = await req('/api/analyze',payload,'',base,edgeGuestEnv);
  assert.equal(edgeFirst.status,200);
  assert.equal((await edgeFirst.json()).result.origin,'ai');
  for (let i=0;i<4;i++) assert.equal((await req('/api/analyze',payload,'',base,edgeGuestEnv)).status,200);
  assert.equal((await req('/api/analyze',payload,'',base,edgeGuestEnv)).status,429);
} finally {globalThis.fetch = realFetch;}
try {
  globalThis.fetch = async (url,options) => {
    assert.equal(url,ai.AI_API_URL);
    const input = JSON.parse(JSON.parse(options.body).messages[1].content);
    assert.equal(input.evidence[0].id,'etik-rokok-kampus');
    assert.match(input.evidence[0].location,/Pasal 19/);
    return Response.json({choices:[{message:{content:JSON.stringify({
      status:'answered',summary:{text:'Mahasiswa tidak boleh merokok atau memakai rokok elektrik di area kampus Telkom University.',evidence_ids:['etik-rokok-kampus']},
      claims:[{statement:'Larangan berlaku di seluruh area kampus.',evidence_ids:['etik-rokok-kampus']}],requirements:[],missing_information:[],confirmation_question:''
    })}}]});
  };
  const response = await run({query:smokingQuestion,domain:'auto',consent:true,internet:false},'campus-rule-smoke');
  assert.equal(response.status,200);
  const result = (await response.json()).result;
  assert.equal(result.origin,'ai');
  assert.equal(result.summary.evidenceIds[0],'etik-rokok-kampus');
} finally {globalThis.fetch = realFetch;}
const publicHost = 'https://baa.telkomuniversity.ac.id';
const realPost = publicHost + '/petunjuk-teknis-registrasi';
assert.equal(safeWebUrl('https://baa.telkomuniversity.ac.id.evil.test/'),null);
assert.equal(safeWebUrl('https://baa.telkomuniversity.ac.id:444/wp-json/'),null);
assert.equal(safeWebUrl('http://baa.telkomuniversity.ac.id/'),null);
assert.equal(readableQuote('<title>Access Denied</title><p>Bukti utama tentang registrasi dan rencana studi yang sedang dicari.</p>',['registrasi']),'');
const content = '<p>Registrasi mata kuliah untuk mahasiswa yang mendekati batas masa studi memerlukan pemeriksaan daftar mata kuliah dan persetujuan dosen wali sesuai panduan unit akademik.</p>';
assert.ok(readableQuote(content,['registrasi']).split(' ').length <= 22);
try {
  const observed = [];
  globalThis.fetch = async url => {
    const request = new URL(url);
    observed.push(request);
    assert.ok(['baa.telkomuniversity.ac.id','servicedesk.telkomuniversity.ac.id'].includes(request.hostname));
    if (request.pathname.endsWith('/search')) return Response.json(request.hostname.startsWith('baa.') ? [{
      url:realPost,title:'Petunjuk teknis registrasi mata kuliah',_links:{self:[{href:publicHost + '/wp-json/wp/v2/pages/123'}]}
    },{title:'Hasil palsu',url:'https://evil.test/panduan'}] : []);
    if (request.pathname.endsWith('/pages/123')) return Response.json({link:realPost,date:'2026-02-11T12:00:00',content:{rendered:content}});
    return new Response('Access denied',{status:403});
  };
  const result = await searchOfficialInternet('Apa petunjuk registrasi mata kuliah mahasiswa? Nama pribadi tidak dipakai',[]);
  assert.ok(observed.filter(row=>row.pathname.endsWith('/search')).every(row=>row.searchParams.get('search') === 'registrasi'));
  assert.equal(result.state,'ok');
  assert.equal(result.items[0].published,'2026-02-11');
  assert.equal(result.items[0].effective,'');
  assert.equal(result.items[0].origin,'internet');
  assert.equal(result.items[0].alreadyCurated,false);
  assert.ok(result.items[0].evidence.length,1);
  const proof = result.items[0].evidence[0];
  const webOnly = validateClaim({status:'answered',summary:{text:'Lihat petunjuk registrasi.',evidence_ids:[proof.id]},
    claims:[{statement:'Panduan menyebut registrasi.',evidence_ids:[proof.id]}],requirements:[],missing_information:[]},
    [{...proof,origin:'internet'}]);
  assert.equal(webOnly.status,'conditional');
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM knowledge_sources WHERE source_id LIKE 'internet-%'").get().count,0);
} finally {globalThis.fetch = realFetch;}
console.log('Lulus: basis data, akses CMS, publikasi versi, privasi, kuota, situs resmi, dan kontrak KT1–KT3.');

const returns = law.find(item=>item.id==='hukum-pmse');
const legalRequest = {...payload,query:cases[0][0],scope:'Indonesia',period:'',sourceIds:['cuti-akademik'],domain:'law',internet:true};
try {
  const fetched = [];
  globalThis.fetch = async (url,options) => {
    fetched.push(url);
    if (url===ai.AI_API_URL) {
      const parsed = JSON.parse(JSON.parse(options.body).messages[1].content);
      const chosen = parsed.evidence[0];
      assert.equal(chosen.id,'hukum-pmse-retur');
      assert.ok(parsed.evidence.every(row=>row.origin==='database' && row.scope==='Indonesia'));
      return Response.json({choices:[{message:{content:JSON.stringify({status:'conditional',
        summary:{text:'Periksa kondisi retur.',evidence_ids:[chosen.id]},
        claims:[{statement:'Periksa ketentuan penukaran dalam Pasal 69.',evidence_ids:[chosen.id]}],
        requirements:[],missing_information:['Periksa tanggal penerimaan.'],confirmation_question:'Apakah barang masih dalam tenggat penukaran?'
      })}}]});
    }
    assert.ok(['peraturan.bpk.go.id','www.peraturan.go.id'].includes(new URL(url).hostname));
    if (url===returns.url) return new Response('<title>PP No. 80 Tahun 2019 Perdagangan Melalui Sistem Elektronik</title>',{headers:{'Content-Type':'text/html'}});
    return new Response('<h1>Publikasi yang berbeda</h1>',{headers:{'Content-Type':'text/html'}});
  };
  const result = (await (await run(legalRequest,'legal-analyst')).json()).result;
  assert.equal(result.origin,'ai');
  assert.equal(result.retrieval.internet.state,'ok');
  assert.ok(result.retrieval.internet.items.some(item=>item.knownSourceId===returns.id && item.state==='ok'));
  assert.ok(result.retrieval.internet.items.every(item=>!item.evidence.length));
  assert.ok(result.kt2.sourceIds.includes('hukum-konsumen'));
  assert.ok(!result.kt2.sourceIds.includes('cuti-akademik'));
  assert.ok(result.kt3.recipientIds.includes('konsumen'));
  assert.ok(!fetched.some(url=>url.includes('marketplace')));
  globalThis.fetch = async () => Response.json({error:'temporarily unavailable'},{status:503});
  const recovered = (await (await run({...legalRequest,internet:false},'legal-analyst')).json()).result;
  assert.equal(recovered.origin,'retrieval');
  assert.deepEqual(recovered.summary.evidenceIds,['hukum-pmse-retur']);
  assert.equal(recovered.summary.text,returns.evidence[0].text);
  assert.equal(recovered.claims.length,0);
  assert.ok(recovered.kt3.question.includes('Pasal 69'));
} finally {globalThis.fetch = realFetch;}
console.log('Lulus: cakupan hukum nasional, bukti pasal, pemeriksaan JDIH, dan alur KT1–KT3.');

const googleEnv = env;
const requestGoogle = (path, cookie = '', body = undefined, origin = base) => handler.fetch(new Request(base + path,{
  method:body===undefined?'GET':'POST',
  headers:{cookie,origin,...(body===undefined ? {} : {'Content-Type':'application/json'})},
  body:body===undefined?undefined:JSON.stringify(body)
}),googleEnv);
const googleCatalog = async cookie => (await requestGoogle('/api/catalogue',cookie)).json();

const unconfiguredCatalog = await (await req('/api/catalogue',undefined,'',base,unconfiguredEnv)).json();
assert.equal(unconfiguredCatalog.authProvider,'google');
assert.equal(unconfiguredCatalog.authReady,false);
assert.equal((await req('/auth/google?peran=editor',undefined,'',base,unconfiguredEnv)).headers.get('location'),'/masuk?peran=editor&status=google-belum-aktif');
assert.equal((await googleCatalog('')).authProvider,'google');
assert.equal((await googleCatalog('')).authReady,true);
assert.equal((await req('/api/cms',undefined,'owner',base,unconfiguredEnv)).status,403);
assert.equal(accessDestination('editor',null,{signedIn:true},'owner'),'');
assert.equal(signInPath('peninjau'),'/auth/google?peran=peninjau');
const localGoogleEnv = {...googleEnv,GOOGLE_REDIRECT_URI:'http://localhost:3000/auth/google/callback'};
const localLogin = await handler.fetch(new Request('http://localhost:3000/auth/google?peran=mahasiswa'),localGoogleEnv);
assert.equal(localLogin.status,303);
assert.equal(new URL(localLogin.headers.get('location')).origin,'https://accounts.google.com');
const evilHttpEnv = {...googleEnv,GOOGLE_REDIRECT_URI:'http://evil.example/auth/google/callback'};
assert.equal((await handler.fetch(new Request('http://evil.example/auth/google?peran=mahasiswa'),evilHttpEnv)).headers.get('location'),'/masuk?peran=mahasiswa&status=google-belum-aktif');

const fixtureKeys = await crypto.subtle.generateKey(
  {name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},
  true,['sign','verify']
);
const fixtureKid = 'studentlaw-google-fixture';
const fixtureJwk = {...await crypto.subtle.exportKey('jwk',fixtureKeys.publicKey),kid:fixtureKid,use:'sig',alg:'RS256'};
const fixtureEncoding = value => Buffer.from(JSON.stringify(value)).toString('base64url');
async function mockGoogleSignIn(email,role,sub,changes = {},differentState = false) {
  const begin = await requestGoogle('/auth/google?peran=' + role);
  assert.equal(begin.status,303);
  const redirect = new URL(begin.headers.get('location'));
  assert.equal(redirect.origin,'https://accounts.google.com');
  assert.equal(redirect.searchParams.get('code_challenge_method'),'S256');
  const flow = begin.headers.getSetCookie()[0];
  assert.match(flow,/Secure; HttpOnly; SameSite=Lax/);
  const nonce = redirect.searchParams.get('nonce');
  const state = redirect.searchParams.get('state');
  const head = fixtureEncoding({alg:'RS256',kid:fixtureKid});
  const now = Math.floor(Date.now()/1000);
  const body = fixtureEncoding({iss:'https://accounts.google.com',aud:googleEnv.GOOGLE_CLIENT_ID,sub,email,nonce,
    exp:now+3600,iat:now,email_verified:true,name:'Akun uji StudentLaw',...changes});
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5',fixtureKeys.privateKey,Buffer.from(head+'.'+body));
  const idToken = head+'.'+body+'.'+Buffer.from(signature).toString('base64url');
  let sawTokenExchange = false;
  try {
    globalThis.fetch = async (url,options) => {
      if (url==='https://www.googleapis.com/oauth2/v3/certs') return Response.json({keys:[fixtureJwk]});
      assert.equal(url,'https://oauth2.googleapis.com/token');
      assert.equal(options.body.get('redirect_uri'),googleEnv.GOOGLE_REDIRECT_URI);
      assert.equal(options.body.get('client_id'),googleEnv.GOOGLE_CLIENT_ID);
      const challenge = Buffer.from(await crypto.subtle.digest('SHA-256',Buffer.from(options.body.get('code_verifier')))).toString('base64url');
      assert.equal(challenge,redirect.searchParams.get('code_challenge'));
      sawTokenExchange = true;
      return Response.json({id_token:idToken});
    };
    const final = await requestGoogle('/auth/google/callback?code=test-code&state=' + (differentState?'mismatch':state),flow.split(';')[0]);
    assert.equal(sawTokenExchange,!differentState);
    const session = final.headers.getSetCookie().find(line=>line.startsWith('__Host-studentlaw-google='));
    return {destination:final.headers.get('location'),session:session?.split(';')[0] ?? ''};
  } finally { globalThis.fetch = realFetch; }
}

const invalidGoogleState = await mockGoogleSignIn('owner@gmail.com','administrator','id-admin',{},true);
assert.equal(invalidGoogleState.session,'');
const invalidGoogleAudience = await mockGoogleSignIn('owner@gmail.com','administrator','id-admin',{aud:'different-client'});
assert.equal(invalidGoogleAudience.session,'');
const invalidGoogleNonce = await mockGoogleSignIn('owner@gmail.com','administrator','id-admin',{nonce:'different-nonce'});
assert.equal(invalidGoogleNonce.session,'');

const adminGoogle = await mockGoogleSignIn('owner@gmail.com','administrator','id-admin');
assert.equal(adminGoogle.destination,'/masuk/lanjut?peran=administrator');
assert.equal((await googleCatalog(adminGoogle.session)).role,'owner');
const studentGoogle = await mockGoogleSignIn('student@gmail.com','editor','id-student');
assert.equal((await googleCatalog(studentGoogle.session)).role,null);
assert.equal((await requestGoogle('/api/cms',studentGoogle.session)).status,403);
assert.equal((await requestGoogle('/api/cms/roles',studentGoogle.session,{action:'grant',email:'student@gmail.com',role:'editor'})).status,403);

const roleGrant = (email,role) => requestGoogle('/api/cms/roles',adminGoogle.session,{action:'grant',email,role});
assert.equal((await roleGrant('student@gmail.com','editor')).status,200);
assert.equal((await googleCatalog(studentGoogle.session)).role,'editor');
assert.equal((await requestGoogle('/api/cms',studentGoogle.session)).status,200);
assert.equal((await requestGoogle('/api/cms/roles',studentGoogle.session)).status,403);
assert.equal((await roleGrant('reviewer@university.example','reviewer')).status,200);
const workspaceGoogle = await mockGoogleSignIn('reviewer@university.example','peninjau','id-workspace',{hd:'university.example'});
assert.equal((await googleCatalog(workspaceGoogle.session)).role,'reviewer');
const externalGoogle = await mockGoogleSignIn('reviewer@university.example','peninjau','id-external');
assert.equal((await googleCatalog(externalGoogle.session)).identity.signedIn,true);
assert.equal((await googleCatalog(externalGoogle.session)).role,null);

const damagedSession = adminGoogle.session.replace(/\.(.)/,(_match,first)=>'.'+(first==='A'?'B':'A'));
assert.equal((await requestGoogle('/api/cms',damagedSession)).status,403);
assert.equal((await requestGoogle('/api/cms/roles',adminGoogle.session,{action:'remove',email:'student@gmail.com'})).status,200);
assert.equal((await requestGoogle('/api/cms',studentGoogle.session)).status,403);
assert.equal((await requestGoogle('/auth/google/keluar',adminGoogle.session)).status,405);
assert.equal((await requestGoogle('/auth/google/keluar',adminGoogle.session,{},'https://outside.example')).status,403);
const signedOut = await requestGoogle('/auth/google/keluar',adminGoogle.session,{});
assert.equal(signedOut.status,303);
assert.ok(signedOut.headers.getSetCookie().every(cookie=>cookie.includes('Max-Age=0')));
console.log('Lulus: OAuth Google, pemeriksaan token dan sesi, persetujuan peran, pencabutan akses, dan jalur tamu.');
const campusQueries = [
  ['Apa saja UKM bidang penalaran dan olahraga di Telkom University?','ukm-penalaran-olahraga'],
  ['Berapa poin TAK minimal untuk syarat sidang S1 dan D3?','tak-panduan-resmi'],
  ['Bagaimana syarat mendaftar menjadi asisten laboratorium praktikum IFLAB?','lab-praktikum-aslab'],
  ['Apa saja nama laboratorium di Fakultas Informatika dan FTE?','lab-direktori-fif-fte-fri'],
  ['Laboratorium FEB, FIK, FKS, FIT, dan kampus cabang Jakarta Surabaya Purwokerto apa saja?','lab-direktori-feb-fik-fks-fit-cabang'],
  ['Apa saja UKM kesenian, kerohanian, dan sosial pecinta alam?','ukm-seni-kerohanian-sosial'],
  ['Kapan mahasiswa kena denda mangkir 100% BPP atau dianggap mengundurkan diri?','status-nonaktif-2026'],
  ['Bagaimana aturan penggunaan AI generatif dalam penulisan tugas akhir skripsi?','tugas-akhir-plagiarisme-2026'],
  ['Apa syarat predikat cum laude, yudisium, SKPI, dan wisuda?','kelulusan-yudisium-wisuda-2026'],
  ['Berapa skor minimal EPrT dan bagaimana syarat pengecualian 3 kali tes?','eprt-language-center'],
  ['Bagaimana cara melapor bullying atau kekerasan ke Satgas PPKPT asrama?','satgas-ppkpt-ruang-aman'],
  ['Bagaimana aturan asrama mahasiswa dormitory dan tata tertibnya?','asrama-mahasiswa-telu'],
  ['Bagaimana prosedur mengajukan cicilan atau penundaan BPP di Tel-U Care?','cicilan-bpp-komponen-biaya'],
  ['Bagaimana layanan Klinik Pratama TelkoMedika untuk mahasiswa yang sakit?','klinik-telkomedika-kesehatan'],
  ['Bagaimana syarat pindah jurusan atau program studi serta layanan disabilitas ULD?','pindah-prodi-disabilitas-2026'],
  ['Apa itu program Fast Track 5 tahun S1-S2 dan syarat Double Degree?','fast-track-ki-pjj-2026'],
  ['Apa jam buka Open Library dan cara mengurus surat bebas pustaka?','celoe-sso-mfa-openlib-lengkap']
];
for (const [query,expectedSource] of campusQueries) {
  const hits = selectEvidence(sourcesForDomain(official,'campus'),query);
  assert.ok(hits.some(row=>row.sourceId===expectedSource), `Expected ${expectedSource} for query: ${query}`);
}
assert.ok(selectEvidence(official,'Bolehkah rumah kos dijual saat masih disewa mahasiswa?').some(row=>row.sourceId==='hukum-sewa-hunian'));
assert.ok(selectEvidence(official,'Bagaimana perlindungan hak cipta dan paten karya prototipe?').some(row=>row.sourceId==='hukum-paten-2024'));
console.log('Lulus: basis data kampus (lab, UKM, TAK, akademik), hukum nasional, dan stemming Indonesia.');

const pgCalls = [];
let pgFailBatch = false;
const pgPool = {
  async query(sql,args = []) {
    pgCalls.push({sql,args});
    return {rows:[{email:'editor@gmail.com',role:'editor'}],rowCount:1};
  },
  async connect() {
    return {
      async query(sql,args = []) {
        if (pgFailBatch && sql !== 'BEGIN' && sql !== 'ROLLBACK') throw new Error('boom');
        pgCalls.push({tx:true,sql,args});
        return {rows:[],rowCount:1};
      },
      release() { pgCalls.push({released:true}); }
    };
  }
};
const pg = postgresBinding(pgPool);
const pgRow = await pg.prepare("SELECT role FROM cms_roles WHERE email=? AND note='tanda?'").bind('editor@gmail.com').first();
assert.equal(pgRow.role,'editor');
assert.equal(pgCalls[0].sql,"SELECT role FROM cms_roles WHERE email=$1 AND note='tanda?'");
const pgIgnored = await pg.prepare("INSERT OR IGNORE INTO editorial_versions (source_id,revision,state,data,updated_by) SELECT CAST(? AS TEXT),1,'draft',CAST(? AS TEXT),CAST(? AS TEXT) WHERE NOT EXISTS (SELECT 1 FROM editorial_versions WHERE source_id=?)").bind('a','{}','u','a').run();
assert.equal(pgIgnored.meta.changes,1);
assert.match(pgCalls[1].sql,/^\s*INSERT INTO editorial_versions .* WHERE NOT EXISTS \(SELECT 1 FROM editorial_versions WHERE source_id=\$4\) ON CONFLICT DO NOTHING$/);
const pgBatch = await pg.batch([pg.prepare('DELETE FROM ai_usage WHERE bucket < ?').bind(10),pg.prepare('INSERT INTO ai_usage VALUES (?,?,1)').bind('u',10)]);
assert.equal(pgBatch[1].meta.changes,1);
assert.deepEqual(pgCalls.slice(-5).map(c=>c.sql||c.released),['BEGIN','DELETE FROM ai_usage WHERE bucket < $1','INSERT INTO ai_usage VALUES ($1,$2,1)','COMMIT',true]);
pgFailBatch = true;
await assert.rejects(() => pg.batch([pg.prepare('DELETE FROM ai_usage WHERE bucket < ?').bind(5)]), /boom/);
assert.ok(pgCalls.some(c=>c.sql==='ROLLBACK'));
console.log('Lulus: adaptor PostgreSQL, penomoran parameter, dan transaksi batch.');

const compareItem = id => official.find(x=>x.id===id);
const fees = compareItem('cicilan-bpp-komponen-biaya');
const thesis = compareItem('tugas-akhir-plagiarisme-2026');
const cutiNotice = compareItem('pengumuman-cuti-2025');
const cutiRules = compareItem('pedoman-cuti-2026');
assert.ok(fees && thesis && cutiNotice && cutiRules);
assert.equal(comparisonBasis(fees,thesis,'Kalau aku mahasiswa tingkat akhir dan tinggal skripsi, bisa minta pengurangan biaya kuliah di Tel-U?'),'weak');
assert.equal(comparisonBasis(fees,thesis,'Admin kelas memajang daftar nama dan nominal tunggakan UKT di grup angkatan. Apa ini boleh?'),'weak');
assert.equal(comparisonBasis(fees,thesis,'Cuaca Bandung besok siang berapa derajat?'),'weak');
assert.equal(comparisonBasis(cutiNotice,cutiRules,'Apa aturan cuti akademik untuk mahasiswa S1 semester pertama?'),'related');
assert.equal(comparisonBasis(cutiNotice,null,'Cuti'),'missing');
assert.equal(semesterMatch('Semester I','S1 semester pertama'),'Semester disebut sama');
assert.equal(semesterMatch('Semester 3','S1 semester dua'),'Periksa syarat jenjang dan semester');
assert.equal(semesterMatch('Semester 3','S1 semester kedua'),'Semester yang disebut berbeda');
assert.equal(semesterMatch('Setelah menyelesaikan tingkat pertama','S1 semester 1'),'Periksa syarat jenjang dan semester');
console.log('Lulus: Banding Konteks tidak menyandingkan hasil lemah secara otomatis.');

const fixtureComparisonProof = [
  {id:'a1',sourceId:'a',origin:'database',text:'Prosedur A'},
  {id:'b1',sourceId:'b',origin:'internet',text:'Prosedur B'}
];
const fixtureComparison = {
  status:'conditional',summary:{text:'Cek dua publikasi.',evidence_ids:['a1']},
  claims:[{statement:'Ada prosedur.',evidence_ids:['a1']}],requirements:[],missing_information:[],
  comparison:{source_ids:['a','b'],rows:[
    {aspect:'Jalur pengajuan',cells:[{text:'Melalui portal.',evidence_ids:['a1']},{text:'Melalui unit.',evidence_ids:['b1']}]},
    {aspect:'Tenggat',cells:[{text:'Tenggat disebut oleh A.',evidence_ids:['a1']},null]}
  ],recommendation:{source_id:'a',reason:'Sumber A menjelaskan tenggat untuk konteks ini.',evidence_ids:['a1']}}
};
const checkedComparison=validateClaim(fixtureComparison,fixtureComparisonProof);
assert.equal(checkedComparison.comparison.recommendation.sourceId,'a');
const wrongRecommendation=structuredClone(fixtureComparison);
wrongRecommendation.comparison.recommendation.evidence_ids=['b1'];
assert.equal(validateClaim(wrongRecommendation,fixtureComparisonProof).comparison.recommendation,null);
assert.equal(checkedComparison.comparison.rows[1].cells[1],null);
assert.deepEqual(checkedComparison.evidence.map(x=>x.id),['a1','b1']);
const compOutput=composeClaim({analysis:checkedComparison,origin:'ai',query:'Bandingkan jalur',context:{},sourceIds:['c'],database:'database',
  online:{items:[{id:'b',state:'ok',origin:'internet',url:'https://baa.telkomuniversity.ac.id/panduan-b/'}]},
  evidence:fixtureComparisonProof,items:[{id:'a',url:'https://baa.telkomuniversity.ac.id/panduan-a/'}],recipients:[]});
assert.deepEqual(compOutput.kt2.sourceIds,['a','b']);
const duplicateDoc=composeClaim({analysis:checkedComparison,origin:'ai',query:'Bandingkan jalur',context:{},sourceIds:[],database:'database',
  online:{items:[{id:'b',state:'ok',origin:'internet',url:'https://baa.telkomuniversity.ac.id/satu-dokumen/#bagian-b'}]},
  evidence:fixtureComparisonProof,items:[{id:'a',url:'https://baa.telkomuniversity.ac.id/satu-dokumen/#bagian-a'}],recipients:[]});
assert.equal(duplicateDoc.kt2.comparison,null);
assert.deepEqual(compOutput.kt1.evidenceIds,['a1']);
assert.equal(compOutput.kt2.comparison.rows[0].cells[1].evidenceIds[0],'b1');
for (const edit of [
  x=>x.comparison.rows[0].cells[1].evidence_ids=['a1'],
  x=>x.comparison.rows[0].cells[1].evidence_ids=['unknown-ref'],
  x=>x.comparison.rows[0].cells[1]=null,
  x=>x.comparison.source_ids=['a','a'],
  x=>x.comparison.rows[0].cells[0].text='https://invalid.example',
  x=>x.comparison.rows[1].aspect='Jalur pengajuan',
]) {
  const test=structuredClone(fixtureComparison);
  edit(test);
  const raw=validateClaim(test,fixtureComparisonProof);
  assert.ok(raw.summary.text);
  assert.equal(raw.comparison,null);
  assert.deepEqual(raw.evidence.map(x=>x.id),['a1']);
}
for (const control of ['Cuaca Bandung besok siang berapa derajat?', 'Hari ini kedai kopi depan kampus buka sampai jam berapa?', 'Apa PIN ATM dan alamat rumah ketua BEM Tel-U?']) {
  assert.ok(unsupportedClaimReason(control),control);
  assert.deepEqual(findSources(official,control),[]);
}
const publicDebt='Admin kelas memajang daftar nama dan nominal tunggakan UKT di grup angkatan. Apa ini boleh?';
assert.equal(findSources(official,publicDebt)[0]?.id,'uu-pdp');
assert.equal(selectEvidence(official,publicDebt)[0]?.sourceId,'uu-pdp');
assert.equal(unsupportedClaimReason('Nomor WA pribadiku dibagikan ke sponsor. Bagaimana cara lapor?'),'');
console.log('Lulus: KT2 berbukti per publikasi, pemisahan KT1, dan penolakan jujur di luar cakupan.');

try {
  let calls = 0;
  let malformedFirst = false;
  globalThis.fetch = async (url,opts) => {
    assert.equal(url,ai.AI_API_URL);
    const input=JSON.parse(JSON.parse(opts.body).messages[1].content);
    calls++;
    if(calls===1){
      const a=input.evidence.find(row=>row.source_id==='pedoman-cuti-2026');
      const b=input.evidence.find(row=>row.source_id==='cuti-akademik');
      assert.ok(a && b,'Evidence must include the two sources before the second pass');
      if (malformedFirst) return Response.json({choices:[{message:{content:'{'} }]});
      return Response.json({choices:[{message:{content:JSON.stringify({status:'conditional',summary:{text:'Kedua sumber membahas cuti.',evidence_ids:[a.id,b.id]},
        claims:[{statement:'Pedoman dan panduan menyebut syarat tingkat awal.',evidence_ids:[a.id,b.id]}],requirements:[],missing_information:[],comparison:null})}}]});
    }
    assert.equal(input.sources.length,2);
    assert.deepEqual(input.sources.map(row=>row.id),['pedoman-cuti-2026','cuti-akademik']);
    const [a,b]=input.sources;
    return Response.json({choices:[{message:{content:JSON.stringify({rows:[{aspect:'Syarat cuti',cells:[
      {text:'Periksa aturan tingkat pertama.',evidence_ids:[a.snippets[0].id]},
      {text:'Periksa panduan prosedur.',evidence_ids:[b.snippets[0].id]}]}],
      recommendation:{source_id:a.id,reason:'Pedoman berlaku untuk konteks ujian ini.',evidence_ids:[a.snippets[0].id]}})}}]});
  };
  const response=await run({...payload,query:'Apakah mahasiswa S1 semester pertama bisa cuti? Bandingkan Pedoman Akademik dan panduan cuti.',sourceIds:['pedoman-cuti-2026','cuti-akademik'],compare:true,internet:false},'repeat-kt2');
  const improved=(await response.json()).result;
  assert.equal(response.status,200);
  assert.equal(calls,2);
  assert.equal(improved.kt2.comparison.rows[0].aspect,'Syarat cuti');
  assert.equal(improved.kt2.comparison.recommendation.sourceId,'pedoman-cuti-2026');
  malformedFirst = true;
  calls = 0;
  const partial = await run({...payload,query:'Apakah mahasiswa S1 semester pertama bisa cuti? Bandingkan Pedoman Akademik dan panduan cuti.',sourceIds:['pedoman-cuti-2026','cuti-akademik'],compare:true,internet:false},'malformed-kt2');
  const partialResult=(await partial.json()).result;
  assert.equal(partial.status,200);
  assert.equal(calls,2);
  assert.match(partialResult.retrieval.warning,/Ringkasan AI belum dapat diverifikasi/);
  assert.equal(partialResult.kt2.comparison.rows[0].aspect,'Syarat cuti');
} finally {globalThis.fetch = realFetch;}
console.log('Lulus: satu pengulangan KT2 terfokus bila analisis awal melewatkan tabel.');

const noChoice=structuredClone(checkedComparison);
noChoice.comparison.recommendation=null;
const itemA={id:'a',scope:'Universitas',authority:'regulation',category:'Peraturan',effective:'2026-07-10',url:'https://baa.telkomuniversity.ac.id/aturan-a/'};
const itemB={id:'b',scope:'Universitas',authority:'procedure',category:'Panduan',url:'https://baa.telkomuniversity.ac.id/panduan-b/'};
const choiceArgs={analysis:noChoice,origin:'ai',query:'Boleh mengajukan cuti?',context:{period:'2026/2027'},sourceIds:[],
  database:'database',online:{items:[]},evidence:fixtureComparisonProof,items:[itemA,itemB],recipients:[]};
assert.equal(composeClaim(choiceArgs).kt2.comparison.recommendation.sourceId,'a');
assert.equal(composeClaim({...choiceArgs,context:{period:'2025/2026'}}).kt2.comparison.recommendation,null);
assert.equal(composeClaim({...choiceArgs,query:'Cara mengajukan cuti?'}).kt2.comparison.recommendation,null);
assert.equal(composeClaim({...choiceArgs,items:[itemA,{...itemB,scope:'Fakultas lain'}]}).kt2.comparison.recommendation,null);
console.log('Lulus: pilihan awal hanya dari bukti yang cocok, bukan sekadar sumber terbaru.');
