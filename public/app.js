import {roles, roleLabels, chooseRole, guestPath, accessDestination, creditsPage, landing, signInScreen, waitScene} from './entrance.js?v=13';
import {categories, official, services, findSources, selectEvidence, sourceEvidence, mergeCatalogue, unsupportedClaimReason} from './catalogue.js?v=13';
import {suggestedChecks, topics} from './sources.js?v=5';
import {claimDomain, sourcesForDomain, legalSources} from './law.js?v=3';
import {comparisonBasis, semesterMatch} from './comparison.js?v=1';

const destinations = [
  ['/portal','Beranda','Beranda','home'],
  ['/informasi','Informasi','Informasi','file'],
  ['/peraturan','Peraturan','Peraturan','book'],
  ['/telusur-claim','Telusur Claim','Telusur','spark'],
  ['/layanan','Layanan','Layanan','building']
];
const scopeLabels = {auto:'Otomatis',campus:'Kampus',law:'Hukum Indonesia'};
const exampleChecks = [...suggestedChecks,
  {label:'Retur belanja online',query:'Apakah konsumen boleh menukar barang rusak dari marketplace?',source:'hukum-pmse',compare:'hukum-konsumen',domain:'law'},
  {label:'Masa percobaan PKWT',query:'Apakah kontrak kerja PKWT boleh mensyaratkan masa percobaan?',source:'hukum-kerja-2026',domain:'law'},
  {label:'Kebocoran data pribadi',query:'Kapan pengendali wajib memberitahukan kebocoran data pribadi?',source:'uu-pdp',domain:'law'},
  {label:'Syarat sah perjanjian',query:'Apa saja syarat sah perjanjian menurut KUH Perdata?',source:'hukum-kontrak',domain:'law'}
];

const shapes = {
  home:'<path d="m3 10 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  spark: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m7.7 10.6 1.9 1.9 3.8-3.9"/><path d="m15.5 15.5 4.8 4.8"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  megaphone:'<path d="M3 9v6h4l3 4h3l-2-4 8 3V6l-8 3H3Zm8 0v6m10-5v4"/>',
  building:'<path d="M4 21h16M6 21V4h12v17M9 8h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',
  graduation:'<path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c4 3 8 3 12 0v-5m4-2v7"/>',
  heart:'<path d="M20 5c-2-2-6-1-8 2-2-3-6-4-8-2-3 3-2 6 1 9l7 6 7-6c3-3 4-6 1-9Z"/>',
  headphones:'<path d="M4 14v-3a8 8 0 0 1 16 0v3m-16 0h3v5H4zm13 0h3v5h-3z"/>',
  external:'<path d="M13 4h7v7m0-7-9 9m7 0v7H4V6h7"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  shield:'<path d="m12 3 8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6zm-3 9 2 2 4-4"/>',
  note:'<path d="M6 3h12v18H6zM9 8h6m-6 4h6m-6 4h4"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9v.1"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  sliders:'<path d="M4 7h16M4 17h16M8 4v6m8 4v6"/>',
  people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 4v3"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] ?? shapes.file}</svg>`;
const esc = (value = '') => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateLabel = (value) => value ? new Intl.DateTimeFormat('id-ID', {dateStyle:'long',timeZone:'UTC'}).format(new Date(value)) : 'Belum tercatat';
const present = value => esc(value || 'Belum tercatat');
const app = document.querySelector('#main');
const header = document.querySelector('#header');
const footer = document.querySelector('#footer');
const notice = document.querySelector('#notice');
const mobileNavigation = document.querySelector('#mobile-navigation');
mobileNavigation.innerHTML = '<span class="mobile-lens" aria-hidden="true"></span>' +
  destinations.map(([href,label,short,symbol])=>`<a class="glass-tab" href="${href}" aria-label="${label}"><span class="glass-tab-content">${icon(symbol)}<span>${short}</span></span></a>`).join('');
const mobileLinks = [...mobileNavigation.querySelectorAll('a')];
const sessionPath = '/telusur-claim';
const tabs = {evidence:'Dasar informasi', compare:'Banding konteks', confirm:'Bantuan konfirmasi'};
const mobileBackBar = (href, label) => `<div class="mobile-back-bar"><a class="mobile-back-pill" href="${href}">${icon('right')}<span>${esc(label)}</span></a></div>`;
const searchHref = q => `/cari?q=${encodeURIComponent(q)}`;
const detailHref = item => `/informasi/${item.id}`;
const brand = (href='/portal') => `<a href="${href}" class="brand" aria-label="StudentLaw, ${href==='/'?'halaman awal':'beranda'}"><img src="/assets/icon.svg" alt="" width="39" height="39"><span>StudentLaw</span></a>`;
const iBlock = (name, tone = '') => `<span class="icon-block ${tone}">${icon(name)}</span>`;
const badge = (name, tone = '') => `<span class="status ${tone}">${esc(name)}</span>`;
const external = (url, label = 'Buka sumber asli', style = 'btn-secondary') => `<a class="btn ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon('external')}${esc(label)}</a>`;
const empty = (title, copy, actions = '', name = 'search') => `<div class="surface blank">${iBlock(name)}<h2>${esc(title)}</h2><p>${esc(copy)}</p>${actions}</div>`;
const listItem = (item,showVersion = false) => `<a class="list-item" href="${detailHref(item)}">${iBlock(item.icon)}<div class="item-copy">
  <span class="card-category">${esc(showVersion && item.domain==='law' ? [item.version,item.topic].filter(Boolean).join(' · ') || item.category : item.category)}${item.historical ? ' · Arsip' : ''}</span>
  <h2>${esc(item.title)}</h2><p>${esc(item.description)}</p></div></a>`;
const note = (text, type = '') => `<div class="callout ${type} small">${esc(text)}</div>`;
const data = {items:official, ai:false, aiState:'unconfigured', internet:false, origin:'bundle', aiProvider:'AI StudentLaw', authProvider:'google', authReady:false, role:null, identity:{signedIn:false,name:''}, connected:false};
const providerLabel = () => 'Google';
const marked = new Set();
let aiController;
let homeCategory = 'Semua';
let cms = {rows:null, edit:null, error:'', pending:false};
let roleAssignments = {rows:null,error:'',pending:false};
let catalogueReady;
let headerContent = '';
let footerContent = '';
const entryFlow = {request:'',error:''};
let renderedPath = '';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let toastTimer;
let runId = 0;
let session = createSession();
const scrollMemory = new Map();
let historyCursor = typeof history.state?.cursor === 'number' ? history.state.cursor : 0;
history.scrollRestoration = 'manual';

if (!history.state || typeof history.state.cursor !== 'number') {
  history.replaceState({cursor: historyCursor}, '', location.href);
}

function createSession() {
  return {
    query:'', domain:'auto', scope:'', study:'', period:'', sourceIds:[], primary:'', selected:'', selectionByAI:false, reason:'', recipient:'',
    draft:'', reviewed:false, started:false, active:'evidence', aiResult:null,
    aiLoading:false, aiError:'', confirmMessage:'', contextDirty:false, consent:false, formError:'',formErrorField:'',
    internet:true, compareRequested:false, webSources:[], inspected:false, comparisonManual:false, comparisonReturn:null, unsupportedMessage:'', searchReceipt:null, draftFields:null, received:{answer:'',source:'',date:''}
  };
}

function toast(message) {
  notice.innerHTML = icon('check') + `<span>${esc(message)}</span>`;
  notice.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => notice.classList.remove('on'), 3200);
}

function scrollTarget(target,block = 'nearest') {
  target?.scrollIntoView({block,behavior:reduceMotion.matches ? 'instant' : 'smooth'});
}

function routeDepth(path) {
  if (path === '/') return 0;
  if (['/masuk/lanjut','/privasi','/kredit-foto','/kelola'].includes(path) || /^\/informasi\/[^/]+$/.test(path)) return 2;
  return 1;
}

function motionTarget() {
  return app.querySelector('.page-head, .hero > :first-child, .claim-banner, .entry-wait');
}

function focusRoute(focus = true) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) {
    if (focus) {
      if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({preventScroll:true});
    }
    scrollTarget(target,'start');
  } else {
    window.scrollTo({top:0,behavior:'instant'});
    if (focus) app.focus({preventScroll:true});
  }
}

function nav(to,replace = false,focus = true) {
  const current = location.pathname + location.search + location.hash;
  const fromPath = route().path;
  scrollMemory.set(historyCursor, window.scrollY);
  if (to !== current) {
    if (!replace) historyCursor += 1;
    history[replace ? 'replaceState' : 'pushState']({cursor:historyCursor},'',to);
  }
  const toPath = route().path;
  if (toPath !== '/masuk/lanjut') Object.assign(entryFlow,{request:'',error:''});
  const samePath = fromPath === toPath;
  const direction = routeDepth(toPath) > routeDepth(fromPath) ? 'forward' : routeDepth(toPath) < routeDepth(fromPath) ? 'back' : 'tab';
  render();
  if (focus && to !== current) focusRoute();
  if (!samePath && !location.hash) movePanel(motionTarget(),direction);
}

function activeDestination(path) {
  const candidate = path === '/cari' || path.startsWith('/informasi/') ? '/informasi' : path;
  return destinations.findIndex(([href])=>href===candidate);
}

