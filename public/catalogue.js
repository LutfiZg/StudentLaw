import {enrichCatalogue} from './sources.js';
import {legalSources,legalServices} from './law.js';

export const categories = ['Berita', 'Pengumuman', 'Panduan', 'Peraturan'];

const baseCatalogue = [
  {
    id: 'cuti-akademik', title: 'Panduan cuti akademik mahasiswa', category: 'Panduan',
    publisher: 'IT Service Desk Telkom University', scope: 'Universitas Telkom',
    period: '', published: '2025-02-23', effective: '', checked: '2026-11-30', version: 'Laman 23 Februari 2025',
    url: 'https://servicedesk.telkomuniversity.ac.id/faq/cuti-akademik/',
    description: 'Cari tahu alur pengajuan, persyaratan, dan pihak yang perlu dihubungi sebelum mengajukan cuti akademik.',
    summary: 'Panduan menjelaskan pengajuan melalui iGracias, persetujuan berjenjang, dan pemantauan status pengajuan.',
    requirement: 'Panduan menyebut batas akhir periode PRS dan ketentuan telah lulus Tingkat 1.',
    gap: 'Tanggal pertama berlaku aturan tidak tercantum pada panduan. Periksa pedoman yang berlaku untuk periode dan programmu.',
    quote: 'Mahasiswa yang belum lulus Tingkat 1 tidak di perkenankan Mengajukan cuti akademik',
    location: 'Pengelolaan Cuti Akademik, poin 2',
    rights: 'Kutipan singkat dengan atribusi', tags: 'semester pertama cuti mahasiswa iGracias PRS administrasi laa fakultas',
    image: 'campus', icon: 'file', featured: true
  },
  {
    id: 'kalender-akademik', title: 'Kalender akademik dan pendidikan 2026', category: 'Pengumuman',
    publisher: 'Bagian Kerja Sama & Administrasi Akademik', scope: 'Universitas Telkom',
    period: '2026', published: '', effective: '', checked: '2026-11-30', version: 'Kalender 2026',
    url: 'https://baa.telkomuniversity.ac.id/kalender-akademik-2-2/',
    description: 'Lihat jadwal pendidikan dan agenda akademik universitas dari kalender sumber.',
    summary: 'Laman resmi menghimpun kalender akademik 2026 dan arsip kalender tahun sebelumnya.',
    gap: 'Gunakan lampiran untuk mengecek tanggal kegiatan dan cakupan kampus yang relevan.',
    rights: 'Metadata dan tautan', tags: 'jadwal kalender semester tahun pendidikan agenda kuliah',
    image: 'calendar', icon: 'calendar'
  },
  {
    id: 'registrasi-ganjil', title: 'Registrasi semester ganjil 2026/2027', category: 'Pengumuman',
    publisher: 'Bagian Kerja Sama & Administrasi Akademik', scope: 'Universitas Telkom',
    period: 'Ganjil 2026/2027', published: '', effective: '', checked: '2026-11-30', version: 'Ganjil 2026/2027',
    url: 'https://baa.telkomuniversity.ac.id/pengumuman-registrasi-semester-ganjil-ta-2026-2027/',
    description: 'Buka jadwal, alur registrasi mata kuliah, serta panduan penggunaan SIRAMA untuk periode yang diumumkan.',
    summary: 'Pengumuman menghimpun alur, jadwal, panduan registrasi mata kuliah, dan informasi fitur SIRAMA.',
    gap: 'Rincian jadwal dan prosedur tersedia di lampiran publikasi.',
    rights: 'Metadata dan tautan', tags: 'krs daftar ulang sirama mata kuliah registrasi pembayaran',
    image: 'office', icon: 'megaphone'
  },
  {
    id: 'layanan-beasiswa', title: 'Informasi layanan beasiswa mahasiswa', category: 'Panduan',
    publisher: 'Direktorat Kemahasiswaan, Pengembangan Karier dan Alumni', scope: 'Universitas Telkom',
    period: '', published: '', effective: '', checked: '2026-11-30', version: '',
    url: 'https://studentaffairs.telkomuniversity.ac.id/layanan-beasiswa/',
    description: 'Kenali jenis beasiswa dan akses kanal resmi Direktorat Kemahasiswaan.',
    summary: 'Laman layanan menjelaskan dukungan beasiswa melalui universitas dan mitra.',
    gap: 'Jadwal dan persyaratan perlu diperiksa pada pengumuman program yang dipilih.',
    rights: 'Metadata dan tautan', tags: 'beasiswa bantuan biaya pendidikan finansial kemahasiswaan',
    image: 'students', icon: 'graduation'
  },
  {
    id: 'pedoman-akademik', title: 'Aturan dan pedoman akademik Universitas Telkom', category: 'Peraturan',
    publisher: 'Bagian Kerja Sama & Administrasi Akademik', scope: 'Universitas Telkom',
    period: '', published: '', effective: '', checked: '2026-11-30', version: '',
    url: 'https://baa.telkomuniversity.ac.id/pedoman-akademik-universitas-telkom/',
    description: 'Temukan publikasi pedoman dan ketentuan akademik pada laman rujukan universitas.',
    summary: 'Laman rujukan resmi menyediakan akses ke dokumen aturan dan pedoman akademik.',
    gap: 'Periksa versi, tanggal berlaku, dan cakupan pada dokumen yang kamu gunakan.',
    rights: 'Metadata dan tautan', tags: 'aturan peraturan pedoman akademik hak kewajiban perkuliahan pdf',
    image: 'office', icon: 'book'
  },
  {
    id: 'pedoman-2022', title: 'Pedoman akademik 2022', category: 'Peraturan',
    publisher: 'Direktorat Akademik Telkom University', scope: 'Universitas Telkom',
    period: '2022', published: '', effective: '', checked: '2026-11-30', version: '2022', historical: true,
    url: 'https://academic.telkomuniversity.ac.id/wp-content/uploads/2024/01/Pedoman-Akademik-2022.pdf',
    description: 'Arsip PDF pedoman akademik edisi 2022.',
    summary: 'Dokumen arsip mencakup ketentuan akademik, termasuk bagian cuti akademik.',
    gap: 'Edisi 2022 perlu dibandingkan dengan pedoman yang berlaku untuk kasus saat ini.',
    rights: 'Metadata dan tautan', tags: 'arsip aturan pedoman cuti pdf 2022 historis',
    image: 'calendar', icon: 'book'
  },
  {
    id: 'gemastik-2026', title: 'Delapan penghargaan mahasiswa Telkom University di GEMASTIK XIX', category: 'Berita',
    publisher: 'Telkom University', scope: 'Universitas Telkom', period: '2026',
    published: '2026-11-17', effective: '', checked: '2026-11-30', version: 'Publikasi 17 November 2026',
    url: 'https://telkomuniversity.ac.id/mahasiswa-telkom-university-raih-delapan-penghargaan-pada-gemastik-xix-2026/',
    description: 'Baca kabar prestasi delegasi mahasiswa pada kompetisi nasional GEMASTIK XIX.',
    summary: 'Telkom University melaporkan delapan penghargaan dari tujuh divisi. Kompetisi berlangsung pada November 2026 di Tangerang.',
    rights: 'Metadata dan tautan', tags: 'prestasi lomba gemastik informasi teknologi desain pengalaman pengguna',
    image: 'students', icon: 'graduation'
  },
  {
    id: 'dukungan-mahasiswa', title: 'Dukungan kesejahteraan mahasiswa', category: 'Panduan',
    publisher: 'Direktorat Kemahasiswaan, Pengembangan Karier dan Alumni', scope: 'Universitas Telkom',
    period: '', published: '', effective: '', checked: '2026-11-30', version: '',
    url: 'https://studentaffairs.telkomuniversity.ac.id/kesejahteraan-mahasiswa/',
    description: 'Jelajahi dukungan kampus untuk kebutuhan kesehatan dan kesejahteraan mahasiswa.',
    summary: 'Direktorat Kemahasiswaan menghimpun informasi dukungan kesejahteraan, termasuk fasilitas kesehatan dan perlindungan mahasiswa.',
    gap: 'Buka kanal layanan untuk melihat prosedur sesuai kebutuhanmu.',
    rights: 'Metadata dan tautan', tags: 'konseling kesehatan berita kesejahteraan dukungan mahasiswa asuransi',
    image: 'students', icon: 'heart'
  }
];

