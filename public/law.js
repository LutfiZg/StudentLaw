const lawChecked = '2026-12-01';
const lawLibrary = 'https://peraturan.bpk.go.id/Details/';
const lawScope = 'Indonesia';
const lawDisclaimer = 'Periksa versi peraturan, ketentuan peralihan, dan fakta kejadian sebelum menerapkannya pada kasus tertentu.';

function lawRecord(id, version, title, topic, path, tags, description, articles = [], options = {}) {
  const url = path.startsWith('https://') ? path : lawLibrary + path;
  const evidence = articles.map(([key, location, text, terms, link])=>({
    id:id + '-' + key, location, text, tags:terms, kind:'Parafrasa rujukan', ...(link ? {url:link} : {})
  }));
  return {
    id, title, category:'Peraturan', domain:'law', topic, scope:lawScope, version, url,
    publisher:options.publisher ?? 'Pemerintah RI · JDIH BPK', tags, description, summary:description,
    checked:lawChecked, published:options.published ?? '',effective:options.effective ?? '',
    sourceType:options.sourceType ?? (version.startsWith('PP ') ? 'Peraturan pemerintah' : 'Undang-undang'),
    authority:options.authority ?? 'law', icon:'book', serviceIds:options.serviceIds ?? ['bphn'],
    rights:'Metadata, parafrasa dengan atribusi, dan tautan asli', gap:options.gap ?? lawDisclaimer,
    historical:Boolean(options.historical), amends:options.amends ?? [], indexed:Boolean(evidence.length), evidence
  };
}

