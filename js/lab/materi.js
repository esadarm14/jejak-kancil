// Materi lab 3D untuk SD. Kancil menerangkan, anak menggerakkan bendanya, lalu mencoba sendiri.
// Langkah: { k: keadaan adegan, teks, tunjuk?: [[titik, label]], aksi?, perlu?, hasil?, opsi?, benar?, jelas?, coba?, lanjut? }
// coba: tantangan bebas; syaratnya diperiksa oleh adegannya di js/tiga.
const dua = (belajar, coba, nama = 'Coba sendiri') => [{ nama: 'Belajar', langkah: belajar }, { nama, langkah: coba }];

export const MATERI = {
  keranjang: { tamat: 'Hebat, keranjangmu penuh! Kamu sudah bisa menghitung sampai belasan.', topik: dua([
    { k: 'awal', teks: 'Halo, aku Kancil! Hari ini kita memetik apel. Tiap apel yang masuk, kita hitung bersama.', lanjut: 'Ayo petik' },
    { k: 'kosong', teks: 'Petik lima apel. Lihat angkanya bertambah satu setiap kali apel masuk.', aksi: 'Petik satu', perlu: 5, hasil: 'Satu, dua, tiga, empat, lima. Ada lima apel di keranjang.' },
    { k: 'lima', teks: 'Kalau aku memetik satu lagi, apelnya jadi berapa?', opsi: ['6', '4', '10'], benar: 0, jelas: 'Setelah lima adalah enam.' },
    { k: 'lima', teks: 'Petik lima lagi sampai satu baris penuh.', aksi: 'Petik satu', perlu: 5, hasil: 'Satu baris penuh berisi sepuluh apel.' },
    { k: 'sepuluh', teks: 'Sekarang isi baris kedua. Petik tiga apel lagi.', aksi: 'Petik satu', perlu: 3, hasil: 'Sepuluh dan tiga menjadi tiga belas.' }], [
    { k: 'kosong', coba: 8, teks: 'Sekarang kamu sendiri. Isi keranjangnya dengan delapan apel.', hasil: 'Tepat, ada delapan apel!' },
    { k: 'delapan', coba: 6, teks: 'Kelebihan! Kembalikan dua apel supaya sisanya enam.', hasil: 'Delapan dikurangi dua sama dengan enam.' },
    { k: 'sepuluh', coba: 15, teks: 'Terakhir. Buat isinya lima belas apel.', hasil: 'Satu baris penuh, lalu lima lagi. Itu lima belas!' }]) },
  blok: { tamat: 'Selesai! Sepuluh satuan jadi satu puluhan, sepuluh puluhan jadi satu ratusan.', topik: dua([
    { k: 'satuan', teks: 'Halo! Kubus kecil ini namanya satuan. Satu kubus nilainya satu.', tunjuk: [['satuan', 'Satuan']] },
    { k: 'sembilan', teks: 'Di sini ada sembilan kubus. Tambahkan satu lagi, lalu perhatikan apa yang terjadi.', aksi: 'Tambah satu', perlu: 1, hasil: 'Sepuluh satuan menempel menjadi satu batang. Namanya satu puluhan.', tunjuk: [['puluhan', 'Puluhan']] },
    { k: 'puluh3', teks: 'Sekarang ada tiga batang puluhan dan empat satuan. Bilangan berapa ini?', opsi: ['34', '43', '7'], benar: 0, jelas: 'Tiga puluhan nilainya tiga puluh, ditambah empat menjadi tiga puluh empat.' },
    { k: 'puluh9', teks: 'Ada sembilan batang puluhan. Tambahkan satu batang lagi.', aksi: 'Tambah puluhan', perlu: 1, hasil: 'Sepuluh puluhan menyatu menjadi satu lempeng. Namanya satu ratusan.', tunjuk: [['ratusan', 'Ratusan']] }], [
    { k: 'kosong', coba: 52, teks: 'Buat bilangan 52 dengan batang dan kubus.', hasil: 'Lima puluhan dan dua satuan. Itu lima puluh dua!' },
    { k: 'kosong', coba: 126, teks: 'Sekarang buat bilangan 126.', hasil: 'Satu ratusan, dua puluhan, enam satuan. Tepat!' },
    { k: 'isi126', teks: 'Pada bilangan 126, angka 2 nilainya berapa?', opsi: ['20', '2', '200'], benar: 0, jelas: 'Angka dua ada di tempat puluhan, jadi nilainya dua puluh.' }]) },
  pinjam: { tamat: 'Mantap! Kalau satuannya kurang, pecah satu puluhan dulu.', topik: dua([
    { k: 's43', teks: 'Halo! Kita mau menghitung 43 dikurangi 15. Ini 43: empat batang puluhan dan tiga satuan.', tunjuk: [['puluhan', '4 puluhan'], ['satuan', '3 satuan']] },
    { k: 's43', teks: 'Kita harus mengambil lima satuan. Yang ada hanya tiga. Apa yang bisa kita lakukan?', opsi: ['Pecah satu puluhan', 'Ambil tiga saja'], benar: 0, jelas: 'Satu puluhan bisa ditukar dengan sepuluh satuan.' },
    { k: 's43', teks: 'Ayo pecah satu batang puluhan.', aksi: 'Pecah puluhan', perlu: 1, hasil: 'Sekarang ada tiga puluhan dan tiga belas satuan. Nilainya tetap 43.' },
    { k: 'pecah', teks: 'Satuannya sudah cukup. Ambil lima satuan ke dalam kotak.', aksi: 'Ambil satuan', perlu: 5, hasil: 'Tiga belas diambil lima, sisanya delapan.' },
    { k: 'ambil5', teks: 'Lalu ambil satu puluhan.', aksi: 'Ambil puluhan', perlu: 1, hasil: 'Semuanya sudah diambil: satu puluhan dan lima satuan.' },
    { k: 'sisa', teks: 'Lihat yang tersisa di meja. Jadi 43 dikurangi 15 berapa?', opsi: ['28', '32', '38'], benar: 0, jelas: 'Sisanya dua puluhan dan delapan satuan.' }], [
    { k: 's52', coba: 27, teks: 'Sekarang kamu sendiri. Hitung 52 dikurangi 27. Pindahkan dua puluhan dan tujuh satuan ke kotak.', hasil: '52 dikurangi 27 sama dengan 25.' },
    { k: 's61', coba: 34, teks: 'Satu lagi: 61 dikurangi 34.', hasil: '61 dikurangi 34 sama dengan 27.' }]) },
  kebun: { tamat: 'Kebunnya tumbuh subur! Perkalian adalah penjumlahan berulang.', topik: dua([
    { k: 'kosong', teks: 'Halo! Kita akan menanam bibit berbaris-baris. Tiap baris berisi empat bibit.', lanjut: 'Mulai menanam' },
    { k: 'kosong', teks: 'Tanam tiga baris, satu per satu. Lihat papan jumlahnya.', aksi: 'Tanam satu baris', perlu: 3, hasil: 'Empat, delapan, dua belas. Empat tambah empat tambah empat sama dengan dua belas.' },
    { k: 'tiga', teks: 'Tiga baris, tiap baris empat bibit. Kita menulisnya …', opsi: ['3 × 4', '4 + 3', '3 × 3'], benar: 0, jelas: 'Tiga kali empat artinya empat diambil tiga kali.' },
    { k: 'tiga', teks: 'Sekarang putar kebunnya. Apakah banyak bibitnya berubah?', aksi: 'Putar kebun', perlu: 1, hasil: 'Sekarang empat baris, tiap baris tiga. Hasilnya tetap dua belas.' }], [
    { k: 'mulai', coba: [0, 0, 15], teks: 'Buat kebun yang isinya 15 bibit.', hasil: 'Tepat, ada lima belas bibit!' },
    { k: 'mulai', coba: [0, 0, 24], teks: 'Sekarang buat 24 bibit. Ada beberapa cara, pilih yang kamu suka.', hasil: 'Betul, 24 bibit! Cara lain juga bisa, misalnya 3 kali 8 atau 4 kali 6.' },
    { k: 'mulai', coba: [4, 4, 16], teks: 'Terakhir. Buat 16 bibit, dengan banyak baris dan isi tiap baris yang sama.', hasil: 'Empat kali empat sama dengan enam belas. Bentuknya persegi!' }]) },
  pecahan: { tamat: 'Kuenya habis dibagi adil! Pecahan adalah bagian dari satu benda utuh.', topik: dua([
    { k: 'utuh', teks: 'Halo! Ini satu kue utuh. Aku mau membaginya dengan temanku, sama besar.' },
    { k: 'utuh', teks: 'Potong kuenya menjadi dua bagian yang sama.', aksi: 'Potong', perlu: 1, hasil: 'Tiap bagian namanya setengah, atau satu per dua.' },
    { k: 'dua', teks: 'Kue yang satu lagi sama besar. Potong dua kali supaya jadi empat bagian.', aksi: 'Potong', perlu: 2, hasil: 'Sekarang ada empat bagian. Tiap bagian namanya seperempat, atau satu per empat.' },
    { k: 'banding', teks: 'Mana yang lebih besar, satu per dua atau satu per empat?', opsi: ['Satu per dua', 'Satu per empat'], benar: 0, jelas: 'Makin banyak potongannya, makin kecil tiap bagiannya.' },
    { k: 'banding', teks: 'Ambil dua potong dari kue yang dipotong empat, lalu bandingkan dengan setengah.', aksi: 'Ambil sepotong', perlu: 2, hasil: 'Ternyata sama besar! Dua per empat sama dengan satu per dua.' }], [
    { k: 'bebas', coba: [3, 4], teks: 'Ambil tiga per empat kue. Atur dulu banyak potongannya, lalu ambil.', hasil: 'Kuenya dipotong empat, diambil tiga. Itu tiga per empat.' },
    { k: 'bebas', coba: [2, 6], teks: 'Sekarang ambil dua per enam kue.', hasil: 'Tepat! Dua per enam sama besar dengan satu per tiga.' }]) },
  petak: { tamat: 'Petaknya selesai! Luas adalah isinya, keliling adalah panjang tepinya.', topik: dua([
    { k: 'kosong', teks: 'Halo! Ini halaman berbentuk persegi panjang. Panjangnya empat meter dan lebarnya tiga meter.', tunjuk: [['panjang', '4 meter'], ['lebar', '3 meter']] },
    { k: 'kosong', teks: 'Kita tutup dengan ubin. Satu ubin luasnya satu meter persegi. Pasang baris demi baris.', aksi: 'Pasang sebaris', perlu: 3, hasil: 'Ada 12 ubin, jadi luasnya 12 meter persegi. Cepatnya, 4 kali 3.' },
    { k: 'penuh', teks: 'Sekarang aku mau berjalan di tepinya. Hitung langkahku di setiap sisi.', aksi: 'Jalan satu sisi', perlu: 4, hasil: 'Empat, tujuh, sebelas, empat belas. Kelilingnya 14 meter.' },
    { k: 'penuh', teks: 'Mau memasang pagar di tepi halaman. Yang dihitung apa?', opsi: ['Kelilingnya', 'Luasnya'], benar: 0, jelas: 'Pagar mengikuti tepi. Kalau memasang rumput, baru hitung luasnya.' }], [
    { k: 'atur', coba: [12, 16], teks: 'Buat petak yang luasnya 12 dan kelilingnya 16.', hasil: 'Enam kali dua juga 12, tapi kelilingnya lebih panjang. Luas sama belum tentu kelilingnya sama.' },
    { k: 'atur', coba: [16, 16], teks: 'Sekarang kelilingnya tetap 16, tetapi buat luasnya paling besar.', hasil: 'Bentuknya persegi, empat kali empat. Itu yang paling luas.' }]) },
  diagram: { tamat: 'Bukunya sudah rata! Rata-rata artinya semua dibuat sama banyak.', topik: dua([
    { k: 'data', teks: 'Halo! Tumpukan ini menunjukkan banyak buku yang dipinjam tiap hari. Makin tinggi, makin banyak.', tunjuk: [['tinggi', 'Paling banyak']] },
    { k: 'data', teks: 'Hari apa buku paling banyak dipinjam?', opsi: ['Kamis', 'Senin', 'Rabu'], benar: 0, jelas: 'Tumpukan hari Kamis paling tinggi, ada enam buku.' },
    { k: 'data', teks: 'Kalau semua hari harus sama banyak, bagaimana caranya? Pindahkan buku dari yang tinggi ke yang rendah.', aksi: 'Pindahkan satu', perlu: 3, hasil: 'Sekarang semuanya empat. Empat adalah rata-ratanya.' },
    { k: 'rata', teks: 'Cara menghitungnya: jumlahkan semua buku, ada dua puluh. Lalu bagi lima hari. Hasilnya berapa?', opsi: ['4', '5', '20'], benar: 0, jelas: 'Dua puluh dibagi lima sama dengan empat.' }], [
    { k: 'kosong', coba: 3, teks: 'Ketuk nama harinya untuk menambah buku. Buat rata-ratanya tiga.', hasil: 'Jumlahnya lima belas, dibagi lima sama dengan tiga.' },
    { k: 'kosong', coba: 5, teks: 'Sekarang buat rata-ratanya lima.', hasil: 'Jumlahnya dua puluh lima, dibagi lima sama dengan lima.' }]) },
  garis: { tamat: 'Lompatanmu jitu! Tambah ke kanan, kurang ke kiri.', topik: dua([
    { k: 'nol', teks: 'Halo! Ini garis bilangan. Nol ada di tengah. Makin ke kanan makin besar.', tunjuk: [['nol', 'Nol']] },
    { k: 'dua', teks: 'Aku berdiri di angka dua. Kita hitung dua tambah tiga. Tambah artinya melompat ke kanan.', aksi: 'Lompat ke kanan', perlu: 3, hasil: 'Aku sampai di lima. Dua tambah tiga sama dengan lima.' },
    { k: 'lima', teks: 'Sekarang lima dikurangi empat. Kurang artinya melompat ke arah mana?', opsi: ['Ke kiri', 'Ke kanan'], benar: 0, jelas: 'Bilangannya jadi lebih kecil.' },
    { k: 'lima', teks: 'Ayo lompat empat kali ke kiri.', aksi: 'Lompat ke kiri', perlu: 4, hasil: 'Lima dikurangi empat sama dengan satu.' },
    { k: 'satu', teks: 'Bagaimana kalau satu dikurangi tiga? Terus saja melompat ke kiri.', aksi: 'Lompat ke kiri', perlu: 3, hasil: 'Aku melewati nol dan sampai di negatif dua. Bilangan di kiri nol namanya bilangan negatif.', tunjuk: [['negatif', 'Bilangan negatif']] }], [
    { k: 'tiga', coba: 7, teks: 'Kamu yang memimpin. Hitung tiga tambah empat.', hasil: 'Tiga tambah empat sama dengan tujuh.' },
    { k: 'enam', coba: 1, teks: 'Sekarang enam dikurangi lima.', hasil: 'Enam dikurangi lima sama dengan satu.' },
    { k: 'min3', coba: 2, teks: 'Yang ini untuk pemberani. Negatif tiga tambah lima.', hasil: 'Negatif tiga tambah lima sama dengan dua.' }]) },
  jam: { tamat: 'Jamnya sudah tepat! Sekarang coba baca jam di rumahmu.', topik: dua([
    { k: 'tiga', teks: 'Halo! Jarum pendek menunjukkan jam. Jarum panjang menunjukkan menit.', tunjuk: [['pendek', 'Jam'], ['panjang', 'Menit']] },
    { k: 'tiga', teks: 'Jarum panjang di angka 12, jarum pendek di angka 3. Pukul berapa?', opsi: ['Pukul 3', 'Pukul 12'], benar: 0, jelas: 'Kalau jarum panjang di angka 12, menitnya nol.' },
    { k: 'tiga', teks: 'Putar jarum panjang satu putaran penuh. Perhatikan jarum pendeknya.', aksi: 'Putar 15 menit', perlu: 4, hasil: 'Satu putaran ada 60 menit, yaitu satu jam. Jarum pendek pindah ke angka 4.' },
    { k: 'empat', teks: 'Tiap angka untuk jarum panjang berarti lima menit. Gerakkan sampai angka 6.', aksi: 'Maju 5 menit', perlu: 6, hasil: 'Lewat tiga puluh menit. Jadi pukul setengah lima.' },
    { k: 'setengah', teks: 'Kenapa namanya setengah lima?', opsi: ['Karena setengah jam lagi pukul lima', 'Karena jarumnya di angka lima'], benar: 0, jelas: 'Jarum pendeknya ada di antara empat dan lima.' }], [
    { k: 'tiga', coba: 420, teks: 'Atur jamnya menjadi pukul 7 tepat.', hasil: 'Jarum pendek di tujuh, jarum panjang di dua belas.' },
    { k: 'tujuh', coba: 495, teks: 'Sekarang atur menjadi pukul 8 lewat 15 menit.', hasil: 'Jarum panjang di angka tiga artinya lima belas menit.' },
    { k: 'tujuh', coba: 630, teks: 'Terakhir, atur menjadi setengah sebelas.', hasil: 'Setengah sebelas berarti pukul sepuluh lewat tiga puluh menit.' }]) },
  warung: { tamat: 'Warungnya ramai! Kamu kasir yang teliti.', topik: dua([
    { k: 'beli1', teks: 'Halo, selamat datang di warungku! Apel ini harganya 3.000 rupiah. Pembeli membayar dengan uang 5.000 rupiah.', tunjuk: [['barang', 'Harga'], ['bayar', 'Uang pembeli']] },
    { k: 'beli1', teks: 'Uangnya lebih, jadi ada kembalian. Hitung maju dari harganya sampai uang yang dibayar. Taruh seribu demi seribu.', aksi: 'Taruh 1.000', perlu: 2, hasil: 'Tiga ribu, empat ribu, lima ribu. Kembaliannya 2.000 rupiah.' },
    { k: 'kembali1', teks: 'Cara lainnya, uang pembeli dikurangi harga. Lima ribu dikurangi tiga ribu berapa?', opsi: ['2.000', '8.000', '3.000'], benar: 0, jelas: 'Hasilnya sama dengan menghitung maju.' }], [
    { k: 'beli2', coba: 1000, teks: 'Ada pembeli baru. Timun 4.000 dan jeruk 5.000 rupiah, dibayar 10.000. Berikan kembaliannya.', hasil: 'Belanjanya 9.000 rupiah. Kembaliannya 1.000 rupiah.' },
    { k: 'beli3', coba: 1500, teks: 'Bola ini 8.500 rupiah, dibayar 10.000. Berapa kembaliannya?', hasil: 'Kembaliannya 1.500 rupiah.' },
    { k: 'beli4', coba: 13000, teks: 'Apel 3.000 dan jeruk 4.000 rupiah, dibayar 20.000. Berapa kembaliannya?', hasil: 'Belanjanya 7.000 rupiah. Kembaliannya 13.000 rupiah.' }], 'Jadi kasir') },
  batu: { tamat: 'Sampai di seberang! Kelipatan adalah hasil perkalian sebuah bilangan.', topik: dua([
    { k: 'tiga', teks: 'Halo! Aku mau menyeberang sungai. Batu yang kuat hanya kelipatan tiga. Kelipatan tiga artinya bilangan hasil tiga dikali satu, dua, tiga, dan seterusnya.' },
    { k: 'tiga', teks: 'Lompat ke kelipatan tiga satu per satu. Tiap lompatan bertambah tiga.', aksi: 'Lompat', perlu: 4, hasil: 'Tiga, enam, sembilan, dua belas. Semuanya habis dibagi tiga.' },
    { k: 'tiga4', teks: 'Setelah dua belas, kelipatan tiga berikutnya berapa?', opsi: ['15', '13', '14'], benar: 0, jelas: 'Dua belas ditambah tiga sama dengan lima belas.' }], [
    { k: 'main4', coba: 4, teks: 'Sekarang kamu yang memilih. Ketuk batu kelipatan empat. Kalau salah, batunya tenggelam.', hasil: 'Empat, delapan, dua belas, enam belas. Kamu hafal kelipatan empat!' },
    { k: 'main6', coba: 6, teks: 'Seberangi lagi lewat kelipatan enam.', hasil: 'Enam, dua belas, delapan belas, dua puluh empat. Hebat!' }], 'Menyeberang') },
  rantai: { tamat: 'Sawahnya seimbang lagi! Semua makhluk hidup saling membutuhkan.', topik: dua([
    { k: 'padi', teks: 'Halo! Kita ada di sawah. Padi membuat makanannya sendiri dengan bantuan cahaya Matahari. Padi disebut produsen.', tunjuk: [['padi', 'Padi, produsen']] },
    { k: 'padi', teks: 'Siapa memakan siapa? Panggil hewannya satu per satu.', aksi: 'Panggil', perlu: 4, hasil: 'Belalang makan padi, katak makan belalang, ular makan katak, elang makan ular. Ini namanya rantai makanan.', tunjuk: [['belalang', 'Belalang'], ['katak', 'Katak'], ['ular', 'Ular'], ['elang', 'Elang']] },
    { k: 'semua', teks: 'Belalang memakan tumbuhan, jadi ia konsumen tingkat …', opsi: ['pertama', 'kedua', 'ketiga'], benar: 0, jelas: 'Konsumen pertama memakan produsen langsung. Katak konsumen kedua.', tunjuk: [['belalang', 'Belalang']] },
    { k: 'semua', teks: 'Apa yang terjadi kalau semua ular diburu manusia? Coba hilangkan ularnya.', aksi: 'Hilangkan ular', perlu: 1, hasil: 'Katak bertambah banyak karena tidak dimakan. Belalang jadi berkurang, dan elang kehilangan makanan.', tunjuk: [['katak', 'Katak bertambah']] }], [
    { k: 'semua', coba: 'belalang', teks: 'Hilangkan satu hewan supaya belalangnya bertambah banyak.', hasil: 'Tanpa katak, belalang bertambah banyak dan padi bisa rusak.' },
    { k: 'semua', coba: 'padi', teks: 'Sekarang hilangkan satu makhluk yang membuat semua hewan kelaparan.', hasil: 'Tanpa padi, tidak ada sumber makanan. Produsen adalah awal dari rantai makanan.' }]) },
  wujud: { tamat: 'Selesai! Benda bisa berubah wujud kalau dipanaskan atau didinginkan.', topik: dua([
    { k: 'es', teks: 'Halo! Ini es batu, air yang membeku. Lewat kaca pembesar, partikelnya rapat dan hanya bergetar di tempat.', tunjuk: [['gelas', 'Es, padat'], ['partikel', 'Partikel air']] },
    { k: 'es', teks: 'Nyalakan apinya. Apa yang terjadi pada es dan partikelnya?', aksi: 'Panaskan', perlu: 2, hasil: 'Esnya mencair menjadi air. Partikelnya sekarang bisa bergeser.' },
    { k: 'air', teks: 'Perubahan dari padat menjadi cair namanya apa?', opsi: ['Mencair', 'Membeku', 'Menguap'], benar: 0, jelas: 'Mencair juga disebut melebur. Terjadi karena benda menerima panas.' },
    { k: 'air', teks: 'Panaskan terus sampai airnya mendidih.', aksi: 'Panaskan', perlu: 2, hasil: 'Air mendidih pada suhu 100 derajat Celsius dan menjadi uap. Partikelnya terbang bebas berjauhan.', tunjuk: [['uap', 'Uap air, gas']] },
    { k: 'uap', teks: 'Sekarang dinginkan. Uap yang menyentuh tutup dingin menjadi titik air.', aksi: 'Dinginkan', perlu: 1, hasil: 'Gas berubah menjadi cair. Namanya mengembun, seperti embun pagi.', tunjuk: [['tutup', 'Titik air']] }], [
    { k: 'atur', coba: 'padat', teks: 'Atur suhunya sendiri. Buat airnya membeku menjadi es.', hasil: 'Di bawah nol derajat, air membeku menjadi es.' },
    { k: 'atur', coba: 'gas', teks: 'Sekarang ubah menjadi uap.', hasil: 'Di atas seratus derajat, semua air menjadi uap.' }]) },
  cermin: { tamat: 'Bintangnya menyala semua! Cahaya memantul dengan sudut yang sama.', topik: dua([
    { k: 'mati', teks: 'Halo! Ini senter dan cermin. Nyalakan senternya, lalu ikuti jalan cahayanya.', aksi: 'Nyalakan senter', perlu: 1, hasil: 'Cahaya merambat lurus, mengenai cermin, lalu memantul.', tunjuk: [['senter', 'Senter'], ['cermin', 'Cermin']] },
    { k: 'tiga', teks: 'Garis putih ini namanya garis normal. Sudut datang dihitung dari garis ini, begitu juga sudut pantul.', tunjuk: [['normal', 'Garis normal']] },
    { k: 'tiga', teks: 'Miringkan senternya dan perhatikan kedua sudutnya.', aksi: 'Miringkan', perlu: 3, hasil: 'Sudut datang dan sudut pantul selalu sama besar. Itu hukum pemantulan.' },
    { k: 'tiga', teks: 'Kalau sudut datangnya 30 derajat, sudut pantulnya berapa?', opsi: ['30 derajat', '60 derajat', '90 derajat'], benar: 0, jelas: 'Sudut pantul sama dengan sudut datang.' }], [
    { k: 'main', coba: 40, teks: 'Arahkan pantulan cahayanya ke bintang.', hasil: 'Kena! Sudutnya 40 derajat.' },
    { k: 'main2', coba: 60, teks: 'Bintangnya pindah. Kenai lagi!', hasil: 'Tepat! Sekarang sudutnya 60 derajat.' }]) },
  listrik: { tamat: 'Lampunya terang! Ingat, jangan pernah bermain dengan stopkontak di rumah.', topik: dua([
    { k: 'buka', teks: 'Halo! Ini baterai, kabel, lampu, dan sakelar. Baterai adalah sumber energi listriknya.', tunjuk: [['baterai', 'Baterai'], ['lampu', 'Lampu'], ['sakelar', 'Sakelar']] },
    { k: 'buka', teks: 'Lampunya mati karena jalurnya terputus di sakelar. Tutup sakelarnya.', aksi: 'Tutup sakelar', perlu: 1, hasil: 'Jalurnya tersambung, arus mengalir, dan lampunya menyala. Ini namanya rangkaian tertutup.', tunjuk: [['arus', 'Arus listrik']] },
    { k: 'nyala', teks: 'Tambahkan satu lampu berurutan di jalur yang sama. Namanya rangkaian seri.', aksi: 'Pasang seri', perlu: 1, hasil: 'Kedua lampu jadi lebih redup, karena tenaga baterai dibagi berdua.' },
    { k: 'seri', teks: 'Sekarang lampunya diberi jalur sendiri-sendiri. Namanya rangkaian paralel.', aksi: 'Pasang paralel', perlu: 1, hasil: 'Kedua lampu sama terang, karena masing-masing punya jalur sendiri.' },
    { k: 'paralel', teks: 'Lampu di rumah kita dipasang paralel. Apa untungnya?', opsi: ['Kalau satu mati, yang lain tetap menyala', 'Semua lampu mati bersama'], benar: 0, jelas: 'Setiap lampu punya jalur arus sendiri.' }], [
    { k: 'uji', coba: 'hantar', teks: 'Kabelnya terputus. Sambung dengan benda yang bisa menghantarkan listrik.', hasil: 'Logam menghantarkan listrik dengan baik. Namanya konduktor.' },
    { k: 'uji', coba: 'sekat', teks: 'Sekarang pilih benda yang tidak bisa menghantarkan listrik.', hasil: 'Lampunya tetap mati. Benda seperti ini namanya isolator, dipakai untuk membungkus kabel.' }]) },
  kalimat: { tamat: 'Ceritanya jadi! Setiap kalimat punya siapa dan melakukan apa.', topik: dua([
    { k: 'S', teks: 'Halo! Di panggung ini, kalimat menjadi hidup. Ini Rina. Rina adalah subjek, yaitu siapa yang dibicarakan.', tunjuk: [['orang', 'Subjek: Rina']] },
    { k: 'S', teks: 'Rina sedang apa? Tambahkan predikatnya.', aksi: 'Tambah "membaca"', perlu: 1, hasil: 'Rina membaca. Predikat memberi tahu apa yang dilakukan subjek.' },
    { k: 'SP', teks: 'Membaca apa? Tambahkan objeknya.', aksi: 'Tambah "buku"', perlu: 1, hasil: 'Rina membaca buku. Objek adalah yang dikenai perbuatan.', tunjuk: [['benda', 'Objek: buku']] },
    { k: 'SPO', teks: 'Di mana Rina membaca? Tambahkan keterangannya.', aksi: 'Tambah "di taman"', perlu: 1, hasil: 'Rina membaca buku di taman. Keterangan memberi tahu tempat atau waktu.' },
    { k: 'SPOK', teks: 'Dalam kalimat ini, kata mana yang menjadi subjek?', opsi: ['Rina', 'Membaca', 'Di taman'], benar: 0, jelas: 'Subjek menjawab pertanyaan siapa.' }], [
    { k: 'bebas', coba: ['Petani', 'menanam', 'padi'], teks: 'Sekarang kamu sutradaranya. Buat kalimat: Petani menanam padi.', hasil: 'Petani menanam padi. Kalimatnya masuk akal!' },
    { k: 'bebas', coba: ['Kucing', 'makan', 'ikan'], teks: 'Sekarang buat: Kucing makan ikan.', hasil: 'Kucing makan ikan. Kucingnya kenyang!' },
    { k: 'bebas', coba: ['Ayah', 'tidur', ''], teks: 'Terakhir, buat Ayah tidur. Ingat, tidur tidak butuh objek.', hasil: 'Ayah tidur. Kalimat ini cukup dengan subjek dan predikat.' }], 'Jadi sutradara') },
  kata: { tamat: 'Kamu sudah mengenal enam kata bahasa Inggris. Great job!', topik: dua([
    { k: 'pamer', teks: 'Halo! Ayo belajar bahasa Inggris. Ketuk tombolnya, lalu tirukan ucapanku.', lanjut: 'Mulai' },
    { k: 'pamer1', teks: 'Ball. Ball artinya bola. Pantulkan bolanya!', aksi: 'Pantulkan', perlu: 2, hasil: 'Ball. Pintar!' },
    { k: 'pamer2', teks: 'Fish. Fish artinya ikan. Ajak ikannya berenang.', aksi: 'Berenang', perlu: 2, hasil: 'Fish. Bagus!' },
    { k: 'pamer3', teks: 'Apple. Apple artinya apel.', aksi: 'Gigit', perlu: 2, hasil: 'Apple. Enak!' },
    { k: 'pamer4', teks: 'Balloon. Balloon artinya balon.', aksi: 'Terbangkan', perlu: 2, hasil: 'Balloon. Tinggi sekali!' },
    { k: 'pamer5', teks: 'Umbrella. Umbrella artinya payung.', aksi: 'Buka dan tutup', perlu: 2, hasil: 'Umbrella. Siap kalau hujan!' },
    { k: 'pamer6', teks: 'Hat. Hat artinya topi. Pakaikan topinya padaku!', aksi: 'Pakai topi', perlu: 1, hasil: 'Hat. Aku jadi keren!' }], [
    { k: 'main', coba: 'ikan', teks: 'Sekarang giliranmu. Ketuk bendanya. Fish!', hasil: 'Fish. Itu ikan!' },
    { k: 'main', coba: 'payung', teks: 'Umbrella! Yang mana?', hasil: 'Umbrella. Itu payung!' },
    { k: 'main', coba: 'bola', teks: 'Ball! Yang mana?', hasil: 'Ball. Itu bola!' },
    { k: 'main', coba: 'topi', teks: 'Hat! Yang mana?', hasil: 'Hat. Itu topi!' }], 'Tebak benda') },
  sila: { tamat: 'Perisainya lengkap! Ayo amalkan Pancasila setiap hari.', topik: dua([
    { k: 'kosong', teks: 'Halo! Ini perisai di dada burung Garuda. Ada lima lambang, satu untuk setiap sila Pancasila.' },
    { k: 'isi0', teks: 'Sila pertama, Ketuhanan Yang Maha Esa. Lambangnya bintang, letaknya di tengah.', aksi: 'Pasang bintang', perlu: 1, hasil: 'Contohnya berdoa dan menghormati teman yang beribadah.' },
    { k: 'isi1', teks: 'Sila kedua, Kemanusiaan yang adil dan beradab. Lambangnya rantai.', aksi: 'Pasang rantai', perlu: 1, hasil: 'Contohnya menolong teman yang jatuh.' },
    { k: 'isi2', teks: 'Sila ketiga, Persatuan Indonesia. Lambangnya pohon beringin.', aksi: 'Pasang beringin', perlu: 1, hasil: 'Contohnya bermain bersama tanpa membedakan suku.' },
    { k: 'isi3', teks: 'Sila keempat, Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan. Lambangnya kepala banteng.', aksi: 'Pasang banteng', perlu: 1, hasil: 'Contohnya bermusyawarah saat memilih ketua kelas.' },
    { k: 'isi4', teks: 'Sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia. Lambangnya padi dan kapas.', aksi: 'Pasang padi dan kapas', perlu: 1, hasil: 'Contohnya berbagi makanan dengan adil.' }], [
    { k: 'penuh', coba: 'beringin', teks: 'Ketuk lambang untuk sila Persatuan Indonesia.', hasil: 'Pohon beringin, tempat berteduh bersama.' },
    { k: 'penuh', coba: 'banteng', teks: 'Ketuk lambang yang cocok dengan musyawarah.', hasil: 'Kepala banteng, lambang sila keempat.' },
    { k: 'penuh', coba: 'rantai', teks: 'Ketuk lambang sila kemanusiaan.', hasil: 'Rantai, tanda manusia saling membutuhkan.' }], 'Tebak lambang') },
  siklus: { tamat: 'Kamu sudah mengikuti perjalanan air! Air di Bumi terus berkeliling, jadi jaga sungai dan hutannya.', topik: dua([
    { k: 'laut', teks: 'Halo! Air di Bumi selalu berkeliling. Ayo ikuti perjalanannya, mulai dari laut.', lanjut: 'Ayo mulai', tunjuk: [['laut', 'Laut'], ['surya', 'Matahari']] },
    { k: 'laut', teks: 'Matahari memanaskan air laut. Lihat apa yang naik ke udara.', aksi: 'Panaskan laut', perlu: 2, hasil: 'Air laut berubah menjadi uap air. Namanya evaporasi, atau penguapan.', tunjuk: [['surya', 'Matahari'], ['laut', 'Evaporasi']] },
    { k: 'uap', teks: 'Bukan hanya laut. Pohon juga melepas uap air lewat daunnya.', aksi: 'Lihat daunnya', perlu: 1, hasil: 'Uap air yang keluar dari daun namanya transpirasi.', tunjuk: [['daun', 'Transpirasi']] },
    { k: 'tinggi', teks: 'Makin tinggi, udaranya makin dingin. Naikkan uap airnya.', aksi: 'Naikkan uapnya', perlu: 2, hasil: 'Uap yang kedinginan menjadi titik-titik air, lalu berkumpul menjadi awan. Namanya kondensasi.', tunjuk: [['awan', 'Kondensasi']] },
    { k: 'awan', teks: 'Sekarang angin bertiup ke arah gunung. Ayo bantu tiup awannya.', aksi: 'Tiup awannya', perlu: 1, hasil: 'Titik airnya makin banyak. Awannya jadi gelap dan berat.', tunjuk: [['awan', 'Awan']] },
    { k: 'mendung', teks: 'Awannya sudah tidak kuat menahan titik-titik air.', aksi: 'Turunkan hujan', perlu: 1, hasil: 'Air jatuh ke Bumi sebagai hujan. Namanya presipitasi.', tunjuk: [['hujan', 'Presipitasi']] },
    { k: 'hujan', teks: 'Ke mana air hujannya pergi? Lihat sungainya, lalu lihat ke dalam tanah.', aksi: 'Ikuti airnya', perlu: 2, hasil: 'Sebagian mengalir lewat sungai ke laut, namanya limpasan. Sebagian lagi meresap ke tanah, namanya infiltrasi.', tunjuk: [['sungai', 'Limpasan'], ['tanah', 'Infiltrasi']] },
    { k: 'lengkap', teks: 'Airnya sudah kembali ke laut. Setelah itu, apa yang terjadi?', opsi: ['Menguap lagi', 'Habis', 'Menjadi batu'], benar: 0, jelas: 'Air menguap lagi dan terus berkeliling. Itulah siklus air.' }], [
    { k: 'urut', coba: 'urut', teks: 'Sekarang kamu yang menjalankan siklusnya. Ketuk tahapnya sesuai urutan, mulai dari laut.', hasil: 'Evaporasi, kondensasi, presipitasi, lalu infiltrasi. Urutannya tepat!' },
    { k: 'gundul', coba: 'rimba', teks: 'Hutannya habis ditebang, jadi air hujan meluncur deras ke sungai. Buat lebih banyak air meresap ke tanah.', hasil: 'Akar pohon membantu air meresap. Sungainya tidak meluap, dan tanah menyimpan air.', tunjuk: [['tanah', 'Air tanah']] },
    { k: 'lengkap', teks: 'Terakhir. Uap air menjadi titik-titik air di awan. Apa nama tahap ini?', opsi: ['Kondensasi', 'Evaporasi', 'Infiltrasi'], benar: 0, jelas: 'Kondensasi terjadi karena udara di atas dingin.' }], 'Jalankan siklusnya') },
  // ---------- IPS kelas 1 ----------
  globe: { tamat: 'Kamu sudah keliling dunia bersama Kancil! Ayo ceritakan perjalananmu kepada keluarga.', topik: dua([
    { k: 'awal', teks: 'Halo! Ini globe, tiruan Bumi yang kecil. Bumi kita bulat seperti bola.', lanjut: 'Ayo mulai' },
    { k: 'awal', teks: 'Geser globenya dengan jarimu, atau tekan tombol ini.', aksi: 'Putar globe', perlu: 2, hasil: 'Yang biru itu air. Yang hijau dan cokelat itu daratan.' },
    { k: 'benua', teks: 'Daratan yang sangat luas namanya benua. Ayo nyalakan semuanya.', aksi: 'Nyalakan benua', perlu: 7, hasil: 'Ada tujuh benua! Asia yang paling luas.' },
    { k: 'samudra', teks: 'Air yang sangat luas namanya samudra. Ayo terbang melewatinya.', aksi: 'Terbang ke samudra', perlu: 5, hasil: 'Ada lima samudra. Yang paling luas Samudra Pasifik.' },
    { k: 'garis', teks: 'Di tengah Bumi ada garis khayal. Tidak terlihat, tetapi penting.', aksi: 'Gambar garisnya', perlu: 1, hasil: 'Namanya garis khatulistiwa. Garis ini membagi Bumi menjadi bagian utara dan selatan.' },
    { k: 'kita', teks: 'Di mana negara kita? Ayo cari bersama.', aksi: 'Cari Indonesia', perlu: 1, hasil: 'Ini Indonesia! Letaknya di benua Asia, dan dilewati garis khatulistiwa.' },
    { k: 'kita2', teks: 'Jadi, Indonesia ada di benua apa?', opsi: ['Asia', 'Afrika', 'Eropa'], benar: 0, jelas: 'Indonesia ada di benua Asia.' }], [
    { k: 'cari', coba: 'b1', teks: 'Putar globenya, lalu ketuk benua Afrika.', hasil: 'Betul, itu Afrika! Di sana ada singa dan jerapah.' },
    { k: 'cari', coba: 'pasifik', teks: 'Sekarang ketuk Samudra Pasifik, samudra yang paling luas.', hasil: 'Betul, itu Samudra Pasifik!' },
    { k: 'cari', coba: 'Indonesia', teks: 'Cari dan ketuk Indonesia.', hasil: 'Hebat! Kamu menemukan negara kita.' },
    { k: 'bebas', bebas: true, teks: 'Sekarang jelajahi dunia. Ketuk negara atau laut mana saja, Kancil akan menyebut namanya.' }], 'Jelajahi dunia') },
  peta: { tamat: 'Hebat, kamu sudah menjelajahi Indonesia! Negara kita sangat luas dan indah.', topik: dua([
    { k: 'awal', teks: 'Halo! Ini peta Indonesia, negara kita. Warna biru itu laut, yang lain daratan.', lanjut: 'Ayo mulai' },
    { k: 'pulau', teks: 'Indonesia punya banyak sekali pulau. Ayo kunjungi lima pulau besar.', aksi: 'Kunjungi pulau', perlu: 5, hasil: 'Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua. Itulah lima pulau besar.' },
    { k: 'provinsi', teks: 'Negara kita dibagi menjadi provinsi. Di Pulau Jawa ada berapa, ya?', aksi: 'Angkat provinsi', perlu: 6, hasil: 'Ada enam provinsi di Pulau Jawa. Di seluruh Indonesia ada 38 provinsi.' },
    { k: 'ibu', teks: 'Tiap provinsi punya ibu kota. Di sana gubernur bekerja.', aksi: 'Pasang bendera', perlu: 1, hasil: 'Ibu kota Jawa Barat adalah Bandung. Ibu kota Jawa Timur adalah Surabaya.' },
    { k: 'kab', teks: 'Provinsi dibagi lagi menjadi kabupaten dan kota. Ini Yogyakarta.', aksi: 'Buka wilayahnya', perlu: 1, hasil: 'Ada empat kabupaten dan satu kota. Tempat tinggalmu juga punya kabupaten atau kota.' },
    { k: 'batas', teks: 'Ujung wilayah sebuah negara namanya batas. Siapa tetangga kita di darat?', aksi: 'Lihat batasnya', perlu: 3, hasil: 'Tetangga kita di darat adalah Malaysia, Papua Nugini, dan Timor Leste.' },
    { k: 'awal', teks: 'Negara kita dibagi menjadi wilayah yang namanya apa?', opsi: ['Provinsi', 'Samudra', 'Benua'], benar: 0, jelas: 'Indonesia punya 38 provinsi.' }], [
    { k: 'cari', coba: 'kalimantan', teks: 'Ayo ketuk Pulau Kalimantan.', hasil: 'Betul! Di Kalimantan ada hutan lebat dan orang utan.' },
    { k: 'cari', coba: 'papua', teks: 'Sekarang ketuk Pulau Papua, di ujung timur.', hasil: 'Betul, itu Papua! Di sana ada burung cenderawasih.' },
    { k: 'cari', coba: 'jawa', teks: 'Terakhir, ketuk Pulau Jawa.', hasil: 'Betul, itu Pulau Jawa! Penduduknya paling banyak.' },
    { k: 'bebas', bebas: true, teks: 'Ketuk provinsi mana saja. Setelah itu, buka untuk melihat kabupaten dan kotanya.' }], 'Jelajahi Indonesia') },
  bentang: { tamat: 'Kamu penjelajah yang hebat! Coba lihat ke luar, bentang alam apa yang ada di dekat rumahmu?', topik: dua([
    { k: 'awal', teks: 'Halo! Permukaan Bumi tidak rata. Ada yang tinggi dan ada yang rendah. Namanya bentang alam.', lanjut: 'Ayo jelajahi' },
    { k: 'gunung', teks: 'Ini gunung. Bentuknya sangat tinggi, dan puncaknya runcing.', aksi: 'Daki gunungnya', perlu: 3, hasil: 'Kancil sampai di puncak! Udara di atas gunung dingin sekali.', tunjuk: [['gunung', 'Gunung']] },
    { k: 'tinggi', teks: 'Ini dataran tinggi. Tanahnya datar, tetapi letaknya tinggi.', aksi: 'Tanam sayur', perlu: 3, hasil: 'Udaranya sejuk. Kol dan wortel tumbuh subur di sini.', tunjuk: [['tinggi', 'Dataran tinggi']] },
    { k: 'sungai', teks: 'Ini sungai. Ke mana airnya mengalir? Ayo hanyutkan perahu kertas.', aksi: 'Hanyutkan perahu', perlu: 1, hasil: 'Perahunya sampai ke laut! Air mengalir dari tempat tinggi ke tempat rendah.', tunjuk: [['sungai', 'Sungai']] },
    { k: 'rendah', teks: 'Ini dataran rendah. Tanahnya datar, dan letaknya dekat dengan laut.', aksi: 'Bangun rumah', perlu: 3, hasil: 'Banyak orang tinggal di dataran rendah. Di sini juga ada sawah.', tunjuk: [['rendah', 'Dataran rendah']] },
    { k: 'pantai', teks: 'Ini pantai, tempat daratan bertemu laut.', aksi: 'Buat istana pasir', perlu: 3, hasil: 'Istananya jadi! Di pantai ada pasir, ombak, dan pohon kelapa.', tunjuk: [['pantai', 'Pantai']] },
    { k: 'awal', teks: 'Tempat daratan bertemu laut namanya apa?', opsi: ['Pantai', 'Gunung', 'Sungai'], benar: 0, jelas: 'Daratan bertemu laut di pantai.' }], [
    { k: 'cari', coba: 'gunung', teks: 'Ayo ketuk tempat yang paling tinggi.', hasil: 'Betul, itu gunung!' },
    { k: 'cari', coba: 'sungai', teks: 'Ketuk air yang mengalir dari gunung ke laut.', hasil: 'Betul, itu sungai!' },
    { k: 'cari', coba: 'tinggi', teks: 'Ketuk tanah datar yang letaknya tinggi.', hasil: 'Betul, itu dataran tinggi!' },
    { k: 'bebas', bebas: true, teks: 'Sekarang jelajahi sesukamu. Ketuk tempat mana saja.' }], 'Cari tempatnya') },
  cuaca: { tamat: 'Hebat, kamu sudah mengenal cuaca! Besok pagi, lihat langit dan sebutkan cuacanya.', topik: dua([
    { k: 'cerah', teks: 'Halo! Lihat langitnya. Keadaan udara dan langit hari ini namanya cuaca.', lanjut: 'Ayo mulai' },
    { k: 'ganti', teks: 'Cuaca bisa berubah. Ayo ganti cuacanya dan lihat apa yang terjadi.', aksi: 'Ganti cuaca', perlu: 4, hasil: 'Ada cuaca cerah, berawan, berangin, hujan, dan badai petir.' },
    { k: 'hujan', teks: 'Hujan turun. Kancil perlu apa supaya tidak basah?', opsi: ['Payung', 'Kipas', 'Topi pantai'], benar: 0, jelas: 'Dengan payung, badan Kancil tetap kering.' },
    { k: 'musim', teks: 'Di Indonesia ada dua musim. Ayo lihat bedanya.', aksi: 'Ganti musim', perlu: 2, hasil: 'Musim kemarau jarang hujan. Musim hujan sering turun hujan.' },
    { k: 'padi', teks: 'Cuaca berpengaruh pada pekerjaan. Petani butuh air untuk menanam padi.', aksi: 'Tanam padi', perlu: 3, hasil: 'Padinya tumbuh karena cukup air. Saat kemarau panjang, sawah bisa kering.' },
    { k: 'iklim', teks: 'Cuaca yang biasa terjadi di suatu tempat selama bertahun-tahun namanya iklim.', aksi: 'Jelajahi iklim', perlu: 3, hasil: 'Indonesia beriklim tropis, hangat sepanjang tahun. Gurun panas dan kering. Kutub dingin dan bersalju.' },
    { k: 'cerah', teks: 'Di Indonesia ada berapa musim?', opsi: ['Dua', 'Empat', 'Tujuh'], benar: 0, jelas: 'Musim kemarau dan musim hujan.' }], [
    { k: 'atur', coba: 'cerah', teks: 'Kancil mau menjemur baju. Pilih cuaca yang cocok.', hasil: 'Betul! Saat cerah, bajunya cepat kering.' },
    { k: 'atur', coba: 'hujan', teks: 'Sawahnya kering. Pilih cuaca yang membantu petani.', hasil: 'Betul! Air hujan membuat sawah basah lagi.' },
    { k: 'atur', coba: 'angin', teks: 'Kancil mau main layang-layang. Cuaca apa yang cocok?', hasil: 'Betul! Angin membuat layang-layang terbang tinggi.' },
    { k: 'bebas', bebas: true, teks: 'Sekarang kamu yang mengatur langit. Pilih cuaca sesukamu.' }], 'Atur cuacanya') },
  timbangan: { tamat: 'Hebat! Selama kedua sisi diperlakukan sama, timbangannya tetap seimbang.', topik: dua([
    { k: 'awal', teks: 'Halo! Ini timbangan persamaan. Di kiri ada satu kotak x dan tiga bola. Di kanan ada delapan bola. Coba ambil satu bola dari kiri saja.', aksi: 'Ambil bola kiri', perlu: 1, hasil: 'Timbangannya miring! Sekarang sisi kanan lebih berat.', tunjuk: [['kotak', 'Kotak x, isinya rahasia'], ['bola', 'Bola']] },
    { k: 'miring', teks: 'Supaya seimbang lagi, sisi kanan harus diperlakukan sama.', aksi: 'Ambil bola kanan', perlu: 1, hasil: 'Seimbang lagi. Apa yang dilakukan di kiri, lakukan juga di kanan.' },
    { k: 'sama', teks: 'Sisakan kotak x sendirian. Ambil bola dari kedua sisi bersamaan.', aksi: 'Ambil dari kedua sisi', perlu: 2, hasil: 'Kotak x sama berat dengan lima bola. Jadi nilai x adalah 5.' },
    { k: 'sendiri', teks: 'Ayo buktikan. Buka kotaknya dan hitung isinya.', aksi: 'Buka kotak x', perlu: 1, hasil: 'Isinya memang lima bola. Periksa lagi, 5 tambah 3 sama dengan 8.' },
    { k: 'dua', teks: 'Sekarang dua kotak x sama berat dengan sepuluh bola. Bagaimana mencari isi satu kotak?', opsi: ['Bagi dua kedua sisi', 'Ambil dua bola di kanan'], benar: 0, jelas: 'Ambil separuh kotaknya dan separuh bolanya, supaya tetap seimbang.' },
    { k: 'dua', teks: 'Ayo bagi dua kedua sisinya.', aksi: 'Bagi dua', perlu: 1, hasil: 'Satu kotak x sama berat dengan lima bola.' }], [
    { k: 'soal1', coba: 4, teks: 'Kamu yang mencari nilai x. Sisakan satu kotak x di kiri, dan bola saja di kanan.', hasil: 'Nilai x adalah 4. Periksa lagi, 2 kali 4 tambah 3 sama dengan 11.' },
    { k: 'soal2', coba: 5, teks: 'Yang ini ada kotak x di kedua sisi. Ambil juga kotak x yang sama banyak.', hasil: 'Nilai x adalah 5. Kedua sisinya sama-sama 17.' },
    { k: 'soal3', coba: 3, teks: 'Terakhir, ada tiga kotak x. Cari isi satu kotak.', hasil: 'Nilai x adalah 3. Periksa lagi, 3 kali 3 tambah 1 sama dengan 10.' }], 'Cari nilai x') },
  siku: { tamat: 'Hebat! Kamu sudah membuktikan teorema Pythagoras dengan ubin.', topik: dua([
    { k: 'awal', teks: 'Halo! Ini segitiga siku-siku. Sisi di depan sudut siku-siku namanya sisi miring. Sisi miring selalu paling panjang.', tunjuk: [['siku', 'Siku-siku'], ['miring', 'Sisi miring']] },
    { k: 'isi', teks: 'Di tiap sisi ada persegi. Ayo isi dua persegi kecil dengan ubin.', aksi: 'Isi persegi', perlu: 2, hasil: 'Persegi di sisi 3 berisi 9 ubin. Persegi di sisi 4 berisi 16 ubin.' },
    { k: 'pindah', teks: 'Apakah ubinnya cukup untuk persegi di sisi miring? Pindahkan semuanya.', aksi: 'Pindahkan ubin', perlu: 2, hasil: 'Pas sekali! 9 tambah 16 sama dengan 25 ubin.' },
    { k: 'penuh', teks: 'Persegi besarnya berisi 25 ubin. Berapa panjang sisi miringnya?', opsi: ['5', '25', '7'], benar: 0, jelas: '5 kali 5 sama dengan 25.' },
    { k: 'penuh', teks: 'Jadi, kuadrat kedua sisi pendek kalau dijumlahkan sama dengan kuadrat sisi miring. Namanya teorema Pythagoras. Aturan ini hanya berlaku untuk segitiga siku-siku.' }], [
    { k: 'soal1', coba: 10, teks: 'Ubah sisi kuning dan sisi hijau sampai sisi miringnya tepat 10.', hasil: '36 tambah 64 sama dengan 100. Akar dari 100 adalah 10.' },
    { k: 'soal2', coba: 13, teks: 'Sekarang buat sisi miringnya tepat 13.', hasil: '25 tambah 144 sama dengan 169. Akar dari 169 adalah 13.' },
    { k: 'soal3', coba: 15, teks: 'Terakhir, buat sisi miringnya tepat 15.', hasil: '81 tambah 144 sama dengan 225. Akar dari 225 adalah 15.' }], 'Buat segitiga') },
  dadu: { tamat: 'Kamu sudah paham peluang! Coba lempar dadu sungguhan di rumah dan catat hasilnya.', topik: dua([
    { k: 'awal', teks: 'Halo! Ini dadu. Sisinya ada enam, dari angka satu sampai enam. Setiap sisi punya kesempatan yang sama untuk muncul.', tunjuk: [['dadu', 'Dadu']] },
    { k: 'tiga', teks: 'Tebak dulu angkanya, lalu lempar.', aksi: 'Lempar dadu', perlu: 3, hasil: 'Hasilnya tidak bisa dipastikan sebelum dilempar. Ini namanya kejadian acak.' },
    { k: 'akhir', teks: 'Berapa peluang muncul angka 5 dalam satu lemparan?', opsi: ['1 dari 6', '5 dari 6', '1 dari 5'], benar: 0, jelas: 'Ada enam sisi yang mungkin, dan hanya satu yang bernilai 5.' },
    { k: 'sepuluh', teks: 'Lempar sepuluh dadu sekaligus. Tinggi tiang menunjukkan berapa kali tiap angka muncul.', aksi: 'Lempar 10 dadu', perlu: 3, hasil: 'Tinggi tiangnya biasanya tidak sama. Lemparan yang sedikit masih sangat acak.' },
    { k: 'ratus', teks: 'Garis kuning adalah perkiraan, yaitu seperenam dari semua lemparan. Lempar ratusan kali dan lihat tiangnya.', aksi: 'Lempar 100 kali', perlu: 5, hasil: 'Makin banyak lemparan, tinggi tiangnya biasanya makin mendekati garis.', tunjuk: [['garis', 'Perkiraan']] },
    { k: 'akhir', teks: 'Kalau dilempar 600 kali, kira-kira berapa kali angka 3 muncul?', opsi: ['Kira-kira 100', 'Tepat 100', 'Kira-kira 300'], benar: 0, jelas: 'Seperenam dari 600 adalah 100. Hasil sebenarnya bisa sedikit lebih atau kurang.' }], [
    { k: 'pilih', coba: [2, 4, 6], teks: 'Ketuk semua dadu yang angkanya genap.', hasil: 'Ada tiga angka genap dari enam. Peluangnya 3 dari 6, sama dengan setengah.' },
    { k: 'pilih', coba: [5, 6], teks: 'Ketuk semua dadu yang angkanya lebih dari 4.', hasil: 'Hanya 5 dan 6. Peluangnya 2 dari 6, sama dengan sepertiga.' },
    { k: 'pilih', coba: [2, 3, 5], teks: 'Ketuk semua dadu yang angkanya bilangan prima.', hasil: 'Bilangan primanya 2, 3, dan 5. Peluangnya 3 dari 6, sama dengan setengah.' }], 'Hitung peluang') },
  waktu: { tamat: 'Perjalanan waktu selesai! Ceritakan kepada keluargamu, zaman mana yang paling kamu suka.', topik: dua([
    { k: 'purba', teks: 'Halo! Ini mesin waktu. Kita sampai di zaman prasejarah, ribuan tahun yang lalu. Orang tinggal di gua dan berburu. Ayo bantu membuat api.', aksi: 'Gosok batunya', perlu: 3, hasil: 'Apinya menyala! Api dipakai untuk memasak dan mengusir binatang buas.' },
    { k: 'hindu', teks: 'Lompat ke zaman kerajaan Hindu dan Buddha. Orang membangun candi dari batu.', aksi: 'Susun candi', perlu: 3, hasil: 'Candinya jadi! Kerajaan yang terkenal adalah Kutai, Sriwijaya, dan Majapahit.' },
    { k: 'islam', teks: 'Lalu, pedagang dan ulama menyebarkan agama Islam. Berdirilah kerajaan Islam.', aksi: 'Pasang atap masjid', perlu: 3, hasil: 'Atapnya bertingkat tiga. Kerajaan Islam yang terkenal adalah Samudra Pasai dan Demak.' },
    { k: 'jajah', teks: 'Kapal dari Eropa datang mencari rempah-rempah, seperti cengkih dan pala.', aksi: 'Layarkan kapal', perlu: 1, hasil: 'Lama-lama mereka menguasai negeri kita. Rakyat menderita, lalu bangkit melawan.' },
    { k: 'merdeka', teks: 'Tanggal 17 Agustus 1945, Indonesia merdeka! Ayo naikkan benderanya.', aksi: 'Naikkan bendera', perlu: 3, hasil: 'Merdeka! Sejak itu, kita memperingati hari kemerdekaan setiap 17 Agustus.' },
    { k: 'modern', teks: 'Kita kembali ke Indonesia modern. Coba jalankan keretanya.', aksi: 'Jalankan kereta', perlu: 1, hasil: 'Sekarang ada kereta cepat, gedung tinggi, dan internet.' },
    { k: 'semua', teks: 'Ayo urutkan zamannya, dari yang paling lama.', urut: ['Prasejarah', 'Kerajaan', 'Penjajahan', 'Merdeka'], hasil: 'Urutannya tepat! Sejarah berjalan dari zaman dulu sampai sekarang.' }], [
    { k: 'cari', coba: 'purba', teks: 'Ke zaman mana kita harus pergi untuk bertemu manusia gua? Ketuk zamannya.', hasil: 'Betul, itu zaman prasejarah!' },
    { k: 'cari', coba: 'jajah', teks: 'Ketuk zaman saat kapal Eropa datang mencari rempah-rempah.', hasil: 'Betul, itu zaman penjajahan!' },
    { k: 'cari', coba: 'merdeka', teks: 'Ketuk peristiwa tanggal 17 Agustus 1945.', hasil: 'Betul, itu hari kemerdekaan Indonesia!' },
    { k: 'cari', bebas: true, teks: 'Sekarang mesin waktunya milikmu. Ketuk zaman mana saja.' }], 'Jelajahi zaman') },
  rumah: { tamat: 'Kamu sudah mengenal enam rumah adat! Rumah adat apa yang ada di daerahmu?', topik: dua([
    { k: 'gadang', teks: 'Halo! Ini Rumah Gadang dari Sumatera Barat. Ayo pasang atapnya.', aksi: 'Pasang atap', perlu: 3, hasil: 'Ujung atapnya runcing seperti tanduk kerbau. Namanya gonjong.' },
    { k: 'bolon', teks: 'Ini Rumah Bolon dari Sumatera Utara. Rumahnya tinggi, jadi masuknya lewat tangga.', aksi: 'Naik tangga', perlu: 3, hasil: 'Ini rumah panggung. Dulu, bagian bawahnya dipakai untuk kandang ternak.' },
    { k: 'joglo', teks: 'Ini Rumah Joglo dari Jawa Tengah. Atapnya perlu tiang yang kuat.', aksi: 'Pasang tiang', perlu: 4, hasil: 'Empat tiang utamanya bernama soko guru.' },
    { k: 'betang', teks: 'Ini Rumah Betang dari Kalimantan Tengah. Tiangnya tinggi sekali. Untuk apa, ya?', aksi: 'Naikkan air sungai', perlu: 1, hasil: 'Rumahnya tidak kebanjiran! Satu rumah panjang ini dihuni banyak keluarga.' },
    { k: 'tongkonan', teks: 'Ini Rumah Tongkonan dari suku Toraja di Sulawesi Selatan. Ayo pasang tanduk kerbaunya.', aksi: 'Pasang tanduk', perlu: 3, hasil: 'Tanduk kerbau menjadi tanda kehormatan keluarga. Atapnya melengkung seperti perahu.' },
    { k: 'honai', teks: 'Ini Rumah Honai dari pegunungan Papua. Udara di sana dingin sekali.', aksi: 'Nyalakan perapian', perlu: 1, hasil: 'Hangat! Honai berbentuk bulat dan pintunya kecil, supaya hangatnya tidak keluar.' },
    { k: 'semua', teks: 'Mengapa bentuk rumah adat berbeda-beda?', opsi: ['Sesuai alam dan adatnya', 'Supaya mahal', 'Karena salah bangun'], benar: 0, jelas: 'Bentuk rumah adat mengikuti alam dan kebiasaan daerahnya.' }], [
    { k: 'cari', coba: 'honai', teks: 'Cari rumah yang bulat dan hangat dari Papua.', hasil: 'Betul, itu Honai!' },
    { k: 'cari', coba: 'gadang', teks: 'Cari rumah yang atapnya seperti tanduk kerbau, dari Sumatera Barat.', hasil: 'Betul, itu Rumah Gadang!' },
    { k: 'cari', coba: 'betang', teks: 'Cari rumah panjang yang dihuni banyak keluarga.', hasil: 'Betul, itu Rumah Betang!' },
    { k: 'cari', bebas: true, teks: 'Sekarang ketuk rumah mana saja untuk mengunjunginya.' }], 'Cari rumahnya') },
  busana: { tamat: 'Kamu sudah mengenal enam pakaian adat! Pakaian adat apa yang ada di daerahmu?', topik: dua([
    { k: 'minang', teks: 'Halo! Ayo pakaikan baju adat. Yang pertama dari Minangkabau, Sumatera Barat.', aksi: 'Pakaikan', perlu: 3, hasil: 'Penutup kepalanya bernama tengkuluk. Bentuknya seperti tanduk kerbau.' },
    { k: 'jawa', teks: 'Ini dari Jawa Tengah. Kita pakai kain batik, beskap, lalu blangkon.', aksi: 'Pakaikan', perlu: 3, hasil: 'Gagah sekali! Batik sudah diakui dunia sebagai warisan budaya Indonesia.' },
    { k: 'bali', teks: 'Ini dari Bali. Pakaian ini dipakai saat pergi ke pura.', aksi: 'Pakaikan', perlu: 3, hasil: 'Ikat kepalanya bernama udeng. Kain luarnya bernama saput.' },
    { k: 'dayak', teks: 'Ini dari suku Dayak di Kalimantan Barat. Dulu bahannya dari kulit kayu.', aksi: 'Pakaikan', perlu: 3, hasil: 'Penutup kepalanya dihias bulu burung. Motifnya seperti akar yang melingkar.' },
    { k: 'bodo', teks: 'Ini Baju Bodo dari Sulawesi Selatan. Bodo artinya pendek.', aksi: 'Pakaikan', perlu: 3, hasil: 'Cantik sekali! Baju Bodo longgar, dan dipakai bersama sarung.' },
    { k: 'papua', teks: 'Ini dari Papua. Roknya dibuat dari daun sagu.', aksi: 'Pakaikan', perlu: 3, hasil: 'Namanya rok rumbai. Mahkotanya dihias bulu burung.' },
    { k: 'semua', teks: 'Temanmu memakai pakaian adat yang berbeda. Apa sikapmu?', opsi: ['Menghargainya', 'Mengejeknya', 'Menjauhinya'], benar: 0, jelas: 'Berbeda-beda tetapi tetap satu, itulah Indonesia.' }], [
    { k: 'cari', coba: 'bali', teks: 'Cari anak yang memakai udeng dari Bali.', hasil: 'Betul, itu pakaian adat Bali!' },
    { k: 'cari', coba: 'papua', teks: 'Cari anak yang memakai rok rumbai.', hasil: 'Betul, itu pakaian adat Papua!' },
    { k: 'cari', coba: 'minang', teks: 'Cari penutup kepala yang seperti tanduk kerbau.', hasil: 'Betul, itu pakaian Minangkabau dari Sumatera Barat!' },
    { k: 'cari', bebas: true, teks: 'Sekarang ketuk pakaian mana saja untuk melihatnya dari dekat.' }], 'Cari pakaiannya') },
  budaya: { tamat: 'Pertunjukannya meriah! Coba nyanyikan satu lagu daerah bersama keluargamu.', topik: dua([
    { k: 'saman', teks: 'Selamat datang di panggung budaya! Ini Tari Saman dari Aceh. Ayo tepuk bersama.', aksi: 'Tepuk bersama', perlu: 3, hasil: 'Kompak sekali! Penarinya duduk berbaris dan bergerak bersama-sama.' },
    { k: 'kecak', teks: 'Ini Tari Kecak dari Bali. Penarinya duduk melingkar.', aksi: 'Seru cak cak cak', perlu: 3, hasil: 'Tarian ini diiringi suara penarinya sendiri, bukan alat musik.' },
    { k: 'angklung', teks: 'Ini angklung dari Jawa Barat. Alat musik ini dibuat dari bambu.', aksi: 'Goyangkan', perlu: 3, hasil: 'Setiap angklung punya satu nada. Jadi, kita harus bermain bersama.' },
    { k: 'sasando', teks: 'Ini sasando dari Pulau Rote, Nusa Tenggara Timur.', aksi: 'Petik senarnya', perlu: 3, hasil: 'Suaranya lembut. Wadahnya dibuat dari daun lontar.' },
    { k: 'tifa', teks: 'Ini tifa dari Papua dan Maluku. Alat musik ini dipukul.', aksi: 'Tabuh tifa', perlu: 3, hasil: 'Tifa dibuat dari kayu, lalu ditutup dengan kulit binatang.' },
    { k: 'nias', teks: 'Ini tradisi lompat batu dari Pulau Nias. Tinggi batunya sekitar dua meter.', aksi: 'Lompati batunya', perlu: 2, hasil: 'Hebat! Dulu, pemuda yang berhasil melompat dianggap sudah dewasa.' },
    { k: 'semua', teks: 'Alat musik mana yang dimainkan dengan cara digoyangkan?', opsi: ['Angklung', 'Tifa', 'Sasando'], benar: 0, jelas: 'Tifa dipukul, dan sasando dipetik.' }], [
    { k: 'angklung', coba: 'lagu', teks: 'Ayo mainkan Gundul-Gundul Pacul, lagu daerah Jawa. Ketuk angklung yang menyala.', hasil: 'Merdu sekali! Kamu sudah memainkan lagu daerah.' },
    { k: 'cari', coba: 'kecak', teks: 'Cari tarian dari Bali yang penarinya duduk melingkar.', hasil: 'Betul, itu Tari Kecak!' },
    { k: 'cari', coba: 'sasando', teks: 'Cari alat musik yang dipetik.', hasil: 'Betul, itu sasando!' },
    { k: 'cari', bebas: true, teks: 'Sekarang ketuk pertunjukan mana saja.' }], 'Main di panggung') },
  pahlawan: { tamat: 'Terima kasih, para pahlawan! Kita meneruskan perjuangan mereka dengan rajin belajar.', topik: dua([
    { k: 'pattimura', teks: 'Halo! Ayo bertemu para pahlawan. Ini Pattimura dari Maluku. Rakyatnya menderita karena Belanda.', aksi: 'Ajak rakyat maju', perlu: 3, hasil: 'Tahun 1817, Pattimura dan rakyat Maluku merebut benteng Belanda di Pulau Saparua.' },
    { k: 'diponegoro', teks: 'Ini Pangeran Diponegoro dari Yogyakarta. Ia berjuang sambil menunggang kuda.', aksi: 'Pacu kudanya', perlu: 2, hasil: 'Ia memimpin Perang Jawa selama lima tahun, mulai tahun 1825.' },
    { k: 'cutnyak', teks: 'Ini Cut Nyak Dien dari Aceh. Ia memimpin pasukan dari dalam hutan.', aksi: 'Nyalakan obor', perlu: 3, hasil: 'Meskipun sudah tua dan sakit, ia pantang menyerah.' },
    { k: 'kartini', teks: 'Ini Kartini dari Jepara. Dulu, anak perempuan sulit bersekolah. Kartini menulis surat tentang cita-citanya.', aksi: 'Kirim surat', perlu: 3, hasil: 'Surat-suratnya dijadikan buku, judulnya Habis Gelap Terbitlah Terang.' },
    { k: 'dewantara', teks: 'Ini Ki Hajar Dewantara. Tahun 1922, ia mendirikan sekolah Taman Siswa.', aksi: 'Ajak murid masuk', perlu: 3, hasil: 'Hari lahirnya, 2 Mei, kita peringati sebagai Hari Pendidikan Nasional.' },
    { k: 'proklamator', teks: 'Ini Soekarno dan Mohammad Hatta, pada tanggal 17 Agustus 1945.', aksi: 'Bacakan proklamasi', perlu: 1, hasil: 'Indonesia merdeka! Soekarno menjadi presiden, dan Hatta menjadi wakil presiden yang pertama.' },
    { k: 'semua', teks: 'Siapa yang berjuang supaya anak perempuan bisa bersekolah?', opsi: ['Kartini', 'Pattimura', 'Diponegoro'], benar: 0, jelas: 'Kartini menulis cita-citanya lewat surat.' }], [
    { k: 'cari', coba: 'diponegoro', teks: 'Cari pahlawan yang memimpin Perang Jawa dengan berkuda.', hasil: 'Betul, itu Pangeran Diponegoro!' },
    { k: 'cari', coba: 'cutnyak', teks: 'Cari pejuang perempuan yang memimpin pasukan di hutan Aceh.', hasil: 'Betul, itu Cut Nyak Dien!' },
    { k: 'cari', coba: 'dewantara', teks: 'Cari pendiri sekolah Taman Siswa.', hasil: 'Betul, itu Ki Hajar Dewantara!' },
    { k: 'cari', bebas: true, teks: 'Sekarang ketuk pahlawan mana saja untuk mengenalnya lagi.' }], 'Siapa dia?') },
  situs: { tamat: 'Wisata sejarahnya selesai! Situs bersejarah apa yang ada di dekat rumahmu?', topik: dua([
    { k: 'sangiran', teks: 'Halo! Kita jadi penjelajah situs sejarah. Ini Sangiran di Jawa Tengah. Ayo menggali.', aksi: 'Gali tanahnya', perlu: 3, hasil: 'Ada tengkorak manusia purba, gading gajah purba, dan kapak batu! Sisa makhluk hidup yang membatu namanya fosil.' },
    { k: 'borobudur', teks: 'Ini Candi Borobudur, candi Buddha terbesar di dunia. Ayo naik.', aksi: 'Naik ke atas', perlu: 3, hasil: 'Di atas ada 72 stupa kecil dan satu stupa besar. Umurnya lebih dari seribu tahun!' },
    { k: 'prambanan', teks: 'Ini Candi Prambanan di Yogyakarta, candi Hindu yang tinggi dan ramping.', aksi: 'Nyalakan lampu candi', perlu: 3, hasil: 'Tiga candi utamanya untuk Dewa Siwa, Wisnu, dan Brahma.' },
    { k: 'rotterdam', teks: 'Ini Benteng Rotterdam di Makassar, peninggalan Kerajaan Gowa. Bentuknya unik. Ayo lihat dari udara.', aksi: 'Terbang ke atas', perlu: 1, hasil: 'Bentuknya seperti penyu! Penyu bisa hidup di darat dan di laut.' },
    { k: 'museum', teks: 'Ini Museum Nasional di Jakarta. Museum menyimpan benda bersejarah.', aksi: 'Lihat koleksinya', perlu: 3, hasil: 'Ada arca, nekara perunggu, dan prasasti batu. Karena ada patung gajah, namanya juga Museum Gajah.' },
    { k: 'jamgadang', teks: 'Ini Jam Gadang di Bukittinggi, Sumatera Barat. Ayo putar jarumnya sampai jam dua belas.', aksi: 'Putar jarumnya', perlu: 3, hasil: 'Teng teng teng! Gadang artinya besar. Atapnya seperti Rumah Gadang.' },
    { k: 'semua', teks: 'Apa yang harus kita lakukan di situs bersejarah?', opsi: ['Menjaga kebersihannya', 'Mencoret dindingnya', 'Mengambil batunya'], benar: 0, jelas: 'Situs sejarah milik kita bersama, jadi harus dijaga.' }], [
    { k: 'cari', coba: 'borobudur', teks: 'Cari candi Buddha terbesar di dunia.', hasil: 'Betul, itu Candi Borobudur!' },
    { k: 'cari', coba: 'sangiran', teks: 'Cari tempat ditemukannya fosil manusia purba.', hasil: 'Betul, itu Sangiran!' },
    { k: 'cari', coba: 'rotterdam', teks: 'Cari benteng yang bentuknya seperti penyu.', hasil: 'Betul, itu Benteng Rotterdam!' },
    { k: 'cari', bebas: true, teks: 'Sekarang ketuk tempat mana saja untuk mengunjunginya.' }], 'Cari situsnya') },
};