const academicCatalogue = enrichCatalogue(baseCatalogue);
const pdpOriginal = academicCatalogue.find(item=>item.id==='uu-pdp');
export const official = [
  ...academicCatalogue.filter(item=>item.id!=='uu-pdp'),
  ...legalSources.map(item=>item.id==='uu-pdp' ? {...item,evidence:[...pdpOriginal.evidence,...item.evidence.filter(row=>row.id!=='uu-pdp-dasar')]} : item)
];

export const services = [
  {id: 'laa', name: 'Layanan Akademik Fakultas Informatika', short: 'Unit Akademik Fakultas Informatika', icon: 'graduation', scope: 'Fakultas Informatika',
    description: 'Hubungi unit fakultas untuk memastikan prosedur, dokumen, dan penerapan aturan pada program atau semester tertentu.',
    url: 'https://laak-fif.telkomuniversity.ac.id/', checked: '2026-11-30', topics: 'cuti registrasi akademik informatika'},
  {id: 'dosen-wali', name: 'Dosen wali', short: 'Bapak/Ibu Dosen Wali', icon: 'graduation', scope: 'Program studi mahasiswa',
    description: 'Konsultasi dampak cuti, beban SKS, dan rencana studi. Periksa nama dan kanal dosen walimu melalui layanan akademik.',
    url: 'https://igracias.telkomuniversity.ac.id/', checked: '2026-11-30', topics: 'perwalian dosen wali cuti rencana studi sks konsultasi'},
  {id: 'baa', name: 'Bagian Kerja Sama & Administrasi Akademik', short: 'Bagian Administrasi Akademik', icon: 'building', scope: 'Universitas Telkom',
    description: 'Rujukan universitas untuk kalender pendidikan, registrasi, pedoman, dan layanan administrasi akademik.',
    url: 'https://baa.telkomuniversity.ac.id/', checked: '2026-11-30', topics: 'cuti kalender registrasi akademik peraturan'},
  {id: 'ditmawa', name: 'Direktorat Kemahasiswaan', short: 'Direktorat Kemahasiswaan', icon: 'heart', scope: 'Universitas Telkom',
    description: 'Akses informasi layanan kesejahteraan dan beasiswa mahasiswa.',
    url: 'https://studentaffairs.telkomuniversity.ac.id/kesejahteraan-mahasiswa/', checked: '2026-11-30', topics: 'beasiswa konseling kesehatan mahasiswa'},
  {id: 'desk', name: 'IT Service Desk Telkom University', short: 'IT Service Desk', icon: 'headphones', scope: 'Universitas Telkom',
    description: 'Temukan panduan layanan dan kanal bantuan terkait iGracias serta layanan digital kampus.',
    url: 'https://servicedesk.telkomuniversity.ac.id/', checked: '2026-11-30', topics: 'igracias layanan digital akun parkir kartu tsc kendaraan'},
  {id:'bpa',name:'Bagian Pengembangan Akademik',short:'Bagian Pengembangan Akademik',icon:'graduation',scope:'Universitas Telkom',
    description:'Rujukan untuk Kampus Merdeka, administrasi kegiatan MBKM, dan akses SIMKA.',url:'https://bpa.telkomuniversity.ac.id/',checked:'2026-11-30',topics:'magang mbkm simka konversi program pertukaran'},
  {id:'library',name:'Tel-U Open Library',short:'Tel-U Open Library',icon:'book',scope:'Tel-U Open Library',
    description:'Akses perpustakaan serta informasi peminjaman dan pengembalian buku.',url:'https://openlibrary.telkomuniversity.ac.id/home/importantinformation/id/176.html',checked:'2026-11-30',topics:'buku perpustakaan peminjaman fasilitas sirkulasi'},
  {id:'puti',name:'Direktorat Pusat Teknologi Informasi',short:'Direktorat Pusat Teknologi Informasi',icon:'shield',scope:'Universitas Telkom',
    description:'Rujukan kebijakan privasi layanan web dan kanal Direktorat PuTI.',url:'https://it.telkomuniversity.ac.id/regulasi-website/kebijakan-privasi/',checked:'2026-11-30',topics:'privasi data pribadi foto publikas hukum persetujuan'},
  {id:'finance',name:'Direktorat Keuangan',short:'Direktorat Keuangan',icon:'building',scope:'Universitas Telkom',
    description:'Temukan formulir dan ketentuan untuk administrasi keuangan mahasiswa.',url:'https://finance.telkomuniversity.ac.id/index.php/dokumen',checked:'2026-11-30',topics:'bayar bpp tagihan biaya keuangan status tarif ukt'},
  ...legalServices
];

