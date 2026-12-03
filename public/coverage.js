const checked = '2026-12-03';
const campus = 'Universitas Telkom';
const national = 'Indonesia';
const desk = 'IT Service Desk Telkom University';
const bpa = 'Bagian Pengembangan Akademik Telkom University';
const kemendag = 'Direktorat Jenderal Perlindungan Konsumen dan Tertib Niaga, Kementerian Perdagangan';

function pathway(record) {
  const {evidence, ...metadata} = record;
  return {
    category:'Panduan', sourceType:'Panduan resmi', authority:'procedure',
    scope:campus, period:'', published:'', effective:'', checked,
    version:'Laman resmi', rights:'Ringkasan dengan atribusi', icon:'file', indexed:true,
    description:record.summary, ...metadata,
    evidence:evidence.map(([key,location,text,tags])=>({
      id:record.id+'-'+key, location, text, tags, kind:'Ringkasan sumber'
    }))
  };
}

export const practicalSources = [
  pathway({
    id:'ksm-belum-berlaku', title:'KSM belum berlaku setelah registrasi atau pembayaran',
    publisher:desk, topic:'Akademik', image:'calendar',
    url:'https://servicedesk.telkomuniversity.ac.id/faq/informasi-terkait-pengguna-dan-kendala-registrasi-mahasiswa-telkom-university/',
    summary:'Panduan membedakan KSM yang perlu dicetak ulang dengan kendala karena pembayaran BPP belum lunas hingga akhir PRS.',
    gap:'Panduan tidak menunjukkan status individu atau jadwal terbaru. Cek SIRAMA dan kalender semester sebelum menghubungi unit akademik.',
    serviceIds:['dosen-wali','laa','baa'],
    tags:'ksm belum tidak berlaku aktif pembayaran lunas registrasi sirama prs cetak ulang kaprodi dosen wali status',
    evidence:[
      ['cetak','Prosedur Registrasi pada Masa Perubahan Rencana Studi, poin 1','Bila registrasi mata kuliah sudah dilakukan saat PRS, BPP lunas, tetapi KSM belum berlaku, panduan menyebut Dosen Wali atau Kaprodi dapat membantu mencetak ulang KSM.','ksm belum berlaku padahal bpp sudah lunas cetak ulang registrasi prs']
    ]
  }),
  pathway({
    id:'penundaan-bpp-panduan', title:'Penundaan pembayaran BPP dan kendala tagihan',
    publisher:desk, topic:'Kemahasiswaan', image:'office',
    url:'https://servicedesk.telkomuniversity.ac.id/faq/panduan-pembayaran-bpp-telkom-university/',
    summary:'Panduan memisahkan prosedur pembayaran biasa dari permohonan penundaan BPP.',
    gap:'Penundaan tidak otomatis disetujui. Periode dan persyaratan mengikuti pengumuman semester, dan kanal bantuan dapat berbeda menurut kampus.',
    serviceIds:['finance','baa'],
    tags:'menunda ditunda penundaan pembayaran bpp dispensasi bayar tagihan biaya kuliah kesulitan dana',
    evidence:[
      ['periode','Pengajuan Penundaan Pembayaran','Mahasiswa dapat mengajukan penundaan BPP pada periode yang ditetapkan universitas. Lihat persyaratan, jadwal, dan langkah pengajuan di kalender akademik atau pengumuman resmi semester berjalan.','cara syarat penundaan pembayaran bpp tenggat periode']
    ]
  }),
  pathway({
    id:'ujian-susulan-bpa', title:'Pengajuan ujian susulan UTS atau UAS',
    publisher:bpa, topic:'Akademik', image:'calendar',
    url:'https://bpa.telkomuniversity.ac.id/faq-pedoman-akademik-tel-u/',
    summary:'FAQ akademik menjelaskan jalur pengajuan ujian susulan melalui program studi apabila mahasiswa melewatkan ujian dengan alasan yang sah.',
    gap:'Persetujuan dan prosedur bergantung pada program studi dan dosen mata kuliah. Jangan memasukkan surat dokter atau detail pribadi ke Telusur Claim.',
    serviceIds:['laa','dosen-wali'],
    tags:'ujian susulan uts uas sakit tidak hadir absen surat dokter musibah bukti pengajuan prodi',
    evidence:[
      ['pengajuan','FAQ Ujian dan penilaian, bagian ujian susulan','Untuk alasan yang sah, mahasiswa dapat mengajukan ujian susulan melalui prodi dengan bukti pendukung. FAQ menyebut contoh surat dokter atau bukti musibah keluarga yang relevan.','cara mengajukan ujian susulan uts uas sakit surat dokter bukti prodi']
    ]
  }),
  pathway({
    id:'kip-kuliah-faq-pendaftar', title:'KIP Kuliah: pendaftar baru dan pertanyaan mahasiswa aktif',
    publisher:'Kementerian Pendidikan Tinggi, Sains, dan Teknologi', scope:national,
    topic:'Kemahasiswaan', image:'campus',
    url:'https://kip-kuliah.kemdiktisaintek.go.id/panduan',
    summary:'FAQ program membedakan pendaftaran baru KIP Kuliah dari pertanyaan mahasiswa yang sudah aktif kuliah atau sudah menjadi penerima.',
    gap:'FAQ ini bukan daftar beasiswa Telkom University dan tidak menentukan kelayakan kasusmu. Tanyakan skema bantuan lain untuk mahasiswa aktif kepada Direktorat Kemahasiswaan.',
    serviceIds:['ditmawa'],
    tags:'kip kuliah mahasiswa aktif sudah kuliah beasiswa daftar baru persyaratan bantuan biaya semester',
    evidence:[
      ['pendaftar','FAQ: Apakah Mahasiswa Aktif Boleh Mendaftar?','FAQ kementerian menjelaskan bahwa pendaftaran KIP Kuliah diperuntukkan bagi calon mahasiswa dari tahun kelulusan yang memenuhi ketentuan, bukan pendaftaran baru untuk mahasiswa yang sudah aktif.','kip kuliah mahasiswa aktif sudah kuliah daftar baru calon mahasiswa']
    ]
  }),
  pathway({
    id:'mbkm-ekivalensi-bpa', title:'Persetujuan magang MBKM dan konversi mata kuliah',
    publisher:bpa, topic:'Karier', image:'campus',
    url:'https://bpa.telkomuniversity.ac.id/mekanisme-pelaksanaan/',
    summary:'Bagian Pengembangan Akademik menjelaskan persetujuan dan proses pengakuan SKS kegiatan MBKM, termasuk program eksternal.',
    gap:'Daftar mata kuliah dan SKS yang dapat diakui bersifat spesifik untuk prodi dan program; cek sebelum menyetujui jadwal magang.',
    serviceIds:['bpa','dosen-wali','laa'],
    tags:'magang eksternal mbkm boleh dikonversi konversi sks mata kuliah rekognisi ekivalensi dosen wali kaprodi',
    evidence:[
      ['setuju','Alur mahasiswa dalam mengikuti program MBKM','Mahasiswa berkonsultasi dulu dengan Dosen Wali dan memerlukan persetujuan Kaprodi agar prodi bisa menyiapkan ekivalensi atau rekognisi.','persetujuan magang mbkm eksternal awal dosen wali kaprodi'],
      ['konversi','Mekanisme pelaksanaan, poin 11','Prodi mengurus konversi. Bentuk yang dicantumkan termasuk pengakuan ke mata kuliah atau pencatatan ke SKPI.','konversi magang mbkm sks ekivalensi mata kuliah skpi']
    ]
  }),
  pathway({
    id:'wrap-internship-bpa', title:'WRAP Internship: jenis program, durasi, dan batas konversi',
    publisher:bpa, topic:'Karier', image:'campus',
    url:'https://bpa.telkomuniversity.ac.id/wrap-internship/',
    summary:'Halaman WRAP Internship menjelaskan Magang Berdampak, bobot program, skema pembimbing, dan tautan pendaftaran magang internal.',
    gap:'Batas konversi bukan jaminan untuk setiap penempatan. Periksa kalender akademik, persetujuan prodi, dan skema yang diikuti.',
    serviceIds:['bpa','dosen-wali','cdc'],
    tags:'wrap internship magang berdampak internal durasi berapa bulan jumlah sks 20 konversi pembimbing',
    evidence:[
      ['durasi','Ringkasan Program dan Struktur & Bobot','BPA mencantumkan durasi WRAP Internship 4–6 bulan dengan kemungkinan konversi hingga 20 SKS, mengikuti kalender akademik dan kebijakan prodi.','magang berdampak wrap berapa lama bulan durasi 20 sks konversi']
    ]
  }),
  pathway({
    id:'privasi-hak-akun-web-telu', title:'Cara meminta salinan atau penghapusan data di situs Telkom University',
    publisher:campus, topic:'Privasi & hukum', image:'office',
    url:'https://telkomuniversity.ac.id/kebijakan-privasi/',
    summary:'Kebijakan privasi situs pusat menjelaskan permintaan salinan atau penghapusan data untuk pemilik akun dan pemberi komentar.',
    gap:'Cakupannya situs telkomuniversity.ac.id, bukan otomatis iGracias, sistem fakultas, atau publikasi foto acara. Tanyakan siapa pengelola data untuk layanan yang dimaksud.',
    serviceIds:['puti','desk'],
    tags:'hak export ekspor salinan hapus penghapusan data pribadi akun komentar situs website telkom university',
    evidence:[
      ['hak','Hak apa yang Anda miliki atas data Anda','Pemilik akun atau pemberi komentar dapat meminta ekspor atau penghapusan data personal. Situs mengecualikan data yang wajib dipertahankan untuk keperluan administrasi, hukum, atau keamanan.','meminta salinan data pribadi hapus komentar ekspor data akun website telkom']
    ]
  }),
  pathway({
    id:'pengaduan-marketplace-simpktn', title:'Pengaduan konsumen marketplace melalui SIMPKTN',
    publisher:kemendag, scope:national, domain:'law', topic:'Privasi & hukum',
    url:'https://simpktn.kemendag.go.id/faq',
    summary:'FAQ SIMPKTN menunjukkan kanal pengaduan konsumen dan perlunya melampirkan bukti.',
    gap:'Kanal pengaduan tidak menjamin hasil, pengembalian dana, atau waktu penyelesaian kasus tertentu. Gunakan situs resmi; jangan unggah bukti pribadi ke Telusur Claim.',
    serviceIds:['konsumen'],
    tags:'cara lapor aduan pengaduan konsumen kemendag simpktn siswaspk marketplace lokapasar bukti toko platform komplain',
    evidence:[
      ['kanal','FAQ: Bagaimana cara menyampaikan pengaduan konsumen?','FAQ mengarahkan pengaduan ke SISWASPK atau menu Layanan Konsumen SIMPKTN. Pengguna diminta melengkapi data pengaduan dan melampirkan bukti.','cara lapor pengaduan konsumen marketplace simpktn siswaspk bukti komplain kemendag']
    ]
  }),
  pathway({
    id:'permendag-bpsk-2020', title:'Badan Penyelesaian Sengketa Konsumen (BPSK)',
    category:'Peraturan', sourceType:'Naskah peraturan', authority:'regulation', icon:'book',
    version:'Permendag 72/2020', published:'2020-09-17', effective:'2020-09-17', publisher:'Kementerian Perdagangan', scope:national, domain:'law', topic:'Privasi & hukum',
    url:'https://peraturan.bpk.go.id/Details/160335/permendag-no-72-tahun-2020',
    summary:'Peraturan ini mengatur BPSK, badan yang menangani dan menyelesaikan sengketa konsumen.',
    gap:'Ketersediaan BPSK dan kecocokan jalur untuk jenis sengketa tertentu perlu dikonfirmasi. Dokumen tidak menjanjikan ganti rugi untuk transaksi tertentu.',
    serviceIds:['konsumen'],
    tags:'bpsk sengketa konsumen penyelesaian luar pengadilan mediasi arbitrase konsiliasi permendag 72 2020',
    evidence:[
      ['tugas','Bab Tugas dan Wewenang BPSK, hlm. 8 naskah','BPSK menangani dan menyelesaikan sengketa konsumen melalui mediasi, arbitrase, atau konsiliasi.','bpsk mediasi arbitrase konsiliasi sengketa konsumen luar pengadilan']
    ]
  }),
  pathway({
    id:'aturan-akomodasi-disabilitas-2023', title:'Akomodasi yang Layak bagi mahasiswa penyandang disabilitas',
    category:'Peraturan', sourceType:'Naskah peraturan', authority:'regulation', icon:'book',
    version:'Permendikbudristek 48/2023', published:'2023-08-08', effective:'2023-08-08', publisher:'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi', scope:national, domain:'law', topic:'Akademik',
    url:'https://peraturan.bpk.go.id/Details/285711/permendikbudriset-no-48-tahun-2023',
    summary:'Peraturan ini mencakup penyediaan Akomodasi yang Layak bagi peserta didik penyandang disabilitas, termasuk pada pendidikan tinggi.',
    gap:'Bentuk dukungan ditentukan sesuai kebutuhan dan asesmen. Hubungi layanan disabilitas atau unit akademik kampus untuk prosedur setempat.',
    serviceIds:['laa','baa'],
    tags:'disabilitas mahasiswa aksesibilitas akomodasi yang layak uld asesmen pendidikan tinggi permendikbudristek 48 2023',
    evidence:[
      ['dasar','Naskah peraturan, hlm. 4 dan 8; Lampiran II','Naskah mengatur penyediaan Akomodasi yang Layak. Bentuk dukungan didasarkan pada asesmen fungsional oleh satuan pendidikan; daftar bentuk akomodasi ada di Lampiran II.','akomodasi disabilitas kuliah asesmen fungsional pendidikan tinggi aksesibilitas']
    ]
  }),
  pathway({
    id:'surat-aktif-mahasiswa-toss',title:'Surat keterangan mahasiswa aktif melalui TOSS',
    publisher:desk,topic:'Akademik',image:'office',
    url:'https://servicedesk.telkomuniversity.ac.id/faq/ke-mana-saya-bisa-meminta-surat-keterangan-mahasiswa-aktif/',
    guideUrl:'https://toss.telkomuniversity.ac.id/',
    summary:'IT Service Desk mengarahkan permohonan surat keterangan mahasiswa aktif ke layanan fakultas melalui TOSS.',
    gap:'Panduan tidak menunjukkan status permohonan, lama proses, atau apakah surat sudah ditandatangani. Cek permohonan di TOSS atau ke unit akademik fakultas.',
    serviceIds:['laa','baa'],
    tags:'surat keterangan mahasiswa aktif skma surat aktif kuliah minta beasiswa toss fakultas fif pengajuan',
    evidence:[
      ['alur','FAQ: Ke Mana Saya Bisa Meminta Surat Keterangan Mahasiswa Aktif?','Ajukan surat keterangan mahasiswa aktif ke fakultas melalui Telkom University One Stop Service (TOSS).','minta surat aktif kuliah skma fakultas fif toss beasiswa']
    ]
  }),
  pathway({
    id:'pedoman-lpj-ormawa',title:'Batas waktu laporan pertanggungjawaban (LPJ) kegiatan ormawa',
    publisher:'Universitas Telkom · SEKAWAN Fakultas Informatika',topic:'UKM & Ormawa',image:'campus',
    category:'Peraturan',authority:'regulation',version:'PU.010/MHS7/KMH-KKM/2021',
    url:'https://laak-fif.telkomuniversity.ac.id/aturan/pedoman-ormawa',
    summary:'Pedoman organisasi kemahasiswaan memuat kewajiban menyerahkan laporan kegiatan secara tertulis paling lambat 14 hari kalender setelah kegiatan.',
    gap:'Konfirmasi format, kanal pengiriman, serta ketentuan khusus kegiatan kepada pembina dan Direktorat Kemahasiswaan.',
    serviceIds:['orgs','ditmawa'],
    tags:'lpj ormawa laporan pertanggungjawaban himpunan ukm bem acara kegiatan tenggat batas laporan 14 hari kalender',
    evidence:[
      ['tenggat','Pasal 12 ayat (6), Pasal 17 huruf f, dan Pasal 21 ayat (4)','Ormawa menyampaikan laporan kegiatan secara tertulis paling lambat 14 hari kalender setelah kegiatan. Untuk kegiatan yang mendapat izin atau rekomendasi, pedoman juga menetapkan tenggat yang sama.','lpj tenggat deadline 14 hari kalender laporan tertulis kegiatan himpunan']
    ]
  }),
  pathway({
    id:'akomodasi-kompetisi-telu',title:'Syarat akomodasi dan apresiasi kompetisi mahasiswa',
    publisher:'Universitas Telkom · SEKAWAN Fakultas Informatika',topic:'Kemahasiswaan',image:'campus',
    category:'Peraturan',authority:'regulation',version:'KR.292/KMH02/KMH/2023',
    url:'https://laak-fif.telkomuniversity.ac.id/aturan/akomodasi-kompetisi',
    summary:'Keputusan membedakan skema Belmawa dan kompetisi mandiri. Ketentuan dan tabelnya memuat kategori prestasi, termasuk finalis pada skema tertentu.',
    gap:'Menjadi finalis tidak otomatis menjamin dana perjalanan di muka. Konfirmasi skema, bukti, dan jadwal pengajuan kepada Direktorat Kemahasiswaan.',
    serviceIds:['ditmawa'],
    tags:'akomodasi biaya transport lomba kompetisi nasional finalis lomba nasional dana prestasi belmawa mandiri pembimbing',
    evidence:[
      ['cakupan','Lampiran Bab III dan tabel Akomodasi Kompetisi','Periksa kategori kompetisi dan bukti yang diminta. Tabel Belmawa mencantumkan kategori finalis; besaran dan ketentuan tidak dapat disamakan dengan kompetisi mandiri atau pendanaan perjalanan di muka.','akomodasi biaya finalis lomba nasional transport dana pengajuan prestasi belmawa']
    ]
  })
];
