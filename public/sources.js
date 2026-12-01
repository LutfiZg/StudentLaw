const checked = '2026-11-30';
const academicPdf = 'https://bte-pwt.telkomuniversity.ac.id/wp-content/uploads/2026/10/Pedoman-Akademik-Telkom-University-2026.pdf';
const academicGuide = 'https://laak-fif.telkomuniversity.ac.id/aturan/pedoman-akademik';
const academicVersion = 'PU.011/AKD01/AKD-BPA/2026';
const ref = (id, location, text, tags = '', kind = 'Ringkasan sumber') => ({id,location,text,tags,kind});
const handbook = (entry) => ({
  category:'Peraturan', publisher:'Rektor Universitas Telkom', scope:'Universitas Telkom',
  period:'Pedoman 2026', published:'', effective:'2026-07-10', checked, version:academicVersion,
  url:academicPdf, guideUrl:academicGuide, sourceType:'Dokumen resmi', authority:'regulation',
  description:entry.summary, rights:'Ringkasan dengan rujukan pasal', icon:'book', ...entry
});

export const topics = ['Akademik','Kemahasiswaan','Karier','Privasi & hukum','Fasilitas'];
export const suggestedChecks = [
  {label:'Cuti semester awal', query:'Apakah mahasiswa S1 semester pertama boleh mengajukan cuti akademik?', source:'pedoman-cuti-2026', compare:'cuti-akademik'},
  {label:'Batas SKS', query:'Berapa batas SKS mahasiswa sarjana pada semester pertama dan semester berikutnya?', source:'beban-studi-2026'},
  {label:'Izin foto seminar', query:'Izin foto seminar disebut untuk dokumentasi internal. Apa dasar untuk memeriksa apakah izin itu juga mencakup publikasi?', source:'uu-pdp'},
  {label:'Stiker kendaraan', query:'Apakah mahasiswa wajib mendaftarkan stiker kendaraan untuk menggunakan parkir kampus?', source:'kode-etik-2026', compare:''}
];