const stop = new Set('a di ke ini itu dan atau dari untuk dapat dengan yang pada apa apakah siapa saya aku kamu bisa boleh bagaimana gimana kampus mahasiswa mahasiswi informasi telkom university universitas berapa mana maksud sudah harus perlu menurut tersedia saat kalau dalam atas tanpa masalah hari sedang hal memerlukan memungkinkan terkait'.split(' '));
const broad = new Set('semester tahun batas jadwal awal pertama baru wajib aturan prosedur syarat maksimal terbaru tingkat program pendidikan administrasi status akademik sarjana s1 s2 s3 2022 2024 2025 2026 2027 hukum pasal undang undangan hak kewajiban'.split(' '));
const authorityRank = {law:1.45,regulation:2.8,calendar:.35,procedure:.2,news:0,index:-.7,archive:-1.25};
const words = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase('id').match(/[\p{L}\p{N}]+/gu) ?? [];

const regulationNames = {
  'undang-undang':'uu','peraturan pemerintah':'pp','peraturan presiden':'perpres',
  'peraturan menteri perdagangan':'permendag','peraturan menteri hukum':'permenkum'
};

function regulationNumbers(value) {
  const pattern = /\b(undang[ -]undang|peraturan pemerintah|peraturan presiden|peraturan menteri perdagangan|peraturan menteri hukum|permendag|permenkum|perpres|uu|pp)\s+(?:no(?:mor)?\.?\s*)?(\d{1,4})(?:\s*\/\s*|\s+(?:tahun\s+)?)(\d{4})\b/g;
  const normalized = String(value ?? '').normalize('NFKC').toLowerCase().replace(/[‐‑–—]/g,'-');
  return Array.from(normalized.matchAll(pattern),([,name,number,year])=>
    (regulationNames[name.replace('undang undang','undang-undang')] ?? name) + '/' + Number(number) + '/' + year);
}

