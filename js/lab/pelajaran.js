// Materi terpandu untuk lab 3D. Kancil menerangkan satu langkah, anak mencoba, lalu ditanya.
// Langkah: { teks, jenis?, tunjuk?: [[titik, label]], aksi?, mode?, perlu?, hasil?, opsi?, benar?, jelas?, urut?, lanjut? }
// lebih: langkah pendalaman, hanya muncul lewat tombol Cari tahu lebih di akhir organ.
// jalan: kalimat saat kapsul berpindah dari organ sebelumnya.
export const JENIS = { mekanik: 'Pencernaan mekanik', kimiawi: 'Pencernaan kimiawi', serap: 'Penyerapan', besar: 'Peredaran darah besar', kecil: 'Peredaran darah kecil' };

export const CERNA = {
  mulut: { nama: 'Mulut', langkah: [
    { luar: true, lanjut: 'Makan nasi', teks: 'Halo, aku Kancil, gurumu hari ini! Nara mau makan nasi. Kita naik kapsul mini dan ikut nasinya masuk ke tubuh.' },
    { teks: 'Kita sampai di mulut. Di sinilah pencernaan dimulai. Ada gigi, lidah, dan air liur yang bekerja bersama.', tunjuk: [['gigi', 'Gigi geraham'], ['lidah', 'Lidah'], ['makanan', 'Makanan']] },
    { jenis: 'mekanik', teks: 'Pertama, gigi memotong dan menggiling. Bantu Nara mengunyah, lalu lihat makanannya jadi kecil-kecil.', aksi: 'Kunyah', perlu: 4, hasil: 'Bentuknya berubah jadi kecil, tapi zatnya masih sama. Itu namanya pencernaan mekanik.', tunjuk: [['makanan', 'Makanan']] },
    { jenis: 'kimiawi', lebih: true, teks: 'Sekarang air liur. Isinya ada enzim amilase. Lewat kaca pembesar, bantu enzimnya memotong rantai pati.', aksi: 'Potong pati', mode: 'amilase', perlu: 3, hasil: 'Pati berubah jadi gula sederhana. Zatnya berubah, jadi ini pencernaan kimiawi.', tunjuk: [['zat', 'Pati'], ['enzim', 'Enzim amilase'], ['hasil', 'Gula']] },
    { lebih: true, teks: 'Coba ingat. Mengunyah dengan gigi termasuk pencernaan apa?', opsi: ['Mekanik', 'Kimiawi'], benar: 0, jelas: 'Gigi hanya mengubah ukurannya. Yang mengubah zatnya adalah enzim.' },
    { teks: 'Makanan yang lembut dan basah ini namanya bolus. Lidah mendorongnya ke belakang, dan katup kecil menutup jalan napas supaya kita tidak tersedak.', tunjuk: [['tenggorok', 'Ke kerongkongan']], lanjut: 'Telan!' }] },
  kerongkongan: { nama: 'Kerongkongan', jalan: 'Glek! Bolus ditelan. Kapsul kita ikut turun ke kerongkongan.', langkah: [
    { lebih: true, teks: 'Kerongkongan adalah pipa berotot sepanjang kira-kira 25 cm. Di sini makanan tidak dicerna, hanya diantar ke lambung.', tunjuk: [['makanan', 'Bolus'], ['otot', 'Dinding otot']] },
    { teks: 'Bagaimana makanan bisa turun? Otot di belakangnya mengerut, otot di depannya mengendur. Remas bergantian dan perhatikan bolusnya.', aksi: 'Remas', perlu: 4, hasil: 'Gerakan meremas berurutan seperti gelombang ini namanya gerak peristaltik.', tunjuk: [['remas', 'Mengerut'], ['depan', 'Mengendur']] },
    { lebih: true, teks: 'Kalau kita menelan sambil berbaring, apakah makanan tetap sampai ke lambung?', opsi: ['Ya, karena didorong otot', 'Tidak, makanan harus jatuh ke bawah'], benar: 0, jelas: 'Gerak peristaltik yang mendorongnya. Tapi makanlah sambil duduk supaya tidak tersedak.' },
    { teks: 'Di ujung bawah ada cincin otot. Ia membuka sebentar, lalu menutup lagi supaya asam lambung tidak naik.', lanjut: 'Masuk ke lambung' }] },
  lambung: { nama: 'Lambung', jalan: 'Cincin ototnya membuka. Kapsul kita masuk ke lambung.', langkah: [
    { teks: 'Lambung adalah kantong berotot. Makanan tinggal di sini sekitar 2 sampai 4 jam. Kolam di bawah kita berisi getah lambung.', tunjuk: [['dinding', 'Dinding berlipat'], ['asam', 'Getah lambung']] },
    { jenis: 'mekanik', teks: 'Dinding lambung meremas dan mengaduk makanan. Bantu mengaduk sampai gumpalannya hancur.', aksi: 'Aduk', perlu: 5, hasil: 'Diaduk juga termasuk pencernaan mekanik, seperti dikunyah.', tunjuk: [['makanan', 'Gumpalan makanan']] },
    { jenis: 'kimiawi', lebih: true, teks: 'Dinding lambung mengeluarkan asam klorida. Kuman ikut masuk bersama makanan. Teteskan asamnya!', aksi: 'Teteskan asam', mode: 'asam', perlu: 3, hasil: 'Asam membunuh banyak kuman dan mengaktifkan enzim pepsin.', tunjuk: [['zat', 'Kuman']] },
    { jenis: 'kimiawi', lebih: true, teks: 'Pepsin sudah aktif. Bantu ia memotong rantai protein, misalnya dari telur, tempe, atau ikan.', aksi: 'Potong protein', mode: 'pepsin', perlu: 3, hasil: 'Protein menjadi potongan yang lebih pendek, namanya pepton.', tunjuk: [['zat', 'Protein'], ['enzim', 'Enzim pepsin'], ['hasil', 'Pepton']] },
    { lebih: true, teks: 'Zat makanan apa yang mulai dicerna di lambung?', opsi: ['Protein', 'Vitamin', 'Air'], benar: 0, jelas: 'Yang memotongnya enzim pepsin. Dinding lambung sendiri dilindungi lendir.' },
    { teks: 'Makanan sekarang sudah seperti bubur, namanya kim. Pintu keluar lambung membuka sedikit demi sedikit.', tunjuk: [['pintu', 'Ke usus halus']], lanjut: 'Lanjut ke usus halus' }] },
  halus: { nama: 'Usus halus', jalan: 'Bubur makanan keluar sedikit demi sedikit. Kita masuk ke usus halus. Pada orang dewasa panjangnya sekitar 6 meter!', langkah: [
    { teks: 'Bagian awalnya bernama usus dua belas jari. Ke sini mengalir dua cairan: empedu buatan hati dan getah dari pankreas.', tunjuk: [['jonjot', 'Dinding usus halus']] },
    { lebih: true, teks: 'Lemak sulit bercampur dengan air. Semprotkan empedu supaya lemaknya pecah jadi butiran kecil.', aksi: 'Semprot empedu', mode: 'empedu', perlu: 3, hasil: 'Empedu bukan enzim. Ia memecah gumpalan lemak supaya enzim lebih mudah bekerja.', tunjuk: [['zat', 'Lemak'], ['enzim', 'Empedu']] },
    { jenis: 'kimiawi', lebih: true, teks: 'Sekarang enzim dari pankreas dan usus menyelesaikan semuanya. Potong karbohidrat, protein, dan lemak satu per satu.', aksi: 'Potong', mode: 'enzim', perlu: 3, hasil: 'Hasilnya gula, asam amino, dan asam lemak. Ukurannya sudah cukup kecil untuk diserap.', tunjuk: [['zat', ''], ['enzim', ''], ['hasil', '']] },
    { jenis: 'serap', teks: 'Tonjolan seperti rumput ini namanya jonjot usus. Ketuk sari makanan supaya diserap jonjot.', aksi: 'Serap sari', perlu: 6, hasil: 'Jonjot membuat permukaan usus sangat luas, jadi sari makanan terserap banyak.', tunjuk: [['jonjot', 'Jonjot usus'], ['sari', 'Sari makanan']] },
    { teks: 'Setelah diserap jonjot, sari makanan dibawa ke seluruh tubuh oleh …', opsi: ['darah', 'udara', 'air liur'], benar: 0, jelas: 'Sari makanan masuk ke pembuluh di dalam jonjot. Lemak lewat pembuluh getah bening dulu, lalu masuk ke darah.', lanjut: 'Lanjut ke usus besar' }] },
  besar: { nama: 'Usus besar', jalan: 'Sari makanannya sudah diserap. Yang tersisa ampas dan air, dan kita ikut ke usus besar.', langkah: [
    { teks: 'Yang sampai di sini adalah sisa makanan, misalnya serat. Bentuknya masih encer karena banyak airnya.', tunjuk: [['sisa', 'Sisa makanan']] },
    { jenis: 'serap', teks: 'Usus besar menyerap air. Ketuk tetes airnya, lalu perhatikan sisa makanannya.', aksi: 'Serap air', perlu: 5, hasil: 'Airnya kembali ke tubuh, dan sisa makanan menjadi padat.', tunjuk: [['air', 'Air'], ['sisa', 'Sisa makanan']] },
    { lebih: true, teks: 'Lihat si kecil warna-warni itu! Mereka bakteri baik. Tugasnya membusukkan sisa makanan dan membantu membuat vitamin K.', tunjuk: [['bakteri', 'Bakteri baik']] },
    { teks: 'Apa yang terjadi kalau usus besar kurang menyerap air?', opsi: ['Buang air besar jadi encer', 'Buang air besar jadi keras'], benar: 0, jelas: 'Itulah diare. Kalau airnya terlalu banyak diserap, malah sembelit. Minum air dan makan sayur membantu.', lanjut: 'Lanjut ke rektum' }] },
  rektum: { nama: 'Rektum dan anus', jalan: 'Sisa makanan sudah padat. Kita sampai di bagian paling ujung.', langkah: [
    { teks: 'Rektum menyimpan sisa makanan sebentar. Kalau sudah penuh, tubuh memberi tanda bahwa kita perlu ke toilet.', tunjuk: [['sisa', 'Tinja'], ['anus', 'Anus']] },
    { teks: 'Otot rektum mendorong, dan cincin otot di anus mengendur. Bantu dorong sampai keluar.', aksi: 'Dorong', perlu: 4, hasil: 'Selesai! Dari mulut sampai anus, perjalanannya sekitar satu sampai tiga hari. Jangan lupa cuci tangan.', lanjut: 'Keluar dari tubuh' }] },
  rangkum: { nama: 'Rangkuman', jalan: 'Kapsul kita keluar lewat anus. Perjalanannya selesai!', langkah: [
    { teks: 'Kita sudah di luar! Lihat, ini jalur yang tadi dilewati makanan, dari mulut sampai anus. Semua organnya sekarang ada namanya.' },
    { teks: 'Coba urutkan perjalanan tadi dari awal.', urut: ['Mulut', 'Kerongkongan', 'Lambung', 'Usus halus', 'Usus besar', 'Anus'], hasil: 'Urutannya tepat dari mulut sampai anus.' },
    { lebih: true, teks: 'Jadi, ada dua cara tubuh mencerna. Mekanik mengubah ukuran, yaitu dikunyah dan diaduk. Kimiawi mengubah zat dengan enzim di mulut, lambung, dan usus halus.' },
    { lebih: true, teks: 'Di mana pencernaan mekanik dan kimiawi terjadi bersama-sama?', opsi: ['Mulut dan lambung', 'Kerongkongan dan rektum', 'Usus besar dan anus'], benar: 0, jelas: 'Di mulut ada gigi dan amilase. Di lambung ada adukan otot dan pepsin.' }] },
};

