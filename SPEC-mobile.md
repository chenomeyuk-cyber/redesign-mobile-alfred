# Redesign khusus mobile (prototipe)

Dibuat 17 Des 2026 dari prototipe `redesign-homepage(alfred)`. Isi dan alur sama (Beranda, Jadwal, Siaran, Nonton, Events, Profil, dst.); yang berbeda hanya tampilan di layar HP (maks 720px). Spec fitur lengkap ada di `SPEC-hero-dan-favorit.md`.

## Cara lihat
- Di HP: buka `index.html`.
- Di desktop: buka `lihat-di-desktop.html` (bingkai HP 412px, daftar halaman di kiri).

## Perubahan khusus mobile (assets/m.css dan assets/m.js)
- Header kaca buram dan selalu menempel di atas (sticky), tidak pernah hilang saat gulir.
- Pemutar hero selebar layar dengan gradasi ke judul; tombol Tonton lebih besar dengan bayangan merah.
- Menu bawah melayang berbentuk kapsul kaca; tab aktif berlatar merah lembut; ikut area aman iPhone.
- Tautan "Lihat semua" tampil di judul section (sebelumnya disembunyikan di HP).
- Kartu geser menampilkan sedikit kartu berikutnya (1,22 kartu per layar).
- Target sentuh minimal 40-44px; toast naik di atas menu bawah.
- Iklan strip 72px dipotong tengah agar tulisan besar (aset HP khusus tetap disarankan, lihat spec utama).

## Belum
- Belum diuji di perangkat fisik dan jaringan lambat.
- Gestur (tarik untuk muat ulang, geser antar tab) belum ada.

## Perubahan 17 Des 2026
- Header sticky permanen; teks kompetisi di bawah hero diberi jarak lega.
- Judul section yang kepanjangan bergerak pelan (marquee); tombol Lihat semua jadi panah bulat.
- Nonton: panel Live chat, Statistik, Mini game tampil di atas Siaran langsung lainnya.
- Jadwal: baris pertandingan memakai lebar penuh; filter status 4 tab plus tombol Favorit terpisah.
- Liga populer: kartu horizontal berpanah, nama tidak terpotong.
- Aturan Atur Beranda dan perubahan lain: lihat SPEC-hero-dan-favorit.md.

## Beranda versi ringkas (17 Des 2026, usulan)
- File: index-ringkas.html (desktop dan mobile). Membandingkan dengan index.html; belum jadi keputusan.
- Perubahan: Live score dihapus dari Beranda; Siaran favoritmu jadi satu baris ajakan; kartu hanya menampilkan nama host (tanpa nama liga); satu iklan saja; Liga populer pindah ke bawah dan jadi baris pil kecil; di HP bar olahraga tidak menempel.
- Tinggi halaman: desktop 3526 ke 2781 px (-21%), HP 4203 ke 3473 px (sekitar -17%).


## Beranda ringkas jadi versi utama (17 Des 2026)

- `index.html` sekarang = versi ringkas. Versi sebelumnya disimpan di `index-lama.html` (cadangan), tampil di menu pratinjau sebagai "Beranda (opsi 2)". `index-ringkas.html` hanya redirect ke `index.html`.
- Dipangkas dari Beranda: section Live score, iklan kedua dst (sisa 1 slot), baris info host di kartu (sisa nama host), blok Siaran ulang dan highlight (diganti satu tautan ke halaman Siaran), kotak ajakan favorit jadi satu baris, Liga populer jadi baris pil, Host jadi kartu ringkas satu baris.
- Tinggi halaman terukur: HP 4203 ke 3143 px (sekitar -25%).
- Untuk dev: Live score dan Siaran ulang tetap ada di halaman masing-masing (Jadwal, Siaran). Keputusan menghapus Live score dari Beranda menunggu konfirmasi Alfred/AM.
- Implementasi prototipe: `assets/ringkas.css` dan `assets/ringkas.js` merapikan DOM saat dimuat; dev tidak perlu meniru caranya, cukup hasil akhirnya.

## Banner Beranda khusus HP (17 Des 2026)