function matchRegulationNumbers(items,query) {
  const numbers = regulationNumbers(query);
  if (!numbers.length) return null;
  return items.filter(item=>regulationNumbers(item.version).some(number=>numbers.includes(number)));
}

function searchTerms(value) {
  const terms = new Map();
  for (const token of words(value).filter(term => !stop.has(term))) terms.set(token,1);
  const q = [...terms.keys()].join(' ');
  const groups = [
    [/\b(cuti|berhenti sementara|izin tidak kuliah)\b/,['cuti','cuti']],
    [/\b(prs|ubah krs|ubah mata kuliah|perubahan rencana studi)\b/,['prs','perwalian']],
    [/\b(kredit|sks|beban studi|beban belajar)\b/,['sks','beban']],
    [/\b(mangkir|nonaktif|tidak registrasi|aktif kembali)\b/,['nonaktif','registrasi']],
    [/\b(foto|dokumentasi|wajah|publikasi foto)\b/,['foto','pribadi','privasi']],
    [/\b(parkir|stiker|kendaraan|helm|kartu tsc)\b/,['parkir','kendaraan','tsc']],
    [/\b(uang kuliah|ukt|tagihan|bpp|pembayaran|biaya)\b/,['keuangan','bpp']],
    [/\b(magang|kampus merdeka|mbkm|pertukaran)\b/,['mbkm','simka']],
    [/\b(scholarship|beasiswa|bantuan biaya)\b/,['beasiswa']],
    [/\b(krs|daftar ulang|registrasi)\b/,['registrasi','krs']],
  ];
  for (const [match,aliases] of groups) {
    if (match.test(q)) for (const alias of aliases) if (!terms.has(alias)) terms.set(alias,.67);
  }
  return terms;
}