function updateMobileNavigation(path,onEntrance) {
  mobileNavigation.hidden = onEntrance;
  document.body.classList.toggle('has-mobile-tabs',!onEntrance);
  const active = activeDestination(path);
  mobileNavigation.dataset.active = active < 0 ? 'none' : String(active);
  mobileLinks.forEach((link,index)=>{
    if (index===active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
}

function movePanel(panel,direction = 'tab') {
  if (!panel?.animate || reduceMotion.matches) return;
  const offset = direction === 'forward' ? '10px 3px' : direction === 'back' ? '-10px 3px' : '0px 6px';
  panel.animate([
    {opacity:.7,translate:offset},
    {opacity:1,translate:'0px 0px'}
  ],{duration:220,easing:'cubic-bezier(.2,.72,.2,1)'});
}

async function enterPortal() {
  const {path,params} = route();
  if (path!=='/masuk/lanjut') return;
  const signature = params.toString();
  if (entryFlow.request === signature && signature) return;
  const role = params.get('peran');
  if (role!=='tamu' && !Object.hasOwn(roles,role)) { nav('/masuk',true); return; }
  entryFlow.request = signature;
  entryFlow.error = '';
  await catalogueReady;
  const current = route();
  if (current.path!=='/masuk/lanjut' || current.params.toString()!==signature) return;
  const destination = accessDestination(role,params.get('tujuan'),data.identity,data.role);
  if (destination) { nav(destination,true); return; }
  entryFlow.error = data.connected
    ? data.identity.signedIn ? 'Akun ini belum memiliki peran ' + roles[role].label + '.' : 'Masuk dengan akun ' + providerLabel() + ' untuk melanjutkan.'
    : 'Sambungan ke StudentLaw belum tersedia. Coba masuk kembali.';
  render('entry-error');
}

function invalidate({draft = false, web = false} = {}) {
  runId += 1;
  aiController?.abort();
  Object.assign(session, {reviewed:false, aiResult:null, aiLoading:false, aiError:'', confirmMessage:'', formError:'',formErrorField:''});
  if (draft) { session.draft = ''; session.draftFields = null; }
  if (web) { session.webSources = []; session.sourceIds = session.sourceIds.filter(id=>!id.startsWith('internet-')); }
}

function route() { return {path:location.pathname.replace(/\/$/, '') || '/', params:new URLSearchParams(location.search)}; }

function render(focusId = '') {
  const {path,params} = route();
  const entering = renderedPath !== path;
  renderedPath = path;
  const waiting = path === '/masuk/lanjut' && !entryFlow.error;
  const onEntrance = ['/','/masuk','/masuk/lanjut'].includes(path);
  const entries = destinations.filter(([href])=>href!==sessionPath);
  updateMobileNavigation(path,onEntrance);
  const accountLabel = data.identity.signedIn ? (roleLabels[data.role] || 'Mahasiswa') : 'Masuk';
  const accountHref = data.role ? '/kelola' : data.identity.signedIn ? '/masuk?peran=mahasiswa' : '/masuk';
  header.hidden = waiting;
  footer.hidden = waiting;
  header.dataset.mode = onEntrance ? 'entry' : 'portal';
  const nextHeader = onEntrance
    ? `<div class="wrap entrance-header">${brand('/')}<nav class="actions" aria-label="Akses StudentLaw">${path==='/'?'<a href="#fitur" class="link entrance-feature-link">Fitur</a>':''}
    ${path!=='/masuk'?`<a href="/masuk" class="btn btn-secondary">${data.identity.signedIn?'Akun':'Masuk'}</a>`:''}</nav></div>`
    : `<div class="wrap header-inner">${brand()}<nav class="nav" id="nav" aria-label="Navigasi utama">
    ${entries.map(([href,label]) => `<a href="${href}"${path===href || href==='/informasi'&&path==='/cari' || path.startsWith(href+'/')?' aria-current="page"':''}>${label}</a>`).join('')}
    </nav><div class="header-actions"><a href="${sessionPath}" class="btn btn-primary desktop-claim"${path===sessionPath?' aria-current="page"':''}>${icon('spark')} Telusur Claim</a>
    <a href="${accountHref}" class="btn btn-quiet portal-account">${accountLabel}</a></div></div>`;
  const logout = '<form method="post" action="/auth/google/keluar"><button type="submit" class="link auth-logout">Keluar</button></form>';
  const nextFooter = `<div class="wrap footer-inner">${brand(onEntrance?'/':'/portal')}<p class="meta">Informasi kampus dan hukum Indonesia</p>
    <nav class="actions" aria-label="Tautan tambahan"><a class="link" href="/privasi">Privasi</a><a class="link" href="/kredit-foto">Kredit foto</a>
    <a class="link" href="/kelola">Kelola konten</a>${data.identity.signedIn?logout:''}</nav></div>`;
  if (headerContent!==nextHeader) header.innerHTML = headerContent = nextHeader;
  if (footerContent!==nextFooter) footer.innerHTML = footerContent = nextFooter;
  document.body.classList.toggle('entry-loading',waiting);
  let title = 'Portal Informasi Mahasiswa';
  if (path === '/') app.innerHTML = landing(icon,iBlock,entering);
  else if (path === '/portal') app.innerHTML = home();
  else if (path === '/masuk') {
    title = 'Pilih Peran Masuk';
    app.innerHTML = signInScreen({role:chooseRole(params.get('peran')),identity:data.identity,currentRole:data.role,provider:data.authProvider,authReady:data.authReady,status:params.get('status'),icon,iBlock,esc,entering});
  } else if (path === '/masuk/lanjut') {
    title = 'Membuka StudentLaw';
    if (waiting) {
      app.innerHTML = waitScene(params.get('peran')==='tamu'?'Membuka portal mahasiswa…':'Memeriksa akses akun…');
      queueMicrotask(enterPortal);
    } else app.innerHTML = `<div class="wrap page"><section class="surface blank" id="entry-error" tabindex="-1">
      ${iBlock('shield')}<h1>Periksa akses akun</h1><p>${esc(entryFlow.error)}</p>
      <div class="actions centered"><a class="btn btn-primary" href="/masuk?peran=${chooseRole(params.get('peran'))}">Kembali ke pilihan peran</a>
      <a class="btn btn-secondary" href="${guestPath()}">Lanjut tanpa login</a></div></section></div>`;
  } else if (path === '/kredit-foto') {
    title = 'Kredit Foto';
    app.innerHTML = `<div class="wrap page">${mobileBackBar('/portal', 'Beranda')}</div>` + creditsPage().replace('<div class="wrap page stack">', '<div class="wrap page stack" style="padding-top:0">');
  }
  else if (['/informasi','/peraturan','/cari'].includes(path)) {
    title = path === '/peraturan' ? 'Pustaka Peraturan' : path === '/cari' ? 'Pencarian' : 'Informasi';
    app.innerHTML = catalogue(path, params);
  } else if (path === '/layanan') {
    title = 'Direktori Layanan';
    app.innerHTML = directory();
  } else if (/^\/informasi\/[^/]+$/.test(path)) {
    const item = data.items.find(entry => entry.id === path.split('/').at(-1));
    title = item?.title ?? 'Informasi tidak ditemukan';
    app.innerHTML = item ? article(item) : notFound();
  } else if (path === sessionPath) {
    title = 'Telusur Claim';
    app.innerHTML = claim();
  } else if (path === '/privasi') {
    title = 'Privasi';
    app.innerHTML = privacyPage();
  } else if (path === '/kelola') {
    title = 'Kelola Konten';
    app.innerHTML = management();
    if (data.role && cms.rows === null && !cms.pending) loadCms();
    if (data.role==='owner' && roleAssignments.rows===null && !roleAssignments.pending) loadRoles();
  } else {
    title = 'Halaman tidak ditemukan';
    app.innerHTML = notFound();
  }
  document.title = `${title} — StudentLaw`;
  app.removeAttribute('aria-busy');
  if (focusId) document.getElementById(focusId)?.focus({preventScroll:true});
}

function searchForm(query = '', placeholder = 'Cari informasi kampus…', label = 'Cari informasi kampus') {
  return `<form class="search-box" data-form="search" role="search">${icon('search')}<input name="q" type="search" value="${esc(query)}" placeholder="${esc(placeholder)}" aria-label="${esc(label)}" maxlength="150" required><button class="btn btn-primary" type="submit">Cari</button></form>`;
}

function card(item) {
  const media = item.image
    ? `<img class="card-image" src="/assets/${esc(item.image)}.webp" alt="" width="320" height="130" loading="lazy">`
    : `<div class="card-placeholder">${icon(item.icon)}</div>`;
  return `<a class="article-card" href="${detailHref(item)}">${media}<div class="article-copy"><span class="card-category">${esc(item.category)}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div></a>`;
}

function homeEditorial() {
  const featuredOrder = ['gemastik-2026','kalender-ganjil-2026','layanan-beasiswa'];
  const items = homeCategory === 'Semua'
    ? [...data.items.filter(item => item.cms), ...featuredOrder.map(id => data.items.find(item => item.id === id)).filter(Boolean)].slice(0,3)
    : data.items.filter(item => item.category === homeCategory).slice(0,3);
  return `<div class="filters" role="group" aria-label="Kategori informasi">${['Semua',...categories].map(category => `<button type="button" id="filter-${category.toLowerCase()}" class="pill" data-action="filter" data-category="${category}" aria-pressed="${homeCategory === category}">${category}</button>`).join('')}</div>
    ${items.length ? `<div class="card-grid">${items.map(card).join('')}</div>` : empty('Belum ada informasi', 'Pilih kategori lain untuk menjelajahi portal.')}`;
}

function home() {
  const quick = [
    ['/informasi?kategori=Pengumuman','Pengumuman','Kabar dan agenda kampus','megaphone','gold'],
    ['/peraturan','Pustaka peraturan','Aturan kampus dan hukum Indonesia','book','blue'],
    ['/layanan','Direktori layanan','Temukan unit yang tepat','building','green'],
    ['/informasi?kategori=Panduan','Panduan mahasiswa','Prosedur dan persyaratan','file','']
  ];
  const featured = data.items.find(item => item.featured) ?? official[0];
  return `<div class="wrap home">
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-copy"><p class="eyebrow">Portal informasi mahasiswa</p>
        <h1 id="home-title">Satu tempat untuk<br><span>informasi kampus.</span></h1>
        <p class="lede">Cari pengumuman, pedoman, dan layanan mahasiswa Telkom University. Lihat siapa penerbitnya dan buka publikasi aslinya.</p>
        ${searchForm()}
        <div class="suggested"><span>Sering dicari</span>${['Cuti akademik','Beasiswa','Kalender akademik'].map(text => `<a class="chip" href="${searchHref(text)}">${text}</a>`).join('')}</div>
      </div>
      <a class="hero-feature" href="${detailHref(featured)}"><img src="/assets/campus.webp" width="1104" height="754" alt="" fetchpriority="high">
        <span class="feature-label">${icon('file')} Pedoman Akademik 2026</span>
        <div class="feature-caption"><h2>${esc(featured.title)}</h2><p>Pasal 56 · ${esc(featured.publisher)}</p></div>
      </a>
    </section>
    <nav class="quick-links" aria-label="Akses cepat">${quick.map(([href,title,caption,name,tone]) => `<a class="quick" href="${href}">${iBlock(name,tone)}<span><strong>${title}</strong><small>${caption}</small></span></a>`).join('')}</nav>
    <div class="editorial">
      <section aria-labelledby="info-title"><div class="section-head"><h2 id="info-title">Informasi kampus</h2><a class="link" href="/informasi">Lihat semua</a></div><div id="home-editorial">${homeEditorial()}</div></section>
      <aside class="claim-promo"><span class="promo-mark">${icon('spark')}</span><h2>Telusur Claim</h2><p>Ajukan pertanyaan, bandingkan rujukan, dan cek bagian sumber yang mendasari jawaban.</p>
        <a class="btn btn-lime" href="/telusur-claim">Mulai telusur</a></aside>
    </div>
  </div>`;
}


function selectionBarMarkup() {
  if (!marked.size) return '';
  return `<div class="selection-bar" id="selection-bar" role="region" aria-label="Rujukan terpilih"><span><strong>${marked.size} dari 2 dipilih</strong><small>Pilihan tersimpan saat berpindah kategori.</small></span><button type="button" data-action="clear-marks" class="btn btn-quiet">Bersihkan</button><button type="button" data-action="compare-marks" class="btn btn-primary"${marked.size === 2?'':' disabled'}>Bandingkan</button></div>`;
}

function syncMarkedRows() {
  for (const btn of document.querySelectorAll('[data-action="mark"][data-id]')) {
    const rowId = btn.dataset.id;
    const isMarked = marked.has(rowId);
    btn.closest('.catalogue-row')?.classList.toggle('is-marked', isMarked);
    btn.setAttribute('aria-pressed', String(isMarked));
    const title = btn.dataset.title || '';
    if (title) btn.setAttribute('aria-label', `${isMarked ? 'Lepas' : 'Pilih'} rujukan ${title}`);
    btn.innerHTML = `${icon(isMarked ? 'check' : 'bookmark')} ${isMarked ? 'Dipilih' : 'Pilih'}`;
  }
  const container = document.querySelector('.catalogue-page');
  if (!container) return;
  const existing = document.getElementById('selection-bar');
  const nextHtml = selectionBarMarkup();
  if (!nextHtml) {
    existing?.remove();
    return;
  }
  if (existing) existing.outerHTML = nextHtml;
  else container.insertAdjacentHTML('beforeend', nextHtml);
}

function catalogue(path,params) {
  const query = params.get('q')?.slice(0,150) ?? '';
  const category = categories.includes(params.get('kategori')) ? params.get('kategori') : '';
  const domain = ['campus','law'].includes(params.get('cakupan')) ? params.get('cakupan') : ['/peraturan','/cari'].includes(path) ? 'auto' : 'campus';
  const topicOptions = [...new Set([...(domain==='law'?[]:topics),...(domain==='campus'?[]:legalSources.map(item=>item.topic))])];
  const topic = topicOptions.includes(params.get('topik')) ? params.get('topik') : '';
  const regulation = path === '/peraturan';
  const search = path === '/cari';
  const archived = params.get('arsip') === '1';
  const items = sourcesForDomain(data.items,domain).filter(item => (!regulation || item.category === 'Peraturan') &&
    (!category || item.category === category) && (!topic || item.topic === topic) &&
    (archived || !item.historical));
  const matches = findSources(items,query);
  const perPage = 12;
  const lastPage = Math.max(1,Math.ceil(matches.length / perPage));
  const page = Math.min(lastPage,Math.max(1,Number.parseInt(params.get('halaman'),10) || 1));
  const visibleItems = matches.slice((page - 1)*perPage,page*perPage);
  const serviceMatches = search && query && !category && !topic ? findSources(sourcesForDomain(services,domain),query).slice(0,3) : [];
  const href = (key,value) => {
    const next = new URLSearchParams(params);
    if (key!=='halaman') next.delete('halaman');
    if (key==='cakupan') next.delete('topik');
    if (value) next.set(key,value);
    else next.delete(key);
    return path + (next.size ? '?' + next : '');
  };
  const hasFilters = Boolean(query || topic || category || archived || ['campus','law'].includes(params.get('cakupan')));
  const resultsHint = matches.length>1 ? 'Pilih dua rujukan untuk membandingkan' : '';
  return `<div class="wrap page catalogue-page"><div class="page-head catalogue-heading">
    <h1>${regulation ? 'Pustaka peraturan' : search ? 'Cari informasi' : 'Informasi kampus'}</h1>
    <p class="lede">${regulation ? 'Telusuri aturan kampus dan hukum Indonesia. Buka naskah asli untuk memeriksa pasal dan tanggal berlaku.' : search ? 'Cari informasi resmi kampus dan rujukan hukum Indonesia.' : 'Telusuri publikasi resmi kampus menurut topik dan jenis informasi.'}</p>
    ${searchForm(query,regulation ? 'UU 27/2022, judul, atau topik' : 'Cari informasi kampus atau hukum…',regulation?'Cari peraturan':'Cari informasi kampus atau hukum')}
    </div>
    <div class="catalogue-tools">
    ${regulation ? '' : `<nav class="filters" aria-label="Jenis publikasi">${['',...categories].map(cat =>
      `<a class="pill" href="${esc(href('kategori',cat))}"${cat === category ? ' aria-current="page"' : ''}>${cat || 'Semua jenis'}</a>`).join('')}</nav>`}
    ${regulation || search ? `<nav class="filters" aria-label="Cakupan katalog">${Object.entries({...scopeLabels,auto:'Semua cakupan'}).map(([key,label])=>`<a class="pill" href="${esc(href('cakupan',key==='auto'?'':key))}"${domain===key?' aria-current="page"':''}>${label}</a>`).join('')}</nav>`:''}
    <form class="catalogue-controls" data-form="catalogue-filters">
      <label class="field"><span>Topik</span><select name="topik"><option value="">Semua topik</option>${topicOptions.map(row => `<option${row===topic?' selected':''}>${row}</option>`).join('')}</select></label>
      <label class="checkline filter-archive"><input type="checkbox" name="arsip"${archived?' checked':''}><span>Sertakan arsip</span></label>
      <button class="btn btn-secondary" type="submit">Terapkan</button>
    </form></div>
    <div class="results-head" id="hasil-katalog" tabindex="-1"><div><p class="meta">${matches.length} ${regulation ? 'dokumen' : 'informasi'}${query ? ' untuk “' + esc(query) + '”' : ''}</p>${hasFilters?`<a class="link catalogue-reset" href="${path==='/cari'?'/informasi':path}">Reset filter</a>`:''}</div>
    ${resultsHint?`<span class="meta compare-inline">${resultsHint}</span>`:''}</div>
    ${matches.length ? `<div class="list">${visibleItems.map(item => `<div class="catalogue-row${marked.has(item.id)?' is-marked':''}">${listItem(item,true)}${!item.historical ? `<button class="btn btn-secondary mark-source" type="button" data-action="mark" data-id="${esc(item.id)}" data-title="${esc(item.title)}" aria-pressed="${marked.has(item.id)}" aria-label="${marked.has(item.id)?'Lepas':'Pilih'} rujukan ${esc(item.title)}">${icon(marked.has(item.id)?'check':'bookmark')} ${marked.has(item.id)?'Dipilih':'Pilih'}</button>` : ''}</div>`).join('')}</div>` : serviceMatches.length ? '' : empty('Tidak ada hasil yang cocok','Coba kata yang lebih singkat atau ubah filter pencarian.',`<a class="btn btn-secondary" href="${regulation?'/peraturan':'/informasi'}">Reset pencarian</a>`)}
    ${lastPage>1 ? `<nav class="catalogue-pagination" aria-label="Halaman hasil katalog"><span>${page>1?`<a class="btn btn-secondary" href="${esc(href('halaman',page-1))}#hasil-katalog">Sebelumnya</a>`:''}</span><span class="meta">Halaman ${page} dari ${lastPage}</span><span>${page<lastPage?`<a class="btn btn-secondary" href="${esc(href('halaman',page+1))}#hasil-katalog">Berikutnya</a>`:''}</span></nav>`:''}
    ${serviceMatches.length ? `<section class="stack section-spaced"><h2>Layanan terkait</h2><div class="list">${serviceMatches.map(item => `<a class="list-item" href="/layanan#${item.id}">${iBlock(item.icon)}<div class="item-copy"><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></div></a>`).join('')}</div></section>` : ''}
    ${selectionBarMarkup()}</div>`;
}

function directory() {
  return `<div class="wrap page"><div class="page-head"><p class="eyebrow">Kanal resmi</p><h1>Direktori layanan</h1>
    <p class="lede">Temukan unit yang menangani kebutuhanmu dan buka kanal resminya.</p></div><div class="service-grid">
    ${services.map(service => `<article class="surface service-card stack" id="${service.id}">${iBlock(service.icon)}<div><h2>${esc(service.name)}</h2><p class="muted">${esc(service.description)}</p></div><p class="meta">${esc(service.scope)} · Diperiksa ${dateLabel(service.checked)}</p>${external(service.url,'Buka kanal layanan')}</article>`).join('')}</div></div>`;
}


function metadata(item) {
  return `<dl class="detail-meta">${[
    ['Cakupan',present(item.scope)],['Periode',present(item.period)],
    ['Tanggal terbit',dateLabel(item.published)],['Mulai berlaku',dateLabel(item.effective)],
    ['Versi',present(item.version)],['Tautan diperiksa',dateLabel(item.checked)]
  ].map(([key,value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function quote(item, text = item.quote) {
  return text ? `<figure class="quote"><blockquote>${esc(text)}</blockquote><figcaption>${present(item.location)} · ${present(item.version)}</figcaption></figure>` : '';
}

function proof(entry, item) {
  const literal = entry.kind === 'Kutipan sumber';
  return `<figure class="quote source-proof"><figcaption><strong>${esc(entry.kind)}</strong> · ${esc(entry.location)}</figcaption>
    ${literal ? `<blockquote>${esc(entry.text)}</blockquote>` : `<p>${esc(entry.text)}</p>`}
    ${entry.url || item?.url ? `<a class="link" href="${esc(entry.url || item.url)}" target="_blank" rel="noopener noreferrer">Buka publikasi sumber</a>` : ''}</figure>`;
}

function article(item) {
  const related = findSources(sourcesForDomain(data.items,item.domain ?? 'campus').filter(other => other.id !== item.id && !other.historical),item.title).slice(0,3);
  const isRegulation = item.category === 'Peraturan';
  return `<div class="wrap page">${mobileBackBar(isRegulation?'/peraturan':'/informasi', isRegulation?'Peraturan':'Informasi')}<nav class="breadcrumb" aria-label="Lokasi saat ini"><a href="/portal">Beranda</a>${icon('right')}<a href="${isRegulation?'/peraturan':'/informasi'}">${isRegulation?'Peraturan':'Informasi'}</a>${icon('right')}<span>${esc(item.title)}</span></nav>
    <div class="page-head article-head"><div class="badge-row">${badge(item.category)}${item.topic ? badge(item.topic,'gray') : ''}${item.historical ? badge('Dokumen historis','amber') : badge(item.sourceType || 'Sumber resmi','green')}</div>
    <h1>${esc(item.title)}</h1><p class="lede">${esc(item.publisher)}</p></div>
    <div class="info-grid"><article class="surface article-body stack">
    ${item.image ? `<img class="detail-cover" src="/assets/${esc(item.image)}.webp" alt="" width="550" height="220">` : ''}
    <div><h2>Ringkasan</h2><p>${esc(item.summary || item.description)}</p></div>
    ${item.requirement ? `<div><h3>Persyaratan yang disebut</h3><p>${esc(item.requirement)}</p></div>` : ''}
    <div class="actions">${external(item.url,'Buka sumber asli','btn-primary')}
    ${item.guideUrl ? external(item.guideUrl,'Baca versi web') : ''}
    ${item.historical ? '' : `<button class="btn btn-secondary" type="button" data-action="source" data-id="${esc(item.id)}">${icon('spark')} Telusuri klaim</button>`}</div>
    ${sourceEvidence(item).length ? `<section class="stack"><h3>Bagian sumber yang relevan</h3>${sourceEvidence(item).map(entry => proof(entry,item)).join('')}</section>` : ''}
    ${item.domain==='law' && !sourceEvidence(item).length ? note('Entri ini memuat metadata. Buka naskah asli untuk memeriksa pasal yang relevan.') : ''}
    ${item.gap ? note(item.gap) : ''}
    </article><aside class="surface stack"><h2>Metadata sumber</h2>${metadata(item)}<p class="meta">${present(item.rights)}</p></aside></div>
    ${related.length ? `<section class="stack section-spaced"><h2>Informasi terkait</h2><div class="list">${related.map(listItem).join('')}</div></section>` : ''}</div>`;
}

function privacyPage() {
  return `<div class="wrap page">${mobileBackBar('/portal', 'Beranda')}<div class="page-head"><h1>Privasi StudentLaw</h1><p class="lede">Data yang dipakai saat menjelajahi portal dan menelusuri klaim.</p></div>
    <div class="surface article-body stack"><section class="stack"><h2>Catatan Pemeriksaan</h2><p>Pertanyaan, pilihan sumber, dan draf di ruang pemeriksaan hidup di memori halaman. Kamu bisa menghapusnya kapan saja. Muat ulang halaman akan memulai sesi baru.</p></section>
    <section class="stack"><h2>Analisis dengan AI</h2><p>Saat kamu memilih analisis dan memberi persetujuan, StudentLaw mengirim pertanyaan, konteks yang kamu isi, serta potongan publikasi yang relevan untuk diproses oleh layanan AI. Jika pemeriksaan situs resmi dipilih, StudentLaw mengirim kata kunci topik kampus atau membuka tautan metadata hukum dari katalog. Catatan pilihan dan draf tidak dikirim. StudentLaw tidak menyimpan riwayat pertanyaan di basis datanya.</p>
    <p>Hapus nama lengkap, NIM, kontak, dan keterangan pribadi dari teks sebelum memakai AI. Kamu tetap dapat mencari dan membandingkan sumber di portal tanpa mengirim pertanyaan ke penyedia AI.</p></section>
    <section class="stack"><h2>Akses situs</h2><p>Portal mahasiswa bisa dibuka tanpa akun. Masuk dengan akun ${providerLabel()} bersifat opsional bagi mahasiswa. Akses redaksi berlaku untuk akun yang perannya ditetapkan Administrator. StudentLaw memakai penghitung penggunaan sementara untuk membatasi analisis AI.</p></section>
    <a class="btn btn-secondary" href="/telusur-claim">Kembali ke Telusur Claim</a></div></div>`;
}

function notFound() {
  return `<div class="wrap page">${empty('Halaman tidak ditemukan','Buka beranda untuk melanjutkan penelusuran.','<a href="/portal" class="btn btn-primary">Kembali ke beranda</a>','info')}</div>`;
}


function sourcePool() { return [...data.items.filter(item=>!item.historical),...session.webSources.filter(item=>item.state==='ok' && !item.alreadyCurated)]; }
function sources() { return session.sourceIds.map(id => sourcePool().find(item => item.id === id)).filter(Boolean); }
function currentSource() { const all = sources(); return all.find(item => item.id === session.primary) ?? all[0]; }

function startTopic(index) {
  const topic = exampleChecks[index];
  if (!topic) return;
  invalidate();
  const active = topic.compare ? 'compare' : 'evidence';
  const cuti = topic.source === 'pedoman-cuti-2026';
  const sourceIds = cuti ? ['pengumuman-cuti-2025',topic.source] : [topic.source,topic.compare].filter(Boolean);
  session = {...createSession(),query:topic.query,domain:topic.domain || 'auto',sourceIds,primary:topic.source,started:true,active,
    comparisonManual:Boolean(topic.compare),scope:cuti ? 'Fakultas Informatika' : '',study:cuti ? 'S1 semester pertama' : '',period:cuti ? 'Ganjil 2026/2027' : ''};
  nav(sessionPath);
  focusClaimPanel();
}

function inspectSource(id, trigger) {
  if (!sources().some(item=>item.id===id)) return;
  if (session.active === 'compare') {
    const details = [...document.querySelectorAll('#claim-panel details')].map(element=>element.open);
    session.comparisonReturn = {id, offset:trigger.getBoundingClientRect().top, details};
  }
  session.primary = id;
  session.inspected = true;
  setTab('evidence',true);
}

function openSource(id) {
  const item = sourcePool().find(item=>item.id===id);
  if (!item) return;
  const domain = item.domain || 'campus';
  if (session.domain!=='auto' || !session.query.trim()) session.domain = domain;
  const compatible = session.sourceIds.filter(sourceId=>sourcesForDomain(sourcePool(),session.domain).some(row=>row.id===sourceId));
  const next = compatible.includes(id) ? compatible : [id,...compatible].slice(0,2);
  if (session.primary !== id || !session.sourceIds.includes(id)) {
    invalidate({draft:true});
    if (session.selected && !next.includes(session.selected)) { session.selected = ''; session.selectionByAI = false; session.reason = ''; }
  }
  Object.assign(session,{sourceIds:next,primary:id,started:true,active:'evidence',inspected:true,unsupportedMessage:'',comparisonManual:next.length>1,comparisonReturn:null,searchReceipt:null});
  nav(sessionPath);
}

function mobileNoteSummary() {
  if (session.contextDirty && session.started) return 'Perubahan belum ditelusuri';
  const parts = [];
  if (sources().length) parts.push(`${sources().length} rujukan`);
  if (session.draft) parts.push(session.reviewed ? 'Draf ditinjau' : 'Draf siap');
  else if (session.query.trim()) parts.push('Pertanyaan diisi');
  return parts.length ? parts.join(' · ') : 'Sesi sementara di halaman';
}

function mobileNoteBarMarkup() {
  return `<button type="button" id="mobile-note-bar" class="mobile-note-bar btn btn-secondary" data-action="open-note-sheet" aria-label="Catatan Pemeriksaan" aria-describedby="mobile-note-status" aria-haspopup="dialog" title="Catatan Pemeriksaan">${icon('note')}<span class="visually-hidden" id="mobile-note-status">${esc(mobileNoteSummary())}</span></button>`;
}

function claim() {
  const needsContext = session.scope || session.study || session.period;
  const law = claimDomain(session.domain,session.query)==='law';
  const suggested = exampleChecks.map((topic,index)=>({...topic,index})).filter(topic=>session.domain==='auto' || (topic.domain || 'campus')===session.domain);
  const activeTabIndex = Math.max(0, Object.keys(tabs).indexOf(session.active));

  const aiNotice = data.ai ? `<div class="consent-box"><label class="checkline"><input type="checkbox" id="ai-consent" name="consent" data-change="consent"${session.formErrorField==='ai-consent'?' aria-invalid="true" aria-describedby="claim-form-error"':''}${session.consent?' checked':''}><span>Izinkan pengiriman pertanyaan, konteks, dan rujukan untuk dianalisis oleh AI.</span></label>
          ${data.internet ? `<label class="checkline"><input type="checkbox" name="internet" data-change="internet"${session.internet?' checked':''}><span>Periksa juga situs resmi. StudentLaw memakai kata kunci topik atau tautan peraturan.</span></label>` : ''}<a class="link" href="/privasi">Rincian privasi</a></div>`
    : data.aiState === 'auth_required' && data.authReady ? `<div class="consent-box ai-notice"><p class="small">Cari sumber bisa digunakan tanpa akun. Masuk dengan Google hanya diperlukan untuk analisis AI.</p><a class="link" href="/masuk?peran=mahasiswa">Masuk dengan Google</a></div>` : '';

  return `<div class="wrap page claim-page">
    <header class="claim-banner"><div class="heading-inline">${iBlock('spark')}<div><h1>Telusur Claim</h1><p>Periksa klaim kampus atau pertanyaan hukum Indonesia dengan rujukan yang bisa kamu buka.</p></div></div></header>
    <div class="claim-layout"><div class="claim-workspace">
      ${session.started ? `<details class="note-details claim-composer"${session.formError?' open':''}><summary><span><span class="composer-label">${session.contextDirty ? 'Perubahan belum ditelusuri' : 'Pertanyaan dan konteks'}</span><strong>${esc(session.query || currentSource()?.title || 'Pemeriksaan sumber')}</strong>${needsContext ? `<small>${[session.scope,session.period,session.study].filter(Boolean).map(esc).join(' · ')}</small>`:''}</span></summary>`:''}
      <form class="surface stack claim-entry" data-form="claim" novalidate>
        ${session.formError ? `<div class="callout amber small" id="claim-form-error" role="alert" tabindex="-1">${esc(session.formError)}</div>` : ''}
        <fieldset class="claim-scopes"><legend>Cakupan pertanyaan</legend><div>${Object.entries(scopeLabels).map(([key,label])=>`<label class="scope-option"><input type="radio" name="domain" value="${key}" data-change="domain"${key===session.domain?' checked':''}><span>${label}</span></label>`).join('')}</div></fieldset>
        <div class="field"><label for="query">Pertanyaan atau klaim</label><textarea name="query" id="query" maxlength="600" aria-describedby="query-hint${session.formErrorField==='query'?' claim-form-error':''}" ${session.formErrorField==='query'?'aria-invalid="true"':''} placeholder="${law?'Contoh: Apakah barang rusak dari marketplace boleh ditukar?':'Contoh: Apakah mahasiswa semester pertama boleh mengajukan cuti?'}">${esc(session.query)}</textarea>
        <small id="query-hint">Tulis tanpa nama, NIM, nomor kontak, atau keterangan pribadi.</small></div>
        ${!session.started ? `<div class="suggested suggested-checks"><span>Contoh</span>${suggested.slice(0,3).map(topic=>`<button type="button" class="chip" data-action="topic" data-index="${topic.index}">${esc(topic.label)}</button>`).join('')}</div>
          ${suggested.length>3 ? `<details class="note-details claim-examples"><summary>Contoh lainnya</summary><div class="suggested suggested-checks">${suggested.slice(3).map(topic=>`<button type="button" class="chip" data-action="topic" data-index="${topic.index}">${esc(topic.label)}</button>`).join('')}</div></details>`:''}` : ''}
        <details class="note-details claim-context"${needsContext?' open':''}><summary>${law?'Konteks kejadian':'Konteks pertanyaan'} <span class="meta">Opsional</span></summary>
          <div class="form-row"><label class="field"><span>${law?'Wilayah atau yurisdiksi':'Fakultas atau cakupan'}</span><input name="scope" maxlength="100" placeholder="${law?'Contoh: Indonesia, Jawa Barat':'Contoh: Fakultas Informatika'}" value="${esc(session.scope)}"></label>
          <label class="field"><span>${law?'Tanggal atau waktu kejadian':'Periode akademik atau waktu kejadian'}</span><input name="period" maxlength="40" placeholder="${law?'Contoh: November 2026':'Contoh: Ganjil 2026/2027'}" value="${esc(session.period)}"></label>
          <label class="field"><span>${law?'Tahap atau konteks umum':'Jenjang, semester, atau tahap'}</span><input name="study" maxlength="70" placeholder="${law?'Contoh: Barang sudah diterima':'Contoh: S1 semester pertama'}" value="${esc(session.study)}"></label></div>
        </details>
        <div class="actions">
          <button class="btn btn-primary" type="submit" name="intent" value="search">${icon('search')} Cari sumber resmi</button>
        </div>
        ${data.ai ? `<details class="note-details claim-ai"${session.formErrorField==='ai-consent'?' open':''}>
          <summary>Analisis dengan AI <span class="meta">Opsional</span></summary>
          ${aiNotice}
          <button class="btn btn-secondary" type="submit" name="intent" value="ai"${session.aiLoading?' disabled':''}>${icon('spark')} ${session.aiLoading?'Menganalisis…':'Jalankan analisis AI'}</button>
        </details>` : aiNotice}
      </form>
      ${session.started ? '</details>' : ''}
      <div class="claim-tools">
        <div class="tabs" role="tablist" aria-label="Panel pemeriksaan" data-active="${activeTabIndex}">${Object.entries(tabs).map(([key,label]) => `<button type="button" class="tab" role="tab" id="tab-${key}" aria-selected="${session.active === key}" tabindex="${session.active === key ? 0 : -1}" aria-controls="claim-panel" data-action="tab" data-tab="${key}">${label}</button>`).join('')}</div>
        ${mobileNoteBarMarkup()}
      </div>
      <section role="tabpanel" id="claim-panel" tabindex="-1" aria-labelledby="tab-${session.active}">${claimPanelContent()}</section>
    </div>${claimNote()}</div>
  </div>`;
}

function claimNoteBody() {
  const selected = sourcePool().find(item => item.id === session.selected);
  const activeSource = selected || currentSource();
  const outdated = session.contextDirty && session.started;
  return `<div class="surface-heading"><h2>Catatan Pemeriksaan</h2></div>
    <dl><div><dt>Pertanyaan</dt><dd>${present(session.query)}</dd></div>
    <div><dt>Konteks</dt><dd>${[session.scope,session.study,session.period].filter(Boolean).map(esc).join(' · ') || 'Belum diisi'}</dd></div>
    ${outdated ? '<div><dt>Rujukan dan draf</dt><dd>Cari sumber lagi untuk memperbarui catatan.</dd></div>' : `<div><dt>Rujukan</dt><dd>${sources().length ? sources().map(item=>item.origin==='internet' ? `<a class="link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>` : `<a class="link" href="${detailHref(item)}">${esc(item.title)}</a>`).join('<br>') : 'Belum dipilih'}</dd></div>
    <div><dt>Sumber pilihan</dt><dd>${selected ? esc(selected.title) : session.selected === 'undecided' ? 'Belum bisa memilih' : 'Belum dipilih'}</dd></div>
    <div><dt>Perlu ditanyakan</dt><dd>${esc(session.aiResult?.missingInformation?.[0]?.description || activeSource?.gap || 'Belum ditentukan')}</dd></div>
    ${session.reason ? `<div><dt>Alasan pilihan</dt><dd>${esc(session.reason)}</dd></div>` : ''}
    <div><dt>Draf konfirmasi</dt><dd>${session.draft ? session.reviewed ? 'Sudah ditinjau' : 'Perlu ditinjau' : 'Belum dibuat'}</dd></div>
    ${session.received.answer ? `<div><dt>Jawaban yang diterima</dt><dd>${esc(session.received.answer)}${session.received.source ? `<br>${esc(session.received.source)}` : ''}${session.received.date ? ` · ${dateLabel(session.received.date)}` : ''}</dd></div>` : ''}`}</dl>
    <details class="note-details"><summary>Penyimpanan catatan</summary><p class="meta">Catatan dan draf tersimpan di halaman dan hilang saat kamu memuat ulang.</p></details>
    <button type="button" class="btn btn-quiet" data-action="clear"${session.started || session.query || session.draft ? '' : ' disabled'}>Hapus catatan</button>`;
}

function claimNote() {
  return `<aside class="surface claim-side stack">${claimNoteBody()}</aside>`;
}

let pendingNoteSync = 0;
function syncNotePanels() {
  if (pendingNoteSync) return;
  pendingNoteSync = requestAnimationFrame(() => {
    pendingNoteSync = 0;
    updateNotePanels();
  });
}

function updateNotePanels() {
  const notePanel = document.querySelector('.claim-side');
  if (notePanel) {
    const open = notePanel.querySelector('.note-details')?.open;
    notePanel.innerHTML = claimNoteBody();
    if (open) notePanel.querySelector('.note-details').open = true;
  }
  const noteStatus = document.getElementById('mobile-note-status');
  if (noteStatus) noteStatus.textContent = mobileNoteSummary();
  const sheetBody = document.getElementById('note-sheet-body');
  if (sheetBody) sheetBody.innerHTML = claimNoteBody();
}

function sourceLink(item, label = 'Buka sumber asli') { return external(item.url,label); }

const sourceStates = {
  available:['Rujukan ada, kesesuaian belum dicek','slim'],
  absent:['Rujukan belum ditemukan','amber'],
  unresolved:['Perlu ditanyakan','amber'],
  unavailable:['Sumber tidak dapat dibuka','amber'],
  unreadable:['Bagian sumber belum dapat diperiksa','amber']
};
const stateBadge = state => badge(...sourceStates[state]);
const evidenceOrigin = name => name === 'internet' ? 'Internet · perlu ditinjau' : name === 'database' ? 'Basis data terkurasi' : 'Katalog bawaan';
function sourceDetails(entry,item) {
  return `<div class="stack proof-detail"><div class="badge-row">${badge(evidenceOrigin(entry.origin || item?.origin || data.origin),entry.origin==='internet'?'amber':'gray')}</div>
    ${proof(entry,item)}${item ? metadata(item) : ''}
    ${item && item.origin!=='internet' ? `<a class="link" href="${detailHref(item)}">Buka detail rujukan</a>` : ''}</div>`;
}

function webPanel(result) {
  const web = result.retrieval?.internet;
  if (!web || web.state==='disabled') return '';
  const verifiedRegulations = web.items.some(item=>item.domain==='law' && item.state==='ok');
  const label = web.state==='out_of_scope' ? 'Topik ini berada di luar cakupan sumber web StudentLaw.' :
    web.state==='empty' ? 'Pencarian belum menemukan publikasi web yang relevan.' :
    web.state==='partial' ? 'Sebagian publikasi atau situs sumber belum dapat diperiksa.' : verifiedRegulations ? 'Identitas peraturan ditemukan di situs resmi.' : 'Cuplikan ditemukan pada situs penerbit.';
  return `<section class="surface stack internet-panel" id="penelusuran-internet" tabindex="-1"><div><h2>Penelusuran internet</h2><p class="muted">${label}</p></div>
    ${web.hosts?.length ? `<p class="meta">Situs diperiksa · ${web.hosts.map(row=>esc(row.host)).join(', ')}</p>` : ''}
    ${web.items.map(item => `<details class="ai-source"><summary>${esc(item.title)}</summary><div class="stack">
      <div class="badge-row">${item.state==='inaccessible' ? stateBadge('unavailable') : item.state==='unreadable' ? stateBadge('unreadable') : badge(item.alreadyCurated?'Tautan katalog diperiksa':'Temuan internet · perlu ditinjau',item.alreadyCurated?'green':'amber')}</div>
      <p class="small">${esc(item.publisher)}${item.checked ? ' · Diakses ' + dateLabel(item.checked) : ''}</p>
      ${item.evidence.map(entry=>proof(entry,item)).join('')}${metadata(item)}
      <div class="actions">${sourceLink(item)}${item.state==='ok' && !item.alreadyCurated ? `<button class="btn btn-secondary" type="button" data-action="web-source" data-id="${esc(item.id)}">Pilih untuk dibandingkan</button>${canEdit()?`<button class="btn btn-secondary" type="button" data-action="web-review" data-id="${esc(item.id)}">Siapkan draf kurasi</button>`:''}`:''}</div>
      </div></details>`).join('')}
    </section>`;
}

// Project a dotted sphere once. Animation moves only the two small SVG groups.
const orbitLayers = (() => {
  const layers = [[],[]];
  for (let index=0; index<44; index+=1) {
    const y = 1 - (index + .5) * 2 / 44;
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    const radius = Math.sqrt(1 - y*y);
    const x = radius * Math.cos(angle);
    const z = radius * Math.sin(angle);
    const height = .86*y - .51*z;
    const depth = .51*y + .86*z;
    layers[depth<0?0:1].push(`<circle cx="${(20+x*15).toFixed(2)}" cy="${(20+height*15).toFixed(2)}" r="${(.76+(.5+depth*.5)*.78).toFixed(2)}" opacity="${(.3+(.5+depth*.5)*.67).toFixed(2)}"/>`);
  }
  return layers.map(dots=>dots.join(''));
})();

function hasGroundedAnalysis(result) {
  return result?.origin === 'ai' && result.status !== 'insufficient' && result.evidence.length > 0;
}

function claimScan() {
  const receipt = session.searchReceipt;
  const result = session.aiResult;
  const pending = session.aiLoading;
  const failed = Boolean(session.aiError);
  const count = receipt?.count ?? 0;
  const grounded = hasGroundedAnalysis(result);
  const hasEvidence = Boolean(result?.evidence.length || result?.retrieval.internet.items.some(item=>item.state==='ok'));
  const fallback = Boolean(result) && !grounded;
  if (!pending && !failed && !result && (!receipt || session.inspected)) return '';
  const sweep = !pending && receipt?.sweep;
  if (!pending && receipt) receipt.sweep = false;
  const state = pending?'pending':failed?'failed':grounded?'complete':fallback?'fallback':count?'found':session.archivedMatch?'archive':'empty';
  const label = {
    pending:'Analisis AI sedang berjalan',
    failed:'Analisis AI belum berhasil',
    complete:'Hasil analisis tersedia',
    fallback:hasEvidence || count ? 'Penelusuran selesai, bukti belum cukup' : 'Penelusuran selesai, rujukan belum ditemukan',
    found:`${count} rujukan katalog siap diperiksa`,
    empty:'Penelusuran selesai, rujukan belum ditemukan',
    archive:'Dokumen arsip ditemukan',
  }[state];
  const detail = pending || failed || grounded
    ? count ? 'Rujukan katalog di bawah bisa langsung dibuka.' : 'Pencarian katalog tidak menemukan rujukan yang cocok.'
    : state === 'found' ? 'Buka publikasi untuk memeriksa bunyi dan cakupan aturan.'
    : state === 'archive' ? 'Periksa statusnya di bawah. Arsip tidak dipakai sebagai bukti aktif.'
    : count || hasEvidence ? 'Periksa sumber yang ada. Informasi ini belum cukup untuk menyimpulkan.'
    : 'Coba nama aturan, unit penerbit, atau kata kunci yang lebih spesifik.';
  const action = pending ? '<button class="btn btn-quiet" type="button" data-action="cancel-ai">Batalkan AI</button>'
    : failed || grounded || (fallback && hasEvidence) ? `<button class="btn btn-quiet" type="button" data-action="jump-ai">${failed?'Lihat kendala':grounded?'Lihat hasil AI':'Lihat catatan sumber'}</button>`
    : state === 'empty' || (fallback && !count) ? '<button class="btn btn-quiet" type="button" data-action="edit-claim">Ubah pertanyaan</button>' : '';
  return `<div class="claim-scan${sweep?' is-sweeping':''}" data-state="${state}" role="group" tabindex="-1" aria-labelledby="claim-scan-title" aria-describedby="claim-scan-description">
    <svg class="claim-scan-icon" viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="currentColor">
      <g class="claim-orbit-back">${orbitLayers[0]}</g><g class="claim-orbit-front">${orbitLayers[1]}</g>
    </svg>
    <div class="claim-scan-copy" role="status"><strong id="claim-scan-title">${label}</strong><p id="claim-scan-description">${detail}</p></div>
    ${action}
  </div>`;
}

function aiAnswer() {
  if (session.aiError) return `<div class="callout amber" id="ai-outcome" tabindex="-1" role="alert">${esc(session.aiError)}</div>`;
  const result = session.aiResult;
  if (!result) return '';
  const grounded = hasGroundedAnalysis(result);
  const byId = new Map(result.evidence.map(row=>[row.id,row]));
  const allSources = [...data.items,...session.webSources];
  const excerpts = ids => ids.map(id=>byId.get(id)).filter(Boolean).map(entry => {
    const item = allSources.find(row=>row.id===entry.sourceId) || result.sources.find(row=>row.id===entry.sourceId);
    return `<details class="ai-source"><summary>${esc(item?.title || entry.title)} · ${esc(entry.location)}</summary>${sourceDetails(entry,item)}</details>`;
  }).join('');
  return `<article class="surface ai-answer stack" id="ai-outcome" tabindex="-1">
    <div class="badge-row">${stateBadge(result.status==='insufficient' && !result.retrieval.warning ? 'absent' : result.evidence.length?'available':'absent')}${badge(grounded?'Analisis berbantuan AI':'Penelusuran sumber','gray')}</div>
    <div><h2>Dasar informasi</h2><h3>${grounded?'Inti klaim':'Catatan penelusuran'}</h3><p class="ai-lede">${esc(result.summary.text)}</p>
    ${[session.scope,session.study,session.period].some(Boolean) ? `<p class="meta">${[session.scope,session.study,session.period].filter(Boolean).map(esc).join(' · ')}</p>` : ''}</div>
    ${result.retrieval.warning ? note(result.retrieval.warning,'amber') : ''}
    ${result.requirements.length ? `<section class="stack"><h3>Syarat yang disebut sumber</h3>${result.requirements.map(row=>`<div class="kt-claim"><p>${esc(row.text)}</p>${excerpts(row.evidenceIds)}</div>`).join('')}</section>` : ''}
    ${result.claims.length ? `<section class="stack"><h3>Bukti yang menjelaskan klaim</h3>${result.claims.map(row=>`<div class="kt-claim stack"><div class="badge-row">${stateBadge('available')}</div><p>${esc(row.statement)}</p>
    ${row.scope ? `<p class="meta">Cakupan · ${esc(row.scope)}</p>` : ''}${row.limitation ? `<p class="small muted">${esc(row.limitation)}</p>` : ''}${excerpts(row.evidenceIds)}</div>`).join('')}</section>` : excerpts(result.summary.evidenceIds.length ? result.summary.evidenceIds : result.evidence.map(row=>row.id))}
    ${result.missingInformation.length ? `<section class="callout amber kt-missing stack"><div>${stateBadge('unresolved')}<h3>Informasi yang belum jelas</h3></div><ul>${result.missingInformation.map(row=>`<li>${esc(row.description)}</li>`).join('')}</ul></section>` : ''}
    <p class="meta">${evidenceOrigin(result.retrieval.database.origin)} · ${result.retrieval.database.sourceCount} rujukan dengan bukti</p>
    <div class="actions">${result.kt2.available || sources().length>1 ? `<button class="btn btn-secondary" type="button" data-action="tab" data-tab="compare">${result.kt2.comparison?'Lihat Banding Konteks AI':'Bandingkan sumber'}</button>`:''}
    ${result.kt3.available ? `<button class="btn btn-secondary" type="button" data-action="tab" data-tab="confirm">Susun pertanyaan dari catatan</button>`:''}
    ${result.retrieval.internet.state!=='disabled'?'<a class="btn btn-quiet" href="#penelusuran-internet">Lihat hasil web</a>':''}<a class="btn btn-quiet" href="/informasi">Cari lagi di katalog</a></div>
    </article>`;
}

const termsGuide = {'PRS':'Perubahan Rencana Studi','UPPS':'Unit Pengelola Program Studi','SKS':'Satuan Kredit Semester','IPS':'Indeks Prestasi Semester','BPP':'Biaya Penyelenggaraan Pendidikan','TAK':'Transkrip Aktivitas Kemahasiswaan','EPrT':'English Proficiency Test','RPL':'Rekognisi Pembelajaran Lampau','WRAP':'Work-Ready Programs','UKM':'Unit Kegiatan Mahasiswa','PPKPT':'Pencegahan dan Penanganan Kekerasan di Perguruan Tinggi'};
function glossary(item) {
  const content = [item.requirement,item.summary,...sourceEvidence(item).map(row=>row.text)].join(' ');
  const found = Object.entries(termsGuide).filter(([key])=>new RegExp('\\b'+key+'\\b').test(content));
  return found.length ? `<details class="note-details"><summary>Arti istilah</summary><dl>${found.map(([key,value])=>`<dt>${key}</dt><dd>${value}</dd>`).join('')}</dl></details>`:'';
}

// A changed question invalidates the work across all three tabs, not just the evidence view.
function claimPanelContent() {
  const inspectingOriginal = session.active === 'evidence' && session.inspected;
  if (session.contextDirty && session.started && !inspectingOriginal) {
    return `<article class="surface stack"><h2>Perbarui hasil penelusuran</h2><p>Pertanyaan atau konteks sudah berubah. Cari sumber resmi lagi sebelum membandingkan rujukan atau menyusun konfirmasi.</p><button type="button" class="btn btn-secondary" data-action="edit-claim">Kembali ke pertanyaan</button></article>`;
  }
  return {evidence,compare,confirm}[session.active]();
}

function evidence() {
  const item = currentSource();
  const archive = !item && data.items.find(source=>source.id===session.archivedMatch && source.historical);
  const domain = claimDomain(session.domain,[session.query,session.scope].join(' '));
  const lead = session.started && !session.inspected && session.query ?
    selectEvidence(sourcesForDomain(data.items,domain),session.query,session.sourceIds,session)[0] : null;
  const leadInCurrent = Boolean(lead && lead.sourceId === item?.id);
  const keyDetails = lead ? [lead.title,lead.version].filter(Boolean).map(esc).join(' · ') : '';
  const quickProof = lead && !leadInCurrent ? `<section class="surface stack quick-proof" id="quick-proof" tabindex="-1"><div><h2>Cuplikan terkait</h2><p class="meta">${keyDetails}</p></div>${proof(lead,{url:lead.url})}</section>` : '';
  const ai = claimAiResults();
  if (session.unsupportedMessage) return empty('Pertanyaan ini tidak bisa ditelusuri',session.unsupportedMessage,
    '<button class="btn btn-primary" type="button" data-action="edit-claim">Ubah pertanyaan</button>','info');
  const scan = `<div id="claim-scan-slot">${claimScan()}</div>`;
  if (archive) return `<div class="stack claim-evidence-flow">${scan}<article class="surface stack source-inspection">
    <div><div class="badge-row">${badge('Dokumen historis','amber')}</div>
    <h2 id="source-evidence-title" tabindex="-1">${esc(archive.title)}</h2><p class="muted">${esc(archive.publisher)}</p></div>
    <p>${esc(archive.summary || archive.description)}</p>
    <p class="muted">Entri arsip tidak pernah digunakan sebagai bukti analisis untuk aturan yang berlaku sekarang.</p>
    <div class="actions">${sourceLink(archive)}<a class="btn btn-secondary" href="/peraturan">Lihat pustaka peraturan</a></div>
  </article>${ai}</div>`;
  if (!item) return `<div class="stack claim-evidence-flow">${scan}${quickProof}${session.started ?
    `<article class="surface stack">${stateBadge('absent')}<h2>Hasil penelusuran</h2><p>Katalog belum menemukan rujukan untuk pertanyaan ini.</p>
      <section class="callout amber kt-missing">${stateBadge('unresolved')}<h3>Informasi yang belum jelas</h3><p>Cakupan, waktu berlaku, atau prosedur yang menjawab pertanyaan masih perlu diperiksa.</p></section>
      <div class="actions"><a href="/informasi" class="btn btn-secondary">Cari lagi di katalog</a><button type="button" class="btn btn-secondary" data-action="tab" data-tab="confirm">Susun pertanyaan dari catatan</button></div></article>` :
    empty('Mulai dari pertanyaan atau sumber','Masukkan pertanyaan atau buka satu dokumen dari portal.',
      '<a href="/informasi" class="btn btn-secondary">Jelajahi sumber</a>', 'file')}${ai}</div>`;
  const entries = sourceEvidence(item);
  const matchingQuote = leadInCurrent && entries.find(entry=>entry.id === lead.id && entry.kind === 'Kutipan sumber');
  const primaryProof = matchingQuote || entries.find(entry=>entry.kind === 'Kutipan sumber') || entries[0];
  const source = `<article class="surface stack source-inspection"><div><div class="badge-row">${stateBadge(entries.length?'available':'unreadable')}${badge(evidenceOrigin(item.origin || data.origin),'gray')}</div>
    <h2 id="source-evidence-title" tabindex="-1">${esc(item.title)}</h2><p class="muted">${esc(item.publisher)} · ${present(item.scope)}</p></div>
    ${sources().length > 1 ? `<label class="field"><span>Rujukan yang diperiksa</span><select data-change="primary">${sources().map(row => `<option value="${esc(row.id)}"${row.id === item.id ? ' selected' : ''}>${esc(row.title)}</option>`).join('')}</select></label>` : ''}
    <div><h3>Ringkasan sumber</h3><p>${esc(item.summary || item.description || 'Periksa cuplikan serta publikasi asal.')}</p></div>
    ${item.requirement || primaryProof ? `<section class="stack evidence-conditions"><div><h3>${item.requirement?'Syarat yang disebut sumber':'Bagian sumber yang relevan'}</h3>${item.requirement?`<p>${esc(item.requirement)}</p>`:''}</div>
      ${primaryProof ? proof(primaryProof,item) : ''}</section>` : ''}
    ${item.gap ? `<div class="callout amber">${stateBadge('unresolved')}<p>${esc(item.gap)}</p></div>` : ''}
    <div class="date-pair"><div><span>Terbit publikasi</span><strong>${dateLabel(item.published)}</strong></div><div><span>Mulai berlaku aturan</span><strong>${dateLabel(item.effective)}</strong></div></div>
    ${entries.filter(entry=>entry!==primaryProof).map(entry => `<details class="ai-source"><summary>${esc(entry.location)}</summary>${sourceDetails({...entry,origin:item.origin || data.origin},item)}</details>`).join('')}
    <div class="actions">${sourceLink(item)}${item.guideUrl ? external(item.guideUrl,'Baca versi web') : ''}
    ${item.gap?'<button class="btn btn-secondary" type="button" data-action="tab" data-tab="confirm">Susun pertanyaan dari catatan</button>':''}
    ${sources().length>1?`<button class="btn btn-secondary" type="button" data-action="return-compare">Kembali ke Banding Konteks</button>`:''}</div>
    <details class="note-details"><summary>Metadata sumber</summary>${metadata(item)}</details>${glossary(item)}
    </article>`;
  return `<div class="stack claim-evidence-flow">${scan}${session.inspected ? source : quickProof + source}${ai}</div>`;
}

function claimAiResults() {
  const content = aiAnswer() + (session.aiResult ? webPanel(session.aiResult) : '');
  return `<div id="claim-ai-results" class="stack"${content?'':' hidden'}>${content}</div>`;
}

function refreshClaimAiResults(focusOutcome) {
  const scan = document.getElementById('claim-scan-slot');
  const results = document.getElementById('claim-ai-results');
  if (!scan || !results) return;
  const layers = [['.claim-orbit-front',12],['.claim-orbit-back',8]];
  const phase = !reduceMotion.matches && scan.querySelector('[data-state="pending"]')
    ? layers.map(([selector])=>{
      const animated = scan.querySelector(selector);
      const value = animated ? getComputedStyle(animated).transform : 'none';
      if (value==='none' || typeof DOMMatrixReadOnly!=='function') return null;
      const matrix = new DOMMatrixReadOnly(value);
      return Math.atan2(matrix.b,matrix.a)*180/Math.PI;
    }) : [];
  scan.innerHTML = claimScan();
  for (const [i,angle] of phase.entries()) {
    if (!Number.isFinite(angle)) continue;
    const [selector,travel] = layers[i];
    scan.querySelector(selector)?.animate?.(
      [{transform:`rotate(${angle}deg)`},{transform:`rotate(${angle+travel}deg)`}],
      {duration:240,easing:'cubic-bezier(.22,.7,.25,1)',fill:'forwards'}
    );
  }
  results.outerHTML = claimAiResults();
  if (focusOutcome) scan.querySelector('.claim-scan')?.focus({preventScroll:true});
}

function contextMatch(value, context, period = false) {
  if (!value || !context) return '';
  const a = value.toLowerCase();
  const b = context.toLowerCase();
  if (period) {
    if (/^(pedoman|publikasi)\b/.test(a)) return 'Tahun dokumen, bukan periode berlaku';
    const yearA = a.match(/\d{4}(?:\/\d{4})?/);
    const yearB = b.match(/\d{4}(?:\/\d{4})?/);
    if (!yearA || !yearB) return '';
    if (yearA[0] !== yearB[0]) {
      return yearA[0].startsWith(yearB[0]) || yearB[0].startsWith(yearA[0]) ? 'Perlu dicocokkan' : 'Berbeda';
    }
    const semesterA = a.match(/ganjil|genap/)?.[0];
    const semesterB = b.match(/ganjil|genap/)?.[0];
    if (semesterA && semesterB && semesterA !== semesterB) return 'Berbeda';
    return semesterB && !semesterA ? 'Tahun sesuai' : 'Sesuai';
  }
  if (/universitas/.test(a) && /fakultas/.test(b)) return 'Cakupan universitas';
  return a.includes(b) || b.includes(a) ? 'Sesuai' : 'Berbeda';
}

function compare() {
  const [first,second] = sources();
  const domain = claimDomain(session.domain,[session.query,session.scope].join(' '));
  const evidence = first && second && !session.comparisonManual
    ? selectEvidence(sourcesForDomain(data.items,domain),session.query,session.sourceIds,session) : [];
  const basis = comparisonBasis(first,second,session.query,evidence);
  const result = session.aiResult;
  const kt2 = result?.origin==='ai' ? result.kt2.comparison : null;
  const model = !session.contextDirty && first && second && kt2?.sourceIds.includes(first.id) && kt2?.sourceIds.includes(second.id) ? kt2 : null;
  const showPair = Boolean(first && second && (model || session.comparisonManual || basis==='related'));
  const [a,b] = showPair ? [first,second] : [first,null];
  const options = (chosen,excluded) => `<option value="">Pilih sumber</option>${sourcePool().filter(item=>item.id!==excluded).map(item=>`<option value="${esc(item.id)}"${chosen===item.id?' selected':''}>${esc(item.title)}${item.origin==='internet'?' (Internet)':''}</option>`).join('')}`;
  const rows = [
    ['Fakultas / cakupan',item=>item.scope,session.scope],
    ['Periode',item=>item.period,session.period,true],
    ['Semester studi',item=>item.semester,session.study,false,semesterMatch],
    ['Pihak layanan',item=>(item.serviceIds ?? []).map(id=>services.find(row=>row.id===id)?.name).filter(Boolean).join(' · ')]
  ];
  const other = [['Penerbit',item=>item.publisher],['Terbit publikasi',item=>item.published ? dateLabel(item.published) : ''],
    ['Mulai berlaku aturan',item=>item.effective ? dateLabel(item.effective) : ''],
    ['Persyaratan',item=>item.requirement],['Yang belum dijelaskan',item=>item.gap]];
  const row = ([label,value,context,period,matcher=contextMatch]) => `<div class="compare-row" role="row"><strong class="compare-aspect" role="rowheader">${label}</strong>${[a,b].map((item,index)=>{
    const resolved = value(item);
    const match = resolved && context ? matcher(resolved,context,period) : '';
    const text = resolved ? esc(resolved) : 'Tidak dijelaskan';
    return `<div class="compare-value" role="cell"><span class="mobile-label">Sumber ${index?'B':'A'}</span>${text}
    ${match ? '<br>' + badge(match,match==='Berbeda'?'amber':match==='Sesuai'?'green':'gray') : ''}</div>`;
  }).join('')}</div>`;
  const citations = new Map((result?.evidence ?? []).map(entry=>[entry.id,entry]));
  const generatedRows = () => model.rows.map(({aspect,cells})=>`<div class="compare-row" role="row"><strong class="compare-aspect" role="rowheader">${esc(aspect)}</strong>${[a,b].map((item,i)=>{
    const cell = cells[model.sourceIds.indexOf(item.id)];
    return `<div class="compare-value" role="cell"><span class="mobile-label">Sumber ${i?'B':'A'}</span>${cell
      ? `<p>${esc(cell.text)}</p>${cell.evidenceIds.map(id=>citations.get(id)).filter(Boolean).map(entry=>`<details class="ai-source"><summary>Bukti · ${esc(entry.location)}</summary>${sourceDetails(entry,item)}</details>`).join('')}`
      : '<p class="muted">Tidak ditemukan di cuplikan yang diperiksa.</p>'}</div>`;
  }).join('')}</div>`).join('');
  const sourceLabel = (item,index) => `<div class="source-card"><div class="badge-row">${badge('Sumber ' + index)}${badge(evidenceOrigin(item.origin || data.origin),item.origin==='internet'?'amber':'gray')}</div><h3>${esc(item.title)}</h3>
    <div class="actions"><button class="btn btn-secondary" type="button" data-action="inspect" data-id="${esc(item.id)}">Periksa bukti ${index}</button>${sourceLink(item,'Buka sumber ' + index)}</div></div>`;
  const selectSources = `<form class="stack" data-form="compare"><div class="form-row"><label class="field"><span>Sumber A</span><select name="a">${options(a?.id,b?.id)}</select></label><label class="field"><span>Sumber B</span><select name="b">${options(b?.id,a?.id)}</select></label></div>
    <button type="submit" class="btn btn-secondary">Bandingkan</button></form>`;
  return `<article class="surface stack"><div><h2>Banding konteks</h2><p class="muted">Cocokkan fakultas, periode, semester studi, dan pihak layanan sebelum menentukan rujukan.</p>
    ${[session.scope,session.study,session.period].some(Boolean)?`<p class="meta">Konteksmu · ${[session.scope,session.study,session.period].filter(Boolean).map(esc).join(' · ')}</p>`:''}</div>
    ${session.unsupportedMessage ? note(session.unsupportedMessage,'amber') : session.aiLoading ? note('AI sedang menyiapkan analisis. Kamu masih bisa memeriksa rujukan yang sudah tersedia.') : ''}
    ${data.ai && !session.aiLoading && !session.unsupportedMessage && !model ? '<div class="actions"><button class="btn btn-secondary" type="button" data-action="prepare-compare-ai">Siapkan Banding Konteks dengan AI</button></div>' : ''}
    ${a && b ? `<div class="compare-mobile-source-names" aria-label="Nama sumber yang dibandingkan"><p><strong>A</strong> ${esc(a.title)}</p><p><strong>B</strong> ${esc(b.title)}</p></div>
      ${[a,b].filter(item=>/merujuk Pedoman Akademik 2024|untuk ketentuan yang berlaku sejak/i.test(item.gap || '')).slice(0,1).map(item=>note(item.gap,'amber')).join('')}
      ${!model && basis==='weak' ? note('Rujukan ini dipilih manual. Belum jelas apakah keduanya membahas hal yang sama. Periksa bunyi sumber sebelum menentukan pilihan.','amber') : '<p class="small muted">Bandingkan cakupan dan periode. Sumber yang lebih baru belum tentu berlaku untuk situasimu.</p>'}
      <div><h3>${model?'Perbandingan disusun AI':'Perbandingan manual'}</h3><p class="small muted">${model ? 'AI menyusun aspek dari cuplikan resmi. Buka bukti pada tiap poin untuk memeriksa konteksnya.' : result ? 'AI belum menemukan dua sumber dengan bukti yang cukup untuk dibandingkan. Tabel ini menampilkan data katalog.' : 'Tabel ini menampilkan data katalog. Jalankan analisis AI untuk perbandingan berdasarkan isi bukti.'}</p></div>
      <div class="comparison" role="table" aria-label="Perbandingan konteks">
        <div class="compare-row compare-head" role="row"><strong role="columnheader">Aspek</strong><strong role="columnheader"><span>Sumber A</span>${esc(a.title)}</strong><strong role="columnheader"><span>Sumber B</span>${esc(b.title)}</strong></div>
        <div role="rowgroup">${rows.slice(0,2).map(row).join('')}</div>
        ${model ? `<div role="rowgroup" aria-label="Aspek dari bukti">${generatedRows()}</div>` : ''}</div>
      <details class="note-details"><summary>Lihat semester, jenis dokumen, dan pihak layanan</summary><div class="comparison comparison-secondary" role="table" aria-label="Semester, jenis dokumen, dan pihak layanan">${[['Peran publikasi',item=>item.category || item.sourceType],...rows.slice(2)].map(row).join('')}</div></details>
      <details class="note-details"><summary>Lihat aspek lainnya</summary><div class="comparison comparison-secondary" role="table" aria-label="Rincian sumber">${other.map(row).join('')}</div></details>
      <div class="form-row compare-sources">${sourceLabel(a,'A')}${sourceLabel(b,'B')}</div>
      ${a.authority!==b.authority ? note('Fungsi publikasinya berbeda. Aturan memuat ketentuan; pengumuman atau panduan bisa menjelaskan pelaksanaannya. Cek isi keduanya.') : ''}
      ${basis!=='weak' && session.aiResult?.evidence?.some(e=>e.sourceId===a.id) && session.aiResult?.evidence?.some(e=>e.sourceId===b.id) && session.aiResult?.missingInformation?.length?`<div class="callout amber">${stateBadge('unresolved')}<p>${esc(session.aiResult.missingInformation[0].description)}</p></div>`:''}
      <form class="stack" data-form="choice"><fieldset class="choice-set"><legend>Sumber yang lebih sesuai dengan situasimu</legend><div class="choices">${[[a.id,'Sumber A'],[b.id,'Sumber B'],['undecided','Belum bisa memilih']].map(([value,label])=>`<label class="choice"><input type="radio" name="selected" value="${esc(value)}"${session.selected===value?' checked':''}>${label}</label>`).join('')}</div></fieldset>
        <label class="field"><span>Alasan pilihan <small>(opsional)</small></span><textarea name="reason" data-input="comparison-reason" maxlength="250" placeholder="Misalnya periode dan cakupannya sesuai">${esc(session.reason)}</textarea></label>
        <div class="actions"><button class="btn btn-primary" type="submit">Simpan pilihan</button><button class="btn btn-secondary" type="button" data-action="compare-confirm">Susun pertanyaan dari catatan</button></div></form>
        <details class="note-details"><summary>Ganti sumber yang dibandingkan</summary>${selectSources}</details>` :
        `<section class="callout stack" aria-label="Status perbandingan"><div><h3>${session.started?'Belum ada dua rujukan yang layak dibandingkan':'Belum ada rujukan untuk dibandingkan'}</h3><p>${first ? 'Ada hasil pencarian, tetapi belum cukup untuk menyandingkan dua publikasi untuk pertanyaan ini.' : 'Mulai dari pertanyaan yang spesifik atau pilih dua publikasi yang membahas situasi yang sama.'}</p></div>
        <div class="actions">${first ? `<button class="btn btn-secondary" type="button" data-action="inspect" data-id="${esc(first.id)}">Periksa rujukan awal</button>` : ''}
        <button class="btn btn-quiet" type="button" data-action="edit-claim">${session.started?'Perjelas pertanyaan':'Tulis pertanyaan'}</button></div></section>
        <details class="note-details"><summary>Pilih rujukan sendiri</summary>${selectSources}</details>`}
    </article>`;
}

function confirmationSource() {
  return sources().find(item=>item.id===session.selected) ?? sources()[0];
}

function pickRecipients() {
  const term = [session.query,session.scope,confirmationSource()?.title].join(' ');
  const fromAnalysis = session.aiResult?.kt3?.recipientIds ?? [];
  const contextual = confirmationSource()?.serviceIds ?? [];
  const domain = claimDomain(session.domain,[session.query,session.scope].join(' '));
  const available = sourcesForDomain(services,domain);
  const order = [...contextual,...fromAnalysis,...findSources(available,term).map(item=>item.id),...available.map(item=>item.id)];
  return [...new Set(order)].map(id=>available.find(item=>item.id===id)).filter(Boolean);
}

const messageFields = [['situation','Situasi'],['reading','Yang dibaca'],['unclear','Yang belum jelas'],['question','Pertanyaan']];

function makeDraft() {
  const recipient = services.find(item=>item.id===session.recipient);
  if (!recipient) { session.draftFields = null; return ''; }
  const source = confirmationSource();
  const context = [session.scope,session.study,session.period].filter(Boolean).join(' · ');
  const query = session.query.trim();
  const question = session.aiResult?.kt3?.question || (query && (query.endsWith('?') ? query :
    `Bisakah Bapak/Ibu menjelaskan ketentuan terkait “${query.replace(/[.!]+$/,'')}”?`));
  session.draftFields = {
    situation:context ? `Saya memerlukan konfirmasi untuk ${context}.` : '',
    reading:source ? `Saya membaca “${source.title}” dari ${source.publisher}${source.period?' ('+source.period+')':''}.` : '',
    unclear:session.aiResult?.missingInformation?.[0]?.description || source?.gap || '',
    question:question || 'Bisakah Bapak/Ibu menjelaskan ketentuan dan prosedur yang berlaku?'
  };
  return composeDraft();
}

function composeDraft() {
  const recipient = services.find(item=>item.id===session.recipient);
  if (!recipient || !session.draftFields?.question?.trim()) return '';
  const fields = session.draftFields;
  const question = fields.question.trim();
  const message = [fields.situation,fields.reading,fields.unclear ? 'Yang ingin saya pastikan: ' + fields.unclear : '',
    question.endsWith('?') ? question : question.replace(/[.!]+$/,'') + '?'].map(value=>value.trim()).filter(Boolean);
  return `Yth. ${recipient.short},\n\n${message.join('\n\n')}\n\nTerima kasih.`;
}

function confirm() {
  if (session.unsupportedMessage) return empty('Tidak ada draf untuk pertanyaan ini',session.unsupportedMessage,
    '<button class="btn btn-primary" type="button" data-action="edit-claim">Ubah pertanyaan</button>','info');
  const recipient = services.find(item=>item.id===session.recipient);
  const options = pickRecipients();
  return `<article class="surface stack"><div><h2>Bantuan konfirmasi</h2><p class="muted">Pilih pihak yang sesuai, susun pertanyaan, lalu tinjau penerima dan isi.</p></div>
    <label class="field"><span>Pihak yang dituju</span><select id="recipient" data-change="recipient"><option value="">Pilih unit layanan</option>
    ${options.map(item=>`<option value="${esc(item.id)}"${item.id===recipient?.id?' selected':''}>${esc(item.name)}</option>`).join('')}</select></label>
    ${recipient ? `<div class="source-card"><h3>${esc(recipient.name)}</h3><p class="small">${esc(recipient.description)}</p><p class="meta">${esc(recipient.scope)} · Kanal diperiksa ${dateLabel(recipient.checked)}</p>${external(recipient.url,'Buka kanal layanan')}</div>
      <section class="stack draft-fields"><h3>Susun pesan</h3><div class="field"><span>Kepada</span><p>${esc(recipient.name)}</p></div>
      ${messageFields.map(([key,label])=>`<div class="field"><label for="draft-${key}">${label}</label><textarea id="draft-${key}" data-input="draft-field" data-field="${key}" maxlength="${key==='question'?600:450}">${esc(session.draftFields?.[key])}</textarea></div>`).join('')}
      <div class="actions"><button class="btn btn-secondary" type="button" data-action="preview-draft">Tinjau pesan</button><button class="btn btn-quiet" type="button" data-action="generate">Isi ulang dari catatan</button></div></section>
      <section class="draft-preview stack"><h3 id="draft-preview-heading" tabindex="-1">Pratinjau pesan</h3><p id="draft-preview">${esc(session.draft || 'Isi pertanyaan untuk menampilkan pratinjau.')}</p>
      <label class="checkline"><input type="checkbox" id="reviewed" data-change="review"${session.reviewed?' checked':''}${session.draft.trim()?'':' disabled'}><span>Saya sudah meninjau penerima, konteks, dan isi pesan.</span></label>
      <button type="button" id="copy" class="btn btn-primary" data-action="copy"${session.reviewed?'':' disabled'}>${icon('copy')} Salin pesan</button>
      ${session.confirmMessage ? `<div role="status">${note(session.confirmMessage,'success')}</div>` : ''}</section>` : note('Pilih pihak yang relevan untuk menyiapkan draf berdasarkan catatanmu.')}
    <details class="note-details"${session.received.answer?' open':''}><summary>Catat jawaban yang diterima</summary><form class="stack received-form" data-form="received">
    <label class="field"><span>Jawaban</span><textarea name="answer" maxlength="600">${esc(session.received.answer)}</textarea></label>
    <div class="form-row"><label class="field"><span>Sumber konfirmasi</span><input name="source" maxlength="130" value="${esc(session.received.source)}"></label>
    <label class="field"><span>Tanggal</span><input type="date" name="date" value="${esc(session.received.date)}"></label></div>
    <button class="btn btn-secondary">Simpan di catatan</button></form></details>
    </article>`;
}
const cmsFields = [
  ['title','Judul',160,true],['publisher','Penerbit',110,true],['url','URL publikasi asli (HTTPS)',450,true,'url'],
  ['sourceType','Jenis rujukan',60],['scope','Cakupan',100,true],['period','Periode',60],['version','Versi rujukan',100],
  ['published','Tanggal terbit',10,false,'date'],['effective','Tanggal mulai berlaku',10,false,'date'],
  ['checked','Tanggal pemeriksaan sumber',10,false,'date'],['reviewDue','Pemeriksaan berikutnya',10,false,'date'],
  ['rights','Hak penggunaan',180,true],['tags','Kata kunci pencarian',210],
  ['description','Deskripsi singkat',400,true,'textarea'],['summary','Ringkasan editorial',1400,false,'textarea'],
  ['requirement','Syarat yang disebut',600,false,'textarea'],['gap','Batas informasi',600,false,'textarea'],
  ['quote','Kutipan yang diizinkan',400,false,'textarea'],['location','Lokasi kutipan di sumber',200]
];
const stateNames = {draft:'Draf',review:'Menunggu tinjauan',published:'Terbit',archived:'Arsip'};
const canEdit = () => ['owner','editor'].includes(data.role);
const canReview = () => ['owner','reviewer'].includes(data.role);

function management() {
  const heading = `${mobileBackBar('/portal', 'Beranda')}<div class="page-head"><p class="eyebrow">Administrasi</p><h1>Kelola konten</h1><p class="lede">Siapkan sumber, tinjau metadata, dan terbitkan ke portal.</p>${data.role?`<div class="badge-row cms-role-badge">${badge(roleLabels[data.role],'green')}</div>`:''}</div>`;
  if (!data.role) return `<div class="wrap page">${heading}${empty('Ruang pengelola',data.identity.signedIn
    ? 'Akun ini memiliki akses mahasiswa. Peran redaksi ditetapkan oleh Administrator.'
    : 'Masuk dengan akun ' + providerLabel() + ' yang diberi peran redaksi.',
    '<div class="actions centered"><a class="btn btn-primary" href="/masuk?peran=editor">Pilih peran masuk</a><a class="btn btn-secondary" href="/portal">Buka portal</a></div>','shield')}${cms.error ? note(cms.error,'amber') : ''}</div>`;
  const formValue = cms.edit?.data ?? {};
  const form = cms.edit ? `<form class="surface stack" data-form="cms"><h2>${cms.edit.source_id ? 'Sunting draf' : 'Buat draf'}</h2>
    <label class="field"><span>Kategori</span><select name="category">${categories.map(item => `<option${item === formValue.category ? ' selected' : ''}>${item}</option>`).join('')}</select></label>
    <label class="field"><span>Topik</span><select name="topic"><option value="">Pilih topik</option>${topics.map(item => `<option${item === formValue.topic ? ' selected' : ''}>${item}</option>`).join('')}</select></label>
    <div class="form-row">${cmsFields.map(([name,label,max,required,type = 'text']) => `<label class="field${type === 'textarea' ? ' field-wide' : ''}"><span>${label}</span>${type === 'textarea'
      ? `<textarea name="${name}" maxlength="${max}"${required ? ' required' : ''}>${esc(formValue[name])}</textarea>`
      : `<input name="${name}" type="${type}" maxlength="${max}" value="${esc(formValue[name])}"${required ? ' required' : ''}>`}</label>`).join('')}</div>
    <label class="checkline"><input type="checkbox" name="indexed"${formValue.indexed ? ' checked' : ''}><span>Kutipan sudah diperiksa dan boleh digunakan untuk analisis.</span></label>
    <div class="actions"><button class="btn btn-primary" ${cms.pending ? 'disabled' : ''}>Simpan draf</button><button class="btn btn-secondary" type="button" data-action="cms-cancel">Tutup</button></div></form>` : '';
  const unavailable = new Set((cms.rows ?? []).map(row => row.source_id));
  const eligible = official.filter(item => !unavailable.has(item.id));
  const seedForm = canEdit() && eligible.length && !cms.edit && cms.rows !== null ? `<form class="surface stack" data-form="cms-import">
    <div><h2>Revisi rujukan katalog</h2><p class="muted">Perubahan dipublikasikan setelah peninjauan.</p></div>
    <label class="field"><span>Rujukan</span><select name="sourceId"><option value="">Pilih rujukan terbit</option>${eligible.map(item => `<option value="${esc(item.id)}">${esc(item.title)}</option>`).join('')}</select></label>
    <button class="btn btn-secondary" ${cms.pending?'disabled':''}>Buat draf revisi</button></form>` : '';
  return `<div class="wrap page stack">${heading}${data.role==='owner'?manageRoles():''}${cms.error ? `<div id="cms-error" role="alert" tabindex="-1">${note(cms.error,'amber')}</div>` : ''}${form}${seedForm}
    <section class="surface"><div class="section-head"><h2>Versi konten</h2>${canEdit() && !cms.edit ? '<button class="btn btn-primary" type="button" data-action="cms-new">Buat draf</button>' : ''}</div>
    ${cms.rows === null ? '<p class="muted">Memuat versi konten…</p>' : cms.rows.length ? `<div class="cms-table">${cms.rows.map(cmsRow).join('')}</div>` :
      '<p class="muted">Konten kurasi dari CMS akan muncul di sini. Sumber bawaan portal sudah tersedia di katalog.</p>'}</section></div>`;
}

function manageRoles() {
  return `<section class="surface stack" aria-labelledby="role-admin-title"><div><h2 id="role-admin-title">Kelola peran redaksi</h2>
    <p class="muted">Tetapkan peran berdasarkan email akun ${providerLabel()}. Akses berlaku hanya untuk peran yang dipilih Administrator.</p></div>
    ${roleAssignments.error ? `<div role="alert">${note(roleAssignments.error,'amber')}</div>` : ''}
    <form class="role-admin-form" data-form="cms-role">
      <label class="field"><span>Email akun ${providerLabel()}</span><input id="cms-role-email" type="email" name="email" maxlength="254" placeholder="nama@kampus.ac.id" value="${esc(roleAssignments.form?.email ?? '')}" required></label>
      <label class="field"><span>Peran</span><select name="role"><option value="editor">Editor</option><option value="reviewer"${roleAssignments.form?.role==='reviewer'?' selected':''}>Peninjau</option></select></label>
      <button class="btn btn-primary" ${roleAssignments.pending?'disabled':''}>Simpan peran</button>
    </form>
    ${roleAssignments.rows===null ? '<p class="meta">Memuat daftar peran…</p>' :
      roleAssignments.rows.length ? `<div class="cms-table">${roleAssignments.rows.map(row=>`<div class="cms-row"><div><strong>${esc(row.email)}</strong><p class="meta">${esc(roleLabels[row.role])}</p></div>
        <button type="button" class="btn btn-secondary" data-action="role-remove" data-email="${esc(row.email)}" aria-label="Cabut peran ${esc(row.email)}" ${roleAssignments.pending?'disabled':''}>Cabut peran</button></div>`).join('')}</div>`
      : '<p class="meta">Belum ada akun Editor atau Peninjau yang ditambahkan.</p>'}</section>`;
}

async function loadRoles() {
  roleAssignments.pending = true;
  try {
    roleAssignments.rows = (await api('/api/cms/roles')).rows;
  } catch (error) {
    roleAssignments.rows = [];
    roleAssignments.error = error.message;
  } finally {
    roleAssignments.pending = false;
    if (route().path==='/kelola') render();
  }
}

async function editRole(change) {
  if (roleAssignments.pending || data.role!=='owner') return;
  roleAssignments.pending = true;
  roleAssignments.error = '';
  if (change.action==='grant') roleAssignments.form = change;
  render();
  try {
    await api('/api/cms/roles',change);
    roleAssignments.rows = (await api('/api/cms/roles')).rows;
    if (change.action==='grant') roleAssignments.form = null;
    toast(change.action==='grant'?'Peran disimpan.':'Peran dicabut.');
  } catch (error) {
    roleAssignments.error = error.message;
  } finally {
    roleAssignments.pending = false;
    if (route().path==='/kelola') render('cms-role-email');
  }
}

function cmsRow(row) {
  const button = (name,label) => `<button type="button" class="btn btn-secondary" data-action="${name}" data-id="${esc(row.source_id)}" data-revision="${row.revision}"${cms.pending ? ' disabled' : ''}>${label}</button>`;
  let actions = '';
  if (row.state === 'draft' && canEdit()) actions += button('cms-edit','Sunting') + button('cms-submit','Ajukan tinjauan');
  if (row.state === 'review' && canReview()) actions += button('cms-preview','Lihat isi') + button('cms-publish','Terbitkan') + button('cms-return','Kembalikan ke draf');
  if (row.state === 'published' && canEdit() && !cms.rows.some(other => other.source_id === row.source_id && ['draft','review'].includes(other.state))) actions += button('cms-revise','Buat revisi');
  return `<div class="cms-row"><div><h3>${esc(row.data.title)}</h3><p class="meta">${esc(row.data.category)} · Revisi ${row.revision} · ${stateNames[row.state]}${row.data.reviewDue ? ` · Tinjau ${dateLabel(row.data.reviewDue)}` : ''}</p></div><div class="actions">${actions}</div></div>`;
}

async function api(url, data, signal) {
  const response = await fetch(url, data === undefined ? {signal} : {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),signal});
  const output = await response.json();
  if (!response.ok) throw new Error(output.message || 'Permintaan belum berhasil.');
  return output;
}

async function refreshData(signal) {
  const output = await api('/api/catalogue',undefined,signal);
  data.items = mergeCatalogue(official,output.items);
  Object.assign(data,{ai:output.ai,aiState:output.aiState || (output.ai ? 'ready' : 'unconfigured'),internet:output.internet,origin:output.origin || 'bundle',aiProvider:output.aiProvider || data.aiProvider,authProvider:output.authProvider || 'google',authReady:Boolean(output.authReady),role:output.role,identity:output.identity ?? data.identity,connected:true});
}

async function loadCms() {
  cms.pending = true;
  try {
    cms.rows = (await api('/api/cms')).rows;
    cms.error = '';
  } catch (error) {
    cms.rows = [];
    cms.error = error.message;
  } finally {
    cms.pending = false;
    if (route().path === '/kelola') render();
  }
}

async function cmsMutation(payload) {
  if (cms.pending) return;
  cms.pending = true;
  cms.error = '';
  try {
    await api('/api/cms',payload);
    cms.edit = null;
    await refreshData();
    cms.rows = (await api('/api/cms')).rows;
    toast(payload.action === 'publish' ? 'Konten terbit di portal.' : 'Perubahan disimpan.');
  } catch (error) {
    cms.error = error.message;
  } finally {
    cms.pending = false;
    if (route().path === '/kelola') render();
  }
}

function showCmsPreview(row) {
  const body = document.createElement('dialog');
  body.className = 'surface cms-dialog';
  body.innerHTML = `<div class="stack"><h2>${esc(row.data.title)}</h2><p class="muted">${esc(row.data.publisher)}</p>${metadata(row.data)}<p>${esc(row.data.description)}</p>
    ${row.data.summary ? `<p>${esc(row.data.summary)}</p>` : ''}${row.data.requirement ? `<p>${esc(row.data.requirement)}</p>` : ''}${quote(row.data)}${row.data.gap ? note(row.data.gap) : ''}
    <p class="meta">${esc(row.data.rights)} · Pemeriksaan berikutnya ${dateLabel(row.data.reviewDue)}</p><div class="actions">${external(row.data.url)}<form method="dialog"><button class="btn btn-secondary">Tutup</button></form></div></div>`;
  document.body.append(body);
  body.addEventListener('close',() => body.remove(),{once:true});
  body.showModal();
}

function updateClaimPanel(focusId = '') {
  const panel = document.getElementById('claim-panel');
  if (!panel) return;
  panel.setAttribute('aria-labelledby','tab-' + session.active);
  panel.innerHTML = claimPanelContent();
  if (focusId) document.getElementById(focusId)?.focus({preventScroll:true});
}

function focusClaimPanel() {
  const panel = document.getElementById('claim-panel');
  panel?.focus({preventScroll:true});
  scrollTarget(panel,'start');
}

function setTab(tab, fromPanel = false, restore = null) {
  if (!Object.hasOwn(tabs,tab)) return;
  if (tab===session.active) {
    if (fromPanel) { updateClaimPanel(); focusClaimPanel(); }
    return;
  }
  session.active = tab;
  if (tab !== 'evidence') session.inspected = false;
  const panel = document.getElementById('claim-panel');
  if (!panel) return;
  const tabBar = document.querySelector('.tabs[role="tablist"]');
  if (tabBar) tabBar.dataset.active = String(Math.max(0, Object.keys(tabs).indexOf(tab)));
  for (const tabButton of tabBar.querySelectorAll('[role="tab"]')) {
    const active = tabButton.dataset.tab===tab;
    tabButton.setAttribute('aria-selected',String(active));
    tabButton.tabIndex = active ? 0 : -1;
  }
  updateClaimPanel(fromPanel ? '' : 'tab-' + tab);
  if (restore) {
    const trigger = [...panel.querySelectorAll('[data-action="inspect"]')].find(button=>button.dataset.id === restore.id);
    if (trigger) {
      [...panel.querySelectorAll('details')].forEach((element,index)=>{element.open = Boolean(restore.details[index]);});
      trigger.focus({preventScroll:true});
      const top = window.scrollY + trigger.getBoundingClientRect().top - restore.offset;
      window.scrollTo({top,behavior:'instant'});
      return;
    }
  }
  movePanel(panel.querySelector('h2'));
  if (fromPanel) focusClaimPanel();
}

function saveChoice(form) {
  const values = new FormData(form);
  const selected = values.get('selected') ?? '';
  const reason = String(values.get('reason') ?? '').trim();
  if (selected === session.selected && reason === session.reason) return;
  if (selected !== session.selected) { session.draft = ''; session.draftFields = null; }
  session.reviewed = false;
  session.confirmMessage = '';
  Object.assign(session,{selected,reason,selectionByAI:selected===session.selected && session.selectionByAI});
  if (session.recipient && !session.draft) session.draft = makeDraft();
}

async function analyze() {
  if (!session.consent || session.aiLoading || !data.ai) return;
  const id = ++runId;
  aiController?.abort();
  aiController = new AbortController();
  const payload = {query:session.query.trim(),domain:session.domain,scope:session.scope,study:session.study,period:session.period,
    sourceIds:session.sourceIds,consent:true,compare:session.compareRequested,internet:session.internet && data.internet};
  session.compareRequested = false;
  Object.assign(session,{aiLoading:true,aiError:'',aiResult:null,reviewed:false,confirmMessage:'',inspected:false});
  render('tab-evidence');
  const pending = document.querySelector('.claim-scan[data-state="pending"]');
  if (pending) {
    const bounds = pending.getBoundingClientRect();
    const tabsHeight = document.querySelector('.claim-tools')?.getBoundingClientRect().height ?? 0;
    const top = Math.max(0,header.getBoundingClientRect().bottom) + tabsHeight + 12;
    const bottomDock = document.querySelector('.mobile-tabs')?.getBoundingClientRect();
    const bottom = bottomDock?.height ? bottomDock.top - 12 : innerHeight - 12;
    if (bounds.top < top || bounds.bottom > bottom) {
      window.scrollBy({top:bounds.top-top,behavior:'instant'});
    }
  }
  try {
    const output = await api('/api/analyze',payload,aiController.signal);
    if (id === runId) {
      session.aiResult = output.result;
      session.webSources = output.result.retrieval.internet.items;
      const usable = new Set(sourcePool().map(item=>item.id));
      const recommended = output.result.kt2.comparison?.sourceIds ?? [];
      const preferred = !session.comparisonManual && recommended.length===2 && recommended.every(id=>usable.has(id))
        ? recommended : [...session.sourceIds,...output.result.kt2.sourceIds];
      session.sourceIds = [...new Set(preferred)].filter(id=>usable.has(id)).slice(0,2);
      if (!session.sourceIds.includes(session.primary)) session.primary = session.sourceIds[0] || '';
      if (session.selectionByAI || (session.selected && session.selected!=='undecided' && !session.sourceIds.includes(session.selected))) {
        Object.assign(session,{selected:'',selectionByAI:false,reason:'',draft:'',draftFields:null});
      }
      const initialChoice = output.result.kt2.comparison?.recommendation?.sourceId;
      if (!session.comparisonManual && !session.selected && initialChoice && session.sourceIds.includes(initialChoice)) {
        Object.assign(session,{selected:initialChoice,selectionByAI:true,draft:'',draftFields:null,reviewed:false,confirmMessage:''});
      }
      if (session.recipient && !session.draftFields) session.draft = makeDraft();
    }
  } catch (error) {
    if (id === runId) session.aiError = error.message;
  } finally {
    if (id === runId) {
      session.aiLoading = false;
      if (route().path === sessionPath) {
        if (session.active === 'evidence' && session.searchReceipt) session.searchReceipt.sweep = true;
        const wasWaiting = document.activeElement?.id === 'tab-evidence' || document.activeElement?.dataset.action === 'cancel-ai';
        if (session.active === 'evidence') refreshClaimAiResults(wasWaiting);
        else if (session.active==='compare' && !document.activeElement?.closest('#claim-panel')) updateClaimPanel();
        const button = document.querySelector('[data-form="claim"] button[value="ai"]');
        if (button) {
          button.disabled = false;
          button.lastChild.textContent = ' Jalankan analisis AI';
        }
        syncNotePanels();
      }
    }
  }
}

function claimError(message,field) {
  session.formError = message;
  session.formErrorField = field;
  render(field);
  document.querySelector('#claim-form-error')?.scrollIntoView({block:'nearest'});
}

async function copyDraft() {
  if (!session.reviewed || !session.draft.trim()) return;
  const current = session;
  const text = session.draft;
  try {
    await navigator.clipboard.writeText(text);
    if (session !== current || session.draft !== text) return;
    session.confirmMessage = 'Pesan disalin. Sampaikan melalui kanal unit yang sesuai.';
    updateClaimPanel('copy');
    toast(session.confirmMessage);
  } catch {
    const preview = document.querySelector('#draft-preview');
    if (preview) {
      const range = document.createRange();
      range.selectNodeContents(preview);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
    }
    toast('Salin teks yang dipilih secara manual.');
  }
}

function showNoteSheet() {
  document.getElementById('note-sheet')?.remove();
  const dialog = document.createElement('dialog');
  dialog.id = 'note-sheet';
  dialog.className = 'note-sheet stack';
  dialog.setAttribute('aria-label','Catatan Pemeriksaan');
  dialog.innerHTML = `<div class="sheet-handle" aria-hidden="true"></div><div class="stack" id="note-sheet-body">${claimNoteBody()}</div><form method="dialog"><button class="btn btn-secondary" autofocus>Tutup catatan</button></form>`;
  document.body.append(dialog);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  dialog.showModal();
}

window.addEventListener('scroll', () => {
  document.body.classList.toggle('is-scrolled', window.scrollY > 8);
}, {passive:true});

window.visualViewport?.addEventListener('resize', () => {
  const keyboard = visualViewport.scale === 1 && window.innerHeight - visualViewport.height > 120;
  document.body.classList.toggle('has-keyboard',keyboard);
});

document.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (control) {
    const {action, tab, category, id, revision, index, role, email} = control.dataset;
    switch (action) {
      case 'entry-role':
        history.replaceState({cursor:historyCursor},'','/masuk?peran=' + chooseRole(role));
        render('role-' + chooseRole(role));
        break;
      case 'role-remove': editRole({action:'remove',email}); break;
      case 'filter':
        homeCategory = category;
        document.querySelector('#home-editorial').innerHTML = homeEditorial();
        movePanel(document.querySelector('#home-editorial .card-grid'));
        document.getElementById(control.id)?.focus({preventScroll:true});
        break;
      case 'topic': startTopic(Number(index)); break;
      case 'prepare-compare-ai': {
        session.compareRequested = true;
        const field = document.querySelector('#query');
        const composer = field?.closest('.claim-composer');
        if (composer) composer.open = true;
        const ai = document.querySelector('.claim-ai');
        if (ai) ai.open = true;
        const next = !field?.value?.trim() ? field : document.querySelector('#ai-consent:checked') ?
          ai?.querySelector('button[value="ai"]') : document.getElementById('ai-consent');
        next?.focus({preventScroll:true});
        scrollTarget(next,'center');
        break;
      }
      case 'edit-claim': {
        const field = document.querySelector('#query');
        const composer = field?.closest('.claim-composer');
        if (composer) composer.open = true;
        field?.focus({preventScroll:true});
        scrollTarget(field,'center');
        break;
      }
      case 'preview-draft': {
        const preview = document.getElementById('draft-preview-heading');
        preview?.focus({preventScroll:true});
        scrollTarget(preview,'nearest');
        break;
      }
      case 'mark': {
        if (marked.has(id)) marked.delete(id);
        else if (marked.size < 2) marked.add(id);
        else { toast('Lepas salah satu rujukan sebelum memilih yang lain.'); break; }
        syncMarkedRows();
        break;
      }
      case 'clear-marks':
        marked.clear();
        syncMarkedRows();
        break;
      case 'compare-marks': {
        const ids = [...marked];
        if (ids.length !== 2) break;
        invalidate({draft:true});
        Object.assign(session,{sourceIds:ids,primary:ids[0],selected:'',selectionByAI:false,reason:'',started:true,active:'compare',unsupportedMessage:'',comparisonManual:true});
        if (session.recipient) session.draft = makeDraft();
        marked.clear();
        nav(sessionPath);
        break;
      }
      case 'jump-ai': {
        const outcome = document.getElementById('ai-outcome');
        outcome?.focus({preventScroll:true});
        scrollTarget(outcome,'start');
        break;
      }
      case 'cancel-ai':
        invalidate();
        refreshClaimAiResults(false);
        document.getElementById('tab-evidence')?.focus({preventScroll:true});
        const button = document.querySelector('[data-form="claim"] button[value="ai"]');
        if (button) {
          button.disabled = false;
          button.lastChild.textContent = ' Jalankan analisis AI';
        }
        toast('Analisis dibatalkan. Rujukan katalog tetap tersedia.');
        break;
      case 'source': openSource(id); break;
      case 'inspect': inspectSource(id,control); break;
      case 'return-compare': {
        const position = session.comparisonReturn;
        session.comparisonReturn = null;
        setTab('compare',true,position);
        break;
      }
      case 'web-source': {
        const found = session.webSources.find(item=>item.id===id && item.state==='ok');
        if (!found) break;
        const first = sources().find(item=>item.id!==id)?.id;
        const next = [first,id].filter(Boolean);
        if (next.join()!==session.sourceIds.join()) {
          session.selected = '';
          session.selectionByAI = false;
          session.reason = '';
          session.reviewed = false;
          session.confirmMessage = '';
          session.sourceIds = next;
          session.primary = next[0];
          session.draft = session.recipient ? makeDraft() : '';
        }
        setTab('compare',true);
        break;
      }
      case 'web-review': {
        const item = session.webSources.find(row=>row.id===id && row.state==='ok');
        if (!canEdit() || !item) break;
        cms.edit = {data:{title:item.title,publisher:item.publisher,url:item.url,scope:item.scope,published:item.published,
          checked:item.checked,category:'Panduan',sourceType:item.sourceType,rights:'Metadata dan tautan'}};
        nav('/kelola');
        break;
      }
      case 'open-note-sheet':
        showNoteSheet();
        break;
      case 'clear':
        document.getElementById('note-sheet')?.close();
        invalidate();
        session = createSession();
        render('query');
        toast('Catatan pemeriksaan dihapus.');
        break;
      case 'tab': setTab(tab,control.getAttribute('role')!=='tab'); break;
      case 'compare-confirm':
        saveChoice(control.closest('form'));
        setTab('confirm',true);
        break;
      case 'generate':
        session.draft = makeDraft();
        session.reviewed = false;
        session.confirmMessage = '';
        updateClaimPanel('draft-question');
        syncNotePanels();
        break;
      case 'copy': copyDraft(); break;
      case 'cms-new': cms.edit = {data:{}}; render(); break;
      case 'cms-cancel': cms.edit = null; render(); break;
      case 'cms-edit': case 'cms-preview': {
        const row = cms.rows.find(item => item.source_id === id && item.revision === Number(revision));
        if (!row) break;
        if (action === 'cms-preview') showCmsPreview(row);
        else { cms.edit = row; render(); }
        break;
      }
      case 'cms-submit': case 'cms-publish': case 'cms-return': case 'cms-revise':
        cmsMutation({action:action.slice(4), id, revision:Number(revision)});
        break;
    }
    return;
  }
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download')) return;
  if (link.hasAttribute('data-auth-enter')) {
    document.getElementById('auth-launch-wait')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'auth-launch-wait';
    overlay.className = 'auth-launch';
    overlay.innerHTML = waitScene('Membuka halaman masuk…');
    document.body.append(overlay);
    return;
  }
  if (link.target) return;
  const href = link.getAttribute('href');
  if (href === '#penelusuran-internet') {
    const destination = document.getElementById('penelusuran-internet');
    if (destination) {
      event.preventDefault();
      destination.focus({preventScroll:true});
      scrollTarget(destination,'start');
    }
    return;
  }
  if (!href?.startsWith('/') || href.startsWith('//')) return;
  event.preventDefault();
  document.getElementById('note-sheet')?.close();
  if (href === location.pathname + location.search + location.hash) {
    if (link.closest('#mobile-navigation') && window.scrollY > 36) window.scrollTo({top:0, behavior:reduceMotion.matches ? 'instant' : 'smooth'});
    return;
  }
  nav(href);
});

document.addEventListener('keydown', event => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  const keys = Object.keys(tabs);
  const position = keys.indexOf(tab.dataset.tab);
  event.preventDefault();
  setTab(event.key === 'Home' ? keys[0] : event.key === 'End' ? keys.at(-1) : keys[(position + (event.key === 'ArrowLeft' ? -1 : 1) + keys.length) % keys.length]);
});