- Di HP (maks 720px), pemutar hero diganti banner geser (2 banner default NOBAR ID: 17 cabang olahraga dan Kumpulkan coin), titik penunjuk, geser otomatis tiap 5 detik. Antrean "Sedang tayang sekarang" tetap tampil di bawahnya.
- Di desktop tidak berubah (pemutar hero tetap). Banner yang sama (dan sejajar margin konten) juga dipasang di Beranda (opsi 2).
- Tujuan tautan banner adalah asumsi prototipe: banner 1 ke live.html, banner 2 ke toko-koin.html. Perlu dikonfirmasi.
- File: bagian `.bnm` di index.html, assets/m.css, assets/m.js.

## Beranda HP: hanya live tanpa host (18 Des 2026)

- Di HP (maks 720px), blok "Sedang tayang sekarang" dihapus (m.css, `.hero{display:none}`).
- Section olahraga hanya menampilkan siaran live tanpa host (NOBAR ID). Siaran berhost (live dan akan datang) tidak tampil di Beranda HP; user membukanya lewat profil Host di bagian Host. Hitungan "N live" ikut dihitung ulang (m.js).
- Desktop tidak berubah.
- Terbuka: kartu tanpa host non-sepak bola dinilai redundan (judul dan liga tampil dua kali). Usulan dibahas di chat, belum diterapkan.
- Diterapkan (18 Des 2026): semua kartu live tanpa host di Beranda HP (semua olahraga, termasuk sepak bola) tidak punya baris bawah. Kartu sepak bola menampilkan nama tim di bawah logo dan nama liga di kanan atas; kartu olahraga lain sudah memuat liga dan tim.

## Pratinjau HP di desktop: seret dengan mouse (18 Des 2026)
- Di pratinjau (lihat-di-desktop.html), mouse bisa menyeret seperti jari: seret atas/bawah menggulir halaman, seret kiri/kanan menggeser kartu, banner, dan chip. Ada inersia; klik biasa tetap berfungsi. Hanya aktif untuk mouse, tidak berpengaruh di HP asli (m.js).
- Prototipe saja, bukan bagian spec untuk dev.
- Geser kartu bebas (18 Des 2026): rail kartu, kartu Host, dan Liga populer di HP tidak lagi dipaksa menempel ke kartu terdekat; berhenti di posisi terakhir. Banner Beranda tetap menempel (carousel satu layar).

## Live score kembali di Beranda HP (18 Des 2026)
- Live score tampil lagi di Beranda HP, di bawah banner dan di atas blok "Pilih favorit". Ini membatalkan pemangkasan Live score di versi ringkas untuk HP (assets/ringkas.js).
- Kartu sepak bola live tanpa host (18 Des 2026, usulan, menunggu keputusan Alfred): susunan disamakan dengan olahraga lain (LIVE dan menit, label "Sepak bola" di kanan atas, liga kecil, dua tim rata kiri), logo tim kecil di samping nama, watermark bola. Menggantikan susunan logo besar di tengah.

## Posisi Liga populer (18 Des 2026)
- Liga populer di Beranda tepat di bawah section Sepak bola (sebelumnya di bawah semua section olahraga). Kalau Sepak bola tidak diikuti, di bawah section olahraga pertama.
- Kartu tanpa host di halaman lain (18 Des 2026): halaman Siaran, Olahraga, Liga, Nonton, dan Beranda (opsi 2) di HP memakai tampilan kartu tanpa host yang sama dengan Beranda (tanpa baris bawah, sepak bola dengan logo kecil di samping nama). Kartu berhost tidak berubah.

## Zona waktu dan grup Siaran (18 Des 2026)
- Jam tayang di kartu pertandingan akan datang ditulis dengan zona waktu, misalnya "Hari ini 19:00 WIB". Jam di Live score dan halaman Jadwal belum diberi WIB.
- Perbaikan halaman Siaran (tab Sedang live): kalau user punya liga favorit tanpa host, kartunya tidak lagi tampil di bawah judul "Live bersama host"; judul "Siaran tanpa host" kini ditaruh tepat di kartu tanpa host pertama.