export const legalSources = [
  lawRecord('hukum-kuhp','UU 1/2023','Kitab Undang-Undang Hukum Pidana (KUHP)','Pidana dan peradilan','234935/uu-no-1-tahun-2023','kuhp pidana pencurian penipuan penganiayaan pencemaran delik tindak pidana',
    'Kodifikasi ketentuan umum dan tindak pidana dalam hukum pidana nasional. Baca bersama UU 1/2026 untuk ketentuan yang disesuaikan.',[
      ['berlaku','Pasal 624','KUHP ini mulai berlaku tiga tahun setelah diundangkan pada 2 Januari 2023, yaitu pada 2 Januari 2026.','berlaku kuhp pidana tanggal januari baru peralihan'],
      ['waktu','Pasal 3','Jika aturan berubah setelah perbuatan terjadi, penerapan aturan mempertimbangkan ketentuan baru dan aturan lama yang lebih menguntungkan pelaku sesuai syarat dalam pasal ini.','peralihan waktu kejadian sebelum berlaku perubahan aturan pidana']
    ],{published:'2023-01-02',effective:'2026-01-02'}),
  lawRecord('hukum-kuhap','UU 20/2025','Kitab Undang-Undang Hukum Acara Pidana (KUHAP)','Pidana dan peradilan','337302/uu-no-20-tahun-2025','kuhap pidana tersangka ditangkap penangkapan penyidikan penyidik pengacara advokat polisi praperadilan penahanan',
    'Hukum acara pidana yang berlaku mulai 2 Januari 2026. Memuat proses penyelidikan, penyidikan, penuntutan, serta hak orang yang berhadapan dengan hukum.',[
      ['hak','Pasal 142','KUHAP mencantumkan hak tersangka dan terdakwa, termasuk memilih dan didampingi advokat selama pemeriksaan serta memperoleh penjelasan tentang perkara.','hak tersangka terdakwa didampingi pendamping pengacara advokat diperiksa polisi penyidik'],
      ['berlaku','Ketentuan Penutup dan metadata JDIH BPK','UU 20/2025 berlaku mulai 2 Januari 2026 dan mencabut UU 8/1981. Ketentuan peralihan perlu diperiksa untuk perkara yang sudah berjalan.','kuhap lama baru mulai berlaku dicabut peralihan waktu tanggal']
    ],{published:'2025-12-17',effective:'2026-01-02'}),
  lawRecord('hukum-kuhap-lama','UU 8/1981','Hukum Acara Pidana 1981','Pidana dan peradilan','47041/uu-no-8-tahun-1981','kuhap lama penyidikan acara pidana arsip',
    'KUHAP sebelum UU 20/2025. Gunakan arsip bersama ketentuan peralihan untuk perkara yang bermula sebelum perubahan.',[],{historical:true}),
  lawRecord('hukum-penyesuaian-pidana','UU 1/2026','Penyesuaian Pidana','Pidana dan peradilan','337869/uu-no-1-tahun-2026','kuhp penyesuaian pidana denda peraturan daerah sanksi perubahan',
    'Menyesuaikan ketentuan pidana di luar KUHP dan beberapa ketentuan KUHP. Periksa ketentuan spesifik pada naskah undang-undang.',[],{effective:'2026-01-02'}),
  lawRecord('uu-pdp','UU 27/2022','Pelindungan Data Pribadi (PDP)','Privasi dan teknologi','229798/uu-no-27-tahun-2022','privasi data pribadi pdp bocor kebocoran foto biometrik consent persetujuan pengendali prosesor penghapusan',
    'Mengatur hak subjek data, dasar pemrosesan, kewajiban pengendali dan prosesor, serta pemberitahuan kegagalan pelindungan data.',[
      ['dasar','Pasal 20 ayat (1)–(2)','Pengendali harus memiliki dasar pemrosesan. Dasarnya dapat berupa persetujuan yang sah, kewajiban perjanjian atau hukum, kepentingan vital, tugas publik, atau kepentingan sah dengan mempertimbangkan hak subjek data.','dasar persetujuan consent proses memproses pemrosesan foto data pribadi'],
      ['hapus','Pasal 8 dan Pasal 43–44','Subjek data memiliki hak mengakhiri pemrosesan serta meminta penghapusan atau pemusnahan data sesuai ketentuan. Kewajiban penghapusan dan pemusnahan bergantung pada alasan dan syarat yang diatur.','hapus penghapusan lupakan pemusnahan menarik hak data pribadi'],
      ['bocor','Pasal 46 ayat (1)–(2)','Jika terjadi kegagalan pelindungan data, pengendali wajib memberi pemberitahuan tertulis kepada subjek data dan lembaga paling lambat 3 × 24 jam. Pemberitahuan memuat antara lain jenis data yang terungkap dan langkah penanganan.','bocor kebocoran pelanggaran lapor pemberitahuan notifikasi jam kegagalan data pribadi']
    ],{published:'2022-10-17',effective:'2022-10-17'}),
  lawRecord('hukum-ite','UU 1/2024','Perubahan Kedua UU Informasi dan Transaksi Elektronik','Privasi dan teknologi','274494/uu-no-1-tahun-2024','ite informasi transaksi elektronik bukti elektronik dokumen tanda tangan digital pasal 27a pencemaran nama baik',
    'Perubahan kedua atas UU ITE. Pasal II mengaitkan masa berlaku sejumlah ketentuan pidana dengan berlakunya KUHP.',[
      ['peralihan','Pasal II angka 1','Sejumlah ketentuan pidana, termasuk Pasal 27A, berlaku sampai KUHP berdasarkan UU 1/2023 mulai berlaku. Ketentuan ini tidak berarti seluruh UU ITE berhenti berlaku.','pencemaran 27a penghinaan pidana ite peralihan kuhp berakhir berlaku']
    ],{published:'2024-01-02',effective:'2024-01-02'}),
  lawRecord('hukum-pste','PP 71/2019','Penyelenggaraan Sistem dan Transaksi Elektronik','Privasi dan teknologi','122030/pp-no-71-tahun-2019','pste sistem elektronik pse penyelenggara transaksi kontrak digital tanda tangan elektronik',
    'Ketentuan mengenai penyelenggara sistem elektronik, transaksi elektronik, dan sertifikasi elektronik.',[
      ['keandalan','Pasal 3','Penyelenggara wajib menyelenggarakan sistem elektronik secara andal dan aman serta bertanggung jawab atas penyelenggaraannya. Ketentuan tanggung jawab memiliki pengecualian yang disebutkan dalam pasal.','keamanan sistem elektronik andal aman tanggung jawab penyelenggara pse','https://peraturan.bpk.go.id/Download/112816/PP%20Nomor%2071%20Tahun%202019.pdf#page=8']
    ]),
  lawRecord('hukum-konsumen','UU 8/1999','Perlindungan Konsumen','Konsumen dan usaha','45288/uu-no-8-tahun-1999','konsumen barang rusak cacat refund retur pengembalian ganti rugi pelaku usaha bpsk belanja penjual pesanan',
    'Mengatur hak konsumen, tanggung jawab pelaku usaha, klausula baku, dan penyelesaian sengketa.',[
      ['hak','Pasal 4 huruf c dan h','Konsumen berhak memperoleh informasi yang benar, jelas, dan jujur serta berhak atas kompensasi atau penggantian jika barang atau jasa yang diterima tidak sesuai perjanjian atau semestinya.','hak konsumen barang rusak cacat pesanan tidak sesuai retur kompensasi pengembalian'],
      ['ganti','Pasal 19 ayat (1)–(2) dan (5)','Pelaku usaha bertanggung jawab atas kerugian konsumen karena barang atau jasa yang dihasilkan atau diperdagangkan. Bentuk ganti rugi dapat berupa pengembalian uang atau penggantian yang setara, dengan pengecualian jika pelaku usaha membuktikan kesalahan konsumen.','ganti rugi refund pengembalian uang konsumen penjual barang rusak cacat'],
      ['sengketa','Pasal 23 dan Pasal 45','Sengketa konsumen dapat ditempuh melalui lembaga penyelesaian sengketa konsumen atau peradilan umum. Pasal 23 mengatur jalur ketika pelaku usaha menolak, tidak menanggapi, atau tidak memenuhi tuntutan ganti rugi.','bpsk pengaduan sengketa tuntutan gugat penjual menolak refund']
    ],{serviceIds:['konsumen','bphn']}),
  lawRecord('hukum-pmse','PP 80/2019','Perdagangan Melalui Sistem Elektronik','Konsumen dan usaha','126143/pp-no-80-tahun-2019','belanja online marketplace e-commerce lokapasar retur refund penukaran pembatalan jual beli pesanan pmse',
    'Peraturan pemerintah tentang perdagangan daring, termasuk penukaran dan pembatalan dalam kondisi tertentu.',[
      ['retur','Pasal 69 ayat (1)–(2)','Pelaku usaha wajib memberi waktu paling sedikit dua hari kerja sejak barang atau jasa diterima untuk penukaran atau pembatalan. Ketentuan ini berlaku untuk keadaan yang disebut pasal, misalnya barang tidak sesuai, cacat tersembunyi, rusak, atau kedaluwarsa.','barang rusak cacat retur penukaran pembatalan deadline hari kerja belanja online'],
      ['sengketa','Pasal 72','Sengketa perdagangan elektronik dapat diselesaikan melalui pengadilan atau mekanisme penyelesaian sengketa lainnya. Penyelesaian dapat dilakukan secara elektronik sesuai ketentuan.','sengketa marketplace toko online e-commerce pengaduan penyelesaian']
    ],{serviceIds:['konsumen','bphn']}),
  lawRecord('hukum-pmse-2026','Permendag 19/2026','Penyelenggaraan Usaha Perdagangan Melalui Sistem Elektronik','Konsumen dan usaha','351720/permendag-no-19-tahun-2026','marketplace pmse social commerce izin perdagangan elektronik lokapasar',
    'Aturan penyelenggaraan usaha perdagangan elektronik di tingkat kementerian. Baca bersama PP 80/2019.',[],{sourceType:'Peraturan menteri',serviceIds:['konsumen']}),
  lawRecord('hukum-hak-cipta','UU 28/2014','Hak Cipta','Hak kekayaan intelektual','38690/1000','hak cipta copyright potret foto publikasi buku jurnal musik karya desain pendidikan komersial lisensi kutipan potongan buku skripsi sumber penelitian penulisan ilmiah',
    'Mengatur hak moral dan ekonomi, penggunaan potret, pembatasan hak cipta, serta jangka waktu pelindungan.',[
      ['ekonomi','Pasal 9','Hak ekonomi mencakup antara lain penerbitan, penggandaan, distribusi, dan komunikasi ciptaan. Pelaksanaan hak ekonomi pada dasarnya memerlukan izin pencipta atau pemegang hak cipta sesuai undang-undang.','izin hak cipta menggandakan menyalin plagiarisme buku musik distribusi lisensi'],
      ['pendidikan','Pasal 44 ayat (1) huruf a','Penggunaan untuk pendidikan, penelitian, atau penulisan ilmiah tunduk pada syarat penyebutan sumber secara lengkap serta tidak merugikan kepentingan wajar pencipta atau pemegang hak cipta.','pengecualian pendidikan penelitian tugas jurnal buku kutip karya copyright kutipan potongan buku skripsi penulisan ilmiah penyebutan sumber'],
      ['potret','Pasal 12 ayat (1)–(2)','Penggunaan potret untuk iklan komersial dalam cara yang diatur undang-undang membutuhkan persetujuan tertulis dari orang yang dipotret atau ahli warisnya. Jika terdapat beberapa orang, aturan persetujuan mencakup masing-masing pihak terkait.','potret foto wajah iklan komersial persetujuan publikasi']
    ]),
  lawRecord('hukum-merek','UU 20/2016','Merek dan Indikasi Geografis','Hak kekayaan intelektual','37595/uu-no-20-tahun-2016','merek brand dagang indikasi geografis pendaftaran merek dagang djki',
    'Mengatur permohonan, pemeriksaan, penggunaan, dan pelindungan merek serta indikasi geografis.'),
  lawRecord('hukum-merek-2026','Permenkum 5/2026','Pendaftaran Merek','Hak kekayaan intelektual','357117/permenkum-no-5-tahun-2026-pendaftaran-merek','daftar merek permohonan pendaftaran merek djki',
    'Peraturan pelaksanaan terkait pendaftaran merek. Periksa persyaratan yang berlaku pada layanan resmi DJKI.',[],{sourceType:'Peraturan menteri'}),
  lawRecord('hukum-kerja-2026','UU 27/2026','Pelindungan Ketenagakerjaan','Ketenagakerjaan','359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan','ketenagakerjaan pekerja buruh kerja kontrak pkwt perusahaan phk upah masa percobaan kompensasi',
    'Undang-undang ketenagakerjaan yang berlaku sejak 28 Oktober 2026. Mencabut UU 13/2003 serta ketentuan tertentu pada lampiran UU 6/2023.',[
      ['masa','Pasal 82 ayat (2)–(4)','UU 27/2026 mengatur batas awal PKWT paling lama dua tahun dan maksimal dua perpanjangan, masing-masing paling lama satu tahun. Rencana perpanjangan harus diberitahukan tertulis paling lambat tujuh hari sebelum kontrak berakhir. Periksa peralihan untuk kontrak yang telah berjalan.','pkwt kontrak kerja perpanjang perpanjangan batas durasi tahun pekerja'],
      ['percobaan','Pasal 86','PKWT tidak dapat mensyaratkan masa percobaan. Jika tetap dicantumkan, syarat percobaan batal demi hukum dan masa kerja tetap dihitung.','probation masa percobaan pkwt kontrak kerja pekerja'],
      ['kompensasi','Pasal 88','Pemberi kerja wajib memberi uang kompensasi ketika PKWT berakhir sebagaimana dirujuk oleh pasal tersebut. Kompensasi dikaitkan dengan masa kerja dan ketentuan lebih lanjut diatur dalam PP.','pkwt kontrak berakhir uang kompensasi pekerja'],
      ['revisi','Metadata tanggal berlaku dan status peraturan','Berlaku sejak 28 Oktober 2026. JDIH BPK mencatat pencabutan UU 13/2003 dan pencabutan sebagian ketentuan dalam lampiran UU 6/2023.','berlaku ketenagakerjaan baru pencabutan uu 13 cipta kerja 27 peralihan']
    ],{published:'2026-10-28',effective:'2026-10-28',gap:'Periksa kapan kontrak dibuat atau berakhir, ketentuan peralihan, dan peraturan pelaksana yang sesuai.'}),
  lawRecord('hukum-kerja-2003','UU 13/2003','Ketenagakerjaan 2003','Ketenagakerjaan','43013','ketenagakerjaan lama pkwt pekerja buruh arsip dicabut',
    'Arsip UU Ketenagakerjaan yang dicabut oleh UU 27/2026.',[],{historical:true}),
  lawRecord('hukum-cipta-kerja','UU 6/2023','Penetapan Perppu Cipta Kerja','Ketenagakerjaan','https://www.peraturan.go.id/id/uu-no-6-tahun-2023','omnibus law cipta kerja ketenagakerjaan usaha perizinan',
    'Periksa perubahan parsial akibat UU 27/2026. Ketentuan ketenagakerjaan lama tidak digunakan sebagai dasar jawaban untuk kasus baru tanpa pemeriksaan status.',[],{publisher:'Direktorat Jenderal Peraturan Perundang-undangan'}),
  lawRecord('hukum-pkwt-pp','PP 35/2021','PKWT, Alih Daya, Waktu Kerja, dan PHK','Ketenagakerjaan','161904/pp-no-35-tahun-2021','pkwt alih daya outsourcing pesangon phk waktu kerja lembur pemutusan hubungan kerja',
    'Rujukan peraturan pelaksana mengenai kerja kontrak, alih daya, waktu kerja, dan pemutusan hubungan kerja. Periksa kesesuaiannya dengan UU 27/2026 sebelum diterapkan.'),
  lawRecord('hukum-upah','PP 36/2021','Pengupahan','Ketenagakerjaan','161909/pp-no-36-tahun-2021','upah gaji umr ump umk upah minimum pengupahan pekerja',
    'Peraturan dasar pengupahan. Baca bersama perubahan PP 51/2023 dan PP 49/2025 serta keputusan upah minimum daerah.'),
  lawRecord('hukum-upah-2023','PP 51/2023','Perubahan Pertama PP Pengupahan','Ketenagakerjaan','270269/pp-no-51-tahun-2023','upah minimum umk ump gaji pengupahan perubahan',
    'Perubahan pertama PP 36/2021. Gunakan versi yang sesuai dengan tahun pengupahan dan perubahan berikutnya.'),
  lawRecord('hukum-upah-2025','PP 49/2025','Perubahan Kedua PP Pengupahan','Ketenagakerjaan','339037/pp-no-49-tahun-2025','upah minimum umk ump gaji pengupahan keputusan gubernur',
    'Perubahan kedua PP 36/2021. Besaran upah minimum tertentu juga perlu diverifikasi dari keputusan wilayah dan tahun terkait.'),
  lawRecord('hukum-phi','UU 2/2004','Penyelesaian Perselisihan Hubungan Industrial','Ketenagakerjaan','40452/uu-no-2-tahun-2004','sengketa kerja disnaker perselisihan bipartit mediasi phk hubungan industrial',
    'Mengatur jalur penyelesaian perselisihan antara pekerja dan pengusaha.',[
      ['bipartit','Pasal 3 ayat (1)–(3) dan Pasal 4 ayat (1)','Perselisihan hubungan industrial diupayakan terlebih dahulu melalui perundingan bipartit. UU mengatur batas 30 hari kerja untuk proses bipartit dan pencatatan perselisihan yang gagal pada instansi ketenagakerjaan dengan bukti upaya perundingan.','phk bipartit mediasi perselisihan perusahaan disnaker tenggat hari kerja']
    ],{gap:'Periksa perubahan atau putusan yang berpengaruh pada jenis perselisihan tertentu serta hubungan dengan UU ketenagakerjaan yang berlaku.'}),
  lawRecord('hukum-migran','UU 18/2017','Pelindungan Pekerja Migran Indonesia','Ketenagakerjaan','64508/uu-no-18-tahun-2017','pekerja migran tki pekerjaan luar negeri pelindungan penempatan',
    'Rujukan pelindungan pekerja migran pada tahap sebelum, selama, dan setelah bekerja.',[
      ['syarat','Pasal 5','Calon pekerja migran harus berusia minimal 18 tahun, memiliki kompetensi, sehat jasmani dan rohani, terdaftar dan memiliki nomor kepesertaan jaminan sosial, serta memiliki dokumen yang dipersyaratkan.','tki migran usia berapa syarat dokumen umur kompetensi pekerja','https://www.peraturan.go.id/files/uu18-2017bt.pdf#page=8']
    ]),
  lawRecord('hukum-tpks','UU 12/2022','Tindak Pidana Kekerasan Seksual','Keluarga dan pelindungan','207944/uu-no-12-tahun-2022','tpks kekerasan seksual pelecehan korban pelecehan seksual pelindungan pemulihan layanan',
    'Mengatur tindak pidana kekerasan seksual serta hak korban atas penanganan, pelindungan, dan pemulihan.',[
      ['korban','Pasal 66–70','Sejak terjadinya tindak pidana kekerasan seksual, korban berhak atas penanganan, pelindungan, dan pemulihan. Undang-undang merinci hak atas layanan hukum, layanan kesehatan, dan perlindungan sesuai kondisi yang diatur.','hak korban pelecehan seksual bantuan hukum pemulihan perlindungan keamanan']
    ]),
  lawRecord('hukum-kdrt','UU 23/2004','Penghapusan Kekerasan dalam Rumah Tangga','Keluarga dan pelindungan','40597/uu-no-23-tahun-2004','kdrt kekerasan rumah tangga pasangan suami istri perlindungan korban laporan',
    'Mengatur larangan kekerasan dalam rumah tangga, hak korban, dan pelindungan.',[
      ['hak','Pasal 10','Korban berhak antara lain atas pelindungan, layanan kesehatan sesuai kebutuhan medis, kerahasiaan, pendampingan pekerja sosial, dan bantuan hukum pada setiap tingkat pemeriksaan.','hak korban kdrt kekerasan rumah tangga pertolongan layanan']
    ]),
  lawRecord('hukum-perkawinan','UU 1/1974','Perkawinan','Keluarga dan pelindungan','47406/uu-','perkawinan menikah pencatatan cerai perceraian keluarga',
    'Undang-undang dasar tentang perkawinan. Periksa UU 16/2019 untuk Pasal 7 mengenai usia minimum perkawinan.'),
  lawRecord('hukum-usia-nikah','UU 16/2019','Perubahan UU Perkawinan','Keluarga dan pelindungan','122740/uu-no-16-tahun-2019','usia nikah usia menikah kawin perkawinan umur 19 dispensasi pengadilan',
    'Perubahan batas usia perkawinan dan ketentuan permohonan dispensasi.',[
      ['usia','Pasal 7 ayat (1)–(3) UU Perkawinan sebagaimana diubah','Usia minimum perkawinan adalah 19 tahun bagi pria dan wanita. Orang tua dapat memohon dispensasi ke pengadilan dengan alasan sangat mendesak dan bukti cukup. Pengadilan mendengar pendapat kedua calon mempelai.','umur usia menikah nikah kawin perkawinan 19 dispensasi pengadilan minimum']
    ]),
  lawRecord('hukum-anak','UU 35/2014','Perubahan UU Perlindungan Anak','Keluarga dan pelindungan','38723/uu-no-35-tahun-2020','anak perlindungan kekerasan eksploitasi anak pengasuhan',
    'Perubahan atas UU 23/2002 mengenai perlindungan anak. Periksa perubahan berikutnya untuk pasal yang relevan.'),
  lawRecord('hukum-sppa','UU 11/2012','Sistem Peradilan Pidana Anak','Pidana dan peradilan','39061/uu-no-11-tahun-2012','anak pidana diversi sppa pelaku peradilan',
    'Kerangka peradilan pidana anak, termasuk mekanisme diversi dan tata cara pemeriksaan anak.',[
      ['diversi','Pasal 7','Pada penyidikan, penuntutan, dan pemeriksaan perkara anak di pengadilan negeri, diversi wajib diupayakan untuk tindak pidana yang diancam penjara di bawah tujuh tahun dan bukan pengulangan tindak pidana.','diversi pidana anak syarat tujuh tahun pengulangan perkara anak']
    ]),
  lawRecord('hukum-saksi-korban','UU 31/2014','Perubahan UU Perlindungan Saksi dan Korban','Pidana dan peradilan','38701/uu-no-31-tahun-2014','lpsk saksi korban perlindungan restitusi kompensasi perkara pidana',
    'Arsip perubahan UU 13/2006, yang dicabut oleh UU 3/2026. Gunakan naskah baru untuk kejadian saat ini.',[],{historical:true}),
  lawRecord('hukum-saksi-korban-2026','UU 3/2026','Pelindungan Saksi dan Korban','Pidana dan peradilan','349942/uu-no-3-tahun-2026','lpsk pelindungan saksi korban perlindungan restitusi kompensasi perkara pidana',
    'Undang-undang baru tentang pelindungan saksi dan korban. Periksa naskah asli serta ketentuan peralihan.'),
  lawRecord('hukum-bantuan','UU 16/2011','Bantuan Hukum','Pidana dan peradilan','39234/uu-no-16-tahun-2011','bantuan hukum gratis advokat miskin tidak mampu posbankum obh pendampingan litigasi',
    'Dasar program bantuan hukum untuk orang atau kelompok orang miskin.',[
      ['penerima','Pasal 4–5','Bantuan hukum dalam UU ini mencakup perkara pidana, perdata, dan tata usaha negara, baik litigasi maupun nonlitigasi. Penerimanya adalah orang atau kelompok orang miskin sesuai kriteria undang-undang.','bantuan hukum gratis tidak mampu miskin obh advokat syarat penerima'],
      ['syarat','Pasal 14','Permohonan pada dasarnya memuat identitas dan uraian singkat masalah, dilengkapi dokumen perkara serta surat keterangan miskin. Jika tidak mampu menyusun permohonan tertulis, pemohon dapat mengajukannya secara lisan.','syarat dokumen permohonan bantuan hukum sktm miskin obh']
    ]),
  lawRecord('hukum-advokat','UU 18/2003','Advokat','Pidana dan peradilan','43018/uu-no-18-tahun-2003','pengacara advokat profesi pendampingan kuasa hukum',
    'Mengatur profesi advokat dan penyelenggaraan jasa hukum. Periksa catatan putusan pengujian undang-undang pada metadata sumber.'),
  lawRecord('hukum-kehakiman','UU 48/2009','Kekuasaan Kehakiman','Pidana dan peradilan','38793/uu-no-48-tahun-2009','peradilan kehakiman pengadilan hakim bantuan hukum posbakum',
    'Kerangka penyelenggaraan kekuasaan kehakiman, lingkungan peradilan, serta akses pada bantuan hukum.'),
  lawRecord('hukum-kontrak','KUH Perdata','Syarat Sah Perjanjian Menurut KUH Perdata','Perdata dan sengketa','https://jdih.mahkamahagung.go.id/index.php/tulisan-hukum-detail/dilema-perjanjian-yang-dapat-dibatalkan-dan-batal-demi-hukum-02t','perjanjian kontrak sah syarat 1320 1338 kesepakatan wanprestasi perdata',
    'Tulisan hukum JDIH Mahkamah Agung tentang syarat perjanjian serta perbedaan dapat dibatalkan dan batal demi hukum.',[
      ['syarat','Uraian Pasal 1320 KUH Perdata','Pasal 1320 mensyaratkan kesepakatan para pihak, kecakapan, pokok tertentu, dan sebab yang halal. Akibat tidak terpenuhinya syarat bergantung pada jenis syaratnya.','syarat sah perjanjian kontrak 1320 cakap sebab halal kesepakatan']
    ],{publisher:'JDIH Mahkamah Agung',sourceType:'Ulasan hukum instansi',authority:'procedure'}),
  lawRecord('hukum-arbitrase','UU 30/1999','Arbitrase dan Alternatif Penyelesaian Sengketa','Perdata dan sengketa','45348/uu-no-30-tahun-1999','arbitrase penyelesaian sengketa perdata mediasi perjanjian arbitrase dagang',
    'Mengatur arbitrase dan alternatif penyelesaian sengketa.',[
      ['dasar','Pasal 1 angka 1 dan 3, Pasal 5','Arbitrase adalah penyelesaian sengketa perdata di luar peradilan umum berdasarkan perjanjian arbitrase tertulis. Undang-undang membatasi sengketa yang dapat diarbitrasekan pada bidang perdagangan dan hak yang berada dalam kuasa para pihak sesuai hukum.','arbitrase sengketa dagang perjanjian tertulis perdata pengadilan']
    ]),
  lawRecord('hukum-pt','UU 40/2007','Perseroan Terbatas','Konsumen dan usaha','39965','perseroan terbatas pt badan hukum direksi pemegang saham rups',
    'Peraturan dasar perseroan terbatas. Baca bersama perubahan dan aturan pelaksananya.'),
  lawRecord('hukum-persaingan','UU 5/1999','Larangan Monopoli dan Persaingan Usaha Tidak Sehat','Konsumen dan usaha','45280/uu-no-5-tahun-1999','monopoli persaingan usaha kartel kppu dominasi pasar',
    'Mengatur praktik monopoli, persaingan usaha tidak sehat, dan peran KPPU.'),
  lawRecord('hukum-p2sk','UU 4/2023','Pengembangan dan Penguatan Sektor Keuangan','Konsumen dan usaha','240203/uu-no-4-tahun-2023','p2sk keuangan pinjaman bank ojk fintech pelindungan konsumen',
    'Rujukan sektor jasa keuangan yang telah mengalami perubahan. Periksa UU 4/2026 untuk materi terkait.',[],{serviceIds:['ojk','bphn']}),
  lawRecord('hukum-p2sk-2026','UU 4/2026','Perubahan UU Pengembangan dan Penguatan Sektor Keuangan','Konsumen dan usaha','350166/uu-no-4-tahun-2026','p2sk keuangan bank fintech ojk perubahan pelindungan konsumen',
    'Perubahan atas UU 4/2023 tentang pengembangan dan penguatan sektor keuangan.',[],{serviceIds:['ojk','bphn']}),
  lawRecord('hukum-kip','UU 14/2008','Keterbukaan Informasi Publik','Administrasi dan layanan publik','39047/uu-no-14-tahun-2008','kip ppid permohonan informasi publik badan publik keterbukaan komisi informasi jawaban tanggapan',
    'Mengatur hak memperoleh informasi publik, permohonan informasi, pengecualian, dan sengketa informasi.',[
      ['waktu','Pasal 22 ayat (7)–(8)','Badan publik memberikan pemberitahuan tertulis paling lambat sepuluh hari kerja sejak permintaan diterima. Waktu tersebut dapat diperpanjang paling lama tujuh hari kerja lagi dengan alasan tertulis.','ppid permohonan informasi publik jawaban tenggat durasi berapa hari kerja perpanjangan']
    ]),
  lawRecord('hukum-layanan-publik','UU 25/2009','Pelayanan Publik','Administrasi dan layanan publik','38748/uu-no-25-tahun-2009','pelayanan publik pengaduan standar layanan masyarakat maladministrasi keluhan',
    'Mengatur standar pelayanan, hak pengguna layanan, serta penanganan pengaduan penyelenggaraan layanan publik.',[
      ['hak','Pasal 18','Masyarakat berhak mengetahui standar pelayanan, mengawasi pelaksanaannya, memperoleh tanggapan atas pengaduan, dan mengadukan layanan yang menyimpang sesuai jalur dalam undang-undang.','hak warga standar pelayanan publik pengaduan tanggapan keluhan','https://www.peraturan.go.id/files/uu25-2009bt.pdf#page=16']
    ],{serviceIds:['ombudsman','bphn']}),
  lawRecord('hukum-ombudsman','UU 37/2008','Ombudsman Republik Indonesia','Administrasi dan layanan publik','39708/uu-no-37-tahun-2008','ombudsman maladministrasi keluhan layanan publik pengaduan laporan',
    'Dasar pengawasan pelayanan publik dan penanganan laporan maladministrasi.',[
      ['lapor','Pasal 24 ayat (1)','Salah satu syarat laporan adalah sudah menyampaikan laporan terlebih dahulu kepada terlapor atau atasannya tanpa penyelesaian yang semestinya. Pasal ini juga mengatur informasi yang harus dimuat dalam laporan.','lapor ombudsman syarat pengaduan maladministrasi pelayanan publik lapor instansi']
    ],{serviceIds:['ombudsman','bphn']}),
  lawRecord('hukum-ap','UU 30/2014','Administrasi Pemerintahan','Administrasi dan layanan publik','38695/uu-no-30-tahun-2014','administrasi pemerintahan keputusan pejabat keberatan banding administrasi diskresi tata usaha negara',
    'Mengatur keputusan dan tindakan pemerintahan, kewenangan, diskresi, serta upaya administratif. Periksa perubahan pada pasal yang digunakan.',[
      ['upaya','Pasal 75–76','Warga yang dirugikan keputusan atau tindakan pemerintahan dapat menempuh upaya administratif. UU membedakan keberatan kepada pejabat yang menetapkan keputusan serta banding kepada atasan pejabat sesuai tahap dan syarat yang berlaku.','upaya administratif keberatan banding keputusan pejabat tata usaha negara','https://www.peraturan.go.id/files/uu30-2014bt.pdf#page=37']
    ]),
  lawRecord('hukum-adminduk','UU 23/2006','Administrasi Kependudukan','Administrasi dan layanan publik','40202/uu-no-23-tahun-2006','adminduk dukcapil ktp kk akta penduduk catatan sipil',
    'Peraturan dasar administrasi kependudukan. Baca bersama perubahan UU 24/2013.'),
  lawRecord('hukum-adminduk-2013','UU 24/2013','Perubahan UU Administrasi Kependudukan','Administrasi dan layanan publik','38985/uu-no-24-tahun-','ktp kk akta dukcapil dokumen kependudukan biaya gratis adminduk',
    'Perubahan mengenai dokumen dan layanan administrasi kependudukan.',[
      ['biaya','Pasal 79A UU Administrasi Kependudukan sebagaimana disisipkan','Pengurusan dan penerbitan dokumen kependudukan tidak dipungut biaya. Periksa jenis layanan dan persyaratan dokumennya pada kanal Dukcapil setempat.','gratis ktp kk akta biaya pungutan dokumen kependudukan dukcapil']
    ],{amends:['UU 23/2006']}),
  lawRecord('hukum-lalin','UU 22/2009','Lalu Lintas dan Angkutan Jalan','Lalu lintas dan lingkungan','38654/uu-no-22-tahun-2009','lalu lintas lalin helm sni tilang sim stnk kendaraan sepeda motor penumpang',
    'Ketentuan kendaraan, pengemudi, keselamatan, dan penegakan lalu lintas.',[
      ['helm','Pasal 106 ayat (8) dan Pasal 291','Pengemudi dan penumpang sepeda motor wajib memakai helm sesuai Standar Nasional Indonesia. Pasal 291 memuat sanksi terkait pengemudi dan penumpang yang tidak memakai helm sesuai ketentuan.','helm sni sepeda motor bonceng penumpang pengendara tilang wajib']
    ]),
  lawRecord('hukum-lingkungan','UU 32/2009','Perlindungan dan Pengelolaan Lingkungan Hidup','Lalu lintas dan lingkungan','38771/uu-no-32-tahun-2009','lingkungan hidup pencemaran polusi limbah amdal perizinan lingkungan',
    'Peraturan dasar perlindungan dan pengelolaan lingkungan. Periksa perubahan dan aturan pelaksana terkini.',[
      ['hak','Pasal 65','Setiap orang berhak atas lingkungan hidup yang baik dan sehat serta akses atas informasi, partisipasi, dan keadilan lingkungan. Pasal ini juga memberi hak untuk mengadu dugaan pencemaran atau perusakan lingkungan.','hak lingkungan sehat pencemaran pengaduan laporan polusi warga','https://peraturan.bpk.go.id/Download/28100/UU%20Nomor%2032%20Tahun%202009.pdf#page=44']
    ]),
  lawRecord('hukum-sampah','UU 18/2008','Pengelolaan Sampah','Lalu lintas dan lingkungan','39067/uu-no-18-tahun-2008','sampah pengelolaan sampah rumah tangga pembakaran sampah lingkungan',
    'Mengatur pengurangan dan penanganan sampah. Penerapan setempat juga dapat diatur oleh peraturan daerah.',[
      ['rumah-tangga','Pasal 12','Dalam mengelola sampah rumah tangga dan sejenisnya, setiap orang wajib mengurangi dan menangani sampah dengan cara berwawasan lingkungan. Tata cara pelaksanaan diatur lebih lanjut di daerah.','sampah rumah tangga kewajiban pengurangan pengelolaan limbah']
    ]),
  lawRecord('hukum-kesehatan','UU 17/2023','Kesehatan','Kesehatan dan jaminan sosial','258028/uu-no-17-tahun-2023','kesehatan pasien rumah sakit persetujuan tindakan medis rekam medis layanan',
    'Kerangka regulasi kesehatan nasional. Baca bersama PP 28/2024 dan ketentuan spesifik layanan terkait.',[
      ['pasien','Pasal 276','Pasien berhak mendapat informasi kesehatan, penjelasan yang memadai, layanan sesuai kebutuhan medis, serta akses informasi dalam rekam medis. Hak menolak atau menyetujui tindakan tunduk pada pengecualian yang ditentukan pasal.','hak pasien rumah sakit rekam medis menolak informasi penjelasan persetujuan','https://peraturan.go.id/files/uu-no-17-tahun-2023.pdf#page=118']
    ]),
  lawRecord('hukum-kesehatan-pp','PP 28/2024','Peraturan Pelaksanaan UU Kesehatan','Kesehatan dan jaminan sosial','294077/pp-no-28-tahun-2024','kesehatan pelaksanaan pasien rumah sakit tenaga kesehatan layanan kawasan tanpa rokok ktr merokok rokok tembakau',
    'Peraturan pelaksanaan UU 17/2023, termasuk kawasan tanpa rokok dan ketentuan untuk tempat proses belajar mengajar.',[
      ['ktr','Pasal 443 ayat (1)–(4)','Pemerintah daerah wajib menetapkan dan mengimplementasikan kawasan tanpa rokok melalui peraturan daerah. Tempat proses belajar mengajar termasuk kategorinya. Kewajiban menyediakan tempat khusus merokok untuk sebagian kawasan tidak mencakup tempat proses belajar mengajar.','kawasan tanpa rokok ktr tempat proses belajar mengajar universitas sekolah kampus rokok tempat khusus merokok','https://peraturan.bpk.go.id/Download/353434/PP%20Nomor%2028%20Tahun%202024.pdf#page=188']
    ]),
  lawRecord('hukum-bpjs','UU 24/2011','Badan Penyelenggara Jaminan Sosial','Kesehatan dan jaminan sosial','39268/uu-','bpjs jaminan sosial iuran jkn kepesertaan',
    'Mengatur BPJS sebagai penyelenggara program jaminan sosial. Periksa aturan program untuk manfaat dan kepesertaan tertentu.',[
      ['daftar','Pasal 15','Pemberi kerja secara bertahap wajib mendaftarkan dirinya dan pekerjanya kepada BPJS sesuai program yang diikuti, serta memberikan data secara lengkap dan benar.','bpjs daftar pendaftaran wajib pemberi kerja perusahaan pekerja peserta','https://peraturan.bpk.go.id/Download/28701/UU%2024%20Tahun%202011.pdf#page=11']
    ]),
  lawRecord('hukum-ham','UU 39/1999','Hak Asasi Manusia','Administrasi dan layanan publik','%2045361/uu-no-39-tahun-1999','ham hak asasi manusia komnas ham diskriminasi',
    'Kerangka pengaturan hak asasi manusia dan Komnas HAM.'),
  lawRecord('hukum-pembentukan','UU 12/2011','Pembentukan Peraturan Perundang-undangan','Administrasi dan layanan publik','39188/uu-no-12-tahun-2011','hierarki peraturan kedudukan uu pp perda perpres pembentukan peraturan',
    'Rujukan jenis, hierarki, dan pembentukan peraturan. Baca bersama perubahan, termasuk UU 13/2022.',[
      ['hierarki','Pasal 7 ayat (1)–(2) dan Pasal 8','Pasal 7 memuat hierarki dari UUD 1945 sampai Perda kabupaten/kota dan menempatkan kekuatan hukum sesuai hierarki. Pasal 8 mengakui jenis lain sepanjang diperintahkan oleh peraturan yang lebih tinggi atau dibentuk berdasarkan kewenangan.','hierarki tata urutan peraturan uu pp perda perpres kedudukan peraturan menteri']
    ]),
  lawRecord('hukum-pembentukan-2022','UU 13/2022','Perubahan Kedua UU Pembentukan Peraturan Perundang-undangan','Administrasi dan layanan publik','212810/uu-no-13-tahun-2022','pembentukan peraturan omnibus partisipasi masyarakat undang undang',
    'Perubahan kedua ketentuan pembentukan peraturan perundang-undangan.'),
  lawRecord('hukum-dikti','UU 12/2012','Pendidikan Tinggi','Pendidikan dan perguruan tinggi','https://www.peraturan.go.id/id/uu-no-12-tahun-2012','pendidikan tinggi dikti mahasiswa hak mahasiswa organisasi kemahasiswaan ormawa kebebasan akademik biaya kuliah beasiswa tridharma',
    'Undang-undang dasar penyelenggaraan pendidikan tinggi, tridharma, hak serta organisasi mahasiswa, dan bantuan biaya pendidikan.',[
      ['hak-organisasi','Pasal 13–14 dan Pasal 77','Mahasiswa merupakan bagian sivitas akademika yang memiliki kebebasan akademik serta hak membentuk organisasi kemahasiswaan sebagai wahana pengembangan penalaran, minat, bakat, dan kesejahteraan sesuai statuta perguruan tinggi.','hak mahasiswa membentuk mendirikan organisasi kemahasiswaan ormawa ukm kebebasan akademik sivitas'],
      ['beasiswa-bantuan','Pasal 76','Pemerintah dan perguruan tinggi berkewajiban memberi pemenuhan hak mahasiswa kurang mampu secara ekonomi yang berprestasi akademik melalui beasiswa, bantuan biaya pendidikan, atau skema lain sesuai ketentuan.','beasiswa kurang mampu bantuan biaya kuliah tidak mampu ukt gratis']
    ],{publisher:'Pemerintah RI · Peraturan.go.id'}),
  lawRecord('hukum-mutu-dikti','Permendiktisaintek 39/2025','Penjaminan Mutu Pendidikan Tinggi dan bentuk tugas akhir','Pendidikan dan perguruan tinggi','https://peraturan.go.id/files/permendiktisaintek-no-39-tahun-2025.pdf#page=12','penjaminan mutu standar nasional dikti tugas akhir skripsi prototipe proyek sarjana',
    'Peraturan ini menggantikan Permendikbudristek 53/2023 dan perlu dibaca bersama perubahan Permendiktisaintek 10/2026.',[
      ['tugas-akhir-alternatif','Pasal 18 ayat (9) huruf a dan b','Program sarjana dan sarjana terapan dapat memastikan kompetensi lulusan melalui tugas akhir seperti skripsi, prototipe, atau proyek, atau melalui kurikulum berbasis proyek atau cara lain yang menunjukkan ketercapaian kompetensi. Pelaksanaannya mengikuti kurikulum program studi.','skripsi tidak wajib alternatif prototipe proyek tugas akhir nasional sarjana standar dikti']
    ],{publisher:'Kemdiktisaintek · Peraturan.go.id',sourceType:'Peraturan menteri'}),
  lawRecord('hukum-mutu-dikti-2023-arsip','Permendikbudristek 53/2023','Arsip: Penjaminan Mutu Pendidikan Tinggi 2023','Pendidikan dan perguruan tinggi','https://www.peraturan.go.id/id/permendikbudristek-no-53-tahun-2023','arsip dicabut penjaminan mutu pendidikan tinggi',
    'Peraturan ini telah dicabut oleh Permendiktisaintek 39/2025. Bukan rujukan aktif untuk situasi saat ini.',[],{publisher:'Peraturan.go.id',sourceType:'Arsip peraturan menteri',historical:true}),
  lawRecord('hukum-ppkpt','Permendikbudristek 55/2024','Pencegahan dan Penanganan Kekerasan di Lingkungan Perguruan Tinggi (PPKPT)','Keluarga dan pelindungan','https://www.peraturan.go.id/id/permendikbudristek-no-55-tahun-2024','ppkpt ppks kekerasan kampus perundungan bullying kekerasan seksual fisik psikis diskriminasi intoleransi satgas korban sanksi',
    'Mengatur pencegahan dan penanganan kekerasan fisik, psikis, perundungan, kekerasan seksual, diskriminasi, dan intoleransi di kampus, mencabut Permendikbudristek 30/2021.',[
      ['hak-pelapor','Ketentuan Pelindungan Korban dan Pelapor','Korban, saksi, dan pelapor berhak atas kerahasiaan identitas, jaminan keberlanjutan studi atau pekerjaan, perlindungan dari ancaman fisik/nonfisik, layanan pendampingan pemulihan, serta bebas dari tuntutan hukum atas laporan beriktikad baik.','korban pelapor saksi bullying pelecehan kerahasiaan lanjut studi pemulihan perlindungan'],
      ['jenis-sanksi','Klasifikasi Sanksi Administratif Pelaku','Pelaku yang terbukti dikenai sanksi administratif ringan (teguran atau maaf tertulis), sedang (pemberhentian jabatan, pencabutan beasiswa, penundaan hak/skorsing), hingga berat berupa pemberhentian tetap dari perguruan tinggi.','sanksi skorsing do dikeluarkan pecat pelaku kekerasan bullying pelecehan kampus']
    ],{publisher:'Kemendikbudristek · Peraturan.go.id',sourceType:'Peraturan menteri',published:'2024-10-14',effective:'2024-10-14'}),
  lawRecord('hukum-integritas-akademik','Permendikbudristek 39/2021','Integritas Akademik dalam Menghasilkan Karya Ilmiah','Pendidikan dan perguruan tinggi','https://www.peraturan.go.id/id/permendikbudristek-no-39-tahun-2021','integritas akademik karya ilmiah plagiarisme plagiat fabrikasi falsifikasi kepengarangan konflik kepentingan sanksi pencabutan ijazah gelar',
    'Mengatur nilai kejujuran ilmiah serta pencegahan dan sanksi pelanggaran integritas akademik seperti plagiarisme, fabrikasi, dan falsifikasi.',[
      ['pelanggaran-karya','Larangan Fabrikasi, Falsifikasi, Plagiarisme, dan Sanksi','Pelanggaran integritas meliputi fabrikasi data, falsifikasi, plagiarisme, kepengarangan tidak sah, serta konflik kepentingan; pembuktian pelanggaran dapat dikenai sanksi administratif hingga pembatalan kelulusan atau pencabutan gelar/ijazah.','plagiat plagiarisme fabrikasi data palsu kepengarangan karya ilmiah sanksi cabut gelar']
    ],{publisher:'Kemendikbudristek · Peraturan.go.id',sourceType:'Peraturan menteri'}),
  lawRecord('hukum-pemagangan','Permenaker 6/2020','Penyelenggaraan Pemagangan di Dalam Negeri','Ketenagakerjaan','https://www.peraturan.go.id/id/permenaker-no-6-tahun-2020','pemagangan magang dalam negeri uang saku sertifikat pembimbing perjanjian pemagangan jaminan sosial keselamatan kerja',
    'Mengatur program, kuota, perjanjian tertulis, pembimbing, hak uang saku, perlindungan jaminan sosial, serta sertifikat peserta pemagangan dalam negeri.',[
      ['hak-peserta','Ketentuan Perjanjian dan Hak Peserta Pemagangan','Penyelenggaraan pemagangan wajib didukung program dan perjanjian pemagangan tertulis serta instruktur; peserta berhak memperoleh fasilitas K3, jaminan sosial, uang saku sesuai perjanjian/ketentuan, dan sertifikat setelah tuntas.','magang pemagangan uang saku gaji perjanjian sertifikat bpjs k3 peserta']
    ],{publisher:'Kemnaker RI · Peraturan.go.id',sourceType:'Peraturan menteri'}),
  lawRecord('hukum-sewa-hunian','KUH Perdata · Pasal 1548 dan 1576','Sewa kamar kos dan peralihan kepemilikan rumah','Perdata dan sengketa','https://jdih.mahkamahagung.go.id/legal-product/kitab-undang-undang-hukum-perdata/download/dokumen#page=273','sewa menyewa kos kost kontrakan indekos kamar pemilik kos jual beli usir pindah tangan uang sewa 1548 1576',
    'Rujukan penghunian rumah/kamar sewa berdasarkan hubungan sewa-menyewa tertulis atau lisan, kewajiban kedua pihak, serta perlindungan penyewa saat bangunan dijual.',[
      ['jual-sewa','KUH Perdata Pasal 1548 dan 1576','Sewa menyewa memberi kenikmatan atas suatu barang untuk jangka waktu tertentu dengan pembayaran harga yang disanggupi. Penjualan barang sewaan tidak dengan sendirinya memutus perjanjian sewa yang sedang berjalan, kecuali telah diperjanjikan sebagaimana diatur dalam Pasal 1576.','kos kost kontrakan dijual pemilik baru diusir sewa kamar putus tengah jalan']
    ],{publisher:'JDIH Mahkamah Agung RI',sourceType:'Naskah KUH Perdata',serviceIds:['bphn']}),
  lawRecord('hukum-sewa-1994-arsip','PP 44/1994','Arsip: Penghunian Rumah oleh Bukan Pemilik','Perdata dan sengketa','https://peraturan.go.id/id/pp-no-44-tahun-1994','arsip sewa penghunian 1994 dicabut',
    'PP 44/1994 telah dicabut oleh PP 14/2016 dan tidak digunakan sebagai dasar aturan sewa saat ini.',[],{publisher:'Peraturan.go.id',historical:true}),
  lawRecord('hukum-paten-2024','UU 65/2024 (jo. UU 13/2016)','Perubahan Ketiga UU Paten dan Pelindungan Invensi Teknologi','Hak kekayaan intelektual','306515/uu-no-65-tahun-2024','paten paten sederhana invensi teknologi tugas akhir prototipe inovasi hki djki software karya penemuan',
    'Mengatur pelindungan paten dan paten sederhana atas invensi teknologi serta perubahan ketiga terhadap UU 13/2016.',[
      ['lingkup-paten','Undang-Undang Paten & Perubahan UU 65/2024','Invensi di bidang teknologi berupa produk atau proses baru yang memiliki langkah inventif serta dapat diterapkan dalam industri dapat diajukan perlindungannya sebagai paten (atau paten sederhana) kepada DJKI.','daftar paten invensi teknologi prototipe inovasi djki paten sederhana']
    ],{published:'2024-10-28',effective:'2024-10-28',amends:['UU 13/2016']}),
  lawRecord('hukum-desain-industri','UU 31/2000','Desain Industri','Hak kekayaan intelektual','https://www.peraturan.go.id/id/uu-no-31-tahun-2000','desain industri hak desain produk kriya bentuk tampilan hki djki karya seni produk kreatif',
    'Melindungi kreasi berbentuk konfigurasi, garis, atau warna produk yang memberikan kesan estetis dan dapat dipakai untuk menghasilkan suatu barang.',[
      ['hak-desain','Hak Eksklusif Desain Industri','Hak desain industri diberikan kepada pendesain atas kreasi desain baru yang tidak sama dengan pengungkapan sebelumnya selama jangka waktu perlindungan resmi sejak tanggal penerimaan permohonan.','desain industri produk kreatif kemasan hki djki baru']
    ],{publisher:'Pemerintah RI · Peraturan.go.id'})
];

