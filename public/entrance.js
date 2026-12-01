export const roles = {
  mahasiswa:{label:'Mahasiswa',icon:'graduation',summary:'Cari informasi, buka sumber resmi, dan gunakan Telusur Claim.',hint:'Akun mahasiswa bersifat opsional. Kamu juga bisa langsung membuka portal.'},
  editor:{label:'Editor',icon:'file',summary:'Siapkan draf dan revisi rujukan untuk diperiksa.',hint:'Gunakan email yang sudah diberi peran Editor oleh Administrator.'},
  peninjau:{label:'Peninjau',icon:'check',summary:'Periksa draf, minta revisi, dan terbitkan konten.',hint:'Gunakan email yang sudah diberi peran Peninjau oleh Administrator.'},
  administrator:{label:'Administrator',icon:'shield',summary:'Kelola konten dan tetapkan peran redaksi.',hint:'Gunakan akun yang terdaftar sebagai Administrator StudentLaw.'}
};
const rolesByAccount = {owner:'administrator',editor:'editor',reviewer:'peninjau'};
const destinations = new Map([['portal','/portal'],['informasi','/informasi'],['peraturan','/peraturan'],['layanan','/layanan'],['telusur-claim','/telusur-claim']]);
const signInRoute = '/signin-with-chatgpt';
const signOutRoute = '/signout-with-chatgpt';

export const roleLabels = {owner:'Administrator',editor:'Editor',reviewer:'Peninjau'};
export const chooseRole = value => Object.hasOwn(roles,value) ? value : 'mahasiswa';
export const guestPath = (destination = 'portal') => '/masuk/lanjut?peran=tamu&tujuan=' + encodeURIComponent(destinations.has(destination) ? destination : 'portal');
export const signInPath = (role,provider = 'chatgpt') => provider==='google' ? '/auth/google?peran=' + chooseRole(role) : `${signInRoute}?return_to=${encodeURIComponent('/masuk/lanjut?peran=' + chooseRole(role))}`;
export const signOutPath = (role = '') => `${signOutRoute}?return_to=${encodeURIComponent(role ? '/masuk?peran=' + chooseRole(role) : '/')}`;

export function accessDestination(role,destination,identity,currentRole) {
  if (role==='tamu') return destinations.get(destination) || '/portal';
  if (!identity.signedIn || !Object.hasOwn(roles,role)) return '';
  if (role==='mahasiswa') return '/portal';
  return rolesByAccount[currentRole]===role ? '/kelola' : '';
}

const creditRecords = [
  ['Danau Galau Telkom University','Meilinaayuningtyas','Danau_Galau_Telkom_University.jpg','by-sa'],
  ['Open Library Telkom University','Meilinaayuningtyas','Open_Library_Telkom_University.jpg','by-sa'],
  ['Gedung Bandung Techno Park Telkom University','Meilinaekaa','Gedung_Bandung_Techno_Park_Telkom_University.jpg','by-sa'],
  ['Asrama Universitas Telkom','Iftah aziz','Asrama_Universitas_Telkom.jpg','by-sa'],
  ['Mount Malabar TULT 2024','Afrogindahood','Mount_Malabar_TULT_2024.jpg','by']
];

export function creditsPage() {
  return `<div class="wrap page stack"><div class="page-head"><h1>Kredit foto</h1><p class="lede">Foto kampus bersumber dari Wikimedia Commons. StudentLaw menyesuaikan ukuran dan memotong foto agar sesuai dengan tata letak. Versi foto yang disesuaikan menggunakan lisensi yang sama dengan sumbernya.</p></div>
  <div class="surface stack">${creditRecords.map(([title,author,file,license])=>`<div class="credit-row"><h2>${title}</h2><p class="muted">${author} · Wikimedia Commons</p>
  <div class="actions"><a class="link" href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank" rel="noopener noreferrer">Foto asli</a>
  <a class="link" href="https://creativecommons.org/licenses/${license}/4.0/" target="_blank" rel="noopener noreferrer">CC ${license==='by-sa'?'BY-SA':'BY'} 4.0</a></div></div>`).join('')}</div></div>`;
}

