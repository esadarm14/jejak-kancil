// Kalimat pendek Kancil saat sebuah tempat diketuk di lab IPS. Daftar lengkapnya untuk perekam ada di naskah-ips.js.
export const BENUA = ['Asia', 'Afrika', 'Eropa', 'Amerika Utara', 'Amerika Selatan', 'Australia', 'Antarktika'];
export const SAMUDRA = { pasifik: 'Samudra Pasifik', atlantik: 'Samudra Atlantik', hindia: 'Samudra Hindia', arktik: 'Samudra Arktik', selatan: 'Samudra Selatan' };
export const KATA_SAMUDRA = { pasifik: 'Ini Samudra Pasifik, samudra yang paling luas.', atlantik: 'Ini Samudra Atlantik.', hindia: 'Ini Samudra Hindia, di sebelah barat Indonesia.', arktik: 'Ini Samudra Arktik, di dekat Kutub Utara.', selatan: 'Ini Samudra Selatan, di sekeliling Antarktika.', laut: 'Ini namanya laut. Laut lebih kecil daripada samudra.' };
export const kataBenua = (i) => `Ini benua ${BENUA[i]}.`;
const KHUSUS = { Indonesia: 'Ini Indonesia, negara kita!', Australia: 'Ini Australia. Negara ini juga sebuah benua.', Antarktika: 'Ini Antarktika, benua yang tertutup es.', Greenland: 'Ini Greenland, pulau paling besar di dunia.', Rusia: 'Ini Rusia, negara yang paling luas di dunia.' };
export const kataNegara = (n, b) => KHUSUS[n] || `Ini ${n}, di ${b === 5 ? 'kawasan Oseania' : `benua ${BENUA[b]}`}.`;
export const PULAU = { sumatra: 'Pulau Sumatra', jawa: 'Pulau Jawa', kalimantan: 'Pulau Kalimantan', sulawesi: 'Pulau Sulawesi', papua: 'Pulau Papua', maluku: 'Kepulauan Maluku', nusa: 'Bali dan Nusa Tenggara' };
export const kataPulau = (k) => `Ini ${PULAU[k]}.`;
export const namaProvinsi = (n) => (n === 'Jakarta' ? 'Daerah Khusus Jakarta' : /^Daerah/.test(n) ? n : `Provinsi ${n}`);
export const kataProvinsi = (p) => (p.ibu[0] ? `Ini ${namaProvinsi(p.n)}. Ibu kotanya ${p.ibu[0]}.` : `Ini ${namaProvinsi(p.n)}. Kotanya besar dan ramai.`);
export const namaKabupaten = (n) => (/^Kota /.test(n) ? n : `Kabupaten ${n}`);
export const kataKabupaten = (n) => `${namaKabupaten(n)}.`;
export const kataTetangga = (n) => `Ini ${n}, negara tetangga kita.`;
export const LAUT_KITA = 'Ini namanya laut. Laut menghubungkan pulau-pulau kita.';
export const BUKA = 'Ini kabupaten dan kotanya. Ketuk salah satu untuk mendengar namanya.';
export const BENTANG = { gunung: ['Gunung', 'Ini gunung. Tinggi dan puncaknya runcing.'], tinggi: ['Dataran tinggi', 'Ini dataran tinggi. Datar, tetapi letaknya tinggi.'], rendah: ['Dataran rendah', 'Ini dataran rendah. Datar dan dekat dengan laut.'], sungai: ['Sungai', 'Ini sungai. Airnya mengalir ke laut.'], pantai: ['Pantai', 'Ini pantai. Daratan bertemu laut di sini.'], laut: ['Laut', 'Ini namanya laut. Airnya asin dan sangat luas.'] };
export const CUACA = { cerah: ['Cerah', 'Ini cuaca cerah. Mataharinya terang.'], awan: ['Berawan', 'Ini cuaca berawan. Mataharinya tertutup awan.'], angin: ['Berangin', 'Ini cuaca berangin. Daun dan bajunya bergoyang.'], hujan: ['Hujan', 'Ini cuaca hujan. Air turun dari awan.'], petir: ['Badai petir', 'Ini badai petir. Saat seperti ini, kita berlindung di dalam rumah.'] };
