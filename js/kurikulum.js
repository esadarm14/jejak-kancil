// Peta belajar: kelas → mapel → bab → misi. Untuk menambah bab, tambahkan satu baris b(...) di bawah.
import { judulTopik } from './kartu.js';
import { mtkSD } from './soal/mtk-sd.js';
import { mtkSMP } from './soal/mtk-smp.js';
import { ipa } from './soal/ipa.js';
import { umum } from './soal/umum.js';
import { daftarkan } from './soal/mesin.js';

daftarkan(mtkSD); daftarkan(mtkSMP); daftarkan(ipa); daftarkan(umum);

export const MAPEL = {
  mtk: { nama: 'Matematika', tk: 'Berhitung', ket: 'Bilangan, ukuran, dan data' },
  ipas: { nama: 'IPAS', smp: 'IPA', ket: 'Alam, tubuh, dan lingkungan' },
  bindo: { nama: 'Bahasa Indonesia', tk: 'Huruf dan kata', ket: 'Kata, kalimat, dan bacaan' },
  bing: { nama: 'Bahasa Inggris', ket: 'Kosakata, kalimat, dan percakapan' },
  ppkn: { nama: 'Pendidikan Pancasila', ket: 'Sila, aturan, dan kebersamaan' },
};
export const KELAS = [
  { no: 0, nama: 'TK', ket: 'TK A dan TK B' }, { no: 1, nama: 'Kelas 1', ket: 'SD' }, { no: 2, nama: 'Kelas 2', ket: 'SD' }, { no: 3, nama: 'Kelas 3', ket: 'SD' }, { no: 4, nama: 'Kelas 4', ket: 'SD' },
  { no: 5, nama: 'Kelas 5', ket: 'SD' }, { no: 6, nama: 'Kelas 6', ket: 'SD' }, { no: 7, nama: 'Kelas 7', ket: 'SMP' }, { no: 8, nama: 'Kelas 8', ket: 'SMP' }, { no: 9, nama: 'Kelas 9', ket: 'SMP' },
];
export const namaMapel = (m, kelas) => (kelas === 0 && MAPEL[m].tk) || (kelas > 6 && MAPEL[m].smp) || MAPEL[m].nama;

const P = (set, balik) => ['pasangan', balik ? { set, balik: true } : { set }], G = (set) => ['kelompok', { set }], Q = (set) => ['pilih', { set }], U = (set) => ['urutKata', { set }];
const MENIT = [5, 10, 15, 20, 25, 35, 40, 45, 50, 55];
export const BAB = [];
/** b(kelas, mapel, judul, keterangan, daftar resep, daftar lab) */
const b = (kelas, mapel, judul, ket, isi, lab = []) => {
  const urut = BAB.filter((x) => x.kelas === kelas && x.mapel === mapel).length + 1;
  BAB.push({ id: `${kelas}-${mapel}-${urut}`, kelas, mapel, urut, judul, ket, isi: isi.map((x) => (Array.isArray(x) ? x : [x, {}])), lab });
};

