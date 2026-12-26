// Semua identitas situs ada di sini. Ganti nama, kontak, dan ukuran misi tanpa menyentuh berkas lain.
export const KONFIG = {
  nama: 'Jejak Kancil',
  pemilik: 'Bangku Depan', // nama sekolah atau lembaga, tampil di kaki halaman dan lembar cetak
  kontak: '',             // email atau nomor yang boleh dihubungi, kosong = tidak ditampilkan
  whatsapp: '088805809996', // nomor WhatsApp lembaga, tampil sebagai tautan di kaki halaman, kosong = tidak ditampilkan
  // Akun dan akses berbayar. Selama url dan kunci kosong, login dan pembayaran tidak ditampilkan dan semua bab terbuka.
  // kunci = publishable key (aman terlihat umum). Jangan pernah menaruh secret key atau service_role di sini.
  akun: { url: '', kunci: '' },
  paket: [ // harga yang berlaku ada di server/skema.sql (fungsi harga_paket). Ubah di dua tempat.
    { id: '1b', nama: '1 bulan', harga: 15000, bulan: 1 },
    { id: '6b', nama: '6 bulan', harga: 50000, bulan: 6 },
    { id: '12b', nama: '1 tahun', harga: 90000, bulan: 12 },
  ],
  bayar: [ // atasNama tampil di bawah nomor supaya orang tua bisa mencocokkan sebelum mengirim uang
    { id: 'midtrans', nama: 'Otomatis' }, // QRIS, e-wallet, dan virtual account lewat Midtrans
    { id: 'bca', nama: 'BCA', nomor: '0901781027', atasNama: 'MUHAMMAD ESA DARMAWAN' },
    { id: 'bri', nama: 'BRI', nomor: '615901036588536', atasNama: 'MUHAMMAD ESA DARMAWAN' },
    { id: 'seabank', nama: 'SeaBank', nomor: '901000529918', atasNama: 'MUHAMMAD ESA DARMAWAN' },
    { id: 'superbank', nama: 'Superbank', nomor: '000006377964', atasNama: 'MUHAMMAD ESA DARMAWAN' },
  ],
  soalPerMisi: 5,
  soalPerUjian: 10,
  menitUjian: 25,
  soalTka: 20,
  menitTka: 45,
  kunciSimpan: 'jejak-kancil:v1',
};
