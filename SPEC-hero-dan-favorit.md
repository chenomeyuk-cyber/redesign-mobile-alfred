# Spec: Hero Beranda dan Favorit (prototipe redesign Alfred)

Status: draf dari diskusi Alfred dan Claude, diperbarui 17 Des 2026. Belum direview Tim Dev.
Acuan visual: prototipe HTML di folder ini (`index.html`, `jadwal.html`, `live.html`, `favorit.html`, `liga.html`, `olahraga.html`).
Semua angka dan nama di prototipe adalah CONTOH kecuali ditandai data asli.

## 1. Hero Beranda: aturan memilih siaran

Hero menampilkan satu siaran utama. Daftar "Sedang tayang sekarang" di sampingnya memakai aturan urutan yang sama.

1. Kandidat hero = siaran yang sedang live dan punya host. Pilih yang total penontonnya terbanyak.
2. Satu match bisa punya beberapa host. Chip host hanya menampilkan host yang masih live. Host yang berhenti live hilang dari chip. Kalau semua host match itu berhenti, match itu turun dari hero dan hero pindah ke kandidat berikutnya.
3. Kalau tidak ada siaran host sama sekali, hero = siaran NOBAR ID (tanpa host) dengan penonton terbanyak. Thumbnail memakai gaya kartu skor atau teks, bukan banner custom.
4. Kalau tidak ada yang live sama sekali, hero = pertandingan akan datang terdekat, dengan hitung mundur dan tombol "Ingatkan saya".
5. Urutan daftar di samping: ikut aturan 1 sampai 4 (host dulu, lalu NOBAR ID, urut penonton).
6. Favorit pengguna tidak mengubah hero. Hero sama untuk semua orang supaya konsisten. Siaran favorit naik ke urutan pertama di daftar samping dan di blok "Siaran favoritmu" (lihat bagian 2).

Asumsi yang perlu dikonfirmasi: sumber data penonton dan status live per host (Glive atau backend NobarID). Frekuensi refresh hero belum ditentukan.

## 2. Favorit

Pengguna bisa mengikuti tiga hal: olahraga, liga, dan tim (termasuk pemain untuk olahraga individu).

### Aturan dasar
- Ikuti liga: semua pertandingan liga itu masuk favorit.
- Ikuti tim: hanya pertandingan tim itu (di liga mana pun).
- Kalau satu laga kena dua-duanya, alasan yang dipakai "tim" dulu, baru "liga".
- Tidak ada favorit per pertandingan.
- Ikuti olahraga: olahraga itu mendapat chip dan section sendiri di Beranda.

### Dampak tampilan
- Beranda: blok "Siaran favoritmu" (room siaran dari liga dan tim favorit, live dulu lalu akan datang). Live score, kartu sepak bola, dan Liga populer mengurutkan favorit ke depan.
- Siaran Pertandingan: room favorit naik ke atas di dalam grup masing-masing (live bersama host, siaran tanpa host). Susunan dua grup tidak berubah.
- Jadwal (sepak bola): grup liga yang favorit atau punya tim favorit naik ke atas; baris favorit naik dalam grup; filter "Favorit".
- Penanda favorit di kartu: bintang amber kecil di baris bawah kartu (bukan lencana di atas thumbnail).
- Belum ada favorit: blok ajakan dengan chip liga saran (Liga 1, EPL, UCL, La Liga, Serie A).

### Olahraga dan liga yang diikuti di Beranda
Cara menambah dijelaskan di bagian "Atur Beranda" di bawah (satu sheet, tanpa pindah halaman).
- Maksimal 6 section olahraga tambahan dan 4 section liga. Kalau lebih dari batas, yang tampil adalah yang paling banyak siaran live, urut sesuai urutan mengikuti.
- Empat olahraga bawaan (Sepak bola, E-Sport, Bulutangkis, Voli) selalu tampil.
- Setiap chip di baris olahraga selalu scroll ke section di halaman yang sama (tidak ada chip yang pindah halaman). Chip liga ikut punya hitungan live.
- Tombol "Tambah olahraga / liga" selalu terlihat dan terpisah dari baris chip yang bisa digeser.
- Mobile: chip non-aktif hanya ikon dan angka live. Desktop: ada tombol panah kiri kanan bila chip melebihi lebar.

