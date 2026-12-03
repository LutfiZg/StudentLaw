const checked = '2026-12-01';
const academicPdf = 'https://bte-pwt.telkomuniversity.ac.id/wp-content/uploads/2026/10/Pedoman-Akademik-Telkom-University-2026.pdf';
const academicGuide = 'https://laak-fif.telkomuniversity.ac.id/aturan/pedoman-akademik';
const academicVersion = 'PU.011/AKD01/AKD-BPA/2026';
const ref = (id, location, text, tags = '', kind = 'Ringkasan sumber', url = '') => ({id,location,text,tags,kind,...(url?{url}:{})});
const handbook = (entry) => ({
  category:'Peraturan', publisher:'Rektor Universitas Telkom', scope:'Universitas Telkom',
  period:'Pedoman 2026', published:'2026-07-10', effective:'2026-07-10', checked, version:academicVersion,
  url:academicPdf, guideUrl:academicGuide, sourceType:'Dokumen resmi', authority:'regulation',
  description:entry.summary, rights:'Ringkasan dengan rujukan pasal', icon:'book', ...entry
});

export const topics = ['Akademik','Laboratorium','UKM & Ormawa','Kemahasiswaan','Karier','Privasi & hukum','Fasilitas'];
export const suggestedChecks = [
  {label:'Cuti semester awal', query:'Apakah mahasiswa S1 semester pertama boleh mengajukan cuti akademik?', source:'pedoman-cuti-2026', compare:'cuti-akademik'},
  {label:'Batas SKS', query:'Berapa batas SKS mahasiswa sarjana pada semester pertama dan semester berikutnya?', source:'beban-studi-2026'},
  {label:'UKM & poin TAK', query:'Apa saja UKM di Telkom University dan berapa poin TAK minimal untuk syarat sidang?', source:'tak-panduan-resmi', compare:'ukm-ormawa-direktori'},
  {label:'Laboratorium & Aslab', query:'Laboratorium apa saja yang ada di Telkom University dan bagaimana syarat menjadi asisten praktikum?', source:'lab-praktikum-aslab', compare:'lab-direktori-fif-fte-fri'},
  {label:'Syarat wisuda & EPrT', query:'Apa saja syarat kelulusan yudisium, skor minimal EPrT, dan bebas pustaka di Telkom University?', source:'kelulusan-yudisium-wisuda-2026', compare:'eprt-language-center'},
  {label:'Izin foto seminar', query:'Izin foto seminar disebut untuk dokumentasi internal. Apa dasar untuk memeriksa apakah izin itu juga mencakup publikasi?', source:'uu-pdp'},
  {label:'Stiker & parkir kampus', query:'Apakah mahasiswa wajib mematuhi aturan parkir, helm, dan kartu TSC di kampus?', source:'kode-etik-2026', compare:'kartu-tsc'}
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
      ref('cuti-sarjana-kutipan','Pasal 56 ayat (4), hlm. 43','Cuti akademik tidak diperkenankan bagi mahasiswa diploma dan sarjana/sarjana terapan yang belum menyelesaikan perkuliahan tingkat-1.','cuti sarjana mahasiswa s1 tingkat pertama semester awal syarat kelayakan mengajukan','Kutipan sumber'),
      ref('cuti-alasan','Pasal 56 ayat (3), hlm. 43','Alasan pengajuan mencakup sakit yang mengganggu akademik, kesulitan ekonomi, atau kewajiban kegiatan yang menghalangi perkuliahan. Persyaratan administrasi ditentukan Fakultas atau UPPS.','alasan dokumen syarat sakit ekonomi'),
      ref('cuti-prosedur','Pasal 56 ayat (7)–(8), hlm. 43','Permohonan diajukan paling lambat dalam masa Perubahan Rencana Studi (PRS) dengan persetujuan berjenjang dari dosen wali, ketua program studi, serta jajaran Fakultas atau UPPS.','prosedur deadline kapan batas waktu prs persetujuan wali kaprodi'),
      ref('cuti-biaya','Pasal 56 ayat (2), (9), (12), hlm. 43','Cuti tidak menambah batas masa studi. Ketika berstatus cuti, biaya status adalah 10% dari BPP paket. Cuti dapat diambil paling banyak dua semester sepanjang masa studi dan tidak berturut-turut.','bayar tarif bpp biaya lama maksimal berapa dua semester')
    ]
  }),
  handbook({
    id:'beban-studi-2026',title:'Batas SKS, beban belajar, masa studi, dan semester antara',topic:'Akademik',
    summary:'Pasal 12 dan Pasal 13 menetapkan batas SKS menurut semester dan IPS, lama studi per jenjang, serta aturan semester antara.',
    serviceIds:['laa','dosen-wali','baa'],
    requirement:'Periksa jenjang, semester berjalan, IPS sebelumnya, dan persetujuan dosen wali dalam menyiapkan rencana studi.',
    gap:'Aturan program tertentu dan penawaran mata kuliah dapat membatasi jumlah SKS yang benar-benar dapat diambil.',
    tags:'sks ips krs beban studi maksimum batas kredit semester pertama kedua semester antara semester pendek masa studi lama kuliah',
    evidence:[
      ref('sks-awal','Pasal 12 ayat (7), hlm. 12','Mahasiswa diploma dan sarjana/sarjana terapan pada semester I dan II dapat mengambil paling banyak 20 SKS. Magister dan doktor pada semester I paling banyak 15 SKS.','semester pertama kedua awal sks maksimal'),
      ref('sks-ips','Pasal 12 ayat (5), Tabel 1, hlm. 12','Untuk semester berikutnya, kuota diploma/sarjana adalah 20 SKS jika IPS sampai dengan 3,00 dan 24 SKS jika IPS di atas 3,00. Untuk magister/doktor adalah 15 SKS (IPS ≤ 3,50) dan 18 SKS (IPS > 3,50).','ips ip maksimum semester berikutnya sks'),
      ref('sks-masa-studi','Pasal 12 ayat (2)–(3), hlm. 11–12','Beban sarjana 144–160 SKS dirancang 8 semester (min 7, maks 14 semester); diploma tiga minimal 108 SKS dirancang 6 semester (maks 8 semester); magister 36–41 SKS (3–6 semester); doktor 42–56 SKS (maks 10 semester).','lama kuliah masa studi maksimal minimal total sks lulus s1 d3 s2 s3'),
      ref('sks-semester-antara','Pasal 13 ayat (4), hlm. 12–13','Semester antara berlangsung minimal 8 minggu (minimal 16 tatap muka) di sela genap ke ganjil dengan beban paling banyak 9 SKS, dan tidak dipakai menerima mahasiswa baru maupun menetapkan yudisium.','semester antara pendek minggu sp maksimum sks yudisium')
    ]
  }),
  handbook({
    id:'prs-perwalian-2026',title:'Perubahan Rencana Studi dan perwalian dosen wali',topic:'Akademik',image:'calendar',
    summary:'Pasal 53 membahas Perubahan Rencana Studi (PRS), sedangkan Pasal 54–55 membahas tugas dosen wali dan hak perwalian mahasiswa.',
    serviceIds:['laa','dosen-wali','baa'],
    requirement:'Ikuti jadwal pada kalender pendidikan, konsultasikan rencana studi dengan dosen wali, dan unduh kembali KSM setelah PRS.',
    gap:'Tanggal PRS setiap periode dan kampus perlu diperiksa pada kalender dan pengumuman resmi.',
    tags:'prs tambah batal mata kuliah perubahan rencana studi krs perwalian dosen wali jadwal ksm cut-off',
    evidence:[
      ref('prs-jadwal','Pasal 53 ayat (1)–(3), hlm. 41–42','PRS dijadwalkan selama satu minggu pada minggu kedua perkuliahan dan pada dasarnya untuk mengurangi mata kuliah (penambahan hanya sebagai kompensasi bentrok jadwal dengan izin dosen wali dan kaprodi). Mahasiswa wajib mengunduh KSM terbaru.','jadwal kapan tenggat minggu tambah matkul drop ksm'),
      ref('perwalian','Pasal 54 dan Pasal 55 ayat (1)–(4), hlm. 42–43','Perwalian adalah hak mahasiswa (individu maupun kelompok). Sesi wajib mencakup konsultasi dan persetujuan dosen wali atas rencana studi; dosen wali juga memberi arahan nonakademik dan rujukan layanan konseling bila dibutuhkan.','wali persetujuan perwalian krs konsultasi konseling')
    ]
  }),
  handbook({
    id:'status-nonaktif-2026',title:'Status nonaktif, mangkir registrasi, skorsing, dan aktif kembali',topic:'Akademik',
    summary:'Pasal 57 menjelaskan status nonaktif akibat tidak registrasi atau skorsing, denda pengaktifan kembali, serta risiko dianggap mengundurkan diri.',
    serviceIds:['laa','dosen-wali','baa','finance'],
    requirement:'Untuk kembali aktif setelah nonaktif satu semester, ajukan permohonan diketahui orang tua dengan rekomendasi dosen wali dan kaprodi sebelum akhir PRS.',
    gap:'Hubungi LAA fakultas dan Direktorat Keuangan untuk memeriksa status tagihan kasus individual.',
    tags:'nonaktif tidak registrasi mangkir aktif kembali denda bpp 100 persen skorsing daftar ulang berhenti studi mengundurkan diri',
    evidence:[
      ref('nonaktif-status','Pasal 57 ayat (1)–(4), hlm. 43–44','Mahasiswa yang tidak registrasi sesuai kalender dicatat nonaktif dan dilarang mengikuti kegiatan akademik maupun kemahasiswaan pada semester berjalan. Masa nonaktif tidak memperpanjang batas masa studi.','mangkir nonaktif kelas kuliah larangan'),
      ref('nonaktif-kembali','Pasal 57 ayat (5), hlm. 44','Pengaktifan kembali memerlukan permohonan diketahui orang tua serta rekomendasi dosen wali dan kaprodi berdasarkan alasan mangkir dan sisa masa studi, lalu disetujui Direktur Akademik.','aktif balik permohonan daftar ulang rekomendasi'),
      ref('nonaktif-denda-do','Pasal 57 ayat (6)–(8), hlm. 44','Tidak registrasi 2 semester berturut-turut hingga batas PRS semester berikutnya dianggap mengundurkan diri. Aktif kembali dari mangkir dikenai denda 100% tarif BPP semester nonaktif, sedangkan mahasiswa skorsing wajib registrasi 0 SKS dan membayar biaya status 10% BPP paket.','denda mangkir dua semester mengundurkan diri skorsing 0 sks 10 persen')
    ]
  }),
  handbook({
    id:'nilai-ipk-2026',title:'Standar penilaian, konversi nilai huruf, mengulang mata kuliah, dan IPK',topic:'Akademik',
    summary:'Pasal 39–40 mengatur rentang nilai skor (NSM), nilai lulus minimal per jenjang, aturan mengulang mata kuliah, serta cara menghitung IPS dan IPK.',
    serviceIds:['laa','dosen-wali'],
    requirement:'Periksa syarat nilai minimal mata kuliah pada tingkat dan jenjangmu sebelum memutuskan mengulang mata kuliah.',
    gap:'Bobot tiap komponen evaluasi (kuis, tugas, proyek, ujian) ditentukan tim pengampu pada awal perkuliahan.',
    tags:'ipk gpa ips nilai huruf a ab b bc c d e mutu bobot mengulang remedial perbaikan nilai indeks prestasi',
    evidence:[
      ref('nilai-format','Pasal 39 ayat (4), hlm. 31','Hasil belajar dinyatakan dalam harkat indeks nilai mata kuliah (NSM 0–100 dikonversi ke huruf mutu) atau kriteria lulus/tidak lulus pada BKP luar prodi atau uji kompetensi.','nilai huruf indeks lulus nsm'),
      ref('nilai-konversi-mengulang','Pasal 39 ayat (12)–(18), Tabel 6–7, hlm. 32–33','Konversi NSM: A (>85, bobot 4), AB (>75–85, 3,5), B (>65–75, 3), BC (>60–65, 2,5), C (>50–60, 2), D (>40–50, 1), E (≤40, 0). Batas lulus sarjana tingkat 1–3 minimal D, sedangkan tingkat 4, MKWK/Internalisasi Budaya, D3, D4, dan S2 minimal C (S3 minimal B). Mata kuliah dapat diulang sebelum lulus tingkat, dan nilai yang berlaku adalah nilai pengambilan terakhir.','konversi batas lulus d c b mengulang perbaikan nilai terakhir'),
      ref('ips-ipk','Pasal 40 ayat (1)–(5), hlm. 33','IPS dihitung dari semua mata kuliah satu semester; IPK memakai nilai terakhir dari semua mata kuliah yang telah diambil dan lulus sesuai bobot SKS.','hitung ipk ips ulang indeks prestasi')
    ]
  }),
  handbook({
    id:'evaluasi-studi-do-2026',title:'Evaluasi masa studi, surat peringatan akademik, perpanjangan, dan putus studi (DO)',topic:'Akademik',
    summary:'Pasal 41–44, 52, dan 58 mengatur evaluasi tingkat setiap akhir semester genap, SP-1 hingga SPA, perpanjangan studi, serta perbedaan DO dan undur diri.',
    serviceIds:['laa','dosen-wali','baa'],
    requirement:'Penuhi kelulusan seluruh mata kuliah tingkat dalam batas maksimal semester tiap tingkat, jaga IPK ≥ 2,00 (S1/D3) atau ≥ 3,00 (S2/S3), serta selesaikan poin TAK.',
    gap:'Keputusan lanjut studi setelah SP-3 atau SPA ditetapkan oleh Sidang Akademik Fakultas/UPPS.',
    tags:'drop out do putus studi evaluasi tingkat surat peringatan sp1 sp2 sp3 spa perpanjangan studi undur diri mutasi transkrip sidang akademik',
    evidence:[
      ref('eval-tingkat-s1','Pasal 41 dan Pasal 42 ayat (1)–(5), hlm. 33–35','Evaluasi studi D3 (3 tingkat) dan S1/D4 (4 tingkat) dilakukan tiap akhir semester genap. Setiap tingkat diselesaikan maksimal 4 semester dengan syarat lulus semua mata kuliah tingkat tersebut, IPK ≥ 2,00, dan pemenuhan kegiatan wajib kemahasiswaan (TAK).','evaluasi tingkat lulus semua mata kuliah ipk tak maksimal semester'),
      ref('eval-sp-perpanjangan','Pasal 41 ayat (7)–(13) & Pasal 42 ayat (8)–(14), hlm. 33–35','Mahasiswa yang belum lulus tingkat-1 atau IPK < 2,00 menerima SP-1 (awal sem III), SP-2 (awal sem IV), SP-3 (awal sem V), hingga SPA, dan wajib membuat surat pernyataan komitmen bermaterai/diketahui orang tua. Perpanjangan melewati masa studi maksimum dimungkinkan paling lama 2 semester untuk S1/S2/S3 (4 semester untuk D3) lewat Sidang Akademik.','sp1 sp2 sp3 spa surat pernyataan orang tua perpanjangan semester'),
      ref('eval-putus-undur-diri','Pasal 52 & Pasal 58 ayat (1)–(3), hlm. 41, 44','Putus studi (DO) terjadi bila gagal memenuhi syarat evaluasi tingkat/masa studi maksimum, mangkir registrasi 2 semester berturut-turut, atau sanksi Komisi Disiplin — tanpa memperoleh transkrip nilai. Sebaliknya, mahasiswa yang mengundurkan diri resmi berhak atas transkrip dan surat mutasi setelah melunasi kewajiban pembayaran.','do drop out diundurdirikan undur diri mutasi transkrip komisi disiplin kriteria evaluasi putus studi sebab penyebab masa studi maksimum mangkir')
    ]
  }),
  handbook({
    id:'kehadiran-blended-lms-2026',title:'Aturan kehadiran kuliah, pembelajaran bauran (blended learning), dan LMS CeLOE',topic:'Akademik',
    summary:'Pasal 36–37 dan ketentuan perkuliahan mengatur proporsi tatap muka luring/daring, kehadiran di LMS CeLOE, asesmen kolaboratif, serta syarat kehadiran ujian.',
    serviceIds:['laa','lms','desk'],
    requirement:'Ikuti perkuliahan tatap muka maupun sesi daring dan selesaikan aktivitas wajib (activity completion) di LMS CeLOE.',
    gap:'Mekanisme dispensasi kehadiran dan teknis presensi tiap semester mengikuti kalender dan peraturan fakultas/Ditmawa.',
    tags:'kehadiran presensi absen absensi 75 persen uas uts dispensasi sakit lomba blended learning celoe lms daring luring flipped classroom',
    evidence:[
      ref('blended-komposisi','Pasal 37 ayat (4) & (9), Tabel 3, hlm. 28–29','Perkuliahan reguler memadukan 9–12 pertemuan luring dan 4–7 pertemuan daring dari 16 pertemuan. Kehadiran dihitung berdasarkan kehadiran pertemuan tatap muka/daring dan kriteria penyelesaian (activity completion) di LMS Universitas; sesi asinkron wajib menyertakan forum diskusi.','blended daring luring celoe lms activity completion absen hadir'),
      ref('kehadiran-ujian-dispen','Pedoman Penilaian & Administrasi Perkuliahan Telkom University','Mahasiswa umumnya diwajibkan memenuhi kehadiran minimal 75% dari pertemuan nyata untuk mengikuti Ujian Akhir Semester (UAS). Mahasiswa yang berhalangan karena tugas resmi universitas, kompetisi, atau alasan sah dapat mengajukan dispensasi kehadiran dengan dokumen pendukung yang disetujui pejabat berwenang Fakultas/Ditmawa.','minimal 75 persen syarat uas tidak bisa ikut ujian dispensasi izin sakit lomba absen absensi kehadiran presensi mata kuliah batas uas')
    ]
  }),
  handbook({
    id:'tugas-akhir-plagiarisme-2026',title:'Tugas akhir, skripsi, prototipe, publikasi ilmiah, dan etika penggunaan AI generatif',topic:'Akademik',
    summary:'Pasal 25–29 dan Tabel 2 merinci bentuk tugas akhir selain skripsi, syarat pembimbing/penguji, kewajiban pengungkapan AI generatif, larangan plagiarisme, dan unggah Open Library.',
    serviceIds:['laa','dosen-wali','library'],
    requirement:'Pastikan jumlah SKS lulus memenuhi syarat seminar/sidang prodi, lengkapi EPrT serta TAK, dan ungkapkan penggunaan AI secara transparan bila dipakai.',
    gap:'Batas minimal SKS pendaftaran proposal/sidang (lazimnya sekitar 100 SKS proposal dan 120 SKS sidang S1) dapat berbeda antarfakultas dan program studi.',
    tags:'tugas akhir skripsi tesis disertasi proyek akhir prototipe startup karya hki pembimbing penguji sidang proposal plagiarisme ai generatif publikasi openlib',
    evidence:[
      ref('ta-bentuk-syarat','Pasal 25–26, Tabel 2, hlm. 19–20, 23','Tugas akhir S1 tidak hanya skripsi, tetapi juga prototipe terdaftar HKI, proyek pemecahan masalah masyarakat, karya desain/seni, atau startup/bisnis — secara individu maupun kelompok. Pembimbing 1 adalah dosen tetap minimal S2/Asisten Ahli, dan sidang diuji minimal dua dosen penguji.','skripsi prototipe startup proyek karya kelompok pembimbing penguji sidang'),
      ref('ta-ai-plagiarisme','Pasal 29 ayat (2), hlm. 22','Laporan tugas akhir wajib orisinal dan bebas plagiarisme. Penggunaan sistem kecerdasan artifisial (AI) generatif sebagai alat bantu wajib diungkapkan secara jelas, jujur, dan proporsional tanpa mengurangi tanggung jawab keaslian mahasiswa; pelanggaran dapat berakibat pembatalan kelulusan hingga pencabutan ijazah/gelar.','plagiat plagiarisme ai generatif chatgpt orisinalitas sanksi cabut ijazah skripsi tugas akhir bantuan alat menggunakan penggunaan tulisan tulis ungkap pengungkapan'),
      ref('ta-publikasi-openlib','Pasal 29 ayat (3) & Tabel 2, hlm. 22–23','Pada publikasi ilmiah luaran tugas akhir, mahasiswa berperan sebagai penulis utama (first author) dan pembimbing sebagai corresponding author. Laporan tugas akhir wajib diunggah ke repositori internal Universitas (Open Library) dan umumnya disertai minimal bukti submit artikel (S1/D3/S2) atau LoA (S3).','first author publikasi artikel submit openlib open library repositori')
    ]
  }),
  handbook({
    id:'kelulusan-yudisium-wisuda-2026',title:'Syarat yudisium, predikat kelulusan (cum laude), ijazah, SKPI, SKL, dan wisuda',topic:'Akademik',
    summary:'Pasal 7–9, Pasal 45, dan Pasal 47 menetapkan syarat yudisium, kategori predikat lulusan, penerbitan ijazah digital/SKPI/SKL, serta penyelenggaraan wisuda.',
    serviceIds:['baa','laa','library','lac'],
    requirement:'Tuntaskan seluruh SKS tanpa nilai tidak lulus, penuhi skor EPrT dan poin TAK minimum, selesaikan bebas pustaka/tunggakan, serta unggah laporan TA.',
    gap:'Tanggal pendaftaran wisuda tiap periode di Bandung, Jakarta, Surabaya, dan Purwokerto mengikuti pengumuman resmi BAA.',
    tags:'yudisium wisuda lulus kelulusan cum laude cumlaude summa cum laude predikat ipk ijazah transkrip skpi skl surat keterangan lulus bebas pustaka',
    evidence:[
      ref('yudisium-syarat-wajib','Pasal 45 ayat (1)–(9), hlm. 37–38','Syarat lulus/yudisium mencakup menempuh seluruh beban belajar dan memenuhi PLO, lulus semua mata kuliah termasuk tugas akhir, IPK ≥ 2,00 (diploma/S1/S1 Terapan) atau ≥ 3,00 (S2/S3), sertifikat kecakapan bahasa asing, poin TAK memenuhi batas minimal, lunas tunggakan/pinjaman, dan unggah TA ke repositori. Kelulusan ditetapkan Keputusan Rektor.','syarat yudisium lulus ipk minimal eprt tak tunggakan bebas pustaka'),
      ref('yudisium-predikat-ijazah','Pasal 7–8 & Pasal 47, hlm. 9–10, 38','Predikat lulusan terdiri atas Sempurna (summa cum laude), Dengan Pujian (cum laude), Sangat Memuaskan, dan Memuaskan. Lulusan menerima Ijazah dan Transkrip (ID/EN dengan tanda tangan elektronik bersertifikat), SKPI, serta dapat meminta Surat Keterangan Lulus (SKL) sementara setelah yudisium.','cumlaude cum laude summa ijazah digital skpi skl transkrip'),
      ref('wisuda-pelaksanaan','Pengumuman Wisuda BAA Telkom University 2026','Wisuda dilaksanakan berkala setiap tahun akademik di kampus Bandung maupun kampus cabang setelah mahasiswa lolos yudisium, mendaftar sesuai kalender BAA, serta menyelesaikan bebas administrasi dan kelengkapan toga/wisudawan.','wisuda kapan daftar jadwal periode baa tuch bandung jakarta purwokerto surabaya','Ringkasan sumber','https://baa.telkomuniversity.ac.id/pengumuman-pelaksanaan-wisuda-periode-i-kampus-bandung-ta-2026-2027/')
    ]
  }),
  handbook({
    id:'eprt-language-center',title:'Kewajiban tes bahasa Inggris EPrT® dan layanan Language Center (LaC)',topic:'Akademik',
    url:'https://lac.telkomuniversity.ac.id/layanan/tes-bahasa/eprt/',
    summary:'Pasal 10 Pedoman 2026 dan panduan resmi LaC mengatur kewajiban sertifikat EPrT untuk asesmen tugas akhir/kelulusan, pengecualian setelah 3 kali tes, dan EPrT gratis untuk mahasiswa baru.',
    serviceIds:['lac','laa'],
    requirement:'Miliki skor EPrT resmi Pusat Bahasa Telkom University sesuai batas minimum program studi (umumnya minimal 450 untuk D3/D4/S1).',
    gap:'Beberapa program studi atau kelas internasional mensyaratkan skor minimum yang lebih tinggi atau ECCT/TOEFL ITP tertentu; konfirmasi ke prodi atau LaC.',
    tags:'eprt tes bahasa inggris lac pusat bahasa language center toefl ecct 450 500 475 skor minimal pengecualian 3 kali maba gratis sidang',
    evidence:[
      ref('eprt-kewajiban-pengecualian','Pasal 10 ayat (1)–(5), hlm. 10 Pedoman 2026','Skor minimum kecakapan bahasa Inggris EPrT dari Pusat Bahasa (LaC) wajib dimiliki pada pendaftaran asesmen tugas akhir (atau digantikan sertifikat internasional yang diakui LaC). Ketua program studi dapat memberi pengecualian bagi mahasiswa yang telah menempuh tes EPrT sebanyak 3 kali dengan selang antartes minimal 30 hari kalender.','eprt wajib sidang pengecualian 3 tiga kali 30 hari kaprodi','Ringkasan sumber',academicPdf),
      ref('eprt-format-maba','Layanan Tes Bahasa LaC Telkom University','EPrT menguji Listening (50 soal), Grammar (40 soal), dan Reading (50 soal) dengan sertifikat berlaku 2 tahun di iGracias dan standar umum D3/D4/S1 minimal 450. Mahasiswa baru juga mendapat fasilitas EPrT MABA gratis (luring Bandung, daring Zoom untuk cabang Jakarta/Surabaya/Purwokerto & PJJ).','format soal berlaku 2 tahun 450 maba gratis jadwal daftar lac','Ringkasan sumber','https://lac.telkomuniversity.ac.id/eprt-mahasiswa-baru/ skor nilai minimal eprt lulus sarjana d3 d4 s1 batas standar')
    ]
  }),
  handbook({
    id:'fast-track-ki-pjj-2026',title:'Program Fast Track S1–S2, Kelas Internasional, Double Degree, dan PJJ',topic:'Akademik',
    summary:'Pasal 30–34 mengatur akselerasi Fast Track 5 tahun (S1–S2), aturan English Speaking Zone di Kelas Internasional, syarat Double Degree, serta pendidikan jarak jauh (PJJ).',
    serviceIds:['bpa','baa','laa','lac'],
    requirement:'Untuk Fast Track S1–S2 daftar mulai tingkat-4 setelah 6 semester dengan minimal 6 SKS S2/semester; untuk Double Degree siapkan minimal 25% SKS dan IPK ≥ 3,51.',
    gap:'Ketersediaan kuota Fast Track, pembebasan BPP S2 tertentu, dan mitra luar negeri bergantung pada kebijakan tiap prodi terakreditasi Unggul/Internasional.',
    tags:'fast track percepatan s1 s2 s3 kelas internasional international class double degree joint degree glow pjj jarak jauh english speaking zone',
    evidence:[
      ref('ft-aturan','Pasal 30 ayat (1)–(6), hlm. 23–24','Program Fast Track S1/D4 ke S2 dirancang selesai dalam 10 semester (dimulai pada tingkat-4 setelah menyelesaikan ≥6 semester, minimal 6 SKS MK S2 per semester); S2 ke S3 dirancang selesai 8 semester pada prodi terakreditasi Unggul/Internasional.','fast track 10 semester 5 tahun s1 ke s2 minimal 6 semester'),
      ref('ki-pjj-aturan','Pasal 31–34, hlm. 24–26','Kelas Internasional mewajibkan bahasa Inggris di English Speaking Zone (ESZ) dan dapat menyelenggarakan Global Learning Week (GLOW). Program Double Degree reguler mensyaratkan minimal 25% total SKS awal dan IPK minimal 3,51. Program PJJ memakai kurikulum dan standar kelulusan setara reguler melalui LMS dan PBJJ.','kelas internasional double degree ipk 3,51 glow pjj jarak jauh')
    ]
  }),
  handbook({
    id:'wrap-kp-rpl-2026',title:'Work-Ready Programs (WRAP), Kerja Praktik, dan Rekognisi Pembelajaran Lampau (RPL)',topic:'Karier',
    summary:'Pasal 17–18 dan 21–24 mengatur pembelajaran di luar prodi, WRAP (Internship, Entrepreneurship, Researchship), Kerja Praktik pengganti tugas akhir, dan transfer/perolehan kredit RPL.',
    serviceIds:['bpa','laa','cdc'],
    requirement:'Konsultasikan dengan dosen wali dan kaprodi mengenai daftar mata kuliah ekuivalen sebelum mendaftar WRAP, MBKM, atau Kerja Praktik.',
    gap:'Bobot konversi SKS spesifik dan kelayakan luaran KP sebagai pengganti tugas akhir mengikuti pedoman masing-masing program studi.',
    tags:'wrap work ready internship entrepreneurship researchship mbkm kerja praktik kp magang konversi sks rpl transfer kredit rekognisi sertifikat kerja',
    evidence:[
      ref('wrap-program','Pasal 17 ayat (3) & Pasal 18 ayat (1)–(4), hlm. 15–16','Setiap prodi diploma/sarjana wajib menyediakan minimal 10 SKS untuk belajar di luar prodi. WRAP mencakup jalur profesional (Internship), wirausaha (Entrepreneurship), atau peneliti (Researchship) mulai semester 5 selama 1–2 semester dengan beban 10–20 SKS/semester.','wrap internship entrepreneurship researchship semester 5 20 sks'),
      ref('kp-dan-rpl','Pasal 21–24, hlm. 17–19','Kerja Praktik/Industri dibimbing pembimbing lapangan dan akademik, mewajibkan laporan, dan luarannya berupa karya dapat menjadi pengganti tugas akhir. RPL mencakup transfer SKS antar-PT (min 75% kesesuaian CLO) dan perolehan SKS dari pengalaman kerja/sertifikasi, dengan batas pengakuan maksimal 70% beban minimum prodi tujuan.','kerja praktik kp pengganti tugas akhir rpl transfer sks 70 persen')
    ]
  }),
  handbook({
    id:'pindah-prodi-disabilitas-2026',title:'Syarat pindah program studi, kelas internasional, dan layanan disabilitas (ULD)',topic:'Akademik',
    summary:'Pasal 59–60 mengatur syarat pindah jurusan/prodi antarvokasi-akademik atau ke kelas internasional, serta jaminan fasilitas mahasiswa disabilitas melalui Unit Layanan Disabilitas.',
    serviceIds:['laa','baa','ditmawa'],
    requirement:'Untuk pindah prodi D3/S1, aktif minimal 2 semester dengan IPK ≥ 3,00, lulus pemeriksaan psikologi layanan konseling kampus, dan ajukan sebelum awal registrasi tahun akademik.',
    gap:'Mahasiswa kelas internasional tidak diperkenankan pindah ke kelas reguler, dan perpindahan prodi hanya boleh dilakukan sekali sepanjang studi.',
    tags:'pindah prodi pindah jurusan transfer internal reguler ke kelas internasional psikologi ecct toefl disabilitas uld inklusif berkebutuhan khusus',
    evidence:[
      ref('pindah-prodi-syarat','Pasal 59 ayat (1)–(4), hlm. 44–45','Pindah prodi D3/S1 diizinkan hanya 1 kali setelah aktif minimal 2 semester dengan IPK ≥ 3,00 (S2 min 1 semester, IPK ≥ 3,00), bebas status bermasalah, disetujui orang tua serta prodi/fakultas asal & tujuan, dan melampirkan tes psikologi unit konseling kampus. Pindah dari reguler ke kelas internasional paling lambat awal semester III dengan ECCT 3,25 / TOEFL ITP 475 dan IPK ≥ 3,00; kelas internasional tidak boleh pindah ke reguler.','pindah jurusan prodi syarat ipk 3 psikologi reguler internasional'),
      ref('layanan-disabilitas-uld','Pasal 60 ayat (1)–(4), hlm. 45–46','Telkom University menyediakan fasilitas, dukungan pendanaan/sarana, serta penyesuaian pembelajaran dan evaluasi bagi mahasiswa penyandang disabilitas yang dikoordinasikan melalui Unit Layanan Disabilitas (ULD).','disabilitas uld inklusif berkebutuhan khusus aksesibilitas')
    ]
  }),
  {
    id:'lab-praktikum-aslab',title:'Aturan praktikum laboratorium dan cara menjadi Asisten Praktikum / Aslab',category:'Panduan',topic:'Laboratorium',
    publisher:'Universitas Telkom · Unit Laboratorium Fakultas (IFLAB & FIT)',scope:'Universitas Telkom',
    period:'Berlaku 2026',checked,version:'Pasal 20 Pedoman 2026 & Portal Lab',sourceType:'Dokumen & laman resmi',authority:'procedure',icon:'graduation',
    url:'https://informatics.labs.telkomuniversity.ac.id/',guideUrl:'https://fit.labs.telkomuniversity.ac.id/',
    serviceIds:['labs','laa'],
    description:'Pelajari ketentuan praktikum resmi serta persyaratan umum open recruitment Asisten Praktikum (Asprak) dan Asisten Laboratorium (Aslab).',
    summary:'Pasal 20 Pedoman 2026 mengatur peran dosen pengampu, laboran, dan asisten dalam praktikum/studio/bengkel. Seleksi aslab/asprak diumumkan berkala tiap fakultas menjelang semester baru.',
    requirement:'Berstatus mahasiswa aktif, lulus mata kuliah praktikum terkait dengan nilai minimal sesuai ketentuan lab (umumnya minimal B atau AB), dan memenuhi batas IPK prodi.',
    gap:'Batas IPK spesifik (misalnya rentang 2,80–3,40), jadwal open recruitment, serta kuota asisten ditetapkan masing-masing unit lab fakultas.',
    tags:'laboratorium lab praktikum studio bengkel asisten aslab asprak open recruitment oprec daftar iflab simlabfit laboran syarat nilai ipk',
    evidence:[
      ref('lab-pedoman-pasal20','Pasal 20 ayat (1)–(6), hlm. 16 Pedoman Akademik 2026','Praktikum, studio, bengkel, dan praktik di laboratorium dikoordinasikan oleh dosen pengampu serta dibantu oleh laboran dan asisten. Pada program akademik mata kuliah praktikum diperlakukan setara mata kuliah lain, sedangkan pada vokasi praktik wajib terjadwal bersama kuliah.','praktikum studio bengkel laboran asisten penilaian', 'Ringkasan sumber', academicPdf),
      ref('lab-rekrutmen-aslab','Portal Laboratorium FIF & FIT Telkom University','Unit laboratorium fakultas seperti Informatics Lab FIF dan Laboratorium FIT secara berkala membuka rekrutmen Asisten Praktikum/Laboratorium menjelang semester ganjil/genap bagi mahasiswa aktif yang lulus matkul terkait (nilai minimal lazim B/AB), memenuhi syarat IPK, lolos tes/wawancara, serta mengelola presensi dan nilai di portal lab atau SIMLABFIT.','aslab asprak open recruitment syarat daftar nilai minimal ipk simlabfit asisten praktikum laboratorium lab cara menjadi rekrutmen rekrut daftar')
    ]
  },
  {
    id:'lab-direktori-fif-fte-fri',title:'Daftar laboratorium Fakultas Informatika (FIF), Teknik Elektro (FTE), dan Rekayasa Industri (FRI)',category:'Panduan',topic:'Laboratorium',
    publisher:'Telkom University · Direktori Laboratorium',scope:'FIF · FTE · FRI (Bandung)',
    period:'Edisi 2026',checked,version:'Laman Resmi Laboratorium',sourceType:'Laman resmi',authority:'procedure',icon:'building',
    url:'https://telkomuniversity.ac.id/laboratorium/',
    serviceIds:['labs','laa'],
    description:'Lihat daftar resmi laboratorium praktikum dan riset di Fakultas Informatika, Teknik Elektro, dan Rekayasa Industri.',
    summary:'Telkom University mengoperasikan puluhan laboratorium praktikum dasar, keahlian prodi, hingga laboratorium riset bersama Kelompok Keahlian di FIF, FTE, dan FRI.',
    requirement:'Cek portal laboratorium masing-masing fakultas untuk jadwal praktikum, prosedur peminjaman alat/ruang, serta keanggotaan lab riset.',
    gap:'Penugasan ruang gedung atau pendaftaran anggota baru lab riset mengikuti pengumuman resmi laboratorium prodi/fakultas.',
    tags:'laboratorium lab fif informatika iflab ai data mining rpl iot basis data telematika fte elektro telekomunikasi seculab inacos rnest sea ismile fte fri industri sistem informasi daspro erp sag ead',
    evidence:[
      ref('lab-list-fif','Direktori Laboratorium Tel-U · Fakultas Informatika (FIF)','Lab riset bersama dan praktikum FIF mencakup Lab Rekayasa Perangkat Lunak, IoT, Basis Data, Hall of Fame, Technology Enhanced Learning Center, Data Mining Center, Computing, Pemrograman, Artificial Intelligence, Multimedia, Hardware, Sistem Komputer, Telematika, dan Human Language Technology.','fif informatika iflab ai data mining iot basis data rpl telematika'),
      ref('lab-list-fte','Direktori Laboratorium Tel-U · Fakultas Teknik Elektro (FTE)','Laboratorium FTE mencakup Fisika Dasar, Dasar Komputer, Adaptive Network, Cyber Physical System, Dasar Transmisi, Optical & Mobile Communication, Nano Satellite, DSP, IMV, Signal Processing for Intelligent System, Multimedia Big Data & Cyber Security, Keamanan Data & Blockchain, INACOS, ELITIA, Robotics EIRRG, IoT, Biospin, SysGrid, ABIE, Semiconductor, IC Design, Rangkaian Listrik, SEA, iSMile, SecuLAB, EvConn, RNest, APTRG, MAGICS, Sistem Kontrol, IBES Biomedis, Konversi Energi, dan Penyimpanan Energi.','fte elektro telekomunikasi biomedis fisika komputer inacos seculab rnest sea aprtg'),
      ref('lab-list-fri','Direktori Laboratorium Tel-U · Fakultas Rekayasa Industri (FRI)','Laboratorium FRI mencakup Analisis Perancangan Kerja & Ergonomi (APK & E), Prosman, GARTEK, Product Development (P-DEV), SIMBI, ENSYSE, SIPO, SISPROMASI, TEKMI, FASTECH, Sistem Operasi & Jaringan (SISJAR), System Architecture & Governance (SAG), Enterprise Application Development (EAD), ERP, Dasar Pemrograman (DASPRO), Optimasi & Simulasi (OPSIM), Digital Supply Chain (DSC), dan Manajemen Rekayasa (MR).','fri teknik industri sistem informasi logistik daspro erp sag ead simbi ergonomi')
    ]
  },
  {
    id:'lab-direktori-feb-fik-fks-fit-cabang',title:'Laboratorium FEB, FIK, FKS, FIT, Fakultas Kedokteran, dan Kampus Jakarta–Surabaya–Purwokerto',category:'Panduan',topic:'Laboratorium',
    publisher:'Telkom University · Direktori Laboratorium',scope:'FEB · FIK · FKS · FIT · FK · Cabang',
    period:'Edisi 2026',checked,version:'Laman Resmi Laboratorium',sourceType:'Laman resmi',authority:'procedure',icon:'building',
    url:'https://telkomuniversity.ac.id/laboratorium/',guideUrl:'https://fit.labs.telkomuniversity.ac.id/',
    serviceIds:['labs','laa'],
    description:'Temukan laboratorium, studio desain, workshop, pusat inovasi terapan, lab kedokteran, serta lab kampus Jakarta, Surabaya, dan Purwokerto.',
    summary:'Selain rumpun teknik utama, FEB, FIK, FKS, FIT, FK, serta Kampus Jakarta, Surabaya, dan Purwokerto menyediakan studio kreatif, galeri investasi, lab perhotelan, co-working riset, dan lab kedokteran.',
    requirement:'Gunakan fasilitas studio/lab sesuai jadwal praktikum atau SOP peminjaman alat dan K3 laboratorium fakultas masing-masing.',
    gap:'Persyaratan akses alat khusus (seperti mesin workshop, studio TV, atau OSCE center) ditentukan pengelola lab/fakultas terkait.',
    tags:'laboratorium lab feb ekonomi akuntansi tax center gibei galeri investasi erp fik kreatif studio batik cgi fotografi fks komunikasi psikologi fit vokasi perhotelan tel-u jakarta surabaya purwokerto kedokteran fk osce',
    evidence:[
      ref('lab-list-feb-fks-fik','Direktori Laboratorium Tel-U · FEB, FKS, dan FIK','FEB memiliki Lab Akuntansi Komputer, Konten Bisnis, E-Commerce, ERP, Statistik A/B, Simulasi Bisnis A/B, Entrepreneurship, Tax Center, Audit Center, SCBD Lab, Galeri Investasi BEI (GIBEI), AdTech, dan GRIT Hub. FKS memiliki Lab TV Broadcasting 1 & 2, Digital Audio Editing, Digital Photography, Social Network Analysis, Public Relations, Post Production, serta Konseling & Observasi Psikologi. FIK memiliki Lab Batik, Metal & Wood Working, Cinemedia, Brand & Design Clinic, CGI, Ergonomy & Lighting, Sablon, Pola & Jahit, Technotextile, Tenun, 3D Parametric, Fotografi, Greenscreen, Music & Audio Production, dan Studio Lukis.','feb fks fkb fik gbei tax center studio dkv animasi fotografi psikologi broadcasting'),
      ref('lab-list-fit-fk','Direktori Laboratorium Tel-U · FIT dan Fakultas Kedokteran (FK)','FIT menaungi TelNet, OCS, WiComm, CellComm, fasilitas praktik D3 Perhotelan (Pangrango, Krakatau, Patuha, Selaru, dan Room Suite), IT Infrastructure & Security, Big Data, Enterprise Systems, Chevalier, ComNet, MicroPLC, ENS, OPERA, CHROME, BRAVE, PRIDE, MAGE, METALABS, CoE STAS-RG, MATCH, dan Lab Podcast. Fakultas Kedokteran (FK) di Gedung N dilengkapi OSCE Center, ruang cadaver, serta 11 laboratorium pembelajaran medis (anatomi kering, histologi, biokimia, dll.).','fit vokasi perhotelan mage rpl rekayasa aplikasi kedokteran fk osce anatomi'),
      ref('lab-list-cabang','Direktori Laboratorium Tel-U Jakarta, Surabaya, dan Purwokerto','Kampus Jakarta memiliki lab komputer SI/TI, Telekomunikasi, Mikroprosesor IoT, Fiber Optik, Antena, dan studio DKV (Fotografi, Ilustrasi, UI/UX). Kampus Surabaya memiliki lab Manufaktur, Ergonomi, Power System, Robotika, AI & Big Data, Cybersecurity & Cloud, serta Supply Chain. Kampus Purwokerto memiliki Programming, NetSec, VSAT/Antena, HPC, Data Sains, Biomedis, Pangan, Ergonomi, dan Internet of Everything (IoE).','jakarta surabaya purwokerto tu jakarta surabaya lab cabang dkv iot netsec')
    ]
  },
  {
    id:'ukm-ormawa-direktori',title:'Daftar Unit Kegiatan Mahasiswa (UKM) dan Organisasi Kemahasiswaan (Ormawa)',category:'Panduan',topic:'UKM & Ormawa',image:'students',
    publisher:'Direktorat Kemahasiswaan Telkom University',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'Portal Resmi UKM & Orgs Tel-U',sourceType:'Laman resmi',authority:'procedure',icon:'people',
    url:'https://telkomuniversity.ac.id/ukm-telkom-university/',guideUrl:'https://orgs.telkomuniversity.ac.id/',
    serviceIds:['orgs','ditmawa'],
    description:'Ketahui struktur 52 UKM dalam 5 bidang minat serta Ormawa (BEM, DPM, Himpunan Mahasiswa) dan cara bergabung.',
    summary:'Telkom University menghimpun 52 UKM dalam bidang Kesenian & Budaya (18), Olahraga (14), Penalaran (11), Kerohanian (3), dan Sosial (6), selain Ormawa tingkat fakultas/universitas.',
    requirement:'Pendaftaran keanggotaan UKM/Ormawa dibuka secara berkala melalui UKM Fair / Open Recruitment yang diumumkan kanal resmi Ditmawa dan orgs.telkomuniversity.ac.id.',
    gap:'Syarat seleksi kaderisasi, jadwal latihan/pertemuan rutin, serta kuota pengurus mengikuti AD/ART masing-masing UKM/Ormawa dan aturan anti-perpeloncoan.',
    tags:'ukm unit kegiatan mahasiswa ormawa bem dpm himpunan hima organisasi ekstrakurikuler klub daftar gabung open recruitment',
    evidence:[
      ref('ukm-overview-ormawa','Laman Resmi UKM & Portal Organisasi Telkom University','Eksekutif dan legislatif kemahasiswaan (Ormawa seperti BEM, DPM, dan Himpunan Mahasiswa) berdampingan dengan 52 Unit Kegiatan Mahasiswa (UKM) resmi yang terbagi dalam 5 bidang: 18 Kesenian & Budaya, 14 Olahraga, 11 Penalaran, 3 Kerohanian, dan 6 Sosial.','52 ukm ormawa bem dpm hima daftar bidang'),
      ref('ukm-daftar-gabung','Portal Organisasi Kemahasiswaan (orgs.telkomuniversity.ac.id)','Mahasiswa baru maupun aktif dapat menelusuri profil organisasi serta mendaftar saat periode Open Recruitment atau pengenalan UKM; keaktifan di UKM dan Ormawa bebas dari perpeloncoan (tunduk pada kode etik dan PPKPT) dan dapat dicatat untuk poin TAK.','cara gabung masuk ukm oprec tak tanpa perpeloncoan')
    ]
  },
  {
    id:'ukm-penalaran-olahraga',title:'UKM Bidang Penalaran dan UKM Bidang Olahraga Telkom University',category:'Panduan',topic:'UKM & Ormawa',
    publisher:'Telkom University · Direktorat Kemahasiswaan',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'Daftar Resmi UKM Tel-U',sourceType:'Laman resmi',authority:'procedure',icon:'people',
    url:'https://telkomuniversity.ac.id/ukm-penalaran/',guideUrl:'https://telkomuniversity.ac.id/ukm-olahraga/',
    serviceIds:['orgs','ditmawa'],
    description:'Daftar lengkap UKM Penalaran (riset, teknologi, bisnis, debat, media) dan UKM Olahraga (bela diri, permainan, esports).',
    summary:'Bidang Penalaran mewadahi riset, pemrograman, kewirausahaan, bahasa Inggris, dan media; Bidang Olahraga mewadahi 14 unit cabang olahraga dan esports.',
    gap:'Cek kanal resmi masing-masing UKM melalui orgs.telkomuniversity.ac.id untuk jadwal audisi, tryout, atau rekrutmen terbaru.',
    tags:'ukm penalaran riset coding robot search gdsc hipmi ieee imasc sre ses cci aksara proclub radio olahraga basket bola futsal badminton tubc esports catur taekwondo karate psht merpati putih capoeira archatel panahan tenis voli riverside',
    evidence:[
      ref('ukm-penalaran-daftar','Laman Resmi UKM Penalaran Telkom University','Daftar UKM Bidang Penalaran: SEARCH (riset & kompetisi), Google Developer Student Clubs (GDSC Tel-U Bandung), HIPMI PT, IEEE Student Branch, IMAsc, SRE Telkom University, Student English Society (SES), Central Computer Improvement (CCI), Aksara Jurnalistik, Proclub Telkom University, dan Telkom Radio.','search gdsc hipmi ieee imasc sre ses cci aksara proclub radio penalaran riset it'),
      ref('ukm-olahraga-daftar','Laman Resmi UKM Olahraga Telkom University','Daftar UKM Bidang Olahraga: Archery Academy of Telkom (Archatel), Capoeira Brasil, PSHT, Telkom Tennis Club, Telkom University Badminton Club (TUBC), Tel-U Esports, Bola Basket, Sepak Bola/Futsal, PPS Betako Merpati Putih, Taekwondo, Persatuan Catur Mahasiswa, Riverside Softball-Baseball, Telkom Karate-Do Club, dan Telkom University Vollyball Club.','olahraga basket futsal bola badminton esports catur taekwondo karate panahan voli tenis bela diri')
    ]
  },
  {
    id:'ukm-seni-kerohanian-sosial',title:'UKM Bidang Kesenian & Kebudayaan, Kerohanian, dan Sosial Telkom University',category:'Panduan',topic:'UKM & Ormawa',
    publisher:'Telkom University · Direktorat Kemahasiswaan',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'Daftar Resmi UKM Tel-U',sourceType:'Laman resmi',authority:'procedure',icon:'people',
    url:'https://telkomuniversity.ac.id/ukm-kesenian-dan-kebudayaan/',guideUrl:'https://telkomuniversity.ac.id/ukm-sosial/',
    serviceIds:['orgs','ditmawa'],
    description:'Daftar lengkap UKM Kesenian & Paguyuban Daerah, UKM Kerohanian, serta UKM Sosial & Kepencintaalaman.',
    summary:'Bidang Kesenian menghimpun seni musik, teater, film/animasi, budaya Jepang, hingga paguyuban daerah; Bidang Kerohanian dan Sosial mewadahi pembinaan keagamaan, relawan kebencanaan, dan pengabdian.',
    gap:'Kunjungi laman resmi masing-masing bidang atau orgs.telkomuniversity.ac.id untuk informasi sekretariat dan agenda UKM.',
    tags:'ukm kesenian budaya paduan suara choir band teater titik embun balon kata fotografi animasi luminosus nippon jepang sawanda sunda bali djawa padang minang sulawesi sumut papua maluku kalimantan lampung kerohanian al-fath kmh pmk kmk sosial astacala mapala ksr pmi pramuka paskibra kpm protokoler team',
    evidence:[
      ref('ukm-kesenian-daftar','Laman Resmi UKM Kesenian & Kebudayaan Telkom University','Daftar UKM Bidang Kesenian & Kebudayaan mencakup Telkom University Choir, UKM Band, Teater Titik, Bengkel Seni Embun, Balon Kata, Fotografi Telkom, Luminosus Animation, Nippon Bunka-Bu, Sariksa Wiwaha Sunda (SAWANDA), Djawa Tjap Parabola, Kesenian Bali Widyacana Murti, Rumah Gadang, Aceh, Kalimantan, KBMS (Sulawesi), KBSU (Sumut), Perhimpunan Mahasiswa Lampung, dan IMMAPA (Maluku–Papua).','choir paduan suara band teater animasi fotografi sunda jawa bali minang jepang kesenian budaya'),
      ref('ukm-kerohanian-sosial-daftar','Laman Resmi UKM Kerohanian & Sosial Telkom University','Bidang Kerohanian terdiri atas LDK Al-Fath, Keluarga Mahasiswa Hindu (KMH), Persekutuan Mahasiswa Kristen (PMK), serta pembinaan Katolik (KMK). Bidang Sosial terdiri atas KMPA Astacala (Pecinta Alam), KSR PMI, Korps Protokoler Mahasiswa (KPM), Pramuka, Paskibra, dan Telkom University Education Movement (TEAM).','kerohanian islam kristen katolik hindu al-fath pmk kmk kmh sosial astacala mapala ksr pmi pramuka paskibra kpm team')
    ]
  },
  {
    id:'tak-panduan-resmi',title:'Transkrip Aktivitas Kemahasiswaan (TAK), poin minimal, dan penyebab penolakan',category:'Panduan',topic:'UKM & Ormawa',
    publisher:'Direktorat Kemahasiswaan, Karier & Alumni',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'SK TAK & Panduan 2026',sourceType:'Laman resmi',authority:'procedure',icon:'graduation',
    url:'https://telkomuniversity.ac.id/pengajuan-tak-kamu-tertolak-kenali-perbedaan-tak-individual-dan-kolektif/',guideUrl:'https://studentaffairs.telkomuniversity.ac.id/',
    serviceIds:['ditmawa','orgs','laa'],
    description:'Cek batas minimal poin TAK S1/D3/D4 untuk sidang dan yudisium, cara unggah, serta perbedaan TAK individual dan kolektif.',
    summary:'TAK wajib dipenuhi untuk sidang tugas akhir, yudisium, dan pengajuan beasiswa. Minimal kumulatif adalah 60 poin untuk S1/D4 dan 45 poin untuk D3; salah memilih jenis individual vs kolektif sering membuat pengajuan ditolak.',
    requirement:'Unggah bukti resmi bertanda tangan/cap sesuai kategori SK TAK angkatan (angkatan ≤ 2021 lewat iGracias, angkatan ≥ 2022 lewat situ-kem.telkomuniversity.ac.id/tak).',
    gap:'Rincian poin per kegiatan berbeda menurut SK TAK angkatan (SK TAK 2014 untuk angkatan ≤2021 dan SK TAK 2025 untuk angkatan ≥2022).',
    tags:'tak transkrip aktivitas kemahasiswaan poin minimal 60 45 syarat sidang yudisium skpi individual kolektif tertolak ditolak situ-kem igracias sertifikat',
    evidence:[
      ref('tak-poin-minimal','Pedoman Kemahasiswaan & Pasal 41–45 Pedoman 2026','Minimal nilai kumulatif TAK adalah 60 poin (maks 120) untuk S1/D4, 45 poin (maks 90) untuk D3, dan 35 poin untuk S1 Ekstensi. TAK wajib untuk mengikuti sidang tugas akhir/yudisium, beasiswa, dan masuk ke SKPI; mahasiswa dianjurkan memenuhi pilar wajib universitas serta keorganisasian, penalaran, sosial, dan minat bakat.','minimal 60 45 35 poin tak wajib syarat sidang yudisium beasiswa skpi'),
      ref('tak-individual-kolektif','Artikel Resmi TAK Telkom University (16 Sep 2026)','Pengajuan TAK diproses lewat iGracias (angkatan ≤2021) atau situ-kem.telkomuniversity.ac.id/tak (angkatan ≥2022). Pengajuan tertolak biasanya karena bukti sertifikat buram/terpotong/tanpa cap sah, salah kategori SK TAK, atau mengajukan kegiatan internal kampus kategori TAK Kolektif sebagai TAK Individual.','tak ditolak tertolak individual kolektif situ-kem igracias sertifikat kategori sk tak')
    ]
  },
  {
    id:'satgas-ppkpt-ruang-aman',title:'Satgas PPKPT: Pencegahan dan penanganan kekerasan, perundungan, serta perpeloncoan',category:'Peraturan',topic:'Kemahasiswaan',
    publisher:'Satgas PPKPT · Direktorat Kemahasiswaan Tel-U',scope:'Universitas Telkom (Kampus & Asrama)',
    period:'Berlaku 2026',checked,version:'Permendikbudristek 55/2024 & PU.009/2026',sourceType:'Laman resmi',authority:'regulation',icon:'shield',
    url:'https://telkomuniversity.ac.id/menciptakan-ruang-aman-di-kampus-ini-prosedur-resmi-pelaporan-dan-penanganan-segala-bentuk-kekerasan-di-telkom-university/',
    serviceIds:['ppkpt','ditmawa','asrama'],
    description:'Pelajari cakupan kekerasan yang ditangani Satgas PPKPT, perlindungan pelapor, serta kontak pengaduan resmi kampus dan asrama.',
    summary:'Berdasarkan Permendikbudristek 55/2024 dan PU.009/KMH03/KKA-BKM/2026, Satgas PPKPT menangani kekerasan seksual, perundungan (bullying/cyberbullying), kekerasan fisik/psikis, diskriminasi, dan perpeloncoan dengan jaminan kerahasiaan pelapor.',
    requirement:'Jika mengalami atau menyaksikan kekerasan di kampus/asrama, siapkan bukti awal (tangkapan layar, rekaman, kronologi) dan laporkan ke kanal resmi Satgas PPKPT.',
    gap:'Penjatuhan sanksi terhadap terlapor ditentukan hasil pemeriksaan Satgas PPKPT dan pimpinan Universitas sesuai bukti serta kategori pelanggaran.',
    tags:'satgas ppkpt ppks bullying perundungan pelecehan kekerasan seksual fisik psikis cyberbullying perpeloncoan ospek senioritas toksik lapor hotline pengaduan asrama',
    evidence:[
      ref('ppkpt-cakupan-sanksi','Rilis Resmi PPKPT Telkom University (12–13 Okt 2026)','Satgas PPKPT Telkom University menindaklanjuti laporan kekerasan seksual, perundungan (luring maupun cyberbullying), kekerasan fisik/psikis, diskriminasi/intoleransi, dan perpeloncoan di lingkungan kampus serta asrama berlandaskan Permendikbudristek No. 55 Tahun 2024 dan Peraturan Universitas PU.009/KMH03/KKA-BKM/2026, termasuk penjatuhan sanksi disipliner bagi pelaku terbukti.','ppkpt ppks permendikbudristek 55 2024 bullying perundungan sanksi asrama senioritas'),
      ref('ppkpt-alur-kontak','Kanal Pengaduan Resmi Satgas PPKPT Tel-U','Pelaporan resmi bersifat rahasia dan berpihak pada perlindungan korban melalui Hotline WhatsApp 0813-2332-3677 atau email ppks@telkomuniversity.ac.id (Instagram @ppkpt.telkomuniversity), disertai langkah verifikasi awal dan pendampingan pemulihan korban.','kontak lapor hotline whatsapp 0813 email ppks rahasia perlindungan pendampingan')
    ]
  },
  {
    id:'asrama-mahasiswa-telu',title:'Asrama Mahasiswa Telkom University (Dormitory), pembinaan ASAS, dan tata tertib',category:'Panduan',topic:'Fasilitas',image:'campus',
    publisher:'Telkom University Students Dormitory',scope:'Asrama Mahasiswa Telkom University',
    period:'Edisi 2026',checked,version:'Panduan Asrama 2026',sourceType:'Laman resmi',authority:'procedure',icon:'building',
    url:'https://dormitory.telkomuniversity.ac.id/',guideUrl:'https://dormitory.telkomuniversity.ac.id/pendaftaran-asrama-2026/',
    serviceIds:['asrama','ditmawa'],
    description:'Ketahui fasilitas asrama putra/putri, program pembinaan karakter ASAS, hak penghuni, serta tata tertib kehidupan asrama.',
    summary:'Telkom Dormitory menyediakan hunian asrama putra dan putri khususnya bagi mahasiswa baru tahun pertama dengan keamanan 24 jam, pembinaan Framework ASAS bersama Senior Residents, dan tata tertib penghuni.',
    requirement:'Penghuni wajib menaati tata tertib asrama dan kampus, menjaga kebersihan kamar, serta mengikuti program pembinaan karakter tahun pertama.',
    gap:'Ketentuan rinci jam malam, izin bermalam di luar asrama, dan daftar peralatan listrik yang dilarang mengikuti aturan pengelola asrama periode berjalan.',
    tags:'asrama dormitory dorm mahasiswa baru maba senior resident sr asas tata tertib jam malam tamu fasilitas kamar putra putri izin pulang menginap',
    evidence:[
      ref('asrama-pembinaan-fasilitas','Laman Telkom University Students Dormitory','Asrama terdiri atas gedung putra dan putri berkapasitas besar untuk mendukung kemandirian mahasiswa tahun pertama lewat Framework ASAS (Adaptif, Spiritual, Akademik, Sosial) bersama Senior Residents, didukung keamanan 24 jam, ruang diskusi tiap lantai, pantri, musala, dan area jemur.','fasilitas asrama gedung maba senior resident asas ruang diskusi keamanan'),
      ref('asrama-tata-tertib','Hak dan Kewajiban Penghuni Asrama','Penghuni berhak memakai fasilitas asrama secara wajar dan mendapat perlindungan keamanan (termasuk perlindungan bebas perundungan), serta wajib berpakaian sopan, menjaga kebersihan kamar secara swadaya, mematuhi jam malam/tamu, dan tidak membawa barang terlarang maupun elektronik berdaya tinggi yang dilarang.','aturan tata tertib asrama jam malam tamu barang terlarang listrik larangan')
    ]
  },
  {
    id:'klinik-telkomedika-kesehatan',title:'Layanan kesehatan Klinik Pratama TelkoMedika dan asuransi mahasiswa',category:'Panduan',topic:'Kemahasiswaan',
    publisher:'TelkoMedika & Direktorat Kemahasiswaan',scope:'Universitas Telkom',
    period:'Berlaku 2026',checked,version:'Layanan Kesehatan Kampus',sourceType:'Laman resmi',authority:'procedure',icon:'heart',
    url:'https://studentaffairs.telkomuniversity.ac.id/kesejahteraan-mahasiswa/',
    serviceIds:['klinik','ditmawa'],
    description:'Periksa layanan medis kampus di Klinik Pratama TelkoMedika (dokter umum, poli gigi, apotek, ambulans) dan prosedur berobat mahasiswa.',
    summary:'Klinik Pratama TelkoMedika di kawasan kampus menyediakan pemeriksaan dokter umum, poli gigi, farmasi, optik, fisioterapi, perawatan sementara, serta ambulans rujukan rumah sakit mitra.',
    requirement:'Bawa KTM atau Kartu Layanan Kesehatan TelkoMedika saat berobat ke klinik dan konfirmasi cakupan asuransi kesejahteraan mahasiswa melalui Ditmawa.',
    gap:'Cakupan biaya klaim rawat inap/kecelakaan tertentu dan jadwal praktik poli khusus mengikuti ketentuan aktif asuransi periode tersebut.',
    tags:'telkomedika klinik kesehatan sakit dokter gigi obat apotek ambulans rawat inap jalan asuransi mahasiswa kecelakaan bpjs berobat gratis',
    evidence:[
      ref('telkomedika-layanan','Informasi Kesejahteraan & Layanan Kesehatan Mahasiswa','Klinik Pratama TelkoMedika di area kampus Dayeuhkolot melayani konsultasi dokter umum, poli gigi, farmasi/apotek, optik, fisioterapi, ruang rawat sementara darurat, serta ambulans rujukan. Mahasiswa membawa KTM/kartu TelkoMedika saat berobat dan dilindungi skema asuransi kesehatan/kecelakaan mahasiswa di bawah koordinasi Ditmawa.','klinik telkomedika sakit berobat ktm poli gigi dokter ambulans asuransi')
    ]
  },
  {
    id:'cicilan-bpp-komponen-biaya',title:'Komponen biaya pendidikan (UP3, SDP2, BPP) serta cicilan atau penundaan BPP',category:'Panduan',topic:'Akademik',
    publisher:'Bagian Administrasi Akademik & Direktorat Keuangan',scope:'Universitas Telkom',
    period:'TA 2026/2027',checked,version:'BAA & Tel-U Care 2026',sourceType:'Dokumen & laman resmi',authority:'procedure',icon:'file',
    url:'https://baa.telkomuniversity.ac.id/tata-cara-pembayaran-bpp-semester-ganjil-ta-2026-2027-universitas-telkom/',guideUrl:'https://finance.telkomuniversity.ac.id/index.php/dokumen',
    serviceIds:['finance','dosen-wali','baa','desk'],
    description:'Pahami UP3, SDP2, dan BPP semesteran, aturan tarif jika melewati batas studi normal, serta alur cicilan atau penundaan BPP lewat Tel-U Care.',
    summary:'Pasal 49 Pedoman 2026 mengatur tarif BPP per angkatan, sedangkan pengajuan penundaan atau cicilan BPP dilakukan daring lewat Tel-U Care setelah konsultasi dengan dosen wali.',
    requirement:'Lakukan perwalian agar dosen wali membuka akses pengajuan cicilan/penundaan BPP di Tel-U Care, lalu unggah berkas sesuai jadwal registrasi semester.',
    gap:'Persetujuan cicilan, jumlah termin, dan batas maksimum riwayat tunggakan ditetapkan kebijakan keuangan rektorat setiap semester.',
    tags:'bpp ukt up3 sdp2 endowment cicilan penundaan keringanan bayar telat registrasi keuangan tel-u care satu dosen wali wakil dekan tarif angkatan',
    evidence:[
      ref('biaya-komponen-up3-bpp','Pasal 49 ayat (2) Pedoman 2026 & Informasi SMB Telkom University','Komponen biaya terdiri dari UP3 dan SDP2 serta Endowment Fund (sekali di awal masuk), ditambah BPP yang dibayar setiap semester. Tarif BPP mengikuti SK angkatan masuk hingga batas masa kurikulum plus maksimal 2 semester perpanjangan; sesudah itu BPP mengikuti SK tarif angkatan terbaru.','up3 sdp2 bpp ukt tarif angkatan perpanjangan naik bayar'),
      ref('biaya-cicilan-telucare','Mekanisme Cicilan/Penundaan BPP Tel-U Care & BAA','Pengajuan cicilan atau penundaan pembayaran BPP dilakukan melalui portal Tel-U Care (satu.telkomuniversity.ac.id) setelah mahasiswa berkonsultasi perwalian dengan Dosen Wali untuk pembukaan akses sistem dan melengkapi dokumen pendukung untuk dinilai Fakultas (Wakil Dekan II) serta Direktorat Keuangan.','cicilan penundaan dispensasi bayar tel-u care telu care dosen wali berkas')
    ]
  },
  {
    id:'beasiswa-telu-detail',title:'Jenis beasiswa Telkom University: Unggulan, Prestasi, KIP-Kuliah, dan mitra',category:'Panduan',topic:'Kemahasiswaan',
    publisher:'Telkom University · Admisi & Kemahasiswaan',scope:'Bandung · Jakarta · Surabaya · Purwokerto',
    period:'Edisi 2026',checked,version:'Portal Beasiswa & SMB 2026',sourceType:'Laman resmi',authority:'procedure',icon:'graduation',
    url:'https://telkomuniversity.ac.id/beasiswa/',guideUrl:'https://smb.telkomuniversity.ac.id/',
    serviceIds:['ditmawa','smb'],
    description:'Telusuri skema Beasiswa Unggulan, Beasiswa Pintar/Prestasi, jalur KIP-Kuliah, serta beasiswa yayasan atau perusahaan mitra.',
    summary:'Telkom University menyalurkan beasiswa penuh (Unggulan & KIP-Kuliah), potongan sebagian komponen biaya (Pintar/Prestasi), serta beasiswa mitra bagi mahasiswa aktif maupun calon mahasiswa.',
    requirement:'Siapkan prestasi akademik/non-akademik (seperti OSN/O2SN/FLS3N/kejuaraan) atau dokumen finansial KIP-K/SKTM/penghasilan orang tua sesuai program yang dibuka.',
    gap:'Kuota per program studi, syarat IPK minimum pemeliharaan beasiswa setiap semester, dan jadwal seleksi diumumkan tiap periode.',
    tags:'beasiswa unggulan pintar prestasi kip kuliah kip-k potongan biaya gratis up3 sdp2 bpp yayasan mitra telkomedika daftar syarat ipk',
    evidence:[
      ref('beasiswa-skema-jenis','Portal Beasiswa & SMB Telkom University','Beasiswa Unggulan menanggung pembebasan biaya pendidikan hingga lulus (termasuk jalur KIP-Kuliah untuk cakupan prodi kampus Bandung, Jakarta, dan Surabaya); Beasiswa Pintar/Prestasi memberi potongan UP3, SDP2, atau BPP bagi prestasi akademik/non-akademik; selain itu tersedia beasiswa mitra industri dan yayasan yang dikoordinasikan melalui Direktorat Kemahasiswaan.','beasiswa unggulan pintar prestasi kip kuliah potongan mitra ditmawa smb')
    ]
  },
  {
    id:'cdc-btp-karier-inovasi',title:'Career Development Center (CDC) dan Bandung Techno Park (BTP) untuk karier, startup, dan HKI',category:'Panduan',topic:'Karier',
    publisher:'Direktorat KKA · CDC & Bandung Techno Park',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'Portal CDC & BTP 2026',sourceType:'Laman resmi',authority:'procedure',icon:'graduation',
    url:'https://cdc.telkomuniversity.ac.id/',guideUrl:'https://btp.telkomuniversity.ac.id/',
    serviceIds:['cdc','btp','bpa'],
    description:'Akses konseling karier, Career Ready Bootcamp, Job Fair Tel-U Career Days di CDC, serta inkubasi startup dan pendaftaran HKI di BTP.',
    summary:'CDC mendampingi kesiapan kerja mahasiswa dan alumni lewat pelatihan CV, konseling, dan Campus Hiring; BTP mengelola hilirisasi inovasi, inkubasi startup, makerspace, serta paten/HKI.',
    requirement:'Masuk menggunakan akun mahasiswa/alumni pada portal CDC atau ajukan layanan inovasi dan tenant melalui BTP.',
    gap:'Jadwal inkubasi startup, kuota bootcamp, dan jadwal Tel-U Career Days diperbarui berkala di portal masing-masing unit.',
    tags:'cdc career development center kerja loker lowongan job fair career days cv builder bootcamp alumni btp bandung techno park startup inkubasi tenant makerspace hki paten hak kekayaan intelektual',
    evidence:[
      ref('cdc-layanan-karier','Portal Career Development Center Telkom University','CDC menyediakan program Student Employability Journey (STAR & Selfi Program), konseling dan tes pengembangan karier, pelatihan Career Ready Bootcamp, CV Builder ATS, Campus Hiring, Tel-U Career Days, serta bursa lowongan magang dan kerja.','cdc karier pekerjaan loker job fair cv bootcamp magang'),
      ref('btp-inkubasi-hki','Portal Bandung Techno Park (btp.telkomuniversity.ac.id)','Bandung Techno Park (BTP) berperan sebagai pusat unggulan inovasi Telkom University yang memfasilitasi pengelolaan kekayaan intelektual (paten/hak cipta/desain), inkubasi bisnis startup mahasiswa, penyewaan tenant, workshop, serta fasilitas makerspace melalui MyBTP.','btp startup inkubator hki haki paten makerspace mybtp inovasi')
    ]
  },
  {
    id:'celoe-sso-mfa-openlib-lengkap',title:'Layanan digital: CeLOE LMS, aktivasi SSO/MFA iGracias, dan jam buka Open Library',category:'Panduan',topic:'Fasilitas',image:'office',
    publisher:'Direktorat PuTI · CeLOE · Tel-U Open Library',scope:'Universitas Telkom',
    period:'Edisi 2026',checked,version:'Layanan TI & Perpustakaan 2026',sourceType:'Laman resmi',authority:'procedure',icon:'headphones',
    url:'https://servicedesk.telkomuniversity.ac.id/',guideUrl:'https://lms.telkomuniversity.ac.id/',
    serviceIds:['desk','lms','library','puti'],
    description:'Panduan login Single Sign-On (SSO), verifikasi MFA iGracias, akses kuliah daring CeLOE LMS, jam buka Open Library, serta bebas pustaka.',
    summary:'Satu akun SSO menghubungkan iGracias, CeLOE LMS, email, Microsoft 365, dan Open Library dengan pengamanan MFA. IT Service Desk menangani tiket kendala akun/jaringan.',
    requirement:'Aktifkan SSO serta metode MFA alternatif iGracias; untuk lulusan, unggah karya TA secara mandiri di laman Bebas Pustaka Open Library.',
    gap:'Pemeliharaan server atau perubahan jadwal operasional perpustakaan antar-kampus dan libur akademik diumumkan oleh PuTI dan Open Library.',
    tags:'sso single sign on igracias mfa token login lupa password wifi internet celoe lms kuliah daring open library openlib jam buka bebas pustaka upload ta skripsinya',
    evidence:[
      ref('sso-celoe-igracias','Portal CeLOE LMS & IT Service Desk PuTI (2026)','Kredensial SSO Telkom University dipakai untuk masuk ke iGracias, CeLOE LMS (lms.telkomuniversity.ac.id), Open Library, dan Microsoft 365, serta diamankan autentikasi ganda (MFA). Kendala token MFA, kesalahan NIK aktivasi, dan laporan gangguan TI ditangani melalui IT Service Desk Telkom University (terintegrasi lintas kampus cabang).','sso login igracias mfa otp token lupa password celoe lms error tiket service desk'),
      ref('openlib-jam-bebas-pustaka','Tel-U Open Library & Layanan Bebas Pustaka','Open Library Gedung Manterawu Lt. 5 (Kampus Bandung) buka Senin–Jumat 08.00–19.30 WIB dan Sabtu 08.00–13.00 WIB (kampus Jakarta, Surabaya, Purwokerto, dan Geger Kalong umumnya Senin–Jumat 08.00–16.30 WIB). Mahasiswa dapat mengakses e-journal dan repositori TA dengan SSO serta mengurus surat Bebas Pustaka daring lewat openlibrary.telkomuniversity.ac.id/bebaspustaka/.','jam buka perpustakaan openlib open library bebas pustaka e-journal repository upload tugas akhir','Ringkasan sumber','https://openlibrary.telkomuniversity.ac.id/bebaspustaka/')
    ]
  },
  {
    id:'multi-kampus-fk-transportasi',title:'Kampus multi-lokasi (Bandung, Jakarta, Surabaya, Purwokerto), Fakultas Kedokteran, Masjid & Tel-U Car',category:'Panduan',topic:'Fasilitas',
    publisher:'Telkom University',scope:'Bandung · Jakarta · Surabaya · Purwokerto',
    period:'Edisi 2026',checked,version:'Profil & Fasilitas 2026',sourceType:'Laman resmi',authority:'procedure',icon:'building',
    url:'https://telkomuniversity.ac.id/',
    serviceIds:['baa','ditmawa','asrama'],
    description:'Informasi jaringan kampus multi-lokasi (PSDKU/TUNC), Fakultas Kedokteran (FK), layanan shuttle gratis Tel-U Car (Tuc-Tuc), Masjid Syamsul Ulum, dan fasilitas olahraga.',
    summary:'Telkom University kini mengoperasikan kampus Bandung, Jakarta, Surabaya, dan Purwokerto dengan kurikulum OBE yang selaras, Fakultas Kedokteran ke-8, transportasi kampus listrik gratis Tel-U Car, dan fasilitas olahraga lengkap.',
    requirement:'Gunakan aplikasi MyTelU Mobile untuk memantau rute Tel-U Car dan akses layanan kampus terpadu.',
    gap:'Sebagian ketentuan teknis khusus program kedokteran atau PSDKU daerah mengikuti peraturan fakultas dan TUNC terkait.',
    tags:'kampus cabang bandung jakarta surabaya purwokerto psdku tunc fakultas kedokteran fk dokter masjid syamsul ulum msu tuc-tuc tel-u car shuttle bus kampus gratis olahraga lapangan',
    evidence:[
      ref('kampus-jaringan-fk','Pedoman 2026 Pasal 1 & 14 serta Peresmian FK Tel-U Sept–Okt 2026','Selain Kampus Utama Bandung, Telkom University mengelola kampus pengembangan (PSDKU/TUNC) di Jakarta, Surabaya, dan Purwokerto dengan standar mutu dan kurikulum yang menginduk pada kampus utama. Pada September–Oktober 2026, Telkom University juga meresmikan Fakultas Kedokteran (FK) ke-8 berfokus Predictive & Precision Medicine dengan OSCE Center dan 11 lab medis di Gedung N.','jakarta surabaya purwokerto cabang psdku kedokteran fk osce'),
      ref('fasilitas-masjid-tuc-olahraga','Profil Fasilitas Kampus Telkom University','Civitas akademika dapat memakai kendaraan listrik shuttle gratis Tel-U Car (Tuc-Tuc) antar-gedung yang terpantau real-time di MyTelU, beribadah dan berkegiatan di Masjid Syamsul Ulum, serta memanfaatkan lapangan basket, futsal, voli, bulu tangkis, tenis, panahan (archery), skate park, pickleball, dan amfiteater kampus.','shuttle bus tuc-tuc tel-u car gratis mytelu masjid syamsul ulum olahraga lapangan')
    ]
  },
  handbook({
    id:'pedoman-akademik-2026',title:'Pedoman Akademik Universitas Telkom 2026',topic:'Akademik',image:'office',
    summary:'Pedoman akademik resmi (PU.011/AKD01/AKD-BPA/2026) yang mengatur penyelenggaraan pendidikan dan mencabut Pedoman Akademik 2024.',
    gap:'Gunakan pasal yang sesuai dengan jenjang dan kasus. Pengumuman operasional memiliki cakupan serta tanggal tersendiri.',
    tags:'pedoman akademik 2026 peraturan pu 011 versi rektor aturan terbaru universitas pu.011',
    evidence:[
      ref('pedoman-berlaku','Diktum Keempat dan Keenam, hlm. 4 pdf','Pedoman Akademik Nomor PU.011/AKD01/AKD-BPA/2026 ditetapkan dan berlaku sejak 10 Juli 2026, serta mencabut Pedoman Akademik 2024.','mulai berlaku tanggal lama pengganti 2024 baru')
    ]
  }),
  {
    id:'pengumuman-cuti-2025',title:'Pengumuman mekanisme cuti akademik 2025',category:'Pengumuman',topic:'Akademik',
    publisher:'Bagian Standar dan Layanan Akademik',scope:'Universitas Telkom',period:'Publikasi 2025',checked,
    version:'075/AKD20/AKD-SLA/2025',sourceType:'Dokumen resmi',authority:'procedure',
    url:'https://baa.telkomuniversity.ac.id/wp-content/uploads/2025/02/PENGUMUMAN-MEKANISME-CUTI.pdf',
    serviceIds:['laa','baa','dosen-wali'],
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
    serviceIds:['baa','laa'],
    description:'Keputusan dan lampiran kalender pendidikan untuk 2025/2026 dan ganjil 2026/2027.',
    summary:'Dokumen menetapkan agenda pendidikan untuk tahun akademik 2025/2026 dan semester ganjil 2026/2027.',
    gap:'Periksa lampiran dan pengumuman registrasi pada periode serta kampus yang sesuai.',
    tags:'tanggal jadwal tahun 2026 2027 registrasi PRS kalender ganjil akademik perkuliahan libur uas uts',
    rights:'Metadata dan tautan',
    evidence:[ref('kalender-cakupan','Diktum Kesatu dan Keempat','Kalender yang ditetapkan pada 4 Juni 2026 mencakup tahun akademik 2025/2026 dan semester ganjil tahun akademik 2026/2027. Tanggal setiap kegiatan terdapat dalam lampirannya.','periode kalender semester')]
  },
  {
    id:'kode-etik-2026',title:'Kode Etik Mahasiswa: aturan rokok, kendaraan, dan ketertiban kampus',category:'Peraturan',topic:'Fasilitas',
    publisher:'Universitas Telkom · SEKAWAN Fakultas Informatika',scope:'Universitas Telkom',period:'Edisi 2026',checked,
    version:'Kode Etik Mahasiswa 2026 · PU.009/KMH03/KKA-BKM/2026',sourceType:'Laman resmi',authority:'regulation',icon:'shield',
    url:'https://laak-fif.telkomuniversity.ac.id/layanan/kode-etik',
    serviceIds:['ditmawa','desk','laa'],
    description:'Periksa larangan merokok dan menggunakan rokok elektrik, serta ketentuan pakaian, parkir, helm, dan lalu lintas kampus.',
    summary:'Kode Etik Mahasiswa 2026 melarang mahasiswa merokok dan menggunakan rokok elektrik di seluruh area kampus Telkom University. Aturan juga mengatur parkir, helm, dan kecepatan kendaraan.',
    gap:'Kode ini berlaku untuk mahasiswa Telkom University. Untuk status lokasi tertentu di luar batas kampus atau aturan bagi pengunjung, konfirmasikan ke pengelola lokasi.',
    tags:'merokok rokok vape vaping rokok elektrik elektronik ktr kawasan tanpa rokok area kampus dilarang larangan kendaraan parkir motor mobil aturan stiker helm tas akses kecepatan 30 pelanggaran kampus tata tertib berpakaian baju sopan etika',
    rights:'Ringkasan dan kutipan singkat dengan atribusi',
    evidence:[
      ref('etik-parkir','Kewajiban mahasiswa, butir 13, 17–19','Kendaraan ditempatkan di tempat yang ditentukan. Pengendara kendaraan bermotor roda dua wajib memakai helm sesuai standar dan mengikuti petunjuk lalu lintas. Batas kecepatan kendaraan di kampus adalah 30 km/jam.','aturan parkir kendaraan batas kecepatan helm motor'),
      ref('etik-rokok-kampus','Pasal 19 ayat (5) huruf a · Kode Etik Mahasiswa 2026','Merokok dan/atau menggunakan rokok elektrik di seluruh area kampus Universitas Telkom','merokok di dalam kampus rokok vape elektrik elektronik ktr smoking dilarang larangan kawasan tanpa rokok vaping lingkungan kampus','Kutipan sumber'),
      ref('etik-rokok-sanksi','Pasal 19 ayat (5) huruf a dan Pasal 20–24','Laman resmi menggolongkan merokok atau menggunakan rokok elektrik di area kampus sebagai pelanggaran ringan. Jenis sanksi bergantung pada prosedur etik dan bukti; tidak otomatis satu sanksi tertentu.','sanksi hukuman pelanggaran rokok vape merokok teguran')
    ]
  },
  {
    id:'kartu-tsc',title:'Telutizen Student Card (TSC) dan KTM digital untuk akses gedung dan parkir',category:'Panduan',topic:'Fasilitas',
    publisher:'IT Service Desk Telkom University',scope:'Universitas Telkom',published:'2026-10-22',checked,
    version:'FAQ 22 Oktober 2026',sourceType:'FAQ resmi',authority:'procedure',icon:'file',
    url:'https://servicedesk.telkomuniversity.ac.id/faq/bagaimana-jika-telutizen-student-card-tsc-tidak-berfungsi/',
    serviceIds:['desk','ditmawa','baa'],
    description:'Ketahui fungsi TSC, KTM fisik/digital (Pasal 51 Pedoman 2026), dan unit yang dihubungi jika kartu hilang atau tidak berfungsi.',
    summary:'TSC dan KTM dipakai untuk akses gedung, gerbang parkir, perpustakaan, serta layanan transaksi digital. Jika bermasalah, FAQ mengarahkan ke Direktorat Kemahasiswaan (KKA) atau Bagian Administrasi Akademik.',
    gap:'FAQ tidak menentukan apakah stiker kendaraan tambahan dibutuhkan pada seluruh area atau jenis kendaraan di tiap kampus cabang.',
    tags:'parkir kendaraan kartu akses tsc kartu mahasiswa ktm digital telutizen stiker motor hilang rusak co-branding',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('tsc-fungsi','FAQ fungsi TSC & Pasal 51 Pedoman 2026','IT Service Desk menyebut TSC sebagai kartu akses gedung, parkir, dan transaksi digital; kartu bermasalah dilaporkan ke KKA atau BKAA. Pasal 51 Pedoman 2026 menetapkan KTM diterbitkan dalam bentuk fisik atau digital dan berlaku sepanjang mahasiswa aktif hingga lulus atau berhenti studi.','akses gedung parkir kartu rusak ktm digital')]
  },
  {
    id:'uu-pdp',title:'UU Pelindungan Data Pribadi dan dasar pemrosesan',category:'Peraturan',topic:'Privasi & hukum',
    publisher:'Pemerintah Republik Indonesia · JDIH BPK',scope:'Indonesia',published:'2022-10-17',effective:'2022-10-17',checked,
    version:'Undang-Undang Nomor 27 Tahun 2022',sourceType:'Dokumen resmi',authority:'law',icon:'shield',
    url:'https://peraturan.bpk.go.id/Home/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf',
    serviceIds:['puti'],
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
    serviceIds:['puti','desk'],
    description:'Pahami kebijakan pemrosesan data pribadi pada layanan Web Blog kampus.',
    summary:'Laman menjelaskan pengelolaan data pribadi sehubungan dengan pemakaian layanan Web Blog Telkom University dan merujuk pada UU PDP.',
    gap:'Kebijakan layanan Web Blog tidak serta merta mencakup semua sistem, acara kampus, atau media sosial.',
    tags:'privasi data pribadi web blog foto unggah konten layanan sso',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('privasi-web','Bagian Kebijakan Privasi','Kebijakan menjelaskan cara Telkom University mengumpulkan, mengolah, menyimpan, dan menggunakan data pribadi dalam konteks layanan Web Blog kampus.','website blog kebijakan cakupan')]
  },
  {
    id:'konseling-mahasiswa',title:'Akses layanan konseling psikologi mahasiswa gratis',category:'Panduan',topic:'Kemahasiswaan',
    publisher:'Direktorat Kemahasiswaan, Pengembangan Karier dan Alumni',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'heart',
    url:'https://studentaffairs.telkomuniversity.ac.id/konseling-gratis-untuk-mahasiswa-telkom-university/',
    serviceIds:['ditmawa','dosen-wali'],
    description:'Buka informasi resmi mengenai fasilitas konseling gratis dan akses layanan dari Direktorat Kemahasiswaan.',
    summary:'Direktorat Kemahasiswaan menyediakan fasilitas konseling gratis untuk mahasiswa Telkom University melalui kerja sama dengan Ikatan Psikolog Klinis Wilayah Jawa Barat; dosen wali juga dapat merujuk mahasiswa yang membutuhkan.',
    gap:'Cek kanal direktorat untuk memastikan jadwal, metode pendaftaran, dan ketersediaan layanan.',
    tags:'konseling kesehatan mental psikolog stres cemas depresi bantuan mahasiswa konsultasi gratis ditmawa',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('konseling-kanal','Informasi layanan konseling mahasiswa & Pasal 54 ayat (3) Pedoman 2026','Direktorat Kemahasiswaan menyediakan fasilitas konseling mahasiswa bekerja sama dengan Ikatan Psikolog Klinis Wilayah Jawa Barat; dosen wali juga berwenang memberi rujukan konseling psikologi bila masalah nonakademik memerlukan penanganan profesional.','jadwal cara daftar pendaftaran psikolog konseling gratis rujukan')]
  },
  {
    id:'mbkm-simka',title:'Pendaftaran dan pelaporan kegiatan MBKM melalui SIMKA',category:'Panduan',topic:'Karier',
    publisher:'Bagian Pengembangan Akademik Telkom University',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'graduation',
    url:'https://bpa.telkomuniversity.ac.id/',
    serviceIds:['bpa','laa','cdc'],
    description:'Temukan akses SIMKA untuk administrasi program MBKM, Abdimas/KKN Tematik, pertukaran pelajar, dan magang.',
    summary:'SIMKA membantu mahasiswa mendaftar dan melaporkan program Kampus Merdeka (seperti magang berdampak, proyek kemanusiaan, KKN tematik, studi independen, dan pertukaran pelajar) untuk konversi SKS sesuai persetujuan prodi.',
    gap:'Persyaratan (lazimnya minimal 90 SKS / lulus tingkat II dengan IP memenuhi syarat), daftar ekuivalensi SKS, dan jadwal pendaftaran mengikuti program dan pengumuman unit terkait.',
    tags:'mbkm kampus merdeka simka magang proyek pertukaran pelajar kkn abdimas konversi sks 20 daftar laporan studi independen',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('simka-fungsi','Bagian SIMKA di laman BPA & Pasal 16–17 Pedoman 2026','Sistem Informasi Kampus Merdeka (SIMKA) mendukung pendaftaran dan pelaporan kegiatan MBKM (magang, proyek independen, KKN tematik/membangun desa, asistensi mengajar, dan pertukaran pelajar) yang diekuivalensikan ke SKS atau SKPI prodi sesuai perjanjian kerja sama.','magang pertukaran kkn abdimas konversi daftar administrasi')]
  },
  {
    id:'peminjaman-open-library',title:'Fasilitas peminjaman buku dan sirkulasi mandiri Tel-U Open Library',category:'Panduan',topic:'Fasilitas',
    publisher:'Tel-U Open Library',scope:'Tel-U Open Library',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'book',
    url:'https://openlibrary.telkomuniversity.ac.id/home/importantinformation/id/176.html',
    serviceIds:['library'],
    description:'Periksa batas peminjaman buku mahasiswa, masa pinjam 7 hari kerja, dan mesin sirkulasi mandiri.',
    summary:'Mahasiswa dapat meminjam hingga empat koleksi buku selama tujuh hari kerja. Fasilitas tersedia melalui petugas atau mesin layanan mandiri.',
    gap:'Periksa lokasi, sanksi keterlambatan/denda buku, status keanggotaan, dan peraturan fasilitas pada kanal perpustakaan.',
    tags:'perpustakaan pinjam buku peminjaman pengembalian open library self service koleksi denda keterlambatan batas hari',
    rights:'Ringkasan dengan atribusi',
    evidence:[ref('library-pinjam','Fasilitas Sirkulasi, peminjaman buku','Laman Open Library mencantumkan batas peminjaman mahasiswa sebanyak empat koleksi dengan masa pinjam tujuh hari kerja. Peminjaman dan pengembalian juga dapat dilakukan melalui mesin layanan mandiri.','berapa buku hari lama peminjaman')]
  },
  {
    id:'keuangan-dokumen',title:'Formulir dan prosedur administrasi keuangan mahasiswa',category:'Panduan',topic:'Akademik',
    publisher:'Direktorat Keuangan Universitas Telkom',scope:'Universitas Telkom',checked,
    sourceType:'Laman resmi',authority:'procedure',icon:'file',
    url:'https://finance.telkomuniversity.ac.id/index.php/dokumen',
    serviceIds:['finance'],
    description:'Akses daftar dokumen resmi seperti formulir beasiswa dan prosedur administrasi keuangan mahasiswa.',
    summary:'Direktorat Keuangan menghimpun panduan, formulir, dan prosedur resmi keuangan mahasiswa. Buka dokumen yang sesuai dengan kebutuhan dan periode.',
    gap:'Nominal tagihan dan kelayakan bantuan keuangan mengikuti ketentuan dan kondisi masing-masing mahasiswa.',
    tags:'keuangan pembayaran bpp ukt tagihan administrasi beasiswa formulir sop tarif refund pengembalian',
    rights:'Metadata dan tautan',
    evidence:[ref('keuangan-portal-dokumen','Laman Dokumen Direktorat Keuangan Universitas Telkom','Direktorat Keuangan memublikasikan formulir pengajuan, prosedur administrasi pembayaran mahasiswa, dan dokumen rujukan keuangan per periode melalui portal dokumen resminya.','formulir dokumen keuangan tagihan refund bpp sop')]
  }
];

