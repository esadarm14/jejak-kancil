// Semua identitas situs ada di sini. Ganti nama, kontak, dan ukuran misi tanpa menyentuh berkas lain.
const UJI = { url: 'https://olwvegmeldofgiwxdmwm.supabase.co', kunci: 'sb_publishable_XT_UeIdQ4oOtLmTCrzIgSA_VUnMP15U' };
/** Membuka situs dengan ?uji=1 menyalakan pendaftaran dan pembayaran percobaan di perangkat itu saja. ?uji=0 mematikannya. */
function ujiCoba() {
  try { const u = new URLSearchParams(globalThis.location.search).get('uji'); if (u === '1') localStorage.setItem('jejak-kancil:uji', '1'); if (u === '0') localStorage.removeItem('jejak-kancil:uji'); return localStorage.getItem('jejak-kancil:uji') === '1'; } catch { return false; }
}
export const KONFIG = {
  nama: 'Jejak Kancil',
  situs: 'https://esadarm14.github.io/jejak-kancil/', // alamat situs, dipakai di tautan rapor
  pemilik: 'Bangku Depan', // nama sekolah atau lembaga, tampil di kaki halaman dan lembar cetak
  kontak: '',             // email atau nomor yang boleh dihubungi, kosong = tidak ditampilkan
  tanya: `${UJI.url}/functions/v1/tanya`, // pengalih ke WhatsApp. Nomornya disimpan di Supabase Vault, jangan ditulis di sini. Kosong = tombolnya tidak ada
  // Akun orang tua. kunci = publishable key (aman terlihat umum). Jangan pernah menaruh secret key atau service_role di sini.
  // Kosongkan url dan kunci untuk menghilangkan tombol Masuk. Versi satu berkas berjalan tanpa akun.
  akun: globalThis.__ASET ? { url: '', kunci: '' } : UJI,
  // Pembayaran dan bab terkunci. Ganti ke true untuk menjual ke semua orang, setelah Midtrans memakai kunci produksi.
  jualan: ujiCoba(),
  // Perangkat percobaan tidak ikut dihitung di halaman Pengunjung.
  percobaan: ujiCoba(),
  // Pendaftaran akun baru butuh pengirim email sendiri (SMTP) di Supabase. Ganti ke true setelah itu terpasang.
  daftarBuka: ujiCoba(),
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
  // Ulasan asli dari orang tua yang sudah mengizinkan. Contoh isi: { nama: 'Ibu R.', ket: 'Orang tua kelas 3, Bandung', kata: '…' }
  // Jangan diisi karangan: bagian ulasan baru muncul di beranda kalau daftar ini tidak kosong.
  ulasan: [],
  soalPerMisi: 5,
  soalPerUjian: 10,
  menitUjian: 25,
  soalTka: 20,
  menitTka: 45,
  kunciSimpan: 'jejak-kancil:v1',
};
/** Alamat tombol Tanya lewat WhatsApp, dengan pesan pembuka. */
export const tautanTanya = (teks) => `${KONFIG.tanya}?teks=${encodeURIComponent(teks)}`;