export const DARAH = {
  jantung: { nama: 'Jantung', langkah: [
    { luar: true, teks: 'Halo, aku Kancil, gurumu hari ini! Titik merah membawa banyak oksigen, titik biru sedikit. Kita naik kapsul dan ikut darah berkeliling, mulai dari jantung.', lanjut: 'Naik kapsul', masuk: true },
    { teks: 'Jantung punya empat ruang: dua serambi di atas untuk menerima darah, dua bilik di bawah untuk memompanya. Kita ada di bilik kiri.', tunjuk: [['katup', 'Katup'], ['dinding', 'Dinding otot']] },
    { jenis: 'besar', teks: 'Saat otot bilik mengerut, darah terdorong keluar lewat katup. Bantu jantungnya memompa.', aksi: 'Pompa', perlu: 4, hasil: 'Bilik kiri memompa darah kaya oksigen ke seluruh tubuh. Ototnya paling tebal karena jalannya paling jauh.', tunjuk: [['katup', 'Katup membuka']] },
    { teks: 'Untuk apa jantung punya katup?', opsi: ['Supaya darah tidak mengalir balik', 'Supaya darah menjadi merah', 'Supaya darah berhenti'], benar: 0, jelas: 'Katup seperti pintu satu arah. Bunyi detak jantung berasal dari katup yang menutup.', lanjut: 'Keluar lewat arteri' }] },
  arteri: { nama: 'Arteri', jalan: 'Darah terdorong keluar dari bilik kiri. Kapsul kita meluncur ke arteri.', langkah: [
    { teks: 'Arteri atau pembuluh nadi membawa darah keluar dari jantung. Dindingnya tebal dan lentur supaya kuat menahan dorongan.', tunjuk: [['dinding', 'Dinding arteri']] },
    { teks: 'Lihat siapa saja di dalam darah. Sel darah merah mengangkut oksigen, sel darah putih melawan kuman, keping darah menutup luka.', tunjuk: [['merah', 'Sel darah merah'], ['putih', 'Sel darah putih'], ['keping', 'Keping darah']] },
    { jenis: 'besar', teks: 'Tiap jantung berdetak, dinding arteri ikut mengembang. Kirim denyutnya, dan coba raba nadi di pergelangan tanganmu!', aksi: 'Kirim denyut', perlu: 4, hasil: 'Denyut nadi yang kamu raba berasal dari detak jantung.' },
    { teks: 'Arteri membawa darah ke arah mana?', opsi: ['Keluar dari jantung', 'Kembali ke jantung'], benar: 0, jelas: 'Arteri bercabang makin kecil sampai menjadi kapiler.', lanjut: 'Masuk ke kapiler' }] },
  kapiler: { nama: 'Kapiler', jalan: 'Pembuluhnya makin sempit. Kita masuk ke kapiler di ujung tangan.', langkah: [
    { teks: 'Kapiler lebih tipis daripada rambut. Dindingnya hanya satu lapis sel, dan sel darah merah harus lewat satu per satu.', tunjuk: [['merah', 'Sel darah merah'], ['sel', 'Sel tubuh']] },
    { jenis: 'besar', teks: 'Di sinilah pertukaran terjadi. Beri oksigen ke sel tubuh yang lesu, lalu perhatikan apa yang ia kembalikan.', aksi: 'Beri oksigen', perlu: 5, hasil: 'Oksigen dan sari makanan masuk ke sel. Karbon dioksida keluar ke darah. Darahnya jadi merah tua.', tunjuk: [['sel', 'Sel tubuh']] },
    { teks: 'Apa yang diambil darah dari sel tubuh untuk dibuang?', opsi: ['Karbon dioksida', 'Oksigen', 'Sari makanan'], benar: 0, jelas: 'Karbon dioksida akan dibawa ke paru-paru.', lanjut: 'Pulang lewat vena' }] },
  vena: { nama: 'Vena', jalan: 'Kapiler bergabung lagi menjadi vena. Saatnya pulang ke jantung.', langkah: [
    { teks: 'Vena atau pembuluh balik membawa darah kembali ke jantung. Dindingnya lebih tipis, dan di dalamnya ada katup.', tunjuk: [['katup', 'Katup vena']] },
    { jenis: 'besar', teks: 'Dari kaki, darah harus naik. Otot di sekitar vena membantu mendorong, lalu katup menutup di belakangnya.', aksi: 'Gerakkan otot', perlu: 3, hasil: 'Itu sebabnya bergerak dan berolahraga membuat aliran darah lancar.' },
    { teks: 'Dari jantung ke seluruh tubuh, lalu kembali ke jantung. Peredaran ini namanya …', opsi: ['peredaran darah besar', 'peredaran darah kecil'], benar: 0, jelas: 'Disebut besar karena menempuh seluruh tubuh.', lanjut: 'Ke jantung kanan, lalu paru-paru' }] },
  paru: { nama: 'Paru-paru', jalan: 'Darah masuk ke serambi kanan, turun ke bilik kanan, lalu dipompa ke paru-paru.', langkah: [
    { teks: 'Bola-bola lembut ini alveolus, kantong udara di paru-paru. Setiap kita menarik napas, isinya udara baru.', tunjuk: [['alveolus', 'Alveolus'], ['merah', 'Sel darah merah']] },
    { jenis: 'kecil', teks: 'Karbon dioksida keluar ke alveolus, oksigen masuk ke darah. Ketuk oksigennya supaya diangkut sel darah merah.', aksi: 'Ambil oksigen', perlu: 6, hasil: 'Darahnya jadi merah cerah lagi. Karbon dioksida keluar saat kita mengembuskan napas.', tunjuk: [['oksigen', 'Oksigen']] },
    { teks: 'Dari jantung ke paru-paru, lalu kembali ke jantung. Peredaran ini namanya …', opsi: ['peredaran darah kecil', 'peredaran darah besar'], benar: 0, jelas: 'Jaraknya pendek. Sesudah ini darah siap dipompa lagi ke seluruh tubuh.', lanjut: 'Kembali ke jantung' }] },
  rangkum: { nama: 'Rangkuman', jalan: 'Darah kaya oksigen kembali ke serambi kiri, lalu turun ke bilik kiri, tempat kita mulai tadi.', langkah: [
    { teks: 'Satu putaran selesai! Coba urutkan jalan darah tadi, mulai dari bilik kiri.', urut: ['Bilik kiri', 'Arteri', 'Kapiler', 'Vena', 'Jantung kanan', 'Paru-paru'], hasil: 'Dari paru-paru, darah kembali ke jantung kiri. Begitu terus tanpa berhenti.' },
    { teks: 'Jadi jantung kiri memompa ke seluruh tubuh, itu peredaran besar. Jantung kanan memompa ke paru-paru, itu peredaran kecil. Karena lewat jantung dua kali, namanya peredaran darah ganda.' }] },
};