const catalogueDetails = {
  'cuti-akademik':{
    featured:false, topic:'Akademik', sourceType:'FAQ resmi',authority:'procedure',period:'Publikasi 2025',
    semester:'Panduan menyebut kelulusan Tingkat 1.',serviceIds:['laa','dosen-wali'],
    gap:'FAQ 2025 menautkan pedoman akademik. Untuk ketentuan yang berlaku sejak 10 Juli 2026, baca Pasal 56 pada Pedoman 2026.',
    evidence:[
      ref('faq-cuti-igracias','Mekanisme Pengajuan Cuti Akademik, poin 1–3','Panduan Service Desk menguraikan pengisian formulir cuti di iGracias, kelengkapan dokumen, penerusan ke LAA Fakultas, dan konfirmasi persetujuan.','pengajuan formulir igracias alur dokumen ajukan prosedur pengajuan cuti kuliah unggah pengajuan formulir'),
      ref('faq-cuti-tingkat','Pengelolaan Cuti Akademik, poin 2','Mahasiswa yang belum lulus Tingkat 1 tidak di perkenankan Mengajukan cuti akademik','cuti semester pertama sarjana tingkat satu 2025','Kutipan sumber')
    ]
  },
  'kalender-akademik':{topic:'Akademik',sourceType:'Laman resmi',authority:'index',serviceIds:['baa']},
  'registrasi-ganjil':{
    topic:'Akademik',sourceType:'Laman resmi',authority:'calendar',serviceIds:['baa','laa'],
    evidence:[ref('registrasi-sirama','Isi pengumuman, butir 1–4','Pengumuman semester ganjil 2026/2027 menghimpun alur registrasi mata kuliah, jadwal, panduan registrasi, dan fitur SIRAMA. Rincian pelaksanaan tersedia di lampiran.','krs registrasi jadwal sirama')]
  },
  'layanan-beasiswa':{
    topic:'Kemahasiswaan',sourceType:'Laman resmi',authority:'procedure',serviceIds:['ditmawa','smb'],
    evidence:[ref('beasiswa-alur','Alur Pendaftaran Beasiswa di Universitas Telkom','Laman layanan menjelaskan pendaftaran melalui formulir dan membedakan program beasiswa universitas dan mitra. Pengumuman per program menetapkan syarat serta jadwalnya.','beasiswa daftar formulir syarat pendanaan')]
  },
  'pedoman-akademik':{topic:'Akademik',sourceType:'Laman resmi',authority:'index',published:'2026-07-30',serviceIds:['baa','bpa']},
  'pedoman-2022':{topic:'Akademik',sourceType:'Dokumen resmi',authority:'archive',serviceIds:['baa']},
  'gemastik-2026':{topic:'Kemahasiswaan',sourceType:'Berita resmi',authority:'news',serviceIds:['ditmawa']},
  'dukungan-mahasiswa':{topic:'Kemahasiswaan',sourceType:'Laman resmi',authority:'procedure',serviceIds:['ditmawa','klinik'],
    evidence:[ref('kesejahteraan-ringkasan','Laman Kesejahteraan Mahasiswa Ditmawa','Direktorat Kemahasiswaan menghimpun akses layanan kesejahteraan meliputi konseling psikologi, klinik kesehatan TelkoMedika, perlindungan asuransi, serta bantuan dukungan mahasiswa.','kesejahteraan kesehatan asuransi perlindungan mahasiswa')]
  }
};

export function enrichCatalogue(items) {
  return [...additionalSources,...items.map(item => ({...item,...catalogueDetails[item.id]}))];
}