// ---------- TK ----------
b(0, 'mtk', 'Berhitung sampai 10', 'Membilang benda dan mencari yang lebih banyak.', [['hitungBenda', { maks: 5 }], ['hitungBenda', { min: 4, maks: 10 }], ['bandingBanyak', { maks: 9 }]], ['keranjang']);
b(0, 'mtk', 'Bentuk dan pola', 'Mengenal bangun dan meneruskan pola gambar.', ['bentuk', 'polaGambar'], ['keranjang']);
b(0, 'bindo', 'Huruf awal kata', 'Mendengar bunyi pertama sebuah kata.', ['hurufAwal'], []);
b(0, 'bing', 'Warna', 'Nama warna dalam bahasa Inggris.', [P('warna', true)], ['kata']);
// ---------- Kelas 1 ----------
b(1, 'mtk', 'Bilangan sampai 20', 'Membilang, membandingkan, dan mengurutkan.', [['hitungBenda', { min: 11, maks: 20 }], ['bandingBilangan', { digit: 2, maks: 20 }], ['urutBilangan', { digit: 2, maks: 20 }]], ['keranjang', 'blok']);
b(1, 'mtk', 'Tambah dan kurang sampai 20', 'Menggabungkan, mengambil, dan soal cerita.', [['tambahKecil', { maks: 10 }], ['kurangKecil', { maks: 10 }], ['tambahKecil', { maks: 20 }], ['kurangKecil', { maks: 20 }], ['cerita', { maks: 20 }]], ['garis']);
b(1, 'mtk', 'Jam, bangun, dan pola', 'Membaca jam tepat dan mengenal bentuk.', [['bacaJam', { menit: [0] }], 'bentuk', 'polaGambar'], ['jam']);
b(1, 'bindo', 'Suku kata', 'Memecah dan menyusun kata.', ['hurufAwal', 'sukuKata', 'susunSuku'], []);
b(1, 'bindo', 'Kalimat pertamaku', 'Lawan kata dan kalimat sederhana.', [P('lawan'), U('kalimat')], ['kalimat']);
b(1, 'bindo', 'Membaca cerita pendek', 'Menemukan siapa, di mana, dan mengapa.', [Q('bacaPendek'), P('lawan')], []);
b(1, 'bing', 'Colors, numbers, greetings', 'Warna, angka, dan salam.', [P('warna', true), P('angka', true), P('sapaan', true)], ['kata']);
b(1, 'ppkn', 'Aturan dan lambang sila', 'Tertib di rumah dan di sekolah.', [Q('aturan'), P('lambangSila', true)], ['sila']);
// ---------- Kelas 2 ----------
b(2, 'mtk', 'Bilangan sampai 100', 'Puluhan dan satuan.', [['nilaiTempat', { digit: 2 }], ['tulisBilangan', { digit: 2 }], ['bandingBilangan', { digit: 2 }], ['urutBilangan', { digit: 2 }]], ['blok']);
b(2, 'mtk', 'Tambah dan kurang bersusun', 'Menyimpan dan meminjam.', [['tambahSusun', { digit: 2 }], ['kurangSusun', { digit: 2 }], ['cerita', { maks: 100 }]], ['pinjam', 'blok']);
b(2, 'mtk', 'Kenal perkalian dan pembagian', 'Kelompok yang sama banyak.', [['kaliDasar', { maks: 5 }], ['bagiDasar', { maks: 5 }]], ['kebun']);
b(2, 'mtk', 'Jam dan uang', 'Setengah jam, belanja, dan kembalian.', [['bacaJam', { menit: [0, 30] }], ['uang', { maks: 10 }]], ['jam', 'warung']);
b(2, 'bindo', 'Lawan dan persamaan kata', 'Memperkaya kosakata.', [P('lawan'), P('sinonim')], []);
b(2, 'bindo', 'Kalimat, kapital, dan tanda baca', 'Menulis kalimat dengan rapi.', [Q('kapital'), U('kalimat')], ['kalimat']);
b(2, 'bindo', 'Memahami cerita pendek', 'Menjawab pertanyaan dari bacaan.', [Q('bacaPendek'), P('sinonim')], []);
b(2, 'bing', 'Animals, fruits, classroom', 'Hewan, buah, dan benda di kelas.', [P('hewan', true), P('buah', true), P('kelas', true)], ['kata']);
b(2, 'ppkn', 'Bunyi sila dan hidup rukun', 'Menghafal sila dan bekerja sama.', [P('bunyiSila'), P('lambangSila', true), Q('rukun')], ['sila']);
// ---------- Kelas 3 ----------
b(3, 'mtk', 'Bilangan sampai 1.000', 'Ratusan, puluhan, dan satuan.', [['nilaiTempat', { digit: 3 }], ['tulisBilangan', { digit: 3 }], ['bandingBilangan', { digit: 3 }], ['urutBilangan', { digit: 3 }]], ['blok']);
b(3, 'mtk', 'Tambah dan kurang ratusan', 'Bersusun tiga angka.', [['tambahSusun', { digit: 3 }], ['kurangSusun', { digit: 3 }], ['cerita', { maks: 1000 }]], ['pinjam']);
b(3, 'mtk', 'Perkalian dan pembagian', 'Hafal perkalian dan kali bersusun.', ['kaliDasar', 'bagiDasar', ['kaliSusun', { digit: 2 }], 'ceritaKali'], ['kebun']);
b(3, 'mtk', 'Kenal pecahan', 'Setengah, sepertiga, seperempat.', ['pecahanGambar', 'pecahanBanding', 'pecahanTambahSama'], ['pecahan']);
b(3, 'mtk', 'Keliling, panjang, dan waktu', 'Mengukur dan mengubah satuan.', [['kelilingPP', { maks: 12 }], ['ubahSatuan', { jenis: 'panjang' }], ['bacaJam', { menit: MENIT }]], ['petak', 'jam']);
b(3, 'ipas', 'Makhluk hidup', 'Ciri, makanan, dan cara berkembang biak.', [Q('hidup'), G('makanan'), G('berkembang')], []);
b(3, 'ipas', 'Benda dan pancaindra', 'Wujud benda dan perubahannya.', [G('wujud'), P('ubahWujud'), P('indra')], ['wujud', 'apung']);
b(3, 'ipas', 'Kelompok hewan', 'Mamalia, burung, reptil, amfibi, dan ikan.', [G('vertebrata'), G('berkembang')], []);
b(3, 'bindo', 'Jenis kalimat', 'Kalimat berita, tanya, dan perintah.', [G('jenisKalimat'), Q('kapital')], ['kalimat']);
b(3, 'bindo', 'Kata depan dan kosakata', 'di, ke, dari, dan persamaan kata.', [Q('kataDepan'), P('sinonim')], []);
b(3, 'bindo', 'Tokoh, latar, dan pesan cerita', 'Memahami isi cerita.', [Q('bacaCerita'), Q('bacaPendek')], []);
b(3, 'bing', 'Family, body, and days', 'Keluarga, anggota tubuh, dan hari.', [P('keluarga', true), P('tubuh', true), P('hari', true)], ['kata']);
b(3, 'ppkn', 'Hak dan kewajiban', 'Yang kita terima dan yang kita lakukan.', [G('hakWajib'), G('sikapSila')], ['sila']);
b(3, 'ppkn', 'Musyawarah dan aturan', 'Berunding dan menaati kesepakatan.', [Q('musyawarah'), Q('aturan')], []);
// ---------- Kelas 4 ----------
b(4, 'mtk', 'Bilangan sampai 10.000', 'Ribuan sampai satuan.', [['nilaiTempat', { digit: 4 }], ['tulisBilangan', { digit: 4 }], ['bandingBilangan', { digit: 4 }], ['urutBilangan', { digit: 4 }]], ['blok']);
b(4, 'mtk', 'Kali bersusun dan porogapit', 'Menghitung bilangan besar.', [['kaliSusun', { digit: 3 }], 'kaliDua', 'porogapit', 'bagiSisa'], ['kebun']);
b(4, 'mtk', 'Pecahan senilai', 'Pecahan yang tulisannya berbeda, besarnya sama.', ['pecahanSenilai', ['pecahanBanding', { beda: true }], ['pecahanTambahSama', { kurang: true }]], ['pecahan']);
b(4, 'mtk', 'Luas dan keliling', 'Mengukur bidang dan tepinya.', ['luasPP', 'kelilingPP', ['ubahSatuan', { jenis: 'berat' }]], ['petak']);
b(4, 'mtk', 'Diagram dan pola bilangan', 'Membaca data dan mencari pola.', ['bacaDiagram', 'pola', 'ceritaDua'], ['diagram']);
b(4, 'ipas', 'Gaya dan perubahan wujud', 'Dorongan, tarikan, panas, dan dingin.', [G('gaya'), P('ubahWujud')], ['wujud']);
b(4, 'ipas', 'Kekayaan Indonesia', 'Provinsi, ibu kota, dan rumah adat.', [P('ibuKota', true), P('rumahAdat')], ['peta', 'rumah', 'situs', 'waktu', 'globe', 'bentang']);
b(4, 'bindo', 'Ide pokok paragraf', 'Menemukan inti bacaan.', [Q('idePokok'), Q('hubung')], []);
b(4, 'bindo', 'Ungkapan dan kata baku', 'Arti ungkapan dan tulisan yang baku.', [P('ungkapan'), 'kataBaku'], []);
b(4, 'bindo', 'Cerita dan teks informasi', 'Membaca cerita dan bacaan pengetahuan.', [Q('bacaCerita'), Q('bacaInfo')], []);
b(4, 'bing', 'Am, is, are', 'Kalimat dengan to be.', ['tobe', P('kegiatan', true)], ['kata']);
b(4, 'bing', 'Where is it?', 'Letak benda dan percakapan pendek.', ['letak', Q('dialog')], []);
b(4, 'ppkn', 'Keberagaman budaya', 'Tari, rumah adat, dan sikap menghargai.', [P('tarian'), P('rumahAdat'), Q('rukun')], ['budaya', 'busana', 'rumah']);
b(4, 'ppkn', 'Bhinneka Tunggal Ika', 'Semboyan negara dan hidup rukun.', [Q('bhinneka'), Q('rukun')], ['sila']);
// ---------- Kelas 5 ----------
b(5, 'mtk', 'Operasi campuran, FPB, dan KPK', 'Urutan hitung, faktor, dan kelipatan.', ['operasiCampur', 'cariFpb', 'cariKpk'], ['batu']);
b(5, 'mtk', 'Pecahan beda penyebut', 'Menyamakan penyebut lebih dulu.', ['pecahanSenilai', 'pecahanTambahBeda', ['pecahanBanding', { beda: true }]], ['pecahan']);
b(5, 'mtk', 'Desimal dan persen', 'Koma, persen, dan diskon.', ['desimalBanding', 'desimalTambah', 'persenDari', 'diskon'], []);
b(5, 'mtk', 'Volume, luas segitiga, dan waktu', 'Balok, segitiga, dan lama kegiatan.', ['volumeBalok', 'luasSegitiga', 'lamaWaktu', ['ubahSatuan', { jenis: 'waktu' }]], ['petak']);
b(5, 'mtk', 'Cerita pecahan dan persen', 'Mencari bagian dan sisanya.', ['ceritaPecahan', 'persenDari'], ['pecahan']);
b(5, 'ipas', 'Cahaya dan bunyi', 'Sifat cahaya dan getaran.', [Q('cahaya')], ['cermin']);
b(5, 'ipas', 'Ekosistem', 'Produsen, konsumen, dan rantai makanan.', [G('ekosistem'), U('rantai')], ['rantai']);
b(5, 'ipas', 'Tubuh manusia dan siklus air', 'Organ tubuh dan perjalanan air.', [P('organ'), Q('siklusAir')], ['siklus', 'cuaca', 'wujud']);
b(5, 'ipas', 'Suhu dan kalor', 'Konduksi, konveksi, dan radiasi.', [Q('suhuKalor'), G('hantar')], []);
b(5, 'ipas', 'Sistem organ manusia', 'Pencernaan, pernapasan, dan lainnya.', [G('sistemOrgan'), P('organ')], ['cerna', 'darah']);
b(5, 'bindo', 'Kata baku dan imbuhan', 'Menulis kata dengan benar.', ['kataBaku', 'imbuhanMe'], []);
b(5, 'bindo', 'Kata hubung dan ide pokok', 'Menghubungkan gagasan.', [Q('hubung'), Q('idePokok'), Q('kataDepan')], []);
b(5, 'bindo', 'Pantun dan puisi', 'Sampiran, isi, sajak, dan makna.', [Q('puisi'), P('ungkapan')], []);
b(5, 'bing', 'Every day', 'Kegiatan sehari-hari dengan simple present.', ['presentS', P('kegiatan', true), U('sentence')], ['kata']);
b(5, 'bing', 'Reading short texts', 'Membaca teks pendek dan percakapan.', [Q('readShort'), Q('dialog')], []);
b(5, 'ppkn', 'Norma dan musyawarah', 'Macam norma dan sikap sesuai sila.', [G('norma'), G('sikapSila')], ['sila']);
b(5, 'ppkn', 'Musyawarah dan persatuan', 'Mengambil keputusan dan menjaga persatuan.', [Q('musyawarah'), Q('bhinneka')], []);
// ---------- Kelas 6 ----------
b(6, 'mtk', 'Kenal bilangan bulat', 'Bilangan di bawah nol.', ['bulatTambah', 'bulatKurang'], ['garis']);
b(6, 'mtk', 'Kali dan bagi pecahan', 'Atas kali atas, bawah kali bawah.', ['pecahanKali', 'pecahanBagi'], ['pecahan']);
b(6, 'mtk', 'Perbandingan dan skala', 'Bagian, peta, dan kecepatan.', ['perbandingan', 'skala', 'kecepatan'], []);
b(6, 'mtk', 'Rata-rata, median, modus', 'Membaca sekumpulan data.', ['rataRata', 'median', 'modus'], ['diagram']);
b(6, 'mtk', 'Lingkaran dan luas', 'Luas lingkaran dan segitiga.', ['luasLingkaran', 'luasSegitiga'], []);
b(6, 'mtk', 'Pecahan dan jual beli', 'Bagian, diskon, untung, dan rugi.', ['ceritaPecahan', 'diskon', 'untungRugi'], []);
b(6, 'ipas', 'Listrik dan magnet', 'Rangkaian, bahan, dan magnet.', [Q('listrik'), G('hantar'), Q('magnet')], ['listrik']);
b(6, 'ipas', 'Bumi dan tata surya', 'Planet, rotasi, dan revolusi.', [P('planet'), G('gerakBumi')], ['gerhana', 'bumi', 'gunung']);
b(6, 'bindo', 'Unsur kalimat', 'Subjek, predikat, objek, keterangan.', [G('spok'), G('spok2'), G('aktifPasif')], ['kalimat']);
b(6, 'bindo', 'Fakta, opini, dan majas', 'Membedakan pendapat dan gaya bahasa.', [G('fakta'), G('majas')], []);
b(6, 'bindo', 'Memahami teks informasi', 'Isi tersurat, tersirat, dan simpulan.', [Q('bacaInfo'), G('fakta')], []);
b(6, 'bing', 'Yesterday', 'Kejadian yang sudah lewat.', ['past', U('sentence')], []);
b(6, 'bing', 'Bigger than', 'Membandingkan dua hal.', ['lebihDari', 'sedang'], []);
b(6, 'bing', 'Reading stories', 'Membaca cerita dan kejadian lampau.', [Q('readShort'), 'past'], []);
b(6, 'ppkn', 'Lahirnya Pancasila', 'Perumusan dan tanggal pentingnya.', [Q('lahirPancasila'), P('peristiwa', true)], ['pahlawan', 'waktu']);
b(6, 'ppkn', 'Persatuan dalam keberagaman', 'Sumpah Pemuda dan sikap sesuai sila.', [Q('bhinneka'), G('sikapSila')], ['sila']);
// ---------- Kelas 7 ----------
b(7, 'mtk', 'Bilangan bulat', 'Tambah, kurang, dan kali bilangan negatif.', ['bulatTambah', 'bulatKurang', 'bulatKali'], ['garis']);
b(7, 'mtk', 'Bentuk aljabar', 'Suku sejenis dan mengganti variabel.', ['sukuSejenis', 'substitusi'], ['timbangan']);
b(7, 'mtk', 'Persamaan linear', 'Mencari nilai x.', ['persamaan'], ['timbangan']);
b(7, 'mtk', 'Perbandingan', 'Bagian, skala, dan kecepatan.', ['perbandingan', 'skala', 'kecepatan'], []);
b(7, 'mtk', 'Garis dan sudut', 'Sudut berpelurus dan sudut segitiga.', ['sudutPelurus', 'sudutSegitiga'], []);
b(7, 'mtk', 'Aritmetika sosial', 'Untung, rugi, dan diskon.', ['untungRugi', 'diskon'], []);
b(7, 'ipas', 'Besaran dan zat', 'Satuan SI, campuran, dan massa jenis.', [P('besaran'), G('unsur'), 'massaJenis'], ['wujud', 'apung']);
b(7, 'ipas', 'Bumi dan tata surya', 'Planet, gerak Bumi, dan siklus air.', [P('planet'), G('gerakBumi'), Q('siklusAir')], ['gerhana', 'bumi', 'gunung', 'siklus']);
b(7, 'ipas', 'Suhu dan kalor', 'Perpindahan kalor dan satuan suhu.', [Q('suhuKalor'), 'ubahSuhu'], []);
b(7, 'ipas', 'Klasifikasi dan ekosistem', 'Kelompok hewan dan rantai makanan.', [G('vertebrata'), G('ekosistem'), U('rantai')], ['rantai']);
b(7, 'bindo', 'Jenis teks', 'Tujuan dan ciri tiap teks.', [G('teks'), Q('idePokok'), G('fakta')], []);
b(7, 'bindo', 'Membaca teks informasi dan kritis', 'Mencari bukti dan menilai pendapat.', [Q('bacaInfo'), Q('bacaKritis')], []);
b(7, 'bindo', 'Puisi rakyat dan majas', 'Pantun, syair, dan gaya bahasa.', [Q('puisi'), G('majas')], []);
b(7, 'bing', 'Present tenses', 'Kebiasaan dan yang sedang terjadi.', ['tobe', 'presentS', 'sedang'], []);
b(7, 'bing', 'Reading and asking permission', 'Memahami teks, izin, dan aturan.', [Q('readShort'), Q('modal')], []);
b(7, 'ppkn', 'Norma dan perumusan Pancasila', 'Aturan masyarakat dan sejarah dasar negara.', [G('norma'), Q('lahirPancasila')], []);
b(7, 'ppkn', 'UUD 1945', 'Hukum dasar dan pasal pentingnya.', [Q('konstitusi'), P('pasalUud', true)], []);
// ---------- Kelas 8 ----------
b(8, 'mtk', 'Teorema Pythagoras', 'Sisi segitiga siku-siku.', ['pythagoras'], ['siku']);
b(8, 'mtk', 'Pola bilangan', 'Mencari rumus suku ke-n.', ['pola', 'polaRumus'], []);
b(8, 'mtk', 'Fungsi dan garis lurus', 'Nilai fungsi dan kemiringan.', ['fungsi', 'gradien'], []);
b(8, 'mtk', 'Dua persamaan dua variabel', 'Menghilangkan satu variabel.', ['spldv', 'persamaan'], ['timbangan']);
b(8, 'mtk', 'Peluang dan data', 'Kemungkinan dan ukuran pemusatan.', ['peluang', 'median', 'modus'], ['dadu', 'diagram']);
b(8, 'ipas', 'Gaya, tekanan, pesawat sederhana', 'Newton, tekanan, tuas, dan katrol.', ['newton', 'tekanan', G('pesawat')], []);
b(8, 'ipas', 'Sel dan organ', 'Bagian sel dan tugas organ.', [P('organel'), P('organ')], []);
b(8, 'ipas', 'Usaha dan gelombang', 'Usaha, frekuensi, dan cepat rambat.', ['usaha', 'gelombang'], []);
b(8, 'ipas', 'Sistem organ manusia', 'Tugas organ dan kelompoknya.', [G('sistemOrgan'), P('organ')], ['cerna', 'darah']);
b(8, 'bindo', 'Kalimat aktif, pasif, dan imbuhan', 'Mengubah kalimat dan kata.', [G('aktifPasif'), 'imbuhanMe', 'kataBaku'], ['kalimat']);
b(8, 'bindo', 'Membaca kritis', 'Menilai alasan, data, dan simpulan.', [Q('bacaKritis'), G('teks')], []);
b(8, 'bing', 'Past and comparison', 'Kejadian lampau dan perbandingan.', ['past', 'lebihDari'], []);
b(8, 'bing', 'Rules and plans', 'Kewajiban, saran, dan rencana.', [Q('modal'), Q('masaDepan')], []);
b(8, 'ppkn', 'Lembaga negara', 'Pembagian kekuasaan dan peristiwa penting.', [G('lembaga'), P('peristiwa', true)], ['pahlawan', 'waktu']);
b(8, 'ppkn', 'Negara hukum dan konstitusi', 'UUD 1945 dan lembaga negara.', [Q('konstitusi'), G('lembaga')], []);
// ---------- Kelas 9 ----------
b(9, 'mtk', 'Pangkat dan bentuk akar', 'Sifat pangkat dan menyederhanakan akar.', ['pangkatKali', 'sederhanaAkar'], []);
b(9, 'mtk', 'Persamaan kuadrat', 'Memfaktorkan.', ['faktorKuadrat'], []);
b(9, 'mtk', 'Kesebangunan', 'Bentuk sama, ukuran berbeda.', ['kesebangunan', 'pythagoras'], ['siku']);
b(9, 'mtk', 'Tabung dan lingkaran', 'Luas dan volume.', ['luasLingkaran', 'volumeTabung'], []);
b(9, 'mtk', 'Transformasi', 'Menggeser dan mencerminkan titik.', ['translasi', 'pencerminan'], []);
b(9, 'ipas', 'Listrik dan magnet', 'Hukum Ohm, bahan, dan magnet.', ['ohm', G('hantar'), Q('magnet')], ['listrik']);
b(9, 'ipas', 'Pewarisan sifat dan bioteknologi', 'Gen, persilangan, dan fermentasi.', [Q('pewarisan'), Q('bioteknologi')], []);
b(9, 'ipas', 'Energi listrik', 'Daya, waktu, dan hukum Ohm.', ['energiListrik', 'ohm'], ['listrik']);
b(9, 'bindo', 'Majas dan ungkapan', 'Gaya bahasa dalam teks.', [G('majas'), P('ungkapan'), G('teks')], []);
b(9, 'bindo', 'Fakta, opini, dan membaca kritis', 'Menguji pernyataan dengan bukti.', [Q('bacaKritis'), G('fakta')], []);
b(9, 'bing', 'Passive voice', 'Subjek yang dikenai pekerjaan.', ['pasif', 'past'], []);
b(9, 'bing', 'Future and conditional', 'Rencana, perkiraan, dan syarat.', [Q('masaDepan'), Q('readShort')], []);
b(9, 'ppkn', 'Pancasila dalam kehidupan', 'Menerapkan sila sehari-hari.', [G('sikapSila'), G('hakWajib'), G('lembaga')], []);
b(9, 'ppkn', 'Hak dan kewajiban dalam UUD 1945', 'Pasal penting dan negara hukum.', [P('pasalUud', true), Q('konstitusi')], []);

