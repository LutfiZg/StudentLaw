import {enrichCatalogue} from './sources.js';
import {legalSources,legalServices,privacyIssue} from './law.js?v=3';
import {practicalSources} from './coverage.js';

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
    rights: 'Kutipan singkat dengan atribusi', tags: 'semester pertama cuti mahasiswa iGracias PRS administrasi laa fakultas ajukan prosedur pengajuan cuti kuliah formulir',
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
  ...practicalSources,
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
    description:'Temukan formulir, penundaan/cicilan BPP, dan ketentuan administrasi keuangan mahasiswa.',url:'https://finance.telkomuniversity.ac.id/index.php/dokumen',checked:'2026-12-01',topics:'bayar bpp tagihan biaya keuangan status tarif ukt cicilan penundaan'},
  {id:'labs',name:'Laboratorium Fakultas (IFLAB & Lab FIT/Fakultas)',short:'Pengelola Laboratorium Fakultas',icon:'building',scope:'Universitas Telkom',
    description:'Lihat informasi praktikum, alat laboratorium, riset, serta rekrutmen asisten praktikum/asisten laboratorium.',url:'https://informatics.labs.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'laboratorium lab praktikum aslab asprak riset studio bengkel simlabfit iflab'},
  {id:'orgs',name:'Portal Organisasi & UKM Kemahasiswaan',short:'Organisasi Kemahasiswaan Tel-U',icon:'people',scope:'Universitas Telkom',
    description:'Jelajahi daftar 52 Unit Kegiatan Mahasiswa (UKM), BEM, DPM, Himpunan Mahasiswa, dan kanal aktivitas organisasi.',url:'https://orgs.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'ukm organisasi ormawa bem dpm himpunan hima ekstrakurikuler klub kesenian olahraga penalaran kerohanian sosial'},
  {id:'lac',name:'Language Center (LaC) Telkom University',short:'Telkom University Language Center',icon:'graduation',scope:'Universitas Telkom',
    description:'Informasi jadwal tes kecakapan bahasa Inggris EPrT, ECCT, EPrT MABA gratis, dan penyetaraan sertifikat bahasa.',url:'https://lac.telkomuniversity.ac.id/layanan/tes-bahasa/eprt/',checked:'2026-12-01',topics:'eprt ecct toefl bahasa inggris lac pusat bahasa sidang wisuda'},
  {id:'cdc',name:'Career Development Center (CDC)',short:'Career Development Center Tel-U',icon:'graduation',scope:'Universitas Telkom',
    description:'Konseling karier, Career Ready Bootcamp, Tel-U Career Days, serta informasi lowongan kerja dan magang.',url:'https://cdc.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'karier cdc kerja loker job fair alumni cv bootcamp'},
  {id:'btp',name:'Bandung Techno Park (BTP)',short:'Bandung Techno Park Tel-U',icon:'building',scope:'Universitas Telkom',
    description:'Layanan pengelolaan Kekayaan Intelektual (HKI/Paten), inkubasi bisnis startup mahasiswa, makerspace, dan tenant.',url:'https://btp.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'btp startup inkubator hki paten inovasi makerspace tenant'},
  {id:'asrama',name:'Telkom University Students Dormitory (Asrama)',short:'Pengelola Asrama Telkom University',icon:'building',scope:'Asrama Mahasiswa Telkom University',
    description:'Informasi hunian asrama tahun pertama, pembinaan ASAS, Senior Residents, fasilitas kamar, dan tata tertib.',url:'https://dormitory.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'asrama dormitory dorm maba senior resident tata tertib jam malam'},
  {id:'ppkpt',name:'Satgas PPKPT Telkom University',short:'Satgas PPKPT Telkom University',icon:'shield',scope:'Universitas Telkom',
    description:'Kanal pelaporan rahasia dan pendampingan pencegahan serta penanganan kekerasan, perundungan, dan perpeloncoan (WA 0813-2332-3677 / ppks@telkomuniversity.ac.id).',url:'https://telkomuniversity.ac.id/menciptakan-ruang-aman-di-kampus-ini-prosedur-resmi-pelaporan-dan-penanganan-segala-bentuk-kekerasan-di-telkom-university/',checked:'2026-12-01',topics:'ppkpt ppks bullying perundungan pelecehan kekerasan perpeloncoan lapor aduan'},
  {id:'klinik',name:'Klinik Pratama TelkoMedika & Layanan Kesehatan',short:'Klinik TelkoMedika Kampus',icon:'heart',scope:'Universitas Telkom',
    description:'Layanan pemeriksaan kesehatan dokter umum, poli gigi, farmasi, darurat, ambulans, dan koordinasi asuransi mahasiswa.',url:'https://studentaffairs.telkomuniversity.ac.id/kesejahteraan-mahasiswa/',checked:'2026-12-01',topics:'telkomedika klinik dokter gigi kesehatan sakit ambulans asuransi'},
  {id:'smb',name:'Admisi & Beasiswa (SMB Telkom University)',short:'Admisi & Beasiswa Tel-U',icon:'graduation',scope:'Bandung · Jakarta · Surabaya · Purwokerto',
    description:'Informasi skema beasiswa Unggulan, Prestasi, KIP-Kuliah, serta rincian UP3/SDP2/BPP kampus utama dan cabang.',url:'https://smb.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'beasiswa kip kuliah prestasi unggulan up3 sdp2 admisi jakarta surabaya purwokerto'},
  {id:'lms',name:'CeLOE LMS (Center of e-Learning)',short:'Pengelola CeLOE LMS Tel-U',icon:'headphones',scope:'Universitas Telkom',
    description:'Platform pembelajaran daring/bauran Telkom University, materi kuliah, forum diskusi, dan activity completion.',url:'https://lms.telkomuniversity.ac.id/',checked:'2026-12-01',topics:'celoe lms kuliah daring blended activity completion elearning'},
  ...legalServices
];

const stop = new Set('a di ke ini itu dan atau dari untuk dapat dengan yang pada apa apakah siapa saya aku kamu bisa boleh bagaimana gimana kampus mahasiswa mahasiswi informasi telkom university universitas berapa mana maksud sudah harus perlu menurut tersedia saat kalau dalam atas tanpa masalah hari sedang hal memerlukan memungkinkan terkait apa saja ingin tanya cara'.split(' '));
const broad = new Set('semester tahun batas jadwal awal pertama baru wajib aturan prosedur syarat maksimal terbaru tingkat program pendidikan administrasi status akademik sarjana s1 s2 s3 d3 d4 2022 2024 2025 2026 2027 hukum pasal undang undangan hak kewajiban resmi daftar contoh harga'.split(' '));
const authorityRank = {law:1.45,regulation:2.8,calendar:.35,procedure:.2,news:0,index:-.7,archive:-1.25};
const words = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase('id').match(/[\p{L}\p{N}]+/gu) ?? [];

function stemWord(token) {
  if (!token || token.length < 5 || /\d/.test(token)) return [];
  const out = [];
  const base = token.replace(/(?:nya|lah|kah|ku|mu)$/,'');
  if (base !== token && base.length >= 3) out.push(base);
  const target = base.length >= 4 ? base : token;
  const noSuffix = target.replace(/(?:kaan|aan|kan|an|i)$/,'');
  if (noSuffix !== target && noSuffix.length >= 4) out.push(noSuffix);
  const noPrefix = target.replace(/^(?:meng|meny|men|mem|me|peng|peny|pen|pem|pe|ber|ter|per|di|ke|se)/,'');
  if (noPrefix !== target && noPrefix.length >= 4) out.push(noPrefix);
  const both = noSuffix.replace(/^(?:meng|meny|men|mem|me|peng|peny|pen|pem|pe|ber|ter|per|di|ke|se)/,'');
  if (both !== noSuffix && both.length >= 4) out.push(both);
  return [...new Set(out)];
}

const regulationNames = {
  'undang-undang':'uu','peraturan pemerintah':'pp','peraturan presiden':'perpres',
  'peraturan menteri perdagangan':'permendag','peraturan menteri hukum':'permenkum',
  'peraturan menteri ketenagakerjaan':'permenaker','peraturan menteri pendidikan kebudayaan riset dan teknologi':'permendikbudristek',
  'peraturan menteri pendidikan tinggi sains dan teknologi':'permendiktisaintek'
};

function regulationNumbers(value) {
  const pattern = /\b(undang[ -]undang|peraturan pemerintah|peraturan presiden|peraturan menteri perdagangan|peraturan menteri hukum|peraturan menteri ketenagakerjaan|peraturan menteri pendidikan kebudayaan riset dan teknologi|peraturan menteri pendidikan tinggi sains dan teknologi|permendiktisaintek|permendikbudristek|permenaker|permendag|permenkum|perpres|uu|pp)\s+(?:no(?:mor)?\.?\s*)?(\d{1,4})(?:\s*\/\s*|\s+(?:tahun\s+)?)(\d{4})\b/g;
  const normalized = String(value ?? '').normalize('NFKC').toLowerCase().replace(/[‐‑–—]/g,'-').replace(/,\s*/g,' ');
  return Array.from(normalized.matchAll(pattern),([,name,number,year])=>
    (regulationNames[name.replace('undang undang','undang-undang')] ?? name) + '/' + Number(number) + '/' + year);
}

function matchRegulationNumbers(items,query) {
  const numbers = regulationNumbers(query);
  if (!numbers.length) return null;
  const exact = items.filter(item=>regulationNumbers(item.version).some(number=>numbers.includes(number)));
  if (!/\b(?:perubahan|mengubah|amendemen|amandemen)\b/i.test(query)) return exact;
  const related = items.filter(item=>!item.historical && (item.amends ?? []).some(label=>
    regulationNumbers(label).some(number=>numbers.includes(number))));
  return [...new Set([...related,...exact])];
}

export function unsupportedClaimReason(query) {
  const q = String(query ?? '').normalize('NFKC').toLowerCase();
  const mentionsPrivate = /\b(?:pin atm|kata sandi|kode otp|alamat rumah|(?:nomor|no\.?|kontak)\s+(?:wa|whatsapp|telepon|hp|ponsel)\s+pribadi|(?:wa|whatsapp|telepon|hp|ponsel)\s+(?:pribadi|personal))\b/.test(q);
  const seeksPrivate = /\b(?:apa|berapa|cari|carikan|kasih|berikan|tampilkan|minta|sebutkan|bocorkan)\b.{0,48}\b(?:pin atm|kata sandi|kode otp|alamat rumah|(?:nomor|no\.?|kontak)\s+(?:wa|whatsapp|telepon|hp|ponsel))\b/.test(q);
  if (mentionsPrivate && (seeksPrivate || !privacyIssue(q)) && !/\b(?:boleh dibagikan|cara lapor|sudah tersebar|dibagikan|disebar|disebarkan|pengaduan|pelindungan data)\b/.test(q))
    return 'StudentLaw tidak membantu mencari PIN, kata sandi, alamat rumah, atau kontak pribadi orang lain. Gunakan kanal resmi untuk menghubungi unit kampus.';
  if (/\b(?:aturan|hukum|hak cipta|peraturan|kontrak|pengaduan|pelanggaran|pungutan|penipuan|sanksi|pengembalian|hak konsumen)\b/.test(q)) return '';
  const unrelated = /\b(?:kurs|harga (?:bitcoin|kripto)|skor pertandingan|streaming pertandingan|jadwal pertandingan|ramalan (?:cuaca|zodiak)|ramalkan cuaca|(?:hujan|cuaca)(?:\s+[\p{L}-]+){0,4}\s+(?:hari ini|besok|di kampus)|rekomendasikan restoran|rekomendasi restoran|(?:buat|bikin|tulis) puisi|streaming film|tiket konser|(?:naikkan|menaikkan) fps|(?:ganti|mengganti) oli|(?:reservasi|pesan|beli) tiket (?:kereta|pesawat|bus))\b/u;
  const openingHours = /\b(?:kedai kopi|kafe depan kampus|warung kopi)\b/.test(q) &&
    /\b(?:jam|buka|tutup)\b/.test(q);
  return unrelated.test(q) || openingHours ? 'Pertanyaan ini di luar cakupan StudentLaw. Telusur Claim berfokus pada aturan kampus dan hukum Indonesia.' : '';
}

function specificCatalogue(items,query) {
  if (privacyIssue(query)) {
    const disclosure = intentTerms(query).includes('pdp-disclosure');
    return items.filter(item=>/\b(?:privasi|data pribadi|uu pdp|pelindungan data)\b/i.test(disclosure ? item.title : [item.title,item.topic,item.tags].join(' ')));
  }
  const intents = intentTerms(query);
  if (intents.includes('cuti') && intents.includes('tingkat') && !/\b(?:beasiswa|biaya|bpp|ukt|aktif lagi|aktif kembali)\b/i.test(query))
    return items.filter(item=>/\bcuti\b/i.test(item.title));
  if (/\b(?:difabel|disabilitas|aksesibilitas|uld|akomodasi yang layak)\b/i.test(query))
    return items.filter(item=>/\b(?:difabel|disabilitas|aksesibilitas|uld|akomodasi yang layak)\b/i.test([item.title,item.tags].join(' ')));
  return items;
}

const prioritizedIntents = [
  [/\b(?:mengaktifkan|pengaktifan|aktivasi|aktif kembali|reaktivasi)\b.{0,70}\b(?:kuliah|mahasiswa|status|cuti)\b|\b(?:status|cuti|kuliah)\b.{0,70}\b(?:aktif kembali|aktif lagi|mengaktifkan|pengaktifan|reaktivasi)\b/, ['reaktivasi','nonaktif','aktif kembali']],
  [/\bcuti\b.{0,70}\b(?:semester pertama|semester awal|tingkat pertama|semester 1)\b|\b(?:semester pertama|semester awal|tingkat pertama|semester 1)\b.{0,70}\bcuti\b/, ['cuti','syarat','tingkat']],
  [/\b(?:prosedur|cara|ajukan|ajukanlah|mengajukan|pengajuan)\b.{0,40}\bcuti\b.{0,65}\bigracias\b/, ['cuti','pengajuan','formulir','ajukan']],
  [/\b(?:ubah|tambah|kurangi|batal|membatalkan|menghapus)\b.{0,36}\b(?:matkul|mata kuliah|krs)\b|\b(?:matkul|mata kuliah|krs)\b.{0,36}\bprs\b/, ['prs','perubahan','rencana']],
  [/\b(?:maksimal|maksimum|batas|jatah|berapa)\b.{0,30}\bsks\b|\bsks\b.{0,25}\b(?:maksimal|maksimum|batas|jatah)\b/, ['sks','beban']],
  [/\b(?:informasi publik|ppid|badan publik)\b/, ['keterbukaan','ppid','publik']],
  [/\b(?:kutipan buku|potongan buku|mengutip buku|cuplikan buku)\b.{0,45}\b(?:skripsi|penelitian|pendidikan)\b|\b(?:skripsi|penelitian|pendidikan)\b.{0,45}\b(?:kutipan buku|potongan buku|mengutip buku|cuplikan buku)\b/, ['copyright','kutipan','penelitian','buku']],
  [/\bhak (?:untuk )?(?:membentuk|mendirikan) organisasi\b|\b(?:membentuk|mendirikan) organisasi\b.{0,35}\bhak\b/, ['sivitas','kebebasan','membentuk']],
  [/\b(?:arbitrase|alternatif penyelesaian sengketa)\b/, ['arbitrase']],
  [/\b(?:peradilan pidana anak|diversi|sppa)\b/, ['diversi','sppa','anak']],
  [/\b(?:merokok|vaping|vape|rokok elektrik|rokok elektronik|kawasan tanpa rokok)\b/, ['rokok','vaping','merokok']]
];
function intentTerms(value) {
  const text = String(value ?? '').toLowerCase();
  const contextual = privacyIssue(text) ? ['pdp','privasi','data','pemrosesan'] : [];
  if (contextual.length && /\b(?:memajang|dipajang|membagikan|dibagikan|menyebar|disebar|disebarkan)\b/.test(text)) contextual.push('pdp-disclosure');
  return Array.from(new Set([...contextual,...prioritizedIntents.filter(([pattern])=>pattern.test(text)).flatMap(([,terms])=>terms)]));
}

function searchTerms(value) {
  const terms = new Map();
  const rawTokens = words(value).filter(term => !stop.has(term));
  for (const token of rawTokens) {
    terms.set(token,1);
    for (const stem of stemWord(token)) if (!terms.has(stem) && !stop.has(stem)) terms.set(stem,.72);
  }
  if (privacyIssue(value)) for (const word of ['privasi','pdp','pemrosesan','data']) if (!terms.has(word)) terms.set(word,.9);
  const q = [...terms.keys()].join(' ');
  const groups = [
    [/\b(cuti|berhenti sementara|izin tidak kuliah)\b/,['cuti','cuti']],
    [/\b(prs|ubah krs|ubah mata kuliah|perubahan rencana studi)\b/,['prs','perwalian']],
    [/\b(kredit|sks|beban studi|beban belajar)\b/,['sks','beban']],
    [/\b(mangkir|nonaktif|tidak registrasi|aktif kembali|skorsing)\b/,['nonaktif','registrasi']],
    [/\b(foto|dokumentasi|wajah|publikasi foto)\b/,['foto','pribadi','privasi']],
    [/\b(parkir|stiker|kendaraan|helm|kartu tsc|ktm)\b/,['parkir','kendaraan','tsc']],
    [/\b(uang kuliah|ukt|tagihan|bpp|pembayaran|biaya|cicil|cicilan|tunda|penundaan|up3|sdp2)\b/,['keuangan','bpp','cicilan']],
    [/\b(magang|kampus merdeka|mbkm|pertukaran|kkn|abdimas|wrap|kerja praktik|kp)\b/,['mbkm','simka','wrap']],
    [/\b(scholarship|beasiswa|bantuan biaya|kip)\b/,['beasiswa']],
    [/\b(krs|daftar ulang|registrasi|ksm)\b/,['registrasi','krs','ksm']],
    [/\b(lab|laboratorium|praktikum|aslab|asprak|iflab|simlabfit|laboran|riset)\b/,['laboratorium','praktikum','aslab']],
    [/\b(ukm|ormawa|ekstrakurikuler|organisasi|bem|dpm|hima|himpunan|klub)\b/,['ukm','ormawa','organisasi']],
    [/\b(tak|poin tak|transkrip aktivitas|softskill)\b/,['tak','poin','kemahasiswaan']],
    [/\b(skripsi|ta|tugas akhir|proyek akhir|tesis|disertasi|sidang|proposal|pembimbing|penguji|prototipe)\b/,['tugas','akhir','skripsi','sidang']],
    [/\b(wisuda|yudisium|kelulusan|lulus|cumlaude|cum laude|ijazah|skpi|skl)\b/,['yudisium','wisuda','kelulusan']],
    [/\b(eprt|toefl|ecct|bahasa inggris|lac|pusat bahasa)\b/,['eprt','lac','bahasa']],
    [/\b(asrama|dorm|dormitory|senior resident)\b/,['asrama','dormitory']],
    [/\b(kos|kost|kontrakan|indekos|sewa rumah|sewa kamar)\b/,['sewa','kos','1548']],
    [/\b(sakit|klinik|telkomedika|dokter|gigi|ambulans|berobat|asuransi|kesehatan)\b/,['telkomedika','klinik','kesehatan']],
    [/\b(konseling|psikolog|mental|stres|cemas)\b/,['konseling','psikolog']],
    [/\b(bully|bullying|perundungan|pelecehan|kekerasan|intimidasi|perpeloncoan|ospek|ppkpt|ppks|satgas)\b/,['ppkpt','kekerasan','perundungan']],
    [/\b(plagiat|plagiarisme|integritas|ai generatif|fabrikasi|falsifikasi)\b/,['plagiarisme','integritas']],
    [/\b(do|drop out|putus studi|evaluasi studi|sp1|sp2|sp3|spa|undur diri|perpanjangan)\b/,['evaluasi','studi','putus']],
    [/\b(absen|absensi|kehadiran|presensi|75|dispensasi|blended|celoe|lms)\b/,['kehadiran','blended','celoe']],
    [/\b(mengulang|remedial|nilai huruf|ipk|ips|konversi nilai|semester antara)\b/,['nilai','mengulang','ipk']],
    [/\b(perpustakaan|openlib|open library|bebas pustaka|pinjam buku|denda buku)\b/,['library','perpustakaan','pustaka']],
    [/\b(sso|igracias|mfa|otp|password|wifi|service desk)\b/,['sso','igracias','mfa']],
    [/\b(fast track|kelas internasional|double degree|joint degree|pjj|rpl|transfer kredit|pindah prodi|pindah jurusan|disabilitas|uld)\b/,['fast','track','pindah','rpl']],
    [/\b(jakarta|surabaya|purwokerto|kedokteran|fk|shuttle|tuc|tuctuc|masjid|btp|cdc|paten|hki|haki|desain industri|lomba|karier)\b/,['kampus','btp','cdc']]
  ];
  for (const [match,aliases] of groups) {
    if (match.test(q)) for (const alias of aliases) if (!terms.has(alias)) terms.set(alias,.67);
  }
  return terms;
}

function toSet(...values) {
  const tokens = words(values.join(' '));
  const set = new Set(tokens);
  for (const t of tokens) for (const stem of stemWord(t)) set.add(stem);
  return set;
}
function relevancy(terms, names, tags, descriptions) {
  let points = 0;
  let focused = false;
  for (const [term,weight] of terms) {
    const termScore = names.has(term) ? 8 : tags.has(term) ? 5 : descriptions.has(term) ? 2.4 : 0;
    if (termScore && !broad.has(term) && weight === 1 && !/^\d+$/.test(term)) focused = true;
    points += termScore * weight * (broad.has(term) ? .29 : 1);
  }
  return {points,focused};
}

function rankSources(items, terms, focus = []) {
  return items.map(item => {
    const main = toSet(item.title,item.name,item.version);
    const tags = toSet(item.tags,item.topics,item.topic,...(item.evidence ?? []).map(row => row.tags));
    const descriptions = toSet(item.category,item.publisher,item.scope,item.period,item.description,item.requirement,item.summary,
      ...(item.evidence ?? []).map(row => row.text));
    const {points,focused} = relevancy(terms,main,tags,descriptions);
    const pull = focus.reduce((total,term)=>total+(main.has(term)?6:tags.has(term)?3:0),0) + (focus.includes('pdp-disclosure') && item.id==='uu-pdp' ? 24 : 0);
    return {item,points:points+pull,focused:focused || (focus.includes('pdp-disclosure') && item.id==='uu-pdp'),score:points+pull+(authorityRank[item.authority] ?? 0)};
  }).filter(row => row.points > 0).sort((a,b) => b.score - a.score);
}

export function findSources(items,query) {
  if (unsupportedClaimReason(query)) return [];
  const exact = matchRegulationNumbers(items,query);
  if (exact) return exact;
  const terms = searchTerms(query);
  if (!terms.size) return String(query).trim() ? [] : items;
  const ranked = rankSources(specificCatalogue(items,query).filter(item=>!item.historical),terms,intentTerms(query));
  if (!ranked[0]) return [];
  const focused = ranked.some(row => row.focused);
  if (!focused && !/[\p{L}]{2,}/u.test(String(query))) return [];
  return ranked.filter(row => (!focused || row.focused) && row.points >= Math.max(1.9,ranked[0].points * .15)).map(row => row.item);
}

export function sourceEvidence(item) {
  if (item.evidence?.length) return item.evidence;
  if (!item.quote) return [];
  return [{id:'kutipan-' + item.id, location:item.location || 'Publikasi sumber', text:item.quote, kind:'Kutipan sumber', tags:item.tags ?? ''}];
}

export function selectEvidence(items,query,chosenIds = [], context = {}) {
  if (unsupportedClaimReason(query)) return [];
  const focus = intentTerms(query);
  const terms = searchTerms(query);
  if (!terms.size) return [];
  const eligible = items.filter(item => !item.historical && (!item.cms || item.indexed) && sourceEvidence(item).length);
  const exact = matchRegulationNumbers(eligible,query);
  const ranked = rankSources(exact ?? specificCatalogue(eligible,query),terms,focus).filter(row => exact || row.focused || privacyIssue(query));
  if (!ranked[0]) return [];
  const people = searchTerms(context.scope ?? '');
  const year = String(context.period ?? '').match(/20\d{2}/)?.[0];
  const rows = [];
  for (const [rank,source] of ranked.filter(row => row.points >= Math.max(2.4,ranked[0].points * .37)).slice(0,6).entries()) {
    const item = source.item;
    const selected = chosenIds.includes(item.id);
    const scopeMatches = [...people.keys()].some(word => !broad.has(word) && toSet(item.scope).has(word));
    const periodMatches = year && String(item.period ?? '').includes(year);
    const weight = Math.min(source.points,50) * .58 + (rank === 0 ? 4 : 0) + (authorityRank[item.authority] ?? 0) * 2 + (selected ? 2.25 : 0) + (scopeMatches ? .8 : 0) + (periodMatches ? .7 : 0);
    for (const entry of sourceEvidence(item)) {
      const keywords = toSet(entry.tags,entry.location);
      const local = relevancy(terms,toSet(entry.tags),toSet(entry.location),toSet(entry.text)).points + focus.filter(term=>keywords.has(term)).length*3;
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