document.addEventListener('submit', event => {
  const form = event.target;
  const type = form.dataset.form;
  if (!type) return;
  event.preventDefault();
  const values = new FormData(form);
  switch (type) {
    case 'search': {
      const query = values.get('q').trim();
      if (!query) return;
      const {path,params} = route();
      params.set('q',query);
      params.delete('halaman');
      nav((path === '/peraturan' ? '/peraturan' : '/cari') + '?' + params);
      break;
    }
    case 'catalogue-filters': {
      const {path,params} = route();
      const topic = values.get('topik');
      params.delete('halaman');
      if (topic) params.set('topik',topic);
      else params.delete('topik');
      if (values.has('arsip')) params.set('arsip','1');
      else params.delete('arsip');
      nav(path + (params.size ? '?' + params : ''));
      break;
    }
    case 'claim': {
      const intent = event.submitter?.value || 'search';
      const query = values.get('query').trim();
      const scope = values.get('scope').trim();
      const period = values.get('period').trim();
      const study = values.get('study').trim();
      const internet = values.has('internet');
      const consent = values.has('consent');
      Object.assign(session,{query,scope,study,period,consent,internet});
      if (intent === 'ai' && query.length < 8) {
        claimError('Tulis pertanyaan yang lebih jelas, minimal 8 karakter.','query');
        return;
      }
      if (intent === 'ai' && !consent) {
        claimError('Centang persetujuan sebelum menjalankan analisis AI.','ai-consent');
        return;
      }
      if (!query && !sources().length) {
        claimError('Masukkan pertanyaan atau pilih satu dokumen dari portal.','query');
        return;
      }
      const unsupportedMessage = unsupportedClaimReason(query);
      if (unsupportedMessage) {
        invalidate({draft:true,web:true});
        Object.assign(session,{sourceIds:[],primary:'',selected:'',selectionByAI:false,reason:'',started:true,active:'evidence',contextDirty:false,
          formError:'',formErrorField:'',unsupportedMessage,comparisonManual:false,searchReceipt:null,archivedMatch:''});
        render('tab-evidence');
        focusClaimPanel();
        return;
      }
      const domain = claimDomain(session.domain,[query,scope].join(' '));
      const candidates = sourcePool().filter(item=>intent !== 'search' || item.origin !== 'internet');
      const matched = query ? findSources(sourcesForDomain(candidates,domain),query) : sources();
      const archivedMatch = intent==='search' && query && !matched.length
        ? findSources(sourcesForDomain(data.items.filter(item=>item.historical),domain),query)[0]?.id ?? ''
        : '';
      const manual = sources().filter(item => matched.some(entry => item.id === entry.id));
      const ordered = intent === 'ai' && !session.contextDirty ? [...manual,...matched.filter(item => !manual.includes(item))] : matched;
      const ids = ordered.slice(0,2).map(item => item.id);
      if ((intent === 'search' && (session.aiResult || session.aiLoading || session.aiError)) || ids.join() !== session.sourceIds.join() || session.contextDirty) {
        invalidate({draft:true,web:intent==='search'});
        if (session.contextDirty || ids.join() !== session.sourceIds.join()) {
          Object.assign(session,{selected:'',selectionByAI:false,reason:''});
        }
      }
      Object.assign(session,{query,scope,study,period,sourceIds:ids,contextDirty:false,formError:'',inspected:false,
        formErrorField:'',unsupportedMessage:'',comparisonManual:false,primary:ids.includes(session.primary) ? session.primary : ids[0] ?? '',started:true,active:'evidence',
        searchReceipt:{count:ids.length,sweep:intent==='search'},comparisonReturn:null,archivedMatch});
      if (session.recipient && !session.draft) session.draft = makeDraft();
      if (intent === 'ai') analyze();
      else {
        render('tab-evidence');
        focusClaimPanel();
      }
      break;
    }
    case 'compare': {
      const a = values.get('a');
      const b = values.get('b');
      if (!a || !b || a === b) { toast('Pilih dua sumber yang berbeda.'); return; }
      if ([a,b].join() !== session.sourceIds.join()) {
        const result = session.aiResult;
        invalidate({draft:true});
        session.aiResult = result;
        Object.assign(session,{sourceIds:[a,b],primary:a,selected:'',selectionByAI:false,reason:'',started:true,comparisonReturn:null,searchReceipt:null});
        if (session.recipient) session.draft = makeDraft();
      }
      session.comparisonManual = true;
      updateClaimPanel();
      syncNotePanels();
      focusClaimPanel();
      break;
    }
    case 'choice':
      if (!values.get('selected')) { toast('Pilih sumber atau pilih “Belum bisa memilih”.'); return; }
      saveChoice(form);
      syncNotePanels();
      toast('Pilihan disimpan di Catatan Pemeriksaan.');
      break;
    case 'cms-role': {
      editRole({action:'grant',email:values.get('email'),role:values.get('role')});
      break;
    }
    case 'received': {
      session.received = {answer:values.get('answer').trim(),source:values.get('source').trim(),date:values.get('date')};
      syncNotePanels();
      toast('Jawaban disimpan di Catatan Pemeriksaan.');
      break;
    }
    case 'cms-import': {
      const id = values.get('sourceId');
      if (!id) { form.elements.sourceId.focus(); toast('Pilih satu rujukan untuk direvisi.'); return; }
      cmsMutation({action:'import',id});
      break;
    }
    case 'cms': {
      const value = Object.fromEntries(values);
      value.indexed = values.has('indexed');
      cms.edit.data = value;
      cmsMutation({action:'save',id:cms.edit.source_id,revision:cms.edit.revision,data:value});
      break;
    }
  }
});

