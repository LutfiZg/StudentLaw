# StudentLaw

Portal informasi mahasiswa dan pustaka hukum Indonesia berbasis sumber resmi. [Buka StudentLaw](https://studentlaw-kampus.netlify.app/). Rujukan awal mencakup peraturan, jadwal, panduan, berita, dan kanal layanan. Setiap rujukan menampilkan penerbit, cakupan, versi, tanggal apabila diketahui, serta tautan asli. Substansi diringkas dengan lokasi pasal atau bagian.

## Menjalankan aplikasi

Gunakan Node.js 24 atau yang lebih baru. Jalankan perintah dari direktori proyek, lalu buka [localhost:3000](http://localhost:3000).

```sh
npm run dev
```

Salin `.env.example` ke `.env` jika perlu menguji konfigurasi server. Jalankan `node --env-file=.env scripts/dev.mjs` untuk memuat berkas tersebut. CMS lokal memakai SQLite. Aplikasi terbit memakai Netlify, Netlify Functions, dan Netlify DB (Postgres).

`npm run check` menguji pencarian, pembatasan akses, pengelolaan versi, status rujukan, dan kontrak analisis. `npm run build` membuat bundel aplikasi dan Netlify Functions.

## Cek alur Telusur Claim

Buka [Telusur Claim](https://studentlaw-kampus.netlify.app/telusur-claim) dan jalankan pemeriksaan berikut di layar HP dan desktop:

1. Dari katalog, buka publikasi asli. Dari Telusur Claim, jalankan **Cari sumber resmi** tanpa login atau persetujuan AI.
2. Pilih **Cuti semester awal**. Bandingkan cakupan/fakultas dan periode tanpa pilihan A/B otomatis. Buka **Periksa bukti B**, cek syarat dan cuplikan beserta lokasi sumber, lalu kembali ke **Banding konteks**. Pilihan yang sudah dibuat dan alasannya harus tetap ada.
3. Buka **Bantuan konfirmasi**, pilih pihak yang dituju dan edit draf. Gunakan **Tinjau pesan**; penyalinan hanya diaktifkan setelah peninjauan ditandai. StudentLaw tidak mengirim pesan.
4. Ubah pertanyaan setelah melakukan pencarian. Hasil lama tidak boleh muncul sebagai jawaban untuk isian baru. Bila AI tidak siap atau gagal, tautan publikasi dan pencarian katalog tetap tersedia.

## Analisis dan privasi

Atur `AI_ENABLED`, `AI_API_URL`, `AI_API_KEY`, dan `AI_MODEL` di lingkungan server. Kunci harus berupa secret server. Untuk mengizinkan penggunaan AI oleh tamu, atur `AI_GUEST_ENABLED=true` dan rahasia `AI_QUOTA_SECRET`. Konfigurasi yang didukung memakai endpoint Chat Completions standar dan model yang ditetapkan di `AI_MODEL`. Jangan letakkan secret di repositori, log, atau kode yang dimuat browser.

Pencarian sumber adalah tindakan utama; analisis AI merupakan pilihan tambahan. Analisis hanya dimulai sesudah pengguna menyetujui pengiriman pertanyaan, konteks minimum, dan bukti ke penyedia AI. Hasil mengikuti kontrak KT1–KT3 beserta ID bukti yang divalidasi server. Banding Konteks menempatkan cakupan dan periode di awal. AI dapat menyusun baris tambahan jika dua publikasi memberi bukti: setiap sel merujuk kutipan dari sumber kolomnya sendiri. Sel tanpa bukti tidak diisi. Jika ada saran yang didukung bukti, fitur dapat mengisi pilihan awal A/B; pilihan tersebut dapat diganti langsung. Tanpa saran, pilihan tetap kosong. Tanpa AI atau saat perbandingannya belum didukung, metadata dan jalur konfirmasi tetap tersedia. Rujukan terkurasi diambil dari Netlify DB (Postgres), dengan katalog bawaan sebagai pemulihan jika penyimpanan belum tersedia. Basis data awal diisi idempoten setelah migrasi schema. Jawaban tanpa bukti dapat dihentikan sebelum memanggil penyedia. Setiap ID rujukan yang dikembalikan model harus cocok dengan bukti server. Batas permintaan memakai penghitung tanpa menyimpan pertanyaan. Catatan, pilihan sumber, jawaban konfirmasi, dan draf berada di memori halaman.

Pencarian web opsional dapat diatur melalui `AI_INTERNET_ENABLED`. Server hanya mengirim kata kunci topik yang sudah ditentukan ke situs resmi yang diizinkan. Publikasi ditemukan melalui pencarian WordPress dan diperiksa menggunakan data publikasi atau laman aslinya. Temuan baru berstatus perlu ditinjau, dapat diperbandingkan dalam sesi, dan dapat dijadikan draf kurasi oleh editor. Situs yang tidak dapat diakses ditandai pada panel penelusuran.

## Pengelolaan konten

Administrator ditentukan oleh `CMS_OWNER_EMAIL` dan dapat mengelola peran redaksi di **Kelola konten**. `CMS_EDITORS` dan `CMS_REVIEWERS` mendukung email akun yang sudah diberi akses situs. Editor membuat atau merevisi draf dan mengajukan tinjauan. Peninjau dapat melihat sumber dan metadata sebelum menerbitkan. Saat revisi terbit, versi sebelumnya masuk arsip CMS. Rujukan awal dapat dipilih di panel **Revisi rujukan katalog**.

Rujukan kampus dikurasi pada `public/sources.js` dan `public/catalogue.js`. Rujukan hukum nasional dan parafrasa pasal tersimpan di `public/law.js`. Entri yang hanya memuat metadata tersedia di katalog. Bukti analisis memerlukan rujukan yang mencantumkan bagian naskah. Saat penelusuran internet aktif, rujukan hukum yang relevan diperiksa melalui identitas dokumen pada situs resmi. Versi kumpulan sumber ditetapkan di `src/knowledge.js`. Gunakan URL resmi dan catat tanggal berlaku serta lokasi bukti ketika memperbarui rujukan.

Foto kampus bersumber dari Wikimedia Commons. Halaman **Kredit foto** menautkan karya, pembuat, versi, dan lisensi.

## Login Google

Buat OAuth Client ID bertipe Web application di Google Auth Platform. Daftarkan persis alamat callback produksi
`https://studentlaw-kampus.netlify.app/auth/google/callback` sebagai Authorized redirect URI.
Siapkan consent screen dan test users di Google jika aplikasi masih berstatus Testing.

Atur `GOOGLE_CLIENT_ID`, `GOOGLE_REDIRECT_URI`, `GOOGLE_CLIENT_SECRET`, dan `GOOGLE_SESSION_SECRET` pada server.
Simpan dua nilai rahasia sebagai secret. Gunakan sekurangnya 32 byte acak untuk rahasia sesi.
Pastikan `CMS_OWNER_EMAIL` cocok dengan email Gmail atau Google Workspace Administrator sebelum aktivasi. Jika email Google berbeda, atur `GOOGLE_ADMIN_EMAIL` di server.

Saat konfigurasi Google lengkap, semua sesi aplikasi memakai Google. Akses tamu tetap tersedia. Administrator menetapkan
dan mencabut izin Editor atau Peninjau berdasarkan alamat email di Kelola konten. Untuk peran redaksi, aplikasi
mengecek email terverifikasi serta otoritas Google terhadap alamat tersebut. Rute CMS memeriksa peran pada setiap permintaan.