function toSet(...values) { return new Set(words(values.join(' '))); }
function relevancy(terms, names, tags, descriptions) {
  let points = 0;
  let focused = false;
  for (const [term,weight] of terms) {
    const termScore = names.has(term) ? 8 : tags.has(term) ? 5 : descriptions.has(term) ? 2.4 : 0;
    if (termScore && !broad.has(term) && weight === 1) focused = true;
    points += termScore * weight * (broad.has(term) ? .29 : 1);
  }
  return {points,focused};
}

function rankSources(items, terms) {
  return items.map(item => {
    const main = toSet(item.title,item.name,item.version);
    const tags = toSet(item.tags,item.topics,item.topic,...(item.evidence ?? []).map(row => row.tags));
    const descriptions = toSet(item.category,item.publisher,item.scope,item.period,item.description,item.requirement,item.summary,
      ...(item.evidence ?? []).map(row => row.text));
    const {points,focused} = relevancy(terms,main,tags,descriptions);
    return {item,points,focused,score:points + (authorityRank[item.authority] ?? 0)};
  }).filter(row => row.points > 0).sort((a,b) => b.score - a.score);
}

export function findSources(items,query) {
  const exact = matchRegulationNumbers(items,query);
  if (exact) return exact;
  const terms = searchTerms(query);
  if (!terms.size) return String(query).trim() ? [] : items;
  const ranked = rankSources(items,terms);
  if (!ranked[0]) return [];
  const focused = ranked.some(row => row.focused);
  return ranked.filter(row => (!focused || row.focused) && row.points >= Math.max(1.9,ranked[0].points * .15)).map(row => row.item);
}

export function sourceEvidence(item) {
  if (item.evidence?.length) return item.evidence;
  if (!item.quote) return [];
  return [{id:'kutipan-' + item.id, location:item.location || 'Publikasi sumber', text:item.quote, kind:'Kutipan sumber', tags:item.tags ?? ''}];
}

export function selectEvidence(items,query,chosenIds = [], context = {}) {
  const terms = searchTerms(query);
  if (!terms.size) return [];
  const eligible = items.filter(item => !item.historical && (!item.cms || item.indexed) && sourceEvidence(item).length);
  const exact = matchRegulationNumbers(eligible,query);
  const ranked = rankSources(exact ?? eligible,terms).filter(row => exact || row.focused);
  if (!ranked[0]) return [];
  const people = searchTerms(context.scope ?? '');
  const year = String(context.period ?? '').match(/20\d{2}/)?.[0];
  const rows = [];
  for (const source of ranked.filter(row => row.points >= Math.max(2.4,ranked[0].points * .37)).slice(0,6)) {
    const item = source.item;
    const selected = chosenIds.includes(item.id);
    const scopeMatches = [...people.keys()].some(word => !broad.has(word) && toSet(item.scope).has(word));
    const periodMatches = year && String(item.period ?? '').includes(year);
    const weight = Math.min(source.points,35) * .58 + (authorityRank[item.authority] ?? 0) * 2 + (selected ? 2.25 : 0) + (scopeMatches ? .8 : 0) + (periodMatches ? .7 : 0);
    for (const entry of sourceEvidence(item)) {
      const local = relevancy(terms,toSet(entry.tags),toSet(entry.location),toSet(entry.text)).points;
      rows.push({...entry,sourceId:item.id,title:item.title,scope:item.scope,period:item.period || '',
        published:item.published || '',effective:item.effective || '',version:item.version || '',
        authority:item.authority || 'curated',url:entry.url || item.url,score:weight + local});
    }
  }
  const selected = [];
  const seen = new Map();
  for (const row of rows.sort((a,b) => b.score - a.score)) {
    if ((seen.get(row.sourceId) ?? 0) >= 3) continue;
    const {score,...evidence} = row;
    selected.push(evidence);
    seen.set(row.sourceId,(seen.get(row.sourceId) ?? 0)+1);
    if (selected.length === 7) break;
  }
  return selected;
}

export function mergeCatalogue(base,updates) {
  const combined = new Map(base.map(item => [item.id,item]));
  for (const item of updates) combined.set(item.id,{...combined.get(item.id),...item});
  return [...combined.values()];
}