export function landing(icon,iBlock,entering) {
  const motion = entering ? ' motion-in' : '';
  const shortcuts = [
    ['informasi','search','Informasi kampus','Telusuri panduan, pengumuman, dan berita dari sumber resmi.'],
    ['telusur-claim','spark','Telusur Claim','Periksa klaim kampus atau hukum Indonesia, lalu buka bukti dan sumber aslinya.'],
    ['layanan','building','Direktori layanan','Temukan unit yang sesuai dan buka kanal resminya.']
  ];
  return `<div class="welcome">
    <section class="wrap welcome-hero" aria-labelledby="welcome-title">
      <div class="welcome-copy${motion}">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Portal informasi mahasiswa</p>
        <h1 id="welcome-title">Cari informasi kampus.<br><span>Pahami sumbernya.</span></h1>
        <p class="lede">StudentLaw menghimpun publikasi Telkom University dan rujukan hukum Indonesia dari sumber resmi.</p>
        <div class="actions welcome-actions">
          <a href="${guestPath()}" class="btn btn-primary">${icon('book')} Jelajahi tanpa login</a>
          <a href="/masuk" class="btn btn-secondary">Pilih peran masuk</a>
        </div>
      </div>
      <figure class="welcome-visual${motion}">
        <img src="/assets/entrance.webp" alt="Danau Galau dan gedung di lingkungan kampus Telkom University" width="1152" height="864" fetchpriority="high">
        <figcaption><span>Danau Galau</span><small>Telkom University, Bandung</small><a href="/kredit-foto">Kredit foto</a></figcaption>
      </figure>
    </section>
    <section class="wrap welcome-features" id="fitur" aria-labelledby="fitur-title">
      <div class="section-head"><h2 id="fitur-title">Yang bisa kamu lakukan</h2></div>
      <div class="welcome-grid">${shortcuts.map(([url,symbol,title,description])=>`<a class="welcome-feature" href="${guestPath(url)}">
        ${iBlock(symbol)}<div><h3>${title}</h3><p>${description}</p></div></a>`).join('')}</div>
    </section>
  </div>`;
}

export function signInScreen({role,identity,currentRole,provider,status,icon,iBlock,esc,entering}) {
  const motion = entering ? ' motion-in' : '';
  const option=roles[role];
  const starts=accessDestination(role,null,identity,currentRole);
  const mismatch=identity.signedIn && !starts;
  const providerName = provider==='google' ? 'Google' : 'ChatGPT';
  const signin = mismatch && provider!=='google' ? signOutPath(role) : signInPath(role,provider);
  const action=!['google','chatgpt'].includes(provider) ? `<button type="button" class="btn btn-secondary" disabled>${provider==='unavailable'?'Akses akun belum tersedia':'Memuat pilihan masuk…'}</button>` :
    starts ? `<a href="/masuk/lanjut?peran=${role}" class="btn btn-primary">${icon('check')} Lanjut sebagai ${esc(option.label)}</a>` :
    `<a href="${signin}" target="_top" class="btn btn-primary" data-auth-enter>${icon('shield')} ${mismatch?'Ganti akun':'Masuk dengan'} ${providerName}</a>`;
  const failure = status==='google-gagal' ? 'Sesi masuk Google tidak dapat diselesaikan. Coba kembali dengan akun yang sesuai.' :
    status==='google-belum-aktif' ? 'Login Google sedang menunggu aktivasi.' : '';
  return `<div class="wrap entry-page"><a class="link entry-back" href="/">Kembali ke halaman awal</a>
    <div class="entry-grid"><section class="entry-card surface${motion}" aria-labelledby="entry-title">
      <div class="entry-heading">${iBlock('people')}<div><h1 id="entry-title">Pilih peran masuk</h1><p class="muted">Masuk sesuai akun atau langsung buka portal sebagai mahasiswa.</p></div></div>
      <div class="role-grid" role="group" aria-label="Peran akun">${Object.entries(roles).map(([key,item])=>`<button type="button" id="role-${key}" data-action="entry-role" data-role="${key}" class="role-option" aria-pressed="${key===role}">
        <span class="role-icon">${icon(item.icon)}</span><span><strong>${item.label}</strong><small>${item.summary}</small></span><span class="role-mark" aria-hidden="true">${key===role?icon('check'):''}</span></button>`).join('')}</div>
      <div class="entry-action">${failure?`<div class="callout amber small" role="alert">${failure}</div>`:''}<p class="small">${mismatch ? 'Akun yang aktif belum memiliki peran ' + option.label + '.' : option.hint}</p>
        <div class="actions">${action}<a class="btn btn-secondary" href="${guestPath()}">Lanjut tanpa login</a></div></div>
    </section><aside class="entry-aside${motion}">
      <img src="/assets/campus.webp" alt="Ruang Open Library di Telkom University" width="1104" height="810" fetchpriority="high">
      <div class="entry-aside-copy"><h2>Portal StudentLaw</h2><p>Cari informasi kampus atau hukum Indonesia dan periksa rujukannya sebelum menentukan langkah.</p><a href="/kredit-foto">Kredit foto</a></div>
    </aside></div>
  </div>`;
}

export function waitScene(label = 'Menyiapkan StudentLaw…') {
  return `<section class="entry-wait" role="status" aria-live="polite" aria-busy="true"><div class="loader-art" aria-hidden="true">
    <span class="loader-ripple"></span><span class="loader-ripple delay"></span><span class="loader-spark top"></span><span class="loader-spark bottom"></span>
    <span class="loader-mark"><img src="/assets/icon.svg" alt="" width="80" height="80"></span></div>
    <strong>StudentLaw</strong><p>${label}</p></section>`;
}