### Halaman Favorit (kelola)
- Tiga tab: Liga, Tim, Olahraga. Ada pencarian.
- Tab Liga dan Tim dikelompokkan per olahraga dengan judul tiap grup dan chip filter olahraga. Yang diikuti naik ke atas di dalam grupnya.
- Daftar liga dan tim mencakup semua olahraga. Sepak bola punya logo (sumber TheSports). Olahraga lain tanpa logo, tampil inisial (sumber Glive).

## 3. Sumber data (dari Alfred)
- TheSports: khusus sepak bola, dipakai untuk statistik, logo kompetisi dan klub, detail pertandingan, H2H, susunan pemain. Jadwal dan halaman detail pertandingan memakai sumber ini.
- Glive: sumber siaran stream. Punya kompetisi, tim, dan olahraga, tetapi tanpa logo. Dipakai untuk semua olahraga di halaman Siaran Pertandingan, halaman olahraga, dan halaman liga.
- Pencocokan nama liga dan tim antara dua sumber belum dibahas. Perlu keputusan: pakai id bersama atau pencocokan nama.

## 4. Halaman yang sudah ada di prototipe
- `liga.html?l=<nama>`: siaran satu liga (live, akan datang, siaran ulang, highlight), tombol ikuti liga, jumlah pengikut.
- `olahraga.html?s=<kunci>`: siaran satu olahraga, daftar liga olahraga itu, tombol ikuti olahraga.
- Menu atas "Live dan siaran ulang" diganti "Siaran Pertandingan".
- Thumbnail berita memakai foto asli berlisensi bebas (Wikimedia Commons), kredit di `assets/img/news-credits.json`.

## 5. Yang masih CONTOH di prototipe
- Seluruh jumlah pengikut, jumlah penonton, kartu siaran selain sepak bola, esport, bulutangkis, dan voli.
- Hero, daftar "Sedang tayang sekarang", dan chip host adalah data tetap, belum mengikuti aturan bagian 1. Hero sudah berganti otomatis (lihat Hero: preview otomatis), tetapi urutannya masih urutan tetap.
- Favorit disimpan di localStorage browser, belum ke akun.

## 6. Pertanyaan terbuka
- Cap 6 section olahraga: angka akhir dan apakah dihitung per perangkat atau per akun.
- Pencocokan data TheSports dan Glive.
- Logo untuk liga dan tim non-sepak-bola: dicari sendiri atau tetap inisial.
- Jumlah pengikut: hitung dari akun asli atau ditampilkan sama sekali.

---

## Hero: preview otomatis (permintaan Alfred, 17 Des 2026)

Tujuan: hero terasa hidup dan menjual siaran, tanpa user harus klik antrean.

- Hero berganti otomatis tiap 9 detik ke pertandingan live berikutnya (urutan sama dengan antrean "Sedang tayang"). Antrean ikut menandai yang aktif.
- Bilah waktu tipis di dasar player menunjukkan sisa waktu. Label "Preview" di kanan atas.
- Berhenti sementara saat: kursor atau fokus ada di hero, tab tidak terlihat, hero keluar layar (kurang dari 35%), atau user menekan tombol jeda. Pilihan manual (klik antrean atau chip host) mengulang bilah dari awal.
- Pengguna dengan "kurangi gerakan" di perangkatnya: pergantian otomatis mati, poster diam.
- Isi preview: jika data siaran punya `pv` (URL video preview tanpa suara, 6 sampai 10 detik, loop), video diputar di atas poster dan ada tombol suara. Jika tidak ada, poster bergerak pelan (zoom 7%).
- Di prototipe belum ada video. Yang dibutuhkan dari Dev: potongan preview dari Glive atau dari host (HLS atau MP4 kecil), atau thumbnail dinamis per menit.
- Aturan pemilihan siaran tetap mengikuti bagian "Hero" di atas.
- Pertanyaan terbuka: apakah preview boleh bersuara setelah user pernah menyalakan suara (default: tidak).

