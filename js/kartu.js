// Kartu ringkasan: inti tiap topik dalam kalimat pendek. Contoh soalnya dibuat otomatis dari resep yang sama.
import { PASANG, KELOMPOK, PILIH, URUT_KATA } from './soal/data.js';

const K = (judul, inti, ingat = '') => ({ judul, inti, ingat });
const KARTU = {
  // TK dan kelas awal
  hitungBenda: K('Membilang benda', ['Tunjuk satu benda, sebut satu bilangan.', 'Bilangan terakhir yang kamu sebut adalah banyaknya.'], 'Jangan ada benda yang terlewat atau ditunjuk dua kali.'),
  bandingBanyak: K('Lebih banyak, lebih sedikit', ['Hitung benda di tiap kotak.', 'Bilangan yang lebih besar berarti lebih banyak.'], 'Dengarkan lagi pertanyaannya: yang dicari lebih banyak atau lebih sedikit?'),
  hurufAwal: K('Huruf awal kata', ['Ucapkan nama bendanya pelan-pelan.', 'Bunyi yang pertama terdengar adalah huruf awalnya.']),
  bentuk: K('Bangun datar', ['Lingkaran itu bulat dan tidak punya sudut.', 'Segitiga punya 3 sisi.', 'Persegi punya 4 sisi yang sama panjang.', 'Persegi panjang punya 2 sisi panjang dan 2 sisi pendek.']),
  polaGambar: K('Pola gambar', ['Sebut gambarnya dari kiri ke kanan.', 'Cari bagian yang berulang, lalu teruskan.']),
  tambahKecil: K('Penjumlahan', ['Menjumlahkan berarti menggabungkan.', 'Mulai dari bilangan yang besar, lalu hitung maju.'], '8 + 5: mulai dari 8, maju 5 langkah: 9, 10, 11, 12, 13.'),
  kurangKecil: K('Pengurangan', ['Mengurangi berarti mengambil sebagian.', 'Mulai dari bilangan pertama, lalu hitung mundur.'], '12 − 3: mulai dari 12, mundur 3 langkah: 11, 10, 9.'),
  cerita: K('Soal cerita', ['Baca dua kali. Tandai bilangan dan kata kuncinya.', 'Diberi, membeli lagi: dijumlahkan.', 'Memberikan, hilang: dikurangi.'], 'Periksa jawabanmu: masuk akal atau tidak?'),
  // Bilangan
  nilaiTempat: K('Nilai tempat', ['Nilai sebuah angka tergantung tempatnya.', 'Dari kanan: satuan, puluhan, ratusan, ribuan.', 'Angka 5 di tempat puluhan bernilai 50, bukan 5.'], '10 satuan = 1 puluhan. 10 puluhan = 1 ratusan.'),
  tulisBilangan: K('Membaca dan menulis bilangan', ['Baca dari tempat yang paling besar.', 'Tempat yang tidak disebut diisi angka 0.'], 'Tujuh ratus tiga ditulis 703, bukan 73 atau 7003.'),
  bandingBilangan: K('Membandingkan bilangan', ['Bandingkan dari angka paling kiri.', 'Kalau sama, lanjut ke angka berikutnya.', 'Ujung lancip tanda selalu menghadap bilangan yang lebih kecil.']),
  urutBilangan: K('Mengurutkan bilangan', ['Baca arahnya: dari yang terkecil atau terbesar.', 'Bandingkan dua bilangan, lalu taruh di tempatnya.']),
  tambahSusun: K('Tambah bersusun', ['Tulis satuan lurus dengan satuan.', 'Hitung dari kanan: satuan dulu.', 'Kalau hasilnya 10 atau lebih, simpan 1 ke kolom di kirinya.'], 'Angka yang disimpan harus ikut dijumlahkan.'),
  kurangSusun: K('Kurang bersusun', ['Hitung dari kanan: satuan dulu.', 'Kalau angka atasnya kurang, pinjam 1 dari kolom di kirinya. Nilainya 10.', 'Kolom yang dipinjami berkurang 1.'], 'Jangan menukar: angka atas dikurangi angka bawah, bukan sebaliknya.'),
  kaliDasar: K('Perkalian dasar', ['Perkalian adalah penjumlahan berulang.', '4 × 3 artinya 3 + 3 + 3 + 3.'], 'Urutannya boleh ditukar: 4 × 3 = 3 × 4.'),
  bagiDasar: K('Pembagian dasar', ['Pembagian berarti membagi sama rata.', 'Pembagian adalah kebalikan dari perkalian.'], '12 ÷ 3 = 4, karena 3 × 4 = 12.'),
  ceritaKali: K('Cerita kali dan bagi', ['Kelompok yang isinya sama banyak: dikalikan.', '"Dibagi sama rata": dibagi.']),
  ceritaDua: K('Cerita dua langkah', ['Ada yang harus dihitung lebih dulu.', 'Hitung harga semuanya, baru cari kembaliannya.'], 'Baca lagi yang ditanyakan sebelum menulis jawaban.'),
  kaliSusun: K('Kali bersusun', ['Kalikan mulai dari satuan.', 'Kalau hasilnya 10 atau lebih, simpan puluhannya.', 'Simpanan ditambahkan setelah mengalikan.']),
  kaliDua: K('Kali dua angka', ['Kalikan dengan satuannya dulu.', 'Lalu kalikan dengan puluhannya. Hasilnya geser satu tempat ke kiri.', 'Jumlahkan kedua hasilnya.']),
  porogapit: K('Porogapit', ['Bagi dari angka paling kiri.', 'Urutannya: bagi, kali, kurang, turunkan.', 'Kalau belum cukup dibagi, tulis 0 di hasilnya.'], 'Angka 0 di tengah hasil sering terlupa.'),
  bagiSisa: K('Pembagian bersisa', ['Cari hasil kali terbesar yang tidak melebihi bilangannya.', 'Kurangkan. Yang tertinggal adalah sisanya.'], 'Sisa selalu lebih kecil dari pembaginya.'),
  // Pecahan, desimal, persen
  pecahanGambar: K('Kenal pecahan', ['Angka bawah (penyebut): banyaknya semua bagian yang sama besar.', 'Angka atas (pembilang): bagian yang diwarnai.']),
  pecahanSenilai: K('Pecahan senilai', ['Pecahan senilai ditulis berbeda, tetapi besarnya sama.', 'Kalikan atas dan bawah dengan bilangan yang sama.']),
  pecahanBanding: K('Membandingkan pecahan', ['Penyebut sama: lihat pembilangnya.', 'Penyebut berbeda: samakan dulu penyebutnya.'], 'Penyebut yang besar tidak berarti pecahannya besar. Kue dibagi 8 lebih kecil potongannya daripada dibagi 3.'),
  pecahanTambahSama: K('Tambah dan kurang pecahan sepenyebut', ['Jumlahkan atau kurangkan pembilangnya saja.', 'Penyebutnya tetap.']),
  pecahanTambahBeda: K('Tambah pecahan beda penyebut', ['Samakan penyebutnya dengan KPK.', 'Ubah pembilangnya, lalu jumlahkan.', 'Sederhanakan kalau bisa.']),
  pecahanKali: K('Kali pecahan', ['Atas kali atas, bawah kali bawah.', 'Sederhanakan hasilnya.'], 'Tidak perlu menyamakan penyebut.'),
  pecahanBagi: K('Bagi pecahan', ['Balik pecahan kedua, lalu kalikan.', 'Sederhanakan hasilnya.'], 'Yang dibalik hanya pecahan kedua.'),
  desimalBanding: K('Membandingkan desimal', ['Bandingkan dari angka di depan koma.', 'Kalau sama, lanjut ke persepuluhan, lalu perseratusan.'], 'Boleh menambah 0 di belakang: 0,5 = 0,50. Angka yang lebih panjang belum tentu lebih besar.'),
  desimalTambah: K('Menjumlahkan desimal', ['Tulis koma lurus dengan koma.', 'Tambahkan 0 supaya banyak angkanya sama.', 'Jumlahkan seperti biasa.']),
  persenDari: K('Persen dari bilangan', ['Persen artinya per seratus.', 'Bagi bilangannya dengan 100, lalu kalikan persennya.'], '50% itu setengahnya, 25% seperempatnya, 10% sepersepuluhnya.'),
  diskon: K('Harga setelah diskon', ['Hitung dulu besar potongannya.', 'Harga baru = harga awal − potongan.'], 'Diskon adalah potongan, bukan harga yang dibayar.'),
  // Pengukuran
  kelilingPP: K('Keliling persegi panjang', ['Keliling adalah panjang garis tepinya.', 'Keliling = 2 × (panjang + lebar).']),
  luasPP: K('Luas persegi panjang', ['Luas adalah banyaknya kotak satuan yang menutupi bangun.', 'Luas = panjang × lebar.'], 'Satuan luas memakai persegi, misalnya cm².'),
  luasSegitiga: K('Luas segitiga', ['Segitiga adalah setengah dari persegi panjang yang mengelilinginya.', 'Luas = alas × tinggi ÷ 2.'], 'Tinggi harus tegak lurus dengan alas. Sisi miring bukan tinggi.'),
  volumeBalok: K('Volume balok', ['Volume adalah banyaknya kubus satuan yang memenuhi balok.', 'Volume = panjang × lebar × tinggi.'], 'Satuan volume memakai kubik, misalnya cm³.'),
  'ubahSatuan:panjang': K('Satuan panjang', ['1 km = 1.000 m. 1 m = 100 cm. 1 cm = 10 mm.', 'Ke satuan yang lebih kecil: dikali.', 'Ke satuan yang lebih besar: dibagi.']),
  'ubahSatuan:berat': K('Satuan berat', ['1 ton = 1.000 kg. 1 kg = 10 ons. 1 kg = 1.000 g.', 'Ke satuan yang lebih kecil: dikali.', 'Ke satuan yang lebih besar: dibagi.']),
  'ubahSatuan:waktu': K('Satuan waktu', ['1 minggu = 7 hari. 1 hari = 24 jam.', '1 jam = 60 menit. 1 menit = 60 detik.', 'Ke satuan yang lebih kecil: dikali. Ke yang lebih besar: dibagi.']),
  bacaJam: K('Membaca jam', ['Jarum pendek menunjukkan jam.', 'Jarum panjang menunjukkan menit. Tiap angka berarti 5 menit.'], 'Jarum panjang di angka 6 berarti lewat 30 menit.'),
  lamaWaktu: K('Lama kegiatan', ['Hitung dulu sampai jam penuh berikutnya.', 'Lalu tambahkan sisanya.'], '1 jam = 60 menit, bukan 100 menit.'),
  uang: K('Uang dan kembalian', ['Jumlahkan dulu semua harga.', 'Kembalian = uang yang dibayar − semua harga.']),
  // Bilangan lanjutan dan data
  cariFpb: K('FPB', ['FPB adalah faktor terbesar yang dimiliki kedua bilangan.', 'Tulis faktor tiap bilangan, cari yang sama, ambil yang terbesar.'], 'FPB tidak pernah lebih besar dari bilangannya.'),
  cariKpk: K('KPK', ['KPK adalah kelipatan terkecil yang dimiliki kedua bilangan.', 'Tulis kelipatan tiap bilangan sampai bertemu yang sama.'], 'KPK tidak pernah lebih kecil dari bilangannya.'),
  operasiCampur: K('Operasi campuran', ['Kerjakan yang di dalam kurung dulu.', 'Lalu kali dan bagi, dari kiri.', 'Terakhir tambah dan kurang, dari kiri.']),
  bacaDiagram: K('Membaca diagram batang', ['Baca judulnya, lalu jarak antarangka di sebelah kiri.', 'Dari ujung atas batang, lihat lurus ke angka di kiri.']),
  rataRata: K('Rata-rata', ['Jumlahkan semua nilai.', 'Bagi dengan banyaknya data.']),
  median: K('Median', ['Urutkan dulu dari yang terkecil.', 'Median adalah data yang tepat di tengah.'], 'Lupa mengurutkan adalah kekeliruan yang paling sering.'),
  modus: K('Modus', ['Hitung berapa kali tiap angka muncul.', 'Modus adalah angka yang paling sering muncul.']),
  pola: K('Pola bilangan', ['Cari beda dua bilangan yang bersebelahan.', 'Pastikan bedanya tetap, lalu teruskan.']),
  // SMP
  bulatTambah: K('Menjumlahkan bilangan bulat', ['Di garis bilangan, menambah berarti bergerak ke kanan.', 'Menambah bilangan negatif berarti bergerak ke kiri.'], 'Tanda berbeda: kurangkan angkanya, lalu ikuti tanda milik angka yang lebih besar.'),
  bulatKurang: K('Mengurangkan bilangan bulat', ['Mengurangi sama dengan menambah lawannya.', '5 − (−3) sama dengan 5 + 3.']),
  bulatKali: K('Mengalikan bilangan bulat', ['Tanda sama: hasilnya positif.', 'Tanda berbeda: hasilnya negatif.']),
  perbandingan: K('Perbandingan', ['Perbandingan 2 : 3 berarti ada 2 + 3 = 5 bagian.', 'Cari nilai satu bagian, lalu kalikan.']),
  skala: K('Skala peta', ['Skala 1 : 100.000 berarti 1 cm di peta mewakili 100.000 cm.', 'Jarak sebenarnya = jarak di peta × angka skala.'], '100.000 cm = 1 km.'),
  kecepatan: K('Jarak dan kecepatan', ['Jarak = kecepatan × waktu.', 'Samakan dulu satuannya: km/jam berpasangan dengan jam.']),
  sukuSejenis: K('Suku sejenis', ['Suku sejenis punya variabel yang sama.', 'Hanya suku sejenis yang boleh digabung.'], '3x + 2x = 5x, tetapi 3x + 2 tidak bisa digabung.'),
  substitusi: K('Mengganti variabel', ['Ganti huruf dengan nilainya.', '4x berarti 4 dikali x.']),
  persamaan: K('Persamaan linear', ['Kedua ruas seperti timbangan yang seimbang.', 'Apa yang dilakukan di satu ruas harus dilakukan juga di ruas lain.'], 'Periksa: masukkan jawabanmu ke persamaan semula.'),
  sudutPelurus: K('Sudut berpelurus', ['Dua sudut yang membentuk garis lurus berjumlah 180°.', 'Kurangkan sudut yang diketahui dari 180°.']),
  sudutSegitiga: K('Sudut segitiga', ['Jumlah ketiga sudut segitiga selalu 180°.', 'Jumlahkan yang diketahui, lalu kurangkan dari 180°.']),
  pythagoras: K('Teorema Pythagoras', ['Berlaku pada segitiga siku-siku.', 'Kuadrat sisi miring = jumlah kuadrat kedua sisi lainnya.'], 'Sisi miring selalu yang terpanjang, letaknya di depan sudut siku-siku.'),
  gradien: K('Gradien garis', ['Gradien menunjukkan kemiringan garis.', 'Gradien = perubahan tegak ÷ perubahan mendatar.'], 'Naik ke kanan: positif. Turun ke kanan: negatif.'),
  fungsi: K('Nilai fungsi', ['f(x) = 2x + 1 berarti: masukkan x, kalikan 2, tambah 1.', 'Ganti setiap x dengan bilangan yang diminta.']),
  spldv: K('Dua persamaan dua variabel', ['Cari nilai x dan y yang cocok untuk kedua persamaan.', 'Jumlahkan atau kurangkan kedua persamaan supaya satu variabel habis.']),
  peluang: K('Peluang', ['Peluang = banyaknya kejadian yang dimaksud ÷ banyaknya semua kemungkinan.', 'Nilainya antara 0 (mustahil) dan 1 (pasti).']),
  polaRumus: K('Suku ke-n', ['Cari beda tiap suku.', 'Suku ke-n = beda × n, lalu sesuaikan dengan suku pertama.'], 'Periksa rumusmu dengan n = 1.'),
  pangkatKali: K('Sifat pangkat', ['Dikali: pangkatnya dijumlahkan.', 'Dibagi: pangkatnya dikurangkan.'], 'Hanya berlaku kalau bilangan pokoknya sama.'),
  sederhanaAkar: K('Menyederhanakan akar', ['Pecah menjadi bilangan kuadrat × bilangan lain.', 'Bilangan kuadratnya keluar dari akar.']),
  faktorKuadrat: K('Memfaktorkan bentuk kuadrat', ['Untuk x² + bx + c, cari dua bilangan.', 'Jumlahnya harus b, hasil kalinya harus c.']),
  kesebangunan: K('Kesebangunan', ['Bangun yang sebangun bentuknya sama, ukurannya boleh berbeda.', 'Semua sisinya dikali dengan bilangan yang sama.'], 'Sisi dikali, bukan ditambah.'),
  volumeTabung: K('Volume tabung', ['Hitung dulu luas alasnya: π × r × r.', 'Volume = luas alas × tinggi.']),
  luasLingkaran: K('Luas lingkaran', ['Luas = π × r × r. Huruf r adalah jari-jari.', 'Jari-jari adalah setengah dari diameter.'], 'Kalau jari-jarinya kelipatan 7, pakai π = 22/7.'),
  // IPA
  ceritaPecahan: K('Cerita pecahan', ['Penyebut menunjukkan dibagi menjadi berapa bagian sama besar.', 'Bagi dulu dengan penyebut, lalu kalikan dengan pembilang.'], 'Baca lagi: yang ditanyakan bagian yang dipakai atau sisanya?'),
  untungRugi: K('Untung dan rugi', ['Untung: harga jual lebih tinggi daripada harga beli.', 'Rugi: harga jual lebih rendah daripada harga beli.', 'Persentasenya dihitung dari harga beli.']),
  translasi: K('Translasi (pergeseran)', ['Kanan menambah x, kiri mengurangi x.', 'Atas menambah y, bawah mengurangi y.'], 'Bentuk dan ukuran benda tidak berubah saat digeser.'),
  pencerminan: K('Pencerminan', ['Terhadap sumbu X: (x, y) menjadi (x, −y).', 'Terhadap sumbu Y: (x, y) menjadi (−x, y).', 'Terhadap garis y = x: (x, y) menjadi (y, x).', 'Terhadap titik asal: (x, y) menjadi (−x, −y).']),
  ubahSuhu: K('Mengubah satuan suhu', ['F = 9/5 × C + 32.', 'R = 4/5 × C.', 'K = C + 273.'], 'Air membeku pada 0 °C, 32 °F, dan 273 K.'),
  usaha: K('Usaha', ['Usaha = gaya × perpindahan.', 'Satuannya joule (J). 1 J = 1 N × 1 m.'], 'Mendorong tembok yang tidak bergerak tidak menghasilkan usaha.'),
  gelombang: K('Cepat rambat gelombang', ['Cepat rambat = frekuensi × panjang gelombang.', 'Frekuensi adalah banyaknya getaran tiap detik, satuannya hertz (Hz).']),
  energiListrik: K('Energi listrik', ['Energi = daya × waktu.', 'Daya dalam watt dan waktu dalam jam menghasilkan watt-jam (Wh).'], '1.000 Wh = 1 kWh.'),
  massaJenis: K('Massa jenis', ['Massa jenis menunjukkan kepadatan suatu zat.', 'Massa jenis = massa ÷ volume.'], 'Benda tenggelam di air kalau massa jenisnya lebih dari 1 g/cm³.'),
  newton: K('Hukum II Newton', ['Gaya membuat benda dipercepat.', 'Gaya = massa × percepatan. Satuannya newton (N).']),
  tekanan: K('Tekanan', ['Tekanan = gaya ÷ luas bidang tekan. Satuannya pascal (Pa).', 'Makin sempit bidangnya, makin besar tekanannya.'], 'Itu sebabnya pisau yang tajam lebih mudah memotong.'),
  ohm: K('Hukum Ohm', ['Tegangan = kuat arus × hambatan.', 'Tegangan diukur dalam volt, arus dalam ampere, hambatan dalam ohm.']),
  // Bahasa Indonesia
  sukuKata: K('Suku kata', ['Ucapkan kata sambil bertepuk.', 'Satu tepukan berarti satu suku kata.']),
  susunSuku: K('Menyusun suku kata', ['Ucapkan tiap suku kata.', 'Gabungkan sampai menjadi kata yang kamu kenal.']),
  kataBaku: K('Kata baku', ['Kata baku ditulis sesuai Kamus Besar Bahasa Indonesia (KBBI).', 'Cara mengucapkan sehari-hari belum tentu cara menulis yang baku.'], 'Ragu? Cari katanya di KBBI Daring.'),
  imbuhanMe: K('Imbuhan me-', ['Awalan me- berubah menjadi mem-, men-, meny-, atau meng- mengikuti huruf depannya.', 'Huruf k, p, t, dan s luluh (hilang).'], 'tulis → menulis, sapu → menyapu, pukul → memukul, kirim → mengirim.'),
  // Bahasa Inggris
  tobe: K('To be: am, is, are', ['I → am.', 'He, she, it, atau satu benda → is.', 'You, we, they, atau banyak benda → are.']),
  presentS: K('Simple present', ['Dipakai untuk kebiasaan.', 'He, she, it: kata kerja ditambah -s atau -es.', 'I, you, we, they: kata kerja tetap.'], 'study → studies, go → goes, watch → watches.'),
  past: K('Simple past', ['Dipakai untuk kejadian yang sudah lewat.', 'Kata kerja beraturan ditambah -ed.', 'Kata kerja tak beraturan harus dihafal.'], 'go → went, eat → ate, buy → bought, see → saw.'),
  lebihDari: K('Membandingkan dengan than', ['Kata sifat pendek ditambah -er: taller, faster.', 'Kata sifat panjang memakai more: more beautiful.'], 'good → better, bad → worse.'),
  sedang: K('Present continuous', ['Dipakai untuk hal yang sedang terjadi.', 'am, is, atau are + kata kerja -ing.'], 'write → writing, run → running.'),
  pasif: K('Passive voice', ['Subjeknya dikenai pekerjaan.', 'to be + kata kerja bentuk ketiga.', 'Pelakunya disebut setelah by.'], 'Rina wrote the letter → The letter was written by Rina.'),
  letak: K('Prepositions of place', ['in = di dalam, on = di atas, under = di bawah.', 'next to = di samping, behind = di belakang.']),
  // Kumpulan soal pilihan dan susunan
  'pilih:kapital': K(PILIH.kapital.topik, ['Huruf kapital dipakai di awal kalimat dan untuk nama orang, tempat, hari, dan bulan.', 'Kalimat berita diakhiri titik, kalimat tanya tanda tanya, seruan tanda seru.']),
  'pilih:kataDepan': K(PILIH.kataDepan.topik, ['di, ke, dari dipisah kalau menunjukkan tempat: di rumah, ke pasar.', 'Awalan di- disambung kalau menunjukkan pekerjaan: dimakan, ditulis.'], 'Coba ganti dengan "me-". Kalau bisa (ditulis → menulis), berarti disambung.'),
  'pilih:idePokok': K(PILIH.idePokok.topik, ['Ide pokok adalah hal utama yang dibicarakan paragraf.', 'Kalimat lain bertugas menjelaskan ide pokok itu.'], 'Letaknya bisa di awal, di akhir, atau tersirat.'),
  'pilih:hubung': K(PILIH.hubung.topik, ['karena: sebab. sehingga: akibat.', 'tetapi: pertentangan. atau: pilihan. agar: tujuan.']),
  'pilih:cahaya': K(PILIH.cahaya.topik, ['Cahaya merambat lurus, dapat dipantulkan, dibiaskan, dan diuraikan.', 'Bunyi berasal dari benda yang bergetar dan memerlukan zat perantara.']),
  'pilih:hidup': K(PILIH.hidup.topik, ['Makhluk hidup bernapas, makan, tumbuh, bergerak, berkembang biak, dan peka terhadap rangsang.', 'Benda yang bergerak belum tentu hidup.']),
  'pilih:listrik': K(PILIH.listrik.topik, ['Rangkaian seri punya satu jalur. Satu lampu putus, semua padam.', 'Rangkaian paralel punya banyak jalur. Satu lampu putus, yang lain tetap menyala.']),
  'pilih:rukun': K(PILIH.rukun.topik, ['Berbeda suku, bahasa, dan agama, tetapi tetap satu bangsa.', 'Gotong royong berarti bekerja bersama untuk kepentingan bersama.']),
  'pilih:aturan': K(PILIH.aturan.topik, ['Aturan membuat hidup tertib dan rukun.', 'Aturan berlaku untuk semua, juga untuk kita sendiri.']),
  'pilih:lahirPancasila': K(PILIH.lahirPancasila.topik, ['1 Juni 1945: istilah Pancasila disampaikan dalam sidang BPUPKI.', '22 Juni 1945: Panitia Sembilan menghasilkan Piagam Jakarta.', '18 Agustus 1945: PPKI mengesahkan UUD 1945.']),
  'pilih:magnet': K(PILIH.magnet.topik, ['Magnet menarik besi, baja, nikel, dan kobalt.', 'Kutub yang sama tolak-menolak, kutub yang berbeda tarik-menarik.']),
  'pilih:siklusAir': K(PILIH.siklusAir.topik, ['Evaporasi: air menguap. Kondensasi: uap menjadi titik air.', 'Presipitasi: hujan turun. Infiltrasi: air meresap ke tanah.']),
  'pilih:dialog': K(PILIH.dialog.topik, ['Dengarkan kata tanyanya: what, where, how, atau can.', 'Jawabannya harus cocok dengan yang ditanyakan.']),
  'urutKata:kalimat': K(URUT_KATA.kalimat.topik, ['Mulai dari siapa.', 'Lanjutkan dengan melakukan apa.', 'Akhiri dengan di mana atau kapan.']),
  'urutKata:sentence': K(URUT_KATA.sentence.topik, ['Urutannya: siapa, kata kerja, apa, lalu di mana atau kapan.']),
  'urutKata:rantai': K(URUT_KATA.rantai.topik, ['Rantai makanan selalu dimulai dari produsen (tumbuhan).', 'Anak panahnya berarti "dimakan oleh".']),
};
// Pengantar untuk kumpulan pasangan dan kelompok; tabelnya diambil langsung dari data.
const PENGANTAR = {
  lawan: 'Lawan kata adalah kata yang artinya berlawanan.', sinonim: 'Persamaan kata (sinonim) adalah kata yang artinya sama atau hampir sama.', ungkapan: 'Arti ungkapan tidak diambil dari kata demi katanya.',
  indra: 'Kita mengenali dunia lewat lima alat indra.', organ: 'Tiap organ punya tugas sendiri.', ubahWujud: 'Benda bisa berubah wujud karena panas atau dingin.', planet: 'Delapan planet mengelilingi Matahari.', ibuKota: 'Ibu kota provinsi adalah pusat pemerintahannya.',
  lambangSila: 'Tiap sila punya lambang di perisai Garuda.', bunyiSila: 'Hafalkan urutan dan bunyinya.', tarian: 'Tiap daerah punya tari khasnya.', rumahAdat: 'Bentuk rumah adat mengikuti alam dan kebiasaan daerahnya.',
  besaran: 'Besaran pokok punya satuan yang dipakai di seluruh dunia.', organel: 'Sel seperti pabrik kecil: tiap bagian punya tugas.', peristiwa: 'Urutan peristiwa menuju dan sesudah kemerdekaan.',
};

export const kunciKartu = (resep, p = {}) => [`${resep}:${p.set || p.jenis}`, resep].find((k) => KARTU[k]);
/** Kartu untuk satu topik: { judul, inti[], ingat, tabel? | kelompok? }. */
export function kartu(resep, p = {}) {
  if (resep === 'pasangan') { const S = PASANG[p.set]; return { judul: S.topik, inti: [S.inggris ? 'Ketuk kata untuk mendengar ucapannya.' : S.pengantar || PENGANTAR[p.set]], ingat: '', tabel: S }; }
  if (resep === 'kelompok') { const S = KELOMPOK[p.set]; return { judul: S.topik, inti: [], ingat: '', kelompok: S.grup }; }
  if (resep === 'pilih' && PILIH[p.set].inti) { const S = PILIH[p.set]; return K(S.topik, S.inti, S.ingat); }
  return KARTU[kunciKartu(resep, p)];
}
export const judulTopik = (resep, p) => kartu(resep, p).judul;