export const cariBab = (id) => BAB.find((x) => x.id === id);
export const babKelas = (kelas, mapel) => BAB.filter((x) => x.kelas === kelas && (!mapel || x.mapel === mapel));
export const mapelKelas = (kelas) => Object.keys(MAPEL).filter((m) => BAB.some((x) => x.kelas === kelas && x.mapel === m));

const MUNGKIN_ISIAN = new Set([...Object.keys(mtkSD), ...Object.keys(mtkSMP), ...Object.keys(ipa), 'sukuKata']);
const TANPA_ISIAN = new Set(['bandingBanyak', 'hurufAwal', 'bentuk', 'polaGambar', 'bandingBilangan', 'urutBilangan', 'bacaJam', 'pecahanGambar', 'pecahanBanding', 'pecahanTambahSama', 'pecahanTambahBeda', 'pecahanKali', 'pecahanBagi', 'sukuSejenis', 'peluang', 'pangkatKali', 'sederhanaAkar', 'faktorKuadrat', 'desimalBanding', 'translasi', 'pencerminan']);
/** Resep yang langkahnya benar-benar berurutan, sehingga letak kelirunya bisa ditunjuk (dipakai PR Kancil). */
const TANPA_LANGKAH = new Set(['sukuKata', 'hitungBenda', 'bandingBanyak', 'hurufAwal', 'bentuk', 'polaGambar', 'urutBilangan']);
export const punyaLangkah = (resep) => MUNGKIN_ISIAN.has(resep) && !TANPA_LANGKAH.has(resep);
export const bisaIsian = (resep) => MUNGKIN_ISIAN.has(resep) && !TANPA_ISIAN.has(resep);