## Slot iklan

Prinsip: iklan tidak boleh menutupi aksi utama (tonton, masuk, klaim) dan tidak boleh muncul di atas lipatan layar pertama.

| Halaman | Slot | Ukuran desktop / mobile |
|---|---|---|
| Beranda | strip setelah section Sepak bola; strip setelah Voli (maksimal 2) | 970x90 / 320x100 |
| Siaran Pertandingan | satu strip setelah grup "Live bersama host" | 970x90 / 320x100 |
| Jadwal | satu strip setelah grup ke-3 | 728x90 / 320x100 |
| Detail pertandingan | kotak di bawah sidebar | 300x250 |
| Berita | strip setelah berita utama; kotak di bawah sidebar | 970x90; 300x250 |
| Berita detail | strip setelah paragraf ke-2; kotak di sidebar | 728x90; 300x250 |
| Nonton | strip di bawah info siaran (bukan di atas atau di dalam player) | 728x90 / 320x100 |
| Events | strip "Didukung oleh" setelah FAQ | 970x90 / 320x100 |

Tidak dipasang di: hero, dalam player, popup login atau daftar, Pengaturan, dekat tombol aksi utama, bottom nav.

Aturan umum: setiap slot berlabel "Iklan"; maksimal 2 slot per layar penuh; slot yang kosong (tidak ada iklan) runtuh sehingga tidak meninggalkan lubang; kreatif ditandai `rel="sponsored"`.

Tampilan: strip maksimal 970 px lebar dan rata tengah; label "Iklan" kecil di dalam banner, pojok kiri atas; jarak atas dan bawah sama (sekitar 29 px) di semua halaman.

Catatan prototipe: kreatif strip = `ad-02.webp` (gif animasi DRAGON222, aset dari Alfred), kotak = `ad-01.webp` (promo aplikasi NOBAR ID). Slot dipasang oleh `assets/ui.js` sesuai peta halaman; di produksi diganti slot dari ad server. Kotak 300x250 belum punya versi DRAGON222 (aset yang ada hanya strip).
Pertanyaan terbuka: kategori iklan apa yang boleh tayang (kreatif contoh adalah merek pihak ketiga) dan siapa yang menyetujui kreatif sebelum tayang.

## Events (versi 17 Des 2026)

Isi mengikuti situs asli (nobarid7.com/exchange-shop): hadiah login 20/20/40/20/40/20/100, misi nonton 5/10/30 menit (+50/+100/+300), feedback +50, tukar coin (Voucher E-Wallet Rp25.000 = 5.000 koin, Kaos NOBAR ID = 7.000, Jersey Bola Original = 110.000), 1 item per bulan WIB, FAQ asli. Grand Prize dan Turnamen versi lama dibuang.

Tampilan: hero merah dengan confetti dan kartu saldo koin, hadiah login 7 hari (hari ke-7 dibuat menonjol), misi harian dengan bilah tonggak, kartu hadiah, FAQ dua kolom (satu kolom di mobile). Tamu melihat semua hari terkunci dan "Masuk untuk klaim".

Form tukar berbeda per jenis hadiah:
- Voucher e-wallet: e-wallet (GoPay, OVO, DANA, ShopeePay, LinkAja), nomor, nama akun, WhatsApp.
- Kaos dan jersey: nama penerima, WhatsApp, ukuran S sampai XXL, alamat, kota, kode pos.
- Semua: peringatan "bersifat final", checkbox persetujuan, tombol Lanjutkan aktif setelah lengkap, layar berhasil.
- CONTOH: saldo koin, riwayat, daftar e-wallet, isi kolom form (perlu dicocokkan dengan form asli).

## Login dan daftar

Berupa popup di halaman mana pun (tab Masuk, Daftar, Lupa kata sandi), bukan pindah halaman. Setelah berhasil, halaman dimuat ulang di tempat yang sama.

## Live chat

Avatar inisial, nama berwarna, lencana HOST, pesan moderator disematkan, emoji (5 kategori), stiker teks, reaksi cepat. Tamu melihat tombol "Masuk untuk ikut chat". Pesan yang hanya berisi emoji tampil besar. Belum ada moderasi atau hitungan online asli.