export const additionalSources = [
  handbook({
    id:'pedoman-cuti-2026',title:'Ketentuan cuti akademik dalam Pedoman 2026',topic:'Akademik',image:'campus',
    summary:'Pasal 56 mengatur syarat, pengajuan, biaya status, dan batas cuti akademik menurut jenjang.',
    semester:'Sarjana/diploma: setelah perkuliahan tingkat pertama. Magister: setelah semester I.',
    serviceIds:['laa','dosen-wali'],
    requirement:'Untuk diploma dan sarjana atau sarjana terapan, selesaikan perkuliahan tingkat pertama. Untuk magister atau magister terapan, selesaikan perkuliahan semester I.',
    gap:'Persyaratan administrasi dan pelaksanaan per periode perlu diperiksa ke Fakultas atau UPPS.',
    tags:'cuti kuliah semester pertama awal s1 d3 d4 sarjana magister s2 doktor s3 izin tidak kuliah prasyarat biaya bpp dispensasi',
    featured:true,
    evidence:[
      ref('cuti-jenjang','Pasal 56 ayat (4)–(6), hlm. 43','Diploma, sarjana, dan sarjana terapan belum dapat cuti sebelum menyelesaikan perkuliahan tingkat pertama. Magister dan magister terapan belum dapat cuti sebelum menyelesaikan semester I. Ketentuan doktor dan doktor terapan mencakup penyelesaian perkuliahan tingkat pertama dan tahap kualifikasi.','s1 d3 d4 s2 s3 semester awal pertama tingkat satu syarat kelayakan'),
      ref('cuti-sarjana-kutipan','Pasal 56 ayat (4), hlm. 43','Cuti akademik tidak diperkenankan bagi mahasiswa diploma dan sarjana/sarjana terapan yang belum menyelesaikan perkuliahan tingkat-1.','cuti sarjana s1 tingkat pertama','Kutipan sumber'),
      ref('cuti-alasan','Pasal 56 ayat (3), hlm. 43','Alasan pengajuan mencakup sakit yang mengganggu akademik, kesulitan ekonomi, atau kewajiban kegiatan yang menghalangi perkuliahan. Persyaratan administrasi ditentukan Fakultas atau UPPS.','alasan dokumen syarat sakit ekonomi'),
      ref('cuti-prosedur','Pasal 56 ayat (7)–(8), hlm. 43','Permohonan diajukan paling lambat dalam masa Perubahan Rencana Studi (PRS) dengan persetujuan berjenjang dari dosen wali, ketua program studi, serta jajaran Fakultas atau UPPS.','prosedur deadline kapan batas waktu prsr persetujuan wali kaprodi'),
      ref('cuti-biaya','Pasal 56 ayat (2), (9), (12), hlm. 43','Cuti tidak menambah batas masa studi. Ketika berstatus cuti, biaya status adalah 10% dari BPP paket. Cuti dapat diambil paling banyak dua semester sepanjang masa studi dan tidak berturut-turut.','bayar tarif bpp biaya lama maksimal berapa dua semester')
    ]
  }),
  handbook({
    id:'beban-studi-2026',title:'Batas SKS dan beban studi sarjana',topic:'Akademik',
    summary:'Pasal 12 membedakan batas SKS semester awal, semester berikutnya, dan semester antara.',
    requirement:'Periksa jenjang, semester berjalan, IPS sebelumnya, dan persetujuan dosen wali dalam menyiapkan rencana studi.',
    gap:'Aturan program tertentu dan penawaran mata kuliah dapat membatasi jumlah SKS yang benar-benar dapat diambil.',
    tags:'sks ips krs beban studi maksimum batas kredit semester pertama kedua semester antara semester pendek',
    evidence:[
      ref('sks-awal','Pasal 12, bagian beban belajar','Mahasiswa diploma dan sarjana pada semester I dan II dapat mengambil paling banyak 20 SKS. Batas semester antara adalah 9 SKS.','semester pertama kedua awal pendek antara'),
      ref('sks-ips','Pasal 12, bagian beban belajar','Untuk semester yang menggunakan IPS sebagai dasar beban belajar, batasnya 20 SKS jika IPS sampai dengan 3,00 dan 24 SKS jika IPS di atas 3,00.','ips ip maksimum semester berikutnya')
    ]
  }),
  handbook({
    id:'prs-perwalian-2026',title:'Perubahan Rencana Studi dan perwalian',topic:'Akademik',image:'calendar',
    summary:'Pasal 53 membahas Perubahan Rencana Studi, dan Pasal 55 membahas konsultasi serta persetujuan dosen wali.',
    requirement:'Ikuti jadwal pada kalender pendidikan dan konsultasikan rencana studi kepada dosen wali.',
    gap:'Tanggal PRS setiap periode dan kampus perlu diperiksa pada kalender dan pengumuman resmi.',
    tags:'prs tambah batal mata kuliah perubahan rencana studi krs perwalian dosen wali jadwal',
    evidence:[
      ref('prs-jadwal','Pasal 53 ayat (1), hlm. 42','Pedoman menjadwalkan Perubahan Rencana Studi selama satu minggu, yaitu minggu kedua perkuliahan. Tanggal spesifik perlu dilihat pada kalender periode yang dimaksud.','jadwal kapan tenggat minggu'),
      ref('perwalian','Pasal 55 ayat (1)–(4), hlm. 42–43','Perwalian adalah hak mahasiswa. Salah satu sesi wajib mencakup konsultasi dan persetujuan dosen wali atas rencana studi untuk semester yang akan berjalan.','wali persetujuan perwalian krs konsultasi')
    ]
  }),
  handbook({
    id:'status-nonaktif-2026',title:'Status mahasiswa nonaktif karena tidak registrasi',topic:'Akademik',
    summary:'Pedoman menjelaskan status nonaktif, dampaknya pada kegiatan akademik, dan prosedur pengaktifan kembali.',
    requirement:'Untuk kembali registrasi setelah nonaktif karena tidak registrasi, Ajukan permohonan dengan rekomendasi dosen wali dan ketua program studi sesuai Pasal 57.',
    gap:'Hubungi unit akademik untuk memeriksa status dan tagihan pada kasus individual.',
    tags:'nonaktif tidak registrasi mangkir aktif kembali denda bpp daftar ulang berhenti studi',
    evidence:[
      ref('nonaktif-status','Pasal 57 ayat (1)–(4), hlm. 43','Mahasiswa yang tidak registrasi sesuai jadwal dan ketentuan dicatat sebagai nonaktif pada semester tersebut. Mahasiswa nonaktif tidak dapat mengikuti kegiatan akademik dan kemahasiswaan pada semester berjalan.','mangkir nonaktif kelas kuliah'),
      ref('nonaktif-kembali','Pasal 57 ayat (5), hlm. 43–44','Pengaktifan kembali setelah tidak registrasi memerlukan permohonan yang diketahui orang tua dan disertai rekomendasi dosen wali dan ketua program studi.','aktif balik permohonan daftar ulang')
    ]
  }),
  handbook({
    id:'nilai-ipk-2026',title:'Penilaian mata kuliah dan cara membaca IPK',topic:'Akademik',
    summary:'Pedoman membedakan indeks nilai mata kuliah, Indeks Prestasi Semester (IPS), dan Indeks Prestasi Kumulatif (IPK).',
    gap:'Penilaian mata kuliah dan syarat kelulusan dapat berbeda menurut jenjang, tingkat, atau jenis mata kuliah.',
    tags:'ipk gpa ips IP nilai indeks nilai lulus mata kuliah penilaian mutu sks',
    evidence:[
      ref('nilai-format','Pasal 39 ayat (4)','Hasil belajar mata kuliah dapat dinyatakan sebagai indeks nilai atau sebagai lulus atau tidak lulus berdasarkan capaian mata kuliah.','nilai huruf indeks lulus'),
      ref('ips-ipk','Pasal 40 ayat (1)–(5)','IPS memakai hasil mata kuliah pada semester tertentu. IPK memakai nilai terakhir dari mata kuliah yang pernah diambil dan lulus. Perhitungannya memperhitungkan bobot SKS.','hitung ipk ips ulang indeks prestasi')
    ]
  }),
  handbook({
    id:'pedoman-akademik-2026',title:'Pedoman Akademik Universitas Telkom 2026',topic:'Akademik',image:'office',
    summary:'Pedoman akademik resmi yang mengatur penyelenggaraan pendidikan dan menggantikan Pedoman Akademik 2024.',
    gap:'Gunakan pasal yang sesuai dengan jenjang dan kasus. Pengumuman operasional memiliki cakupan serta tanggal tersendiri.',
    tags:'pedoman akademik 2026 peraturan pu 011 versi rektor aturan terbaru universitas',
    evidence:[
      ref('pedoman-berlaku','Diktum Keempat dan Keenam','Pedoman Akademik Nomor PU.011/AKD01/AKD-BPA/2026 ditetapkan dan berlaku sejak 10 Juli 2026, serta mencabut Pedoman Akademik 2024.','mulai berlaku tanggal lama pengganti 2024 baru')
    ]
  }),
  {
    id:'pengumuman-cuti-2025',title:'Pengumuman mekanisme cuti akademik 2025',category:'Pengumuman',topic:'Akademik',
    publisher:'Bagian Standar dan Layanan Akademik',scope:'Universitas Telkom',period:'Publikasi 2025',checked,
    version:'075/AKD20/AKD-SLA/2025',sourceType:'Dokumen resmi',authority:'procedure',
    url:'https://baa.telkomuniversity.ac.id/wp-content/uploads/2025/02/PENGUMUMAN-MEKANISME-CUTI.pdf',
    description:'Pengumuman administrasi yang memuat tahapan pengajuan cuti di iGracias.',
    summary:'Pengumuman menguraikan formulir iGracias, dokumen pendukung, penyerahan berkas ke LAA fakultas, dan koordinasi persetujuan.',
    requirement:'Lengkapi formulir dan lampiran, lalu koordinasikan persetujuan dengan dosen wali dan ketua program studi.',
    gap:'Surat ini merujuk Pedoman Akademik 2024. Gunakan Pedoman 2026 untuk ketentuan terkini dan konfirmasi alur administrasi ke fakultas.',
    tags:'cuti formulir berkas mekanisme 2025 prosedur pengajuan igracias surat pengumuman',
    rights:'Ringkasan dengan atribusi',icon:'file',
    evidence:[
      ref('surat-cuti-prosedur','Bagian 1, Mekanisme Pengajuan Cuti Akademik','Surat 2025 memuat pengisian formulir di iGracias, pelengkapan tanda tangan dan dokumen, unggah kembali serta penyerahan berkas ke LAA fakultas. Surat merujuk pedoman tahun 2024.','alur langkah cara formulir unggah iGracias laa')
    ]
  },
  {
    id:'kalender-ganjil-2026',title:'Kalender pendidikan semester ganjil 2026/2027',category:'Pengumuman',topic:'Akademik',
    publisher:'Wakil Rektor Bidang Akademik dan Perencanaan Strategis',scope:'Universitas Telkom',period:'Ganjil 2026/2027',
    effective:'2026-06-04',checked,sourceType:'Dokumen resmi',authority:'calendar',image:'calendar',icon:'calendar',
    version:'Keputusan 4 Juni 2026',
    url:'https://bdb-pwt.telkomuniversity.ac.id/wp-content/uploads/2026/06/Kalender_Akademik_2026.pdf',
    description:'Keputusan dan lampiran kalender pendidikan untuk 2025/2026 dan ganjil 2026/2027.',
    summary:'Dokumen menetapkan agenda pendidikan untuk tahun akademik 2025/2026 dan semester ganjil 2026/2027.',
    gap:'Periksa lampiran dan pengumuman registrasi pada periode serta kampus yang sesuai.',
    tags:'tanggal jadwal tahun 2026 2027 registrasi PRS kalender ganjil akademik perkuliahan',
    rights:'Metadata dan tautan',
    evidence:[ref('kalender-cakupan','Diktum Kesatu dan Keempat','Kalender yang ditetapkan pada 4 Juni 2026 mencakup tahun akademik 2025/2026 dan semester ganjil tahun akademik 2026/2027. Tanggal setiap kegiatan terdapat dalam lampirannya.','periode kalender semester')]
  },
  {
    id:'kode-etik-2026',title:'Kode Etik Mahasiswa dan ketentuan kendaraan di kampus',category:'Peraturan',topic:'Fasilitas',
    publisher:'Universitas Telkom · SEKAWAN Fakultas Informatika',scope:'Universitas Telkom',period:'Edisi 2026',checked,
    version:'Kode Etik Mahasiswa 2026',sourceType:'Laman resmi',authority:'regulation',icon:'shield',
    url:'https://laak-fif.telkomuniversity.ac.id/layanan/kode-etik',
    description:'Baca kewajiban mahasiswa terkait parkir, helm, batas kecepatan, dan ketertiban kampus.',
    summary:'Kode etik menetapkan kewajiban parkir di area yang ditentukan, penggunaan helm untuk kendaraan roda dua, kepatuhan pada lalu lintas kampus, dan batas kecepatan kendaraan.',
    gap:'Ketentuan pintu masuk, lokasi parkir, dan mekanisme akses perlu diperiksa untuk kampus serta kendaraan yang dipakai.',
    tags:'kendaraan parkir motor mobil aturan stiker helm tas akses kecepatan pelanggaran kampus',
    rights:'Ringkasan dengan rujukan bagian',
    evidence:[
      ref('etik-parkir','Kewajiban mahasiswa, butir 13, 17–19','Kendaraan ditempatkan di tempat yang ditentukan. Pengendara kendaraan bermotor roda dua wajib memakai helm sesuai standar dan mengikuti petunjuk lalu lintas. Batas kecepatan kendaraan di kampus adalah 30 km/jam.','aturan parkir kendaraan batas kecepatan helm motor')
    ]
  },
  {
    id:'kartu-tsc',title:'Telutizen Student Card untuk akses gedung dan parkir',category:'Panduan',topic:'Fasilitas',
    publisher:'IT Service Desk Telkom University',scope:'Universitas Telkom',published:'2026-10-22',checked,
    version:'FAQ 22 Oktober 2026',sourceType:'FAQ resmi',authority:'procedure',icon:'file',
    url:'https://servicedesk.telkomuniversity.ac.id/faq/bagaimana-jika-telutizen-student-card-tsc-tidak-berfungsi/',
    description:'Ketahui fungsi TSC dan unit yang dapat dihubungi jika kartu tidak berfungsi.',
    summary:'TSC digunakan untuk akses gedung, parkir, dan transaksi digital. FAQ mengarahkan pengguna ke KKA atau BKAA bila kartu bermasalah.',
    gap:'FAQ tidak menentukan apakah stiker kendaraan diperlukan di setiap lokasi atau untuk kategori kendaraan tertentu.',
    tags:'parkir kendaraan kartu akses tsc kartu mahasiswa ktm telutizen stiker motor',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('tsc-fungsi','FAQ fungsi TSC dan kanal penanganan','IT Service Desk menyebut TSC sebagai kartu akses gedung, parkir dan transaksi digital. Kartu bermasalah dapat dilaporkan ke bidang kemahasiswaan (KKA) atau akademik (BKAA).','akses gedung parkir kartu rusak')]
  },
  {
    id:'uu-pdp',title:'UU Pelindungan Data Pribadi dan dasar pemrosesan',category:'Peraturan',topic:'Privasi & hukum',
    publisher:'Pemerintah Republik Indonesia · JDIH BPK',scope:'Indonesia',published:'2022-10-17',effective:'2022-10-17',checked,
    version:'Undang-Undang Nomor 27 Tahun 2022',sourceType:'Dokumen resmi',authority:'law',icon:'shield',
    url:'https://peraturan.bpk.go.id/Home/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf',
    description:'Kenali definisi data pribadi, dasar pemrosesan, dan informasi yang perlu diberikan ketika memakai persetujuan.',
    summary:'UU PDP mendefinisikan data pribadi melalui keteridentifikasian orang dan mengatur beberapa dasar pemrosesan, termasuk persetujuan eksplisit.',
    gap:'Penerapan untuk foto, kegiatan kampus, dan publikasi tertentu bergantung pada identifiabilitas, tujuan, pelaku, serta dasar pemrosesan yang berlaku.',
    tags:'foto wajah portrait unggah publikasi izin consent data pribadi privasi hukum pasal 20 persetujuan dokumentasi acara',
    rights:'Ringkasan dengan rujukan pasal',
    evidence:[
      ref('pdp-definisi','Pasal 1 angka 1','Data pribadi mencakup informasi mengenai orang yang teridentifikasi atau dapat diidentifikasi secara langsung atau tidak langsung, sendiri atau dalam kombinasi dengan informasi lain.','foto wajah identitas definisi orang teridentifikasi'),
      ref('pdp-dasar','Pasal 20 ayat (1)–(2)','Pengendali wajib memiliki dasar pemrosesan. Persetujuan eksplisit adalah salah satu dari beberapa dasar yang diatur, bersama kewajiban perjanjian atau hukum, kepentingan vital, kepentingan umum atau kewenangan, dan kepentingan sah lainnya dengan syaratnya.','izin consent dasar sah persetujuan publikasi selalu'),
      ref('pdp-transparansi','Pasal 21 ayat (1)','Jika pemrosesan didasarkan pada persetujuan, pengendali perlu menyampaikan antara lain tujuan, jenis dan relevansi data, retensi, rincian pengumpulan, dan hak subjek data.','tujuan pemberitahuan consent privasi retensi hak')
    ]
  },
  {
    id:'privasi-kampus',title:'Kebijakan privasi layanan web Telkom University',category:'Panduan',topic:'Privasi & hukum',
    publisher:'Direktorat Pusat Teknologi Informasi Telkom University',scope:'Layanan web kampus',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'shield',
    url:'https://it.telkomuniversity.ac.id/syarat-dan-ketentuan-layanan-web-blog/',
    description:'Pahami kebijakan pemrosesan data pribadi pada layanan Web Blog kampus.',
    summary:'Laman menjelaskan pengelolaan data pribadi sehubungan dengan pemakaian layanan Web Blog Telkom University dan merujuk pada UU PDP.',
    gap:'Kebijakan layanan Web Blog tidak serta merta mencakup semua sistem, acara kampus, atau media sosial.',
    tags:'privasi data pribadi web blog foto unggah konten layanan sso',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('privasi-web','Bagian Kebijakan Privasi','Kebijakan menjelaskan cara Telkom University mengumpulkan, mengolah, menyimpan, dan menggunakan data pribadi dalam konteks layanan Web Blog kampus.','website blog kebijakan cakupan')]
  },
  {
    id:'konseling-mahasiswa',title:'Akses layanan konseling mahasiswa',category:'Panduan',topic:'Kemahasiswaan',
    publisher:'Direktorat Kemahasiswaan, Pengembangan Karier dan Alumni',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'heart',
    url:'https://studentaffairs.telkomuniversity.ac.id/konseling-gratis-untuk-mahasiswa-telkom-university/',
    description:'Buka informasi resmi mengenai fasilitas konseling dan akses layanan dari Direktorat Kemahasiswaan.',
    summary:'Direktorat Kemahasiswaan mengumumkan fasilitas konseling untuk mahasiswa Telkom University melalui kerja sama dengan Ikatan Psikolog Klinis Wilayah Jawa Barat.',
    gap:'Cek kanal direktorat untuk memastikan jadwal, metode pendaftaran, dan ketersediaan layanan.',
    tags:'konseling kesehatan mental psikolog kesejahteraan bantuan mahasiswa konsultasi',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('konseling-kanal','Informasi layanan konseling mahasiswa','Direktorat Kemahasiswaan menyediakan informasi layanan konseling mahasiswa melalui laman resminya. Ketersediaan jadwal perlu dikonfirmasi melalui kanal layanan.','jadwal cara daftar pendaftaran')]
  },
  {
    id:'mbkm-simka',title:'Pendaftaran dan pelaporan kegiatan MBKM melalui SIMKA',category:'Panduan',topic:'Karier',
    publisher:'Bagian Pengembangan Akademik Telkom University',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'graduation',
    url:'https://bpa.telkomuniversity.ac.id/',
    description:'Temukan akses SIMKA untuk administrasi program MBKM dan kegiatan seperti magang.',
    summary:'SIMKA membantu mahasiswa mendaftar dan melaporkan program Kampus Merdeka serta mendukung pengelolaan kegiatan internal.',
    gap:'Persyaratan, konversi SKS, dan periode pendaftaran mengikuti program dan pengumuman unit terkait.',
    tags:'mbkm kampus merdeka simka magang proyek pertukaran konversi sks daftar laporan',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('simka-fungsi','Bagian SIMKA di laman BPA','Sistem Informasi Kampus Merdeka (SIMKA) mendukung pendaftaran dan pelaporan kegiatan MBKM serta pengelolaan program kampus seperti magang dan proyek.','magang pertukaran daftar administrasi')]
  },
  {
    id:'peminjaman-open-library',title:'Fasilitas peminjaman buku Tel-U Open Library',category:'Panduan',topic:'Fasilitas',
    publisher:'Tel-U Open Library',scope:'Tel-U Open Library',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'book',
    url:'https://openlibrary.telkomuniversity.ac.id/home/importantinformation/id/176.html',
    description:'Periksa batas peminjaman mahasiswa dan fasilitas sirkulasi mandiri.',
    summary:'Mahasiswa dapat meminjam hingga empat koleksi buku selama tujuh hari kerja. Fasilitas tersedia melalui petugas atau mesin layanan mandiri.',
    gap:'Periksa lokasi, status keanggotaan, dan peraturan fasilitas pada kanal perpustakaan.',
    tags:'perpustakaan pinjam buku peminjaman pengembalian open library self service koleksi',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('library-pinjam','Fasilitas Sirkulasi, peminjaman buku','Laman Open Library mencantumkan batas peminjaman mahasiswa sebanyak empat koleksi dengan masa pinjam tujuh hari kerja. Peminjaman dan pengembalian juga dapat dilakukan melalui mesin layanan mandiri.','berapa buku hari lama peminjaman')]
  },
  {
    id:'keuangan-dokumen',title:'Formulir dan prosedur administrasi keuangan mahasiswa',category:'Panduan',topic:'Akademik',
    publisher:'Direktorat Keuangan Universitas Telkom',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'file',
    url:'https://finance.telkomuniversity.ac.id/index.php/dokumen',
    description:'Akses daftar dokumen resmi seperti formulir beasiswa dan prosedur administrasi.',
    summary:'Direktorat Keuangan menghimpun panduan, formulir, dan prosedur resmi. Buka dokumen yang sesuai dengan kebutuhan dan periode.',
    gap:'Nominal tagihan dan kelayakan bantuan keuangan mengikuti ketentuan dan kondisi masing-masing mahasiswa.',
    tags:'keuangan pembayaran bpp ukt tagihan administrasi beasiswa formulir sop tarif',
    rights:'Metadata dan tautan'
  }
];