const RENTANG = (r, p) => (r === 'tambahKecil' || r === 'kurangKecil' || r === 'cerita' ? ` sampai ${p.maks === 1000 ? '1.000' : p.maks}` : r === 'hitungBenda' ? ` ${p.maks <= 5 ? 'sampai 5' : p.min > 10 ? '11 sampai 20' : 'sampai 10'}` : '');
export const judulMisi = (resep, p) => judulTopik(resep, p) + RENTANG(resep, p || {});
/** Misi sebuah bab: satu misi per topik, lalu campuran. Bab satu topik mendapat tiga tahap. */
export function misiBab(bab) {
  const m = bab.isi.map(([r, p]) => ({ judul: judulMisi(r, p), isi: [[r, p]], jenis: 'topik' }));
  if (m.length === 1) { const [r, p] = bab.isi[0]; m[0].judul = 'Pemanasan'; m.push({ judul: bisaIsian(r) ? 'Tulis sendiri jawabannya' : 'Latihan kedua', isi: [[r, p]], jenis: bisaIsian(r) ? 'isian' : 'topik' }); }
  if (m.length === 2 && bab.isi.some(([r]) => bisaIsian(r))) m.push({ judul: 'Tulis sendiri jawabannya', isi: bab.isi.filter(([r]) => bisaIsian(r)), jenis: 'isian' });
  m.push({ judul: 'Campuran', isi: bab.isi, jenis: 'campur' });
  return m.map((x, i) => ({ ...x, no: i + 1 }));
}
export const JUMLAH_MISI = BAB.reduce((s, x) => s + misiBab(x).length, 0);

/** Bab untuk latihan STS dan SAS. Paruh pertama daftar bab dipakai untuk semester 1, sisanya untuk semester 2.
 *  sem kosong = bentuk lama (setengah atau seluruh tahun), dipertahankan supaya nilai yang sudah tersimpan tetap bisa dibuka. */
export function babSumatif(kelas, m, jenis, sem) {
  const B = mapelKelas(kelas).includes(m) ? babKelas(kelas, m) : []; if (kelas < 1 || !B.length || (sem && B.length < 2)) return [];
  const t = Math.ceil(B.length / 2), S = sem ? (sem === 1 ? B.slice(0, t) : B.slice(t)) : B;
  if (jenis === 'sas') return S; return S.length > 1 ? S.slice(0, Math.ceil(S.length / 2)) : [];
}
/** Bab untuk latihan TKA: tiga kelas terakhir di jenjangnya. */
export const babTka = (kelas, m) => ([6, 9].includes(kelas) && ['mtk', 'bindo'].includes(m) ? [2, 1, 0].flatMap((x) => babKelas(kelas - x, m)) : []);