document.addEventListener('input', event => {
  const input = event.target;
  if (input.closest('[data-form="claim"]') && ['query','scope','study','period'].includes(input.name)) {
    session[input.name] = input.value;
    const firstEdit = !session.contextDirty || session.inspected;
    session.contextDirty = true;
    session.inspected = false;
    const wasLoading = session.aiLoading;
    invalidate({draft:true,web:true});
    const field = document.querySelector('#query');
    field.removeAttribute('aria-invalid');
    field.setAttribute('aria-describedby','query-hint');
    document.querySelector('#claim-form-error')?.remove();
    const consentBox = input.form.querySelector('#ai-consent');
    consentBox?.removeAttribute('aria-invalid');
    consentBox?.removeAttribute('aria-describedby');
    const summary = input.closest('.claim-composer')?.querySelector('summary');
    if (summary) {
      summary.querySelector('.composer-label').textContent = 'Perubahan belum ditelusuri';
      summary.querySelector('strong').textContent = session.query || currentSource()?.title || 'Pemeriksaan sumber';
      const editedContext = [session.scope,session.period,session.study].filter(Boolean).join(' · ');
      let contextLabel = summary.querySelector('small');
      if (!contextLabel && editedContext) {
        contextLabel = document.createElement('small');
        summary.querySelector('span').append(contextLabel);
      }
      if (contextLabel) contextLabel.textContent = editedContext;
    }
    if ((firstEdit || wasLoading) && session.started) updateClaimPanel();
    else if (!session.started && session.active === 'confirm' && session.recipient) {
      // A first draft has no old source selection, so it can still be edited directly.
      session.draft = makeDraft();
      updateClaimPanel();
    }
    if (wasLoading) {
      const button = input.form.querySelector('button[value="ai"]');
      if (button) {
        button.disabled = false;
        button.lastChild.textContent = ' Jalankan analisis AI';
      }
    }
    syncNotePanels();
  }
  if (input.dataset.input === 'comparison-reason') {
    session.reason = input.value;
    syncNotePanels();
  }
  if (input.dataset.input === 'draft-field') {
    if (!session.draftFields) session.draft = makeDraft();
    if (!session.draftFields) return;
    session.draftFields[input.dataset.field] = input.value;
    session.draft = composeDraft();
    session.reviewed = false;
    session.confirmMessage = '';
    document.querySelector('#draft-preview').textContent = session.draft || 'Isi pertanyaan untuk menampilkan pratinjau.';
    const review = document.querySelector('#reviewed');
    review.checked = false;
    review.disabled = !session.draft;
    document.querySelector('#copy').disabled = true;
    document.querySelector('#claim-panel [role="status"]')?.remove();
    syncNotePanels();
  }
});