const catalogueDetails = {
  'cuti-akademik':{
    featured:false, topic:'Akademik', sourceType:'FAQ resmi',authority:'procedure',period:'Publikasi 2025',
    semester:'Panduan menyebut kelulusan Tingkat 1.',serviceIds:['laa','dosen-wali'],
    gap:'FAQ 2025 menautkan pedoman akademik. Untuk ketentuan yang berlaku sejak 10 Juli 2026, baca Pasal 56 pada Pedoman 2026.',
    evidence:[
      ref('faq-cuti-igracias','Mekanisme Pengajuan Cuti Akademik, poin 1–3','Panduan Service Desk menguraikan pengisian formulir cuti di iGracias, kelengkapan dokumen, penerusan ke LAA Fakultas, dan konfirmasi persetujuan.','pengajuan formulir igracias alur dokumen'),
      ref('faq-cuti-tingkat','Pengelolaan Cuti Akademik, poin 2','Mahasiswa yang belum lulus Tingkat 1 tidak di perkenankan Mengajukan cuti akademik','cuti semester pertama sarjana tingkat satu 2025','Kutipan sumber')
    ]
  },
  'kalender-akademik':{topic:'Akademik',sourceType:'Laman resmi',authority:'index'},
  'registrasi-ganjil':{
    topic:'Akademik',sourceType:'Laman resmi',authority:'calendar',
    evidence:[ref('registrasi-sirama','Isi pengumuman, butir 1–4','Pengumuman semester ganjil 2026/2027 menghimpun alur registrasi mata kuliah, jadwal, panduan registrasi, dan fitur SIRAMA. Rincian pelaksanaan tersedia di lampiran.','krs registrasi jadwal sirama')]
  },
  'layanan-beasiswa':{
    topic:'Kemahasiswaan',sourceType:'Laman resmi',authority:'procedure',
    evidence:[ref('beasiswa-alur','Alur Pendaftaran Beasiswa di Universitas Telkom','Laman layanan menjelaskan pendaftaran melalui formulir dan membedakan program beasiswa universitas dan mitra. Pengumuman per program menetapkan syarat serta jadwalnya.','beasiswa daftar formulir syarat pendanaan')]
  },
  'pedoman-akademik':{topic:'Akademik',sourceType:'Laman resmi',authority:'index',published:'2026-07-30'},
  'pedoman-2022':{topic:'Akademik',sourceType:'Dokumen resmi',authority:'archive'},
  'gemastik-2026':{topic:'Kemahasiswaan',sourceType:'Berita resmi',authority:'news'},
  'dukungan-mahasiswa':{topic:'Kemahasiswaan',sourceType:'Laman resmi',authority:'procedure'}
};

export function enrichCatalogue(items) {
  return [...additionalSources,...items.map(item => ({...item,...catalogueDetails[item.id]}))];
}
