# Jejak Kancil

Aplikasi web latihan soal untuk TK sampai kelas 9. Setiap jawaban yang keliru ditelusuri sampai ketemu di langkah mana kelirunya.

Isinya 128 bab, 459 misi, dan 38 lab interaktif yang semuanya 3D satu layar penuh, ditambah ringkasan bab, PR Kancil, ujian bab, latihan STS, SAS, dan TKA, rapor, paspor cap, serta lembar latihan untuk dicetak. Semua kode, gambar, soal, dan tulisannya dibuat baru untuk proyek ini.

## Menjalankan

Cara termudah: buka `rilis/jejak-kancil.html` di peramban. Satu berkas itu memuat semuanya dan jalan tanpa internet.

Untuk mengubah isinya, pakai Node.js 22 atau lebih baru:

```bash
npm run mulai
```

Lalu buka http://localhost:4173.

Untuk memasangnya di internet, unggah `index.html`, `manifest.webmanifest`, `sw.js`, serta folder `css`, `font`, `gambar`, dan `js` ke hosting statis mana pun. Tidak ada tahap build, basis data, atau server.

## Mengganti nama dan identitas

1. `js/konfig.js`: nama situs, nama sekolah atau lembaga, kontak, alamat tombol Tanya lewat WhatsApp, jumlah soal, dan lama ujian.
2. `index.html` dan `manifest.webmanifest`: judul tab, deskripsi, dan nama saat dipasang di ponsel.
3. `js/gambar.js`: gambar Kancil dan pulau. `css/gaya.css` baris atas: warna dan huruf.

Jangan ubah `kunciSimpan` di `js/konfig.js` setelah situs dipakai anak, karena kemajuan lama tidak akan terbaca.

## Letak isinya

| Bagian | Berkas |
| --- | --- |
| Daftar kelas, bab, dan misi | `js/kurikulum.js` |
| Pembuat soal matematika | `js/soal/mtk-sd.js`, `js/soal/mtk-smp.js` |
| Kumpulan soal IPAS, bahasa, dan Pancasila | `js/soal/data.js`, `js/soal/data-tambahan.js` |
| Soal bacaan (teks pendek dan pertanyaannya) | `js/soal/data-bacaan.js` |
| Ringkasan tiap topik | `js/kartu.js` |
| Lab interaktif | `js/lab/` |
| Peta Indonesia dan dunia untuk lab IPS | `js/peta/` |
| Lab 3D. Mesin pelajaran SD di `kelas.js`, adegannya di `hitung.js`, `smp.js`, dan `alam.js` | `js/tiga/` |
| Materi 32 lab terpandu: kalimat Kancil, tugas, dan soalnya | `js/lab/materi.js` |
| Data enam lab sejarah dan budaya: nama, kalimat, dan provinsinya | `js/lab/nusantara.js` |
| Mesin galeri 3D: benda satu per satu, deretan, boneka, dan papan peta | `js/tiga/galeri.js` |
| Materi terpandu lab pencernaan dan peredaran darah | `js/lab/pelajaran.js` |
| Suara Kancil: naskah, rekaman, dan alat perekamnya | `js/lab/naskah.js`, `js/lab/naskah-ips.js`, `suara/kancil/`, `alat/rekam-suara.py` |
| Suara soal TK sampai kelas 6: penyusun ucapan, rekaman, dan alatnya | `js/soal/ucapan.js`, `suara/soal/`, `alat/naskah-soal.mjs`, `alat/rekam-soal.py` |
| Halaman | `js/tampil/` |
| Penyimpanan kemajuan | `js/simpan.js` |
| Penyu pembawa pulau dan rakit di beranda | `js/tiga/penyu.js`, gambar diamnya di `gambar/beranda/` |
| Laut yang bergerak (WebGL) | `js/laut.js` |
| Jeda gerak, sapuan ombak, percikan | `js/gerak.js`, `js/hidup.js`, bagian "Gerak" di `css/gaya.css` |

Contoh satu soal di `js/soal/data.js`. Setiap pilihan yang salah membawa alasannya, dan `l` berisi langkah berpikirnya:

```js
{ t: 'Saat guru menjelaskan, kita …',
  b: 'mendengarkan dengan tenang',
  s: [['mengobrol dengan teman', 'Teman lain jadi terganggu.'],
      ['berlari di kelas', 'Berlari di kelas bisa berbahaya.'],
      ['makan jajanan', 'Makan ada waktunya, yaitu saat istirahat.']],
  l: ['Ingat aturan di kelas.', 'Kalau tenang, semua bisa mendengar.', 'Jadi kita <b>mendengarkan dengan tenang</b>.'] }
```

## Memeriksa dan merilis

Jalankan setelah mengubah soal. Ujinya menghitung ulang kunci jawaban dan memeriksa setiap bab:

```bash
npm run uji
```

Jalankan setelah mengubah adegan lab 3D. Alat ini memainkan setiap langkah dan melaporkan tokoh yang menembus benda lain (butuh Playwright dan `npm run mulai` yang sedang berjalan):

```bash
npm run cek-lab
```

Membuat ulang versi satu berkas (mengunduh esbuild dari npm pada pemakaian pertama):

```bash
npm run satukan
```

## Menyalakan login dan Akses Keluarga