document.addEventListener('change', event => {
  const input = event.target;
  if (input.name === 'selected' && input.closest('[data-form="choice"]')) {
    saveChoice(input.closest('form'));
    syncNotePanels();
    return;
  }
  switch (input.dataset.change) {
    case 'domain':
      session.domain = input.value;
      invalidate({draft:true,web:true});
      Object.assign(session,{scope:'',study:'',period:'',sourceIds:[],primary:'',selected:'',selectionByAI:false,reason:'',recipient:'',started:false,active:'evidence',contextDirty:true,inspected:false});
      render();
      document.querySelector('[data-change="domain"]:checked')?.focus({preventScroll:true});
      break;
    case 'internet':
      session.internet = input.checked;
      break;
    case 'consent':
      session.consent = input.checked;
      if (session.formErrorField === 'ai-consent' && input.checked) {
        session.formError = '';
        session.formErrorField = '';
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
        document.getElementById('query').setAttribute('aria-describedby','query-hint');
        document.getElementById('claim-form-error')?.remove();
      }
      break;
    case 'primary':
      if (session.primary === input.value) return;
      session.primary = input.value;
      session.inspected = true;
      updateClaimPanel('source-evidence-title');
      break;
    case 'recipient':
      session.recipient = input.value;
      session.draft = makeDraft();
      session.reviewed = false;
      session.confirmMessage = '';
      updateClaimPanel('recipient');
      syncNotePanels();
      break;
    case 'review':
      session.reviewed = input.checked && Boolean(session.draft.trim());
      session.confirmMessage = '';
      document.getElementById('copy').disabled = !session.reviewed;
      document.querySelector('#claim-panel .draft-preview [role="status"]')?.remove();
      syncNotePanels();
      break;
  }
});