export const legalServices = [
  {id:'bphn',name:'Bantuan hukum BPHN',short:'Pemberi Bantuan Hukum terakreditasi',icon:'people',scope:lawScope,domain:'law',
    description:'Cari organisasi bantuan hukum terakreditasi di daerahmu dan periksa persyaratan bantuan hukum.',
    url:'https://bphn.go.id/services/bantuan-hukum/obh',checked:lawChecked,topics:'bantuan hukum gratis pidana korban perdata advokat pekerja ketenagakerjaan keluarga kontrak kos sewa'},
  {id:'ombudsman',name:'Ombudsman Republik Indonesia',short:'Ombudsman Republik Indonesia',icon:'building',scope:lawScope,domain:'law',
    description:'Lihat syarat pelaporan dugaan maladministrasi layanan publik.',
    url:'https://ombudsman.go.id/pengaduan',checked:lawChecked,topics:'ombudsman pelayanan publik maladministrasi pengaduan'},
  {id:'konsumen',name:'Layanan konsumen Kementerian Perdagangan',short:'Layanan Konsumen Kemendag',icon:'headphones',scope:lawScope,domain:'law',
    description:'Temukan kanal resmi untuk menghubungi layanan perlindungan konsumen.',
    url:'https://simpktn.kemendag.go.id/kontak',checked:lawChecked,topics:'belanja konsumen refund penipuan barang rusak pengaduan bpsk marketplace'},
  {id:'ojk',name:'Portal Perlindungan Konsumen OJK',short:'Kontak OJK',icon:'shield',scope:lawScope,domain:'law',
    description:'Kanal pengaduan konsumen sektor jasa keuangan.',
    url:'https://kontak157.ojk.go.id/',checked:lawChecked,topics:'ojk pinjaman pinjol bank jasa keuangan pengaduan pembiayaan'}
];