Tombol Masuk memakai `akun` di `js/konfig.js`. Selama `jualan` belum `true`, semua bab terbuka dan halaman pembayaran tidak muncul. Selama `daftarBuka` belum `true`, hanya akun yang sudah ada yang bisa masuk, karena email konfirmasi butuh SMTP sendiri di Supabase. Untuk menyalakan semuanya:

1. Buat proyek di Supabase, lalu jalankan `server/skema.sql` di SQL Editor.
2. Di Authentication, isi Site URL dan Redirect URL dengan alamat situs ini, dan pakai kata sandi minimal 8 huruf. Pasang SMTP sendiri, karena email bawaan Supabase sangat dibatasi.
3. Buat akun pengelola lewat situs, lalu tambahkan ke tabel `pengelola` di SQL Editor: `insert into public.pengelola select id from auth.users where email = 'EMAIL_PENGELOLA';`
4. Isi `akun.url` dan `akun.kunci` (publishable key) di `js/konfig.js`. Jangan pernah menaruh secret key di repo.

5. Pasang dua Edge Function dari `server/fungsi`: `bayar` dan `midtrans-notif`, keduanya dengan `verify_jwt` mati karena pemeriksaannya ada di dalam. Isi secret `MIDTRANS_SERVER_KEY`. Kalau Signature Secret Key di dashboard Midtrans berbeda dari Server Key, isi juga `MIDTRANS_SIGNATURE_KEY`. Kunci bernama `midtrans_server_key` di Vault didahulukan bila ada. Hapus kunci itu saat pindah ke produksi supaya secret yang dipakai. Setelah uji coba selesai, ganti dengan kunci produksi dan isi `MIDTRANS_MODE` dengan `produksi`.
6. Alamat notifikasi Midtrans dikirim bersama tiap transaksi oleh fungsi `bayar`, jadi tidak perlu diisi di dashboard.

Jangan membuka penjualan saat Midtrans masih mode sandbox: pembayaran percobaan ikut membuka akses. Pesanan Midtrans aktif sendiri. Pesanan transfer yang menunggu muncul di `#pengelola`. Cocokkan uangnya, lalu tekan Aktifkan. Masa akses dijaga di server, tetapi soalnya sendiri ada di berkas situs, jadi orang yang paham teknis masih bisa membukanya tanpa membayar.

## Yang perlu diketahui

- Kemajuan disimpan di peramban pada perangkat yang dipakai. Setelah masuk, kemajuannya ikut tersimpan di akun. Cadangan bisa disimpan dan dipulihkan dari halaman Orang tua dan guru.
- Urutan babnya disusun dari topik yang umum diajarkan per kelas, tidak mengikuti satu buku resmi. Minta guru memeriksanya sebelum dipakai sebagai bahan ajar utama.
- Matematika paling lengkap (46 bab). IPAS 23 bab, Bahasa Indonesia 26, Bahasa Inggris 17, Pendidikan Pancasila 16.
- Soal TK sampai kelas 6 dibacakan dari rekaman. Mulai kelas 7, suara pembacanya memakai suara bawaan perangkat, jadi mutunya berbeda-beda.

Huruf Baloo 2 dan Andika memakai SIL Open Font License. Lisensinya ada di `font/LISENSI-OFL.txt`.

## Tombol Tanya lewat WhatsApp

Nomornya tidak ditulis di situs. Tombolnya membuka Edge Function `tanya` (`server/fungsi/tanya`), yang membaca nomor dari Supabase Vault dengan nama `nomor_wa` lalu meneruskan ke WhatsApp. Untuk mengganti nomor, ubah isi `nomor_wa` di Vault dengan format `62…`.

## Hitungan pengunjung

Akun yang ada di tabel `pengelola` bisa membuka `#pengunjung`. Yang tercatat hanya jumlah per hari untuk tiga langkah: membuka halaman depan, mulai belajar, dan menyelesaikan satu misi (`js/hitung.js`, tabel `kunjungan`), dipisah menurut asalnya. Asal dibaca dari tautan bertanda, misalnya `?dari=tiktok` (juga `instagram`, `whatsapp`, `threads`, `youtube`). Tautan siap salin ada di halaman itu. Tidak ada nama, alamat internet, atau kode pengenal yang disimpan di tabel itu.

## Bahan pihak ketiga

- [three.js](https://threejs.org) (lisensi MIT, `pustaka/LISENSI-three.txt`) untuk lab 3D.
- Citra Bumi siang, malam, dan relief: NASA Blue Marble dan Black Marble (domain publik), diperkecil dari paket three-globe.
- Citra permukaan Bulan: NASA LROC (domain publik), diperkecil dari paket globe.gl.
- Batas kabupaten, kota, dan provinsi Indonesia: [geoBoundaries](https://www.geoboundaries.org) IDN ADM2, sumber Badan Pusat Statistik (BPS), lisensi [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). Bentuknya disederhanakan, lalu kabupaten dan kotanya digabung menjadi 38 provinsi.
- Batas negara di dunia: [Natural Earth](https://www.naturalearthdata.com) (domain publik), disederhanakan.

Peta di lab dibuat untuk belajar. Peta ini bukan peta resmi dan tidak menjadi acuan batas wilayah.

Suara Kancil adalah suara sintetis, bukan rekaman orang. Dibuat dengan [Supertonic 3](https://github.com/supertone-inc/supertonic) dari Supertone Inc. Setelah mengubah kalimat di `js/lab/pelajaran.js` atau `js/lab/materi.js`, jalankan lagi `alat/rekam-suara.py`.
