// Enam lab IPS tentang sejarah dan budaya: data tiap benda, lalu daftar labnya. Adegan 3D-nya ada di js/tiga.
import { tajuk } from './alat-lab.js';

const DIY = 'Daerah Istimewa Yogyakarta';
/** id lab: { id benda: [nama, kalimat Kancil, [provinsi asal]] }. */
export const NUSANTARA = {
  waktu: {
    purba: ['Zaman prasejarah', 'Ini zaman prasejarah. Orang tinggal di gua, berburu, dan belum mengenal tulisan.'],
    hindu: ['Kerajaan Hindu dan Buddha', 'Ini zaman kerajaan Hindu dan Buddha. Orang membangun banyak candi dari batu.'],
    islam: ['Kerajaan Islam', 'Ini zaman kerajaan Islam. Masjidnya beratap tumpang, bertingkat ke atas.'],
    jajah: ['Zaman penjajahan', 'Ini zaman penjajahan. Kapal dari Eropa datang mencari rempah-rempah.'],
    merdeka: ['Indonesia merdeka', 'Ini tahun 1945. Indonesia merdeka, dan bendera merah putih berkibar.'],
    modern: ['Indonesia modern', 'Ini Indonesia modern. Ada gedung tinggi, kereta cepat, dan internet.'],
  },
  rumah: {
    gadang: ['Rumah Gadang', 'Ini Rumah Gadang dari Sumatera Barat. Ujung atapnya runcing seperti tanduk kerbau.', ['Sumatera Barat']],
    bolon: ['Rumah Bolon', 'Ini Rumah Bolon dari Sumatera Utara. Rumah panggung milik suku Batak.', ['Sumatera Utara']],
    joglo: ['Rumah Joglo', 'Ini Rumah Joglo dari Jawa Tengah. Atapnya ditopang empat tiang utama.', ['Jawa Tengah']],
    betang: ['Rumah Betang', 'Ini Rumah Betang dari Kalimantan Tengah. Rumahnya panjang dan dihuni banyak keluarga.', ['Kalimantan Tengah']],
    tongkonan: ['Rumah Tongkonan', 'Ini Rumah Tongkonan dari Sulawesi Selatan. Atapnya melengkung seperti perahu.', ['Sulawesi Selatan']],
    honai: ['Rumah Honai', 'Ini Rumah Honai dari Papua. Bentuknya bulat, dan atapnya dari jerami.', ['Papua Pegunungan']],
  },
  busana: {
    minang: ['Pakaian Minangkabau', 'Ini pakaian adat Minangkabau dari Sumatera Barat. Penutup kepalanya seperti tanduk kerbau.', ['Sumatera Barat']],
    jawa: ['Beskap dan blangkon', 'Ini beskap dan blangkon dari Jawa Tengah. Bawahannya kain batik.', ['Jawa Tengah']],
    bali: ['Pakaian adat Bali', 'Ini pakaian adat Bali. Ikat kepalanya bernama udeng.', ['Bali']],
    dayak: ['Pakaian Dayak', 'Ini pakaian adat Dayak dari Kalimantan Barat. Penutup kepalanya berhias bulu burung.', ['Kalimantan Barat']],
    bodo: ['Baju Bodo', 'Ini Baju Bodo dari Sulawesi Selatan. Bajunya longgar dan berlengan pendek.', ['Sulawesi Selatan']],
    papua: ['Pakaian adat Papua', 'Ini pakaian adat Papua. Roknya berumbai, dibuat dari daun sagu.', ['Papua']],
  },
  budaya: {
    saman: ['Tari Saman', 'Ini Tari Saman dari Aceh. Penarinya duduk berbaris dan menepuk tangan dengan kompak.', ['Aceh']],
    nias: ['Lompat batu', 'Ini tradisi lompat batu dari Pulau Nias, Sumatera Utara.', ['Sumatera Utara']],
    angklung: ['Angklung', 'Ini angklung dari Jawa Barat. Alat musik bambu ini digoyangkan.', ['Jawa Barat']],
    kecak: ['Tari Kecak', 'Ini Tari Kecak dari Bali. Penarinya duduk melingkar sambil menyerukan cak, cak, cak.', ['Bali']],
    sasando: ['Sasando', 'Ini sasando dari Nusa Tenggara Timur. Senarnya dipetik, dan wadahnya dari daun lontar.', ['Nusa Tenggara Timur']],
    tifa: ['Tifa', 'Ini tifa dari Papua dan Maluku. Alat musik ini dipukul dengan tangan.', ['Papua', 'Maluku']],
  },
  pahlawan: {
    pattimura: ['Pattimura', 'Ini Pattimura. Ia memimpin rakyat Maluku melawan Belanda.', ['Maluku']],
    diponegoro: ['Pangeran Diponegoro', 'Ini Pangeran Diponegoro. Ia memimpin Perang Jawa melawan Belanda.', [DIY]],
    cutnyak: ['Cut Nyak Dien', 'Ini Cut Nyak Dien, pejuang perempuan dari Aceh.', ['Aceh']],
    kartini: ['Kartini', 'Ini Kartini dari Jepara. Ia ingin semua anak perempuan bisa bersekolah.', ['Jawa Tengah']],
    dewantara: ['Ki Hajar Dewantara', 'Ini Ki Hajar Dewantara. Ia mendirikan sekolah Taman Siswa.', [DIY]],
    proklamator: ['Soekarno dan Hatta', 'Ini Soekarno dan Mohammad Hatta. Mereka memproklamasikan kemerdekaan Indonesia.', ['Jakarta']],
  },
  situs: {
    sangiran: ['Situs Sangiran', 'Ini situs Sangiran di Jawa Tengah. Di sini ditemukan fosil manusia purba.', ['Jawa Tengah']],
    borobudur: ['Candi Borobudur', 'Ini Candi Borobudur di Jawa Tengah. Inilah candi Buddha terbesar di dunia.', ['Jawa Tengah']],
    prambanan: ['Candi Prambanan', 'Ini Candi Prambanan di Yogyakarta. Inilah candi Hindu terbesar di Indonesia.', [DIY]],
    rotterdam: ['Benteng Rotterdam', 'Ini Benteng Rotterdam di Makassar. Dari atas, bentuknya seperti penyu.', ['Sulawesi Selatan']],
    museum: ['Museum Nasional', 'Ini Museum Nasional di Jakarta. Di depannya ada patung gajah.', ['Jakarta']],
    jamgadang: ['Jam Gadang', 'Ini Jam Gadang di Bukittinggi, Sumatera Barat. Artinya jam besar.', ['Sumatera Barat']],
  },
};
/** Nada lagu Gundul-Gundul Pacul, baris pertama dan kedua, dalam solmisasi 1 sampai 8. */
export const LAGU = [1, 3, 1, 3, 4, 5, 5], LANJUTAN = [7, 8, 7, 8, 7, 5];