Pesan baru muncul langsung; pesan hanya emoji tampil besar. Reaksi cepat (8 emoji) satu klik langsung kirim. Stiker teks siap kirim (misalnya "GOOOL!").

### Tab Statistik
Skor dan menit, 6 statistik berbilah dua sisi (penguasaan bola, tembakan, tembakan tepat sasaran, tendangan sudut, pelanggaran, kartu kuning), lalu "Kejadian penting" berupa timeline:
- Garis tengah vertikal, kejadian tuan rumah di kiri, tamu di kanan, lencana menit di tengah.
- Jenis: gol (dengan assist), kartu kuning (dengan alasan), pergantian pemain (masuk dan keluar). Kartu merah dan VAR belum digambar tetapi mengikuti pola yang sama.
- Penanda tengah: Kick-off, Turun minum dengan skor, Babak kedua dimulai, dan "Pertandingan berlangsung". Terbaru di atas.
- Sumber nyata: TheSports. Nama pemain dan angka di prototipe CONTOH.

### Tab Mini game: "Guess who's win" (mengikuti versi asli NOBAR ID)
- Header: judul, chip koin hadiah dasar (100), dan hitung mundur ke kick-off.
- Tiga sub-tab: Guess, Tutorial, Rules.
- Guess: tiga kartu 1X2 (1 = tuan rumah menang, X = Draw, 2 = tamu menang), masing-masing menampilkan odds dan jumlah pemilih. Bilah "Community Prediction" menunjukkan jumlah voters dan persentase. Tombol "Kirim Prediksi" aktif setelah memilih. Setelah kirim: tebakan terkunci dan muncul potensi hadiah (100 x odds).
- Aturan (dari versi asli): akun harus Verified; hanya hasil akhir Full Time 1X2; panel dibuka 30 menit sebelum kick-off dan otomatis ditutup saat kick-off; maksimal 3 tebakan per hari per pengguna; hadiah benar = 100 koin dikali odds.
- Tutorial 4 langkah: verifikasi akun, masuk ke room 30 menit sebelum kick-off, klik "Prediksi 1X2" lalu pilih 1/X/2 sebelum kick-off, tunggu selesai lalu koin masuk otomatis.
- Tamu yang menekan pilihan diminta masuk (popup). Tebakan hari ini tersimpan di browser.
- CONTOH di prototipe: odds (1,85 / 3,40 / 4,10), jumlah voters, hitung mundur. Panel sengaja ditampilkan terbuka walau pertandingan di room sudah berjalan; di produksi panel hanya tampil di jendela 30 menit sebelum kick-off.
- Yang dibutuhkan dari Dev: sumber odds 1X2 per pertandingan (TheSports atau penyedia lain), status Verified akun, hitungan jatah harian di server, dan penyelesaian hadiah otomatis ke saldo koin.
- Dibuang dari draf sebelumnya (tidak ada di versi asli): tebak skor akhir dan papan penebak jitu.

## Atur Beranda (menambah olahraga dan liga)

Masalah: penonton awam tidak tahu cara menambah olahraga atau liga ke Beranda. Alur lama (panel "olahraga lain", pindah ke halaman olahraga, tekan "+ Ikuti") terlalu tersembunyi dan berpindah halaman.