## Layar hitung mundur untuk siaran akan datang (18 Des 2026, usulan)
- Klik kartu pertandingan akan datang membuka halaman Nonton dalam mode hitung mundur, seperti premiere YouTube: label "Akan tayang", "Dimulai dalam" dengan jam, menit, detik, jam tayang dalam WIB, dan tombol "Ingatkan saya" (butuh login, bisa dibatalkan jadi "Pengingat aktif").
- Judul, liga, dan host di bawah pemutar mengikuti kartu yang diklik. Siaran tanpa host memakai latar gelap, siaran berhost memakai gambar host yang diburamkan.
- Chat dikunci dengan keterangan "Chat dibuka saat siaran dimulai". Kalau hitungan habis: "Siaran akan segera dimulai".
- Prototipe: jam dihitung dari jam perangkat dalam WIB. Jam tayang di data contoh bisa sudah lewat, jadi bila sudah lewat prototipe memakai hitung mundur contoh (25 menit sampai sekitar 2,7 jam) supaya tampilannya tetap terlihat. Produksi memakai jam tayang asli dari data jadwal; setelah jam tayang, halaman beralih ke pemutar live.

## Update 2026-12-18: menu bawah suka hilang di HP asli
- Laporan Alfred: di HP beneran, menu bawah (bottom nav) kadang hilang saat scroll, baru muncul setelah scroll sampai bawah.
- Dugaan (belum bisa direproduksi di desktop): blur kaca + bayangan besar pada elemen fixed dibuang browser HP. Perbaikan: lapisan sendiri (translate3d), bayangan diperkecil, z-index tinggi. Blur kaca tetap dipertahankan atas permintaan Alfred. Kalau masih hilang, opsi cadangan: latar solid tanpa blur.
- Perlu dicek ulang di HP asli. Kalau masih hilang, cek apakah header (juga pakai blur) ikut hilang dan minta info browser (Chrome Android atau Safari iPhone).

## Update 2026-12-18: menu bawah pakai sticky
- Temuan dari screenshot HP asli (Chrome Android dengan toolbar bawah): menu tidak muncul saat halaman baru dibuka, baru muncul setelah scroll ke dasar. Penyebabnya diduga elemen fixed dihitung terhadap viewport besar sebelum toolbar menyesuaikan, jadi menu tertutup toolbar browser.
- Perbaikan: menu bawah jadi `position:sticky; bottom` di akhir halaman (mengikuti area scroll yang kelihatan), bukan fixed. Blur kaca tetap.
- Perlu dites ulang di HP asli.


## Update 2026-12-19: banner promo Beranda (hanya mobile)
- Banner Beranda diganti 3 kreatif baru, urutan: Boxing Day (ke Jadwal), Nikmati 17 cabang olahraga (ke Siaran), Kumpulkan coin (ke Toko koin). Geser otomatis tiap 5 detik, titik penunjuk. Ukuran 1572x716.
- Desktop tidak memakai banner promo karena sudah ada hero preview livestream.
- Urutan dan tautan tiap banner adalah usulan, perlu konfirmasi.


## Update 2026-12-19: iklan pra-tayang dan animasi pertandingan (halaman nonton)
- Setiap membuka nonton.html: iklan GIF 5 detik (bisa diklik, tujuan masih placeholder), lalu animasi sepak bola sederhana (assets/sim.js) sebagai pengganti stream.
- Tamu: gerbang login muncul di detik ke-30 (5 detik iklan + 25 detik animasi). Sudah login: animasi loop tanpa gerbang.
- Preview Beranda tidak melewati iklan; tetap gerbang login 30 detik. Mode hitung mundur (?up=1) tanpa iklan.
- Catatan untuk dev: favorit, pengingat, dan status login di prototipe memakai localStorage (per browser); versi asli harus di server per akun.


## Update 2026-12-19: tautan "Lihat semua" semua ke Siaran Pertandingan
- Semua tautan "Lihat semua" di section olahraga Beranda dan daftar olahraga tambahan sekarang membuka live.html?s=<olahraga>, dengan chip filter olahraga yang sesuai sudah aktif.
- Sebelumnya olahraga tambahan (Basket, Kriket, MMA/UFC, dst) membuka olahraga.html. Halaman itu tidak lagi ditautkan dari mana pun (file dibiarkan, belum dihapus).