const lab = (id, judul, untuk, ket, bantu, gambar, alt, baca, tugas) => ({
  id, judul, mapel: 'ipas', untuk, ket, bantu, tiga: () => import(`../tiga/${id}.js`), foto: `gambar/lab/${id}.webp`, gambar: tajuk(gambar),
  pasang(p) { p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="${alt}">${gambar}</svg></div><p class="bacaan" style="font-size:20px">${baca}</p>`; return { tugas: tugas.map(([teks, opsi, jelas]) => ({ teks, opsi, benar: 0, jelas })) }; },
});
const langit = '<rect width="320" height="180" fill="#BFE6F2"/><path d="M0 140h320v40H0z" fill="#7DBB5C"/>';
export const SEJARAH_BUDAYA = [
  lab('waktu', 'Mesin waktu sejarah', 'Kelas 4 ke atas', 'Naik mesin waktu, dari zaman manusia gua sampai Indonesia modern.', 'Pilih zaman yang ingin kamu kunjungi.', `${langit}<circle cx="160" cy="88" r="62" fill="none" stroke="#C98A2B" stroke-width="12"/><circle cx="160" cy="88" r="52" fill="#123B4A"/><path d="M160 54v34l24 14" stroke="#FFC62E" stroke-width="7" fill="none" stroke-linecap="round"/>`, 'Mesin waktu berbentuk cincin besar dengan jarum jam', 'Urutannya: prasejarah, kerajaan Hindu dan Buddha, kerajaan Islam, penjajahan, merdeka, lalu Indonesia modern.', [['Pada zaman prasejarah, orang tinggal di …', ['gua', 'gedung', 'apartemen'], 'Gua melindungi mereka dari hujan dan binatang buas.'], ['Indonesia merdeka pada tahun …', ['1945', '1825', '2000'], 'Proklamasi dibacakan pada 17 Agustus 1945.'], ['Kapal Eropa datang untuk mencari …', ['rempah-rempah', 'salju', 'candi'], 'Cengkih dan pala dari Indonesia sangat mahal di Eropa.']]),
  lab('rumah', 'Rumah adat Nusantara', 'Kelas 1 ke atas', 'Bangun enam rumah adat dan lihat asalnya di peta.', 'Ketuk rumah yang ingin kamu kenali.', `${langit}<path d="M80 92h160v52H80z" fill="#A8432B"/><path d="M52 50q28 42 54 26 26 20 54 4 28 16 54-4 28 16 54-26-4 44-28 50H80q-24-6-28-50z" fill="#4A3628"/>`, 'Rumah Gadang dengan atap runcing', 'Rumah Gadang dari Sumatera Barat, Joglo dari Jawa Tengah, Honai dari Papua.', [['Rumah Gadang berasal dari …', ['Sumatera Barat', 'Papua', 'Bali'], 'Atapnya runcing seperti tanduk kerbau.'], ['Rumah bulat dari Papua bernama …', ['Honai', 'Joglo', 'Betang'], 'Bentuknya bulat supaya tetap hangat.'], ['Rumah Joglo berasal dari …', ['Jawa Tengah', 'Aceh', 'Papua'], 'Atapnya ditopang empat tiang utama.']]),
  lab('busana', 'Pakaian adat Indonesia', 'Kelas 1 ke atas', 'Pakaikan baju adat pada bonekanya, lalu cari asal daerahnya.', 'Ketuk pakaian yang ingin kamu kenali.', `${langit}<circle cx="160" cy="62" r="24" fill="#C68A5C"/><path d="M118 34q20 16 42 8 22 8 42-8-6 30-42 24-36 6-42-24z" fill="#D8A12B"/><path d="M134 88h52l14 62h-80z" fill="#B3242B"/>`, 'Boneka berpakaian adat Minangkabau', 'Blangkon dari Jawa Tengah, udeng dari Bali, Baju Bodo dari Sulawesi Selatan.', [['Udeng adalah ikat kepala dari …', ['Bali', 'Papua', 'Aceh'], 'Udeng dipakai bersama kain dan saput.'], ['Baju Bodo berasal dari …', ['Sulawesi Selatan', 'Jawa Barat', 'Bali'], 'Bodo artinya pendek.'], ['Blangkon dipakai di …', ['kepala', 'kaki', 'pinggang'], 'Blangkon adalah penutup kepala dari Jawa.']]),
  lab('budaya', 'Seni dan budaya Nusantara', 'Kelas 1 ke atas', 'Tonton tarian, mainkan alat musik, dan nyanyikan lagu daerah.', 'Ketuk tarian atau alat musiknya.', `${langit}<path d="M70 40h180M70 40v104M250 40v104" stroke="#8A5A30" stroke-width="8"/><path d="M96 48v70M112 60v58M146 48v60M160 60v48M196 48v50M208 60v38" stroke="#E0B45C" stroke-width="12" stroke-linecap="round"/>`, 'Angklung dari bambu', 'Tari Saman dari Aceh, Tari Kecak dari Bali, angklung dari Jawa Barat.', [['Angklung dimainkan dengan cara …', ['digoyangkan', 'ditiup', 'digesek'], 'Tabung bambunya beradu dan berbunyi.'], ['Tari Kecak berasal dari …', ['Bali', 'Aceh', 'Papua'], 'Penarinya duduk melingkar.'], ['Alat musik yang dipetik adalah …', ['sasando', 'tifa', 'angklung'], 'Sasando berasal dari Nusa Tenggara Timur.']]),
  lab('pahlawan', 'Pahlawan nasional', 'Kelas 4 ke atas', 'Ikuti perjuangan para pahlawan, dari Pattimura sampai proklamasi.', 'Ketuk pahlawan yang ingin kamu kenali.', `${langit}<path d="M96 20v128" stroke="#F4E6C8" stroke-width="7"/><path d="M100 24h120v36H100z" fill="#E0231C"/><path d="M100 60h120v36H100z" fill="#fff"/>`, 'Bendera merah putih', 'Pattimura, Diponegoro, Cut Nyak Dien, Kartini, Ki Hajar Dewantara, Soekarno, dan Hatta.', [['Pejuang perempuan dari Aceh adalah …', ['Cut Nyak Dien', 'Kartini', 'Pattimura'], 'Ia bergerilya di hutan Aceh.'], ['Pendiri Taman Siswa adalah …', ['Ki Hajar Dewantara', 'Diponegoro', 'Hatta'], 'Hari lahirnya menjadi Hari Pendidikan Nasional.'], ['Pembaca teks proklamasi adalah …', ['Soekarno', 'Kartini', 'Diponegoro'], 'Ia didampingi Mohammad Hatta.']]),
  lab('situs', 'Situs sejarah Indonesia', 'Kelas 4 ke atas', 'Kunjungi candi, benteng, museum, dan tempat fosil purba.', 'Ketuk tempat yang ingin kamu kunjungi.', `${langit}<path d="M50 148h220v-16H50zM72 130h176v-16H72zM94 112h132V96H94z" fill="#9A9186"/><path d="M134 94q0-32 26-40 26 8 26 40z" fill="#7C746A"/><path d="M160 54V34" stroke="#7C746A" stroke-width="6"/>`, 'Candi Borobudur', 'Candi Borobudur, Candi Prambanan, Sangiran, Benteng Rotterdam, Museum Nasional, dan Jam Gadang.', [['Candi Buddha terbesar di dunia adalah …', ['Borobudur', 'Prambanan', 'Sangiran'], 'Candi Borobudur ada di Jawa Tengah.'], ['Fosil manusia purba ditemukan di …', ['Sangiran', 'Jam Gadang', 'Benteng Rotterdam'], 'Sangiran ada di Jawa Tengah.'], ['Di situs sejarah, kita harus …', ['menjaga kebersihan', 'mencoret dinding', 'mengambil batunya'], 'Situs sejarah milik kita bersama.']]),
];