Alur baru, satu tempat tanpa pindah halaman:
- Tombol "+ Tambah olahraga / liga" di ujung bar chip (titik merah berdenyut sampai pertama kali dibuka). Tombol yang sama juga ada di kartu "Mau olahraga atau liga lain di Beranda?" di akhir bagian olahraga.
- Membuka sheet "Atur Beranda" (jendela tengah di desktop, panel dari bawah di mobile): tab Olahraga dan Liga, kolom cari, tiap baris punya ikon atau logo, jumlah live, dan saklar. Empat olahraga bawaan tampil "Selalu tampil".
- Batas: 6 olahraga tambahan dan 4 liga. Lewat batas, pesan "Maksimal ... Matikan salah satu dulu".
- Tombol Terapkan menyimpan, lalu Beranda dimuat ulang, menggulung ke bagian baru, dan menampilkan toast "X ditambahkan ke Beranda".
- Setiap bagian tambahan punya tombol "Hapus" di kepalanya; toast punya "Urungkan".
- Liga yang diikuti juga menjadi liga favorit (bintang di kartu, "Siaran favoritmu"); datanya satu (`nobar-fav-lg`, `nobar-fav-sp`), jadi Kelola favorit ikut sinkron.
- Liga tanpa siaran saat ini tetap bisa diikuti; bagiannya menampilkan "Belum ada siaran".
- Prototipe: daftar liga dibentuk dari kartu yang ada di Beranda ditambah "Liga populer". Di produksi: dari data TheSports (sepak bola) dan Glive (lainnya).
- Pertanyaan terbuka: apakah pengguna baru perlu diminta memilih 3 olahraga di langkah pertama (onboarding)?