const campusWords = /\b(?:kampus|telkom|akademik|iGracias|sks|krs|prs|sirama|tsc|ipk|dosen|semester|beasiswa|perkuliahan|wisuda|lab|laboratorium|praktikum|aslab|asprak|ukm|ormawa|tak|eprt|lac|asrama|dorm|dormitory|telkomedika|klinik|ppkpt|ppks|plagiat|plagiarisme|yudisium|skripsi|tugas akhir|mbkm|wrap|rpl|fast track|btp|cdc|celoe|lms|openlib|open library|bebas pustaka|evaluasi studi|drop out|cumlaude|up3|sdp2|cicilan|ukt|tuc)\b/i;
const legalWords = /\b(?:uu|kuhp|kuhap|ite|pidana|perdata|perceraian|wasiat|warisan|pkwt|phk|ump|umk|refund|retur|kdrt|tpks|bpsk|ombudsman|ppid|polisi|advokat|wanprestasi|perseroan|arbitrase|merek|pencurian|penipuan|ditangkap|tersangka|perjanjian|hukum|ketenagakerjaan|kepolisian|pengadilan|perkawinan|hak cipta|data pribadi|konsumen|ganti rugi|kontrak kerja|pelayanan publik|jasa keuangan|belanja online|marketplace|lokapasar|kartu keluarga|helm sni|akta kelahiran|pasien|bpjs|limbah|amdal|kppu|hak asasi|kos|kost|sewa rumah|sewa kamar|indekos|paten|desain industri|pemagangan|pendidikan tinggi|integritas akademik|sistem elektronik|penyelenggara sistem|menggandakan|izin karya|fabrikasi|falsifikasi|membentuk organisasi|identitas pelapor|potongan buku)\b/i;

