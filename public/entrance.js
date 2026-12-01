export const roles = {
  mahasiswa:{label:'Mahasiswa',icon:'graduation',summary:'Cari informasi, buka sumber resmi, dan gunakan Telusur Claim.',hint:'Akun mahasiswa bersifat opsional. Kamu juga bisa langsung membuka portal.'},
  editor:{label:'Editor',icon:'file',summary:'Siapkan draf dan revisi rujukan untuk diperiksa.',hint:'Gunakan email yang sudah diberi peran Editor oleh Administrator.'},
  peninjau:{label:'Peninjau',icon:'check',summary:'Periksa draf, minta revisi, dan terbitkan konten.',hint:'Gunakan email yang sudah diberi peran Peninjau oleh Administrator.'},
  administrator:{label:'Administrator',icon:'shield',summary:'Kelola konten dan tetapkan peran redaksi.',hint:'Gunakan akun yang terdaftar sebagai Administrator StudentLaw.'}
};
const rolesByAccount = {owner:'administrator',editor:'editor',reviewer:'peninjau'};
const destinations = new Map([['portal','/portal'],['informasi','/informasi'],['peraturan','/peraturan'],['layanan','/layanan'],['telusur-claim','/telusur-claim']]);
const googleIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.24-.92 2.29-1.97 2.99v2.48h3.18c1.86-1.71 2.93-4.24 2.93-7.24 0-.55-.05-1.09-.15-1.21Z"/><path fill="currentColor" opacity=".82" d="M12.17 21.5c2.65 0 4.88-.88 6.51-2.38l-3.18-2.48c-.88.59-2.01.94-3.33.94-2.56 0-4.73-1.73-5.51-4.05H3.38v2.56a9.83 9.83 0 0 0 8.79 5.41Z"/><path fill="currentColor" opacity=".68" d="M6.66 13.53a5.9 5.9 0 0 1 0-3.76V7.21H3.38a9.83 9.83 0 0 0 0 8.88l3.28-2.56Z"/><path fill="currentColor" opacity=".88" d="M12.17 5.72c1.44 0 2.74.5 3.76 1.47l2.82-2.82C17.04 2.78 14.82 1.8 12.17 1.8a9.83 9.83 0 0 0-8.79 5.41l3.28 2.56c.78-2.32 2.95-4.05 5.51-4.05Z"/></svg>';

export const roleLabels = {owner:'Administrator',editor:'Editor',reviewer:'Peninjau'};
export const chooseRole = value => Object.hasOwn(roles,value) ? value : 'mahasiswa';
export const guestPath = (destination = 'portal') => '/masuk/lanjut?peran=tamu&tujuan=' + encodeURIComponent(destinations.has(destination) ? destination : 'portal');
export const signInPath = (role) => '/auth/google?peran=' + chooseRole(role);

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
        <p class="eyebrow">Portal informasi mahasiswa</p>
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
        ${iBlock(symbol)}<div><h3>${title}</h3><p>${description}</p></div><span class="welcome-chevron" aria-hidden="true">${icon('right')}</span></a>`).join('')}</div>
    </section>
  </div>`;
}

export function signInScreen({role,identity,currentRole,provider,authReady = false,status,icon,iBlock,esc,entering}) {
  const motion = entering ? ' motion-in' : '';
  const option=roles[role];
  const starts=accessDestination(role,null,identity,currentRole);
  const mismatch=identity.signedIn && !starts;
  const action=provider==='unavailable' ? `<button type="button" class="btn btn-secondary" disabled>Akses akun belum tersedia</button>` :
    !provider ? `<button type="button" class="btn btn-secondary" disabled>Memuat pilihan masuk…</button>` :
    starts ? `<a href="/masuk/lanjut?peran=${role}" class="btn btn-primary">${icon('check')} Lanjut sebagai ${esc(option.label)}</a>` :
    !authReady ? `<button type="button" class="btn btn-secondary" disabled>${googleIcon} Login Google belum dikonfigurasi</button>` :
    `<a href="${signInPath(role)}" target="_top" class="btn btn-primary" data-auth-enter>${googleIcon} ${mismatch?'Ganti akun Google':'Masuk dengan Google'}</a>`;
  const failure = status==='google-gagal' ? 'Sesi masuk Google tidak dapat diselesaikan. Coba kembali dengan akun yang sesuai.' :
    status==='google-belum-aktif' ? 'Login Google sedang menunggu konfigurasi OAuth di server.' : '';
  const hint = mismatch ? 'Akun Google yang aktif belum memiliki peran ' + option.label + '.' :
    provider && !authReady && provider!=='unavailable' ? 'Atur GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_SESSION_SECRET, dan GOOGLE_REDIRECT_URI pada server (.env) untuk mengaktifkan login Google.' :
    option.hint;
  return `<div class="wrap entry-page"><a class="link entry-back" href="/">Kembali ke halaman awal</a>
    <div class="entry-grid"><section class="entry-card surface${motion}" aria-labelledby="entry-title">
      <div class="entry-heading">${iBlock('people')}<div><h1 id="entry-title">Pilih peran masuk</h1><p class="muted">Masuk dengan Google atau langsung buka portal sebagai mahasiswa.</p></div></div>
      <div class="role-grid" role="group" aria-label="Peran akun">${Object.entries(roles).map(([key,item])=>`<button type="button" id="role-${key}" data-action="entry-role" data-role="${key}" class="role-option" aria-pressed="${key===role}">
        <span class="role-icon">${icon(item.icon)}</span><span><strong>${item.label}</strong><small>${item.summary}</small></span><span class="role-mark" aria-hidden="true">${key===role?icon('check'):''}</span></button>`).join('')}</div>
      <div class="entry-action">${failure?`<div class="callout amber small" role="alert">${failure}</div>`:''}<p class="small">${esc(hint)}</p>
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