## Catatan perubahan (17 Des 2026)
- Ditambah: Events versi asli, popup login/daftar, form tukar hadiah per jenis, live chat baru dengan emoji, tab Statistik (timeline) dan Mini game (Guess who's win), slot iklan, hero preview otomatis, Atur Beranda.
- Diganti: panel "olahraga lain" menjadi sheet Atur Beranda; Mini game versi pertama (tebak skor, papan penebak jitu) menjadi versi asli.
- Belum dibangun: video preview hero, moderasi chat, onboarding pilih olahraga, kotak iklan DRAGON222.

## Hasil QA menyeluruh (17 Des 2026)
- Skenario otomatis: 27 (login/daftar, Beranda, Atur Beranda, Nonton, Events) + 16 (jadwal, detail, siaran, berita, cari, liga, olahraga, favorit, pengaturan, profil, host, bantuan, bottom nav mobile) + gerbang tamu 30 detik + uji klik semua elemen di 20 halaman (desktop login, mobile tamu). Semua lulus.
- Diperbaiki: tombol Klaim Events error (toast tidak ada); saldo, klaim harian, dan batas 1 item/bulan kini tersimpan; Ingatkan wajib login dan tersimpan; Batal di Pengaturan memulihkan isian; halaman tanpa h1; id ganda; label menu "Toko Koin" jadi "Tukar koin".

## Keputusan dan catatan untuk tim dev (17 Des 2026)
- Semua aksi Ikuti (liga, tim, olahraga, host) dan Atur Beranda butuh login. Tamu yang menekan akan melihat popup Masuk/Daftar, status tidak berubah.
- Di prototipe, data berikut hanya disimpan di browser (localStorage) dan harus pindah ke akun di backend: olahraga/liga/tim diikuti, saldo koin, klaim harian, penukaran (1 item per bulan, WIB), pengingat jadwal, jatah mini game harian.
- Konten yang kini tertanam harus bisa diganti tim lewat panel backend (tanpa deploy): hadiah dan stok toko tukar, nilai hadiah login dan misi, pertanyaan FAQ, aset dan tautan slot iklan (strip 970x90 dan kotak 300x250), jadwal dan odds Mini game, daftar olahraga/liga yang bisa dipilih di Atur Beranda.
- Aset iklan kotak 300x250 versi DRAGON222 belum ada (sementara gambar promo aplikasi).
- QA tambahan di emulasi HP (Pixel 7, layar sentuh): 55 pengecekan lulus, termasuk gerbang login Ikuti untuk tamu, 19 halaman tamu dan login tanpa meluber dan tanpa error JS.

## Pengaturan profil (17 Des 2026)
- Status akun di atas Kelengkapan profil: Terverifikasi (nomor HP terisi dan OTP sukses) atau Belum terverifikasi (nomor HP belum diisi/diverifikasi). Email tidak dipakai di profil.
- Alur: isi nomor HP, Verifikasi, masukkan kode OTP 6 digit (prototipe: kode 123456; kirim ulang tersedia setelah 30 detik), sukses mengubah status. "Ganti nomor" mengembalikan ke Belum terverifikasi. Dev: OTP asli lewat SMS/WhatsApp, batas percobaan dan kirim ulang di backend.
- Dihapus dari Pengaturan: Tautan sosial, Akun terhubung, dan pilihan Olahraga yang sering ditonton (sudah ada di Atur Beranda dan Jadwal).

## Ukuran iklan di HP (17 Des 2026)
- Strip iklan di HP ditampilkan setinggi 72px dan dipotong di tengah (object-fit cover), sehingga tulisan utama (CASHBACK 5%, KOMISI 0,5%) besar dan jelas. Konsekuensi: nama merek di sisi kiri dan gambar di sisi kanan terpotong.
- Usul untuk dev dan desain: sediakan aset HP tersendiri (320x100 atau 640x200) dan panel backend memilih aset berdasarkan lebar layar. Itu cara agar merek tetap terlihat penuh.

## Revisi: Atur Beranda hanya untuk olahraga (18 Des 2026, usulan)
- Atur Beranda sekarang hanya memilih olahraga yang tampil di Beranda (maks 3, min 1). Tab Liga dan section liga di Beranda dihapus; kotak ajakan jadi "Mau olahraga lain di Beranda?" dan tombol bar jadi "Tambah olahraga".
- Liga dan tim favorit diatur lewat Pilih favorit dan hanya mengurutkan siaran (naik ke atas, "Siaran favoritmu"). Tidak menambah section. Ini menggantikan aturan di bagian "Atur Beranda" di atas yang menyebut liga yang diikuti jadi section dan datanya satu.
- Alasan: section liga hanya mengelompokkan ulang siaran yang sudah ada di section olahraga, memanjangkan Beranda, dan membuat dua kotak ajakan terasa kembar. Belum diuji ke user; perlu konfirmasi Alfred/AM dan Tim Dev.
- Chip favorit di Beranda (liga dan tim) punya tanda x untuk berhenti mengikuti langsung dari Beranda. Muncul toast dengan Urungkan; aksi butuh login seperti Ikuti lainnya (18 Des 2026).

## Siaran favoritmu kembali di Beranda (18 Des 2026, usulan)
- Kalau user sudah punya favorit: judul "Siaran favoritmu" dengan jumlah live, chip favorit (liga dan tim, ada x), lalu satu baris kartu yang hanya berisi pertandingan favorit yang sedang live (tanpa jadwal akan datang). Tautan "Kelola favorit" tampil lagi di kepala blok.
- Kalau belum ada favorit yang live: satu baris catatan "Belum ada pertandingan favoritmu yang live sekarang" dengan tautan ke Jadwal.
- Kalau belum punya favorit: tetap satu baris ajakan "Pilih favorit" seperti sebelumnya.
- Di HP, kartunya hanya live tanpa host dan memakai tampilan seragam yang sama dengan section olahraga; chip digeser satu baris.
- Tujuan: hasil memilih favorit langsung terlihat di Beranda. Belum diuji ke user.

## Revisi: minimal 3 olahraga di Beranda (18 Des 2026)
- Aturan olahraga di Beranda berubah dari "maksimal 3, minimal 1" menjadi "minimal 3, tanpa batas atas". Bawaan tetap Sepak bola, E-Sport, Bulutangkis; pilihan kurang dari 3 dilengkapi bawaan. Tombol Hapus dan saklar mati hanya bisa selama sisa olahraga masih 3 atau lebih. Menggantikan angka di bagian Atur Beranda di atas.

## Olahraga pilihan tanpa siaran live (18 Des 2026, usulan)
- Olahraga yang dipilih user tetap tampil walau tidak ada yang live (supaya aturan minimal 3 tidak bocor dan pilihan user dihormati), tapi hanya satu baris: judul, "0 live", dan kotak "Belum ada siaran live. Lihat jadwal". Kalau ada jadwal berikutnya (desktop), ditulis "Berikutnya: waktu dan nama pertandingan".
- Urutan: olahraga yang punya live dulu, yang kosong di bawahnya; chip di bar ikut turun. Hanya mengurutkan ulang, tidak menyembunyikan.
- Di HP, yang tampil hanya live tanpa host, jadi keterangan "Berikutnya" tidak muncul di sana.