export function privacyIssue(question) {
  const q = String(question ?? '').normalize('NFKC').toLowerCase();
  return /\b(?:privasi|data pribadi|hak koreksi data|pengendali data|pelindungan data|perlindungan data)\b/.test(q) ||
    (/\b(?:memajang|dipajang|membagikan|dibagikan|menyebar|disebar|disebarkan|minta|diminta|disimpan|mengoreksi|koreksi|menghapus|dihapus|diunggah|unggah|diturunkan|dicantumkan)\b/.test(q) &&
      /\b(?:nama|nomor rekening|daftar penerima|nomor mahasiswa|ktp|nomor whatsapp|kontak hp|kontak pribadi|cctv|foto|video promosi|tunggakan ukt)\b/.test(q));
}

export function claimDomain(value, question = '') {
  if (value === 'law' || value === 'campus') return value;
  const campus = campusWords.test(question);
  const law = privacyIssue(question) || legalWords.test(question) || /\b(?:pp|perpres|permendiktisaintek|permendikbudristek|permendag|permenaker|permenkum)\s+(?:no(?:mor)?\.?\s*)?\d/i.test(question);
  return campus === law ? 'auto' : law ? 'law' : 'campus';
}

export function sourcesForDomain(items, domain) {
  return domain === 'auto' ? items : items.filter(item=>(item.domain || 'campus') === domain);
}