window.addEventListener('pageshow',()=>document.getElementById('auth-launch-wait')?.remove());
window.addEventListener('popstate', event => {
  scrollMemory.set(historyCursor, window.scrollY);
  const nextCursor = typeof event.state?.cursor === 'number' ? event.state.cursor : 0;
  const direction = nextCursor < historyCursor ? 'back' : nextCursor > historyCursor ? 'forward' : 'tab';
  historyCursor = nextCursor;
  if (route().path !== '/masuk/lanjut') Object.assign(entryFlow,{request:'',error:''});
  const savedScroll = scrollMemory.get(historyCursor) ?? 0;
  render();
  window.scrollTo({top:savedScroll, behavior:'instant'});
  app.focus({preventScroll:true});
  if (savedScroll < 40) movePanel(motionTarget(),direction);
});
catalogueReady = refreshData(AbortSignal.timeout(8000)).catch(()=>{
  cms.error = 'Pengelolaan konten sedang tidak tersedia.';
  data.authProvider = 'unavailable';
}).then(()=>{
  if (route().path==='/masuk/lanjut') return;
  const active = document.activeElement;
  const focusedClaim = active?.closest('[data-form="claim"]');
  const inputName = focusedClaim ? active.name : '';
  const selection = inputName && typeof active.selectionStart === 'number' ? [active.selectionStart,active.selectionEnd] : null;
  const scroll = window.scrollY;
  const focusedAnchor = active?.id && active.id === location.hash.slice(1) ? active.id : '';
  const openClaimDetails = ['.claim-composer','.claim-context','.claim-ai','.claim-examples']
    .filter(selector => app.querySelector(selector + '[open]'));
  render();
  for (const selector of openClaimDetails) {
    const details = app.querySelector(selector);
    if (details) details.open = true;
  }
  if (inputName) {
    const target = app.querySelector('[data-form="claim"]')?.elements.namedItem(inputName);
    const field = target instanceof HTMLElement ? target : [...target ?? []].find(element=>element.checked);
    if (field) {
      for (let details = field.closest('details'); details; details = details.parentElement.closest('details')) details.open = true;
      field.focus({preventScroll:true});
      if (selection) field.setSelectionRange(...selection);
    }
  }
  if (focusedAnchor) {
    const target = document.getElementById(focusedAnchor);
    if (target) { target.tabIndex = -1; target.focus({preventScroll:true}); }
  }
  if (scroll) window.scrollTo({top:scroll,behavior:'instant'});
});
if (route().path!=='/kelola') render();
