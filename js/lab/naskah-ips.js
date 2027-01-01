// Semua kalimat lab IPS yang tergantung data peta. Hanya dipakai perekam suara dan uji, supaya halaman tidak memuat petanya.
import { NEGARA } from '../peta/dunia.js';
import { KABUPATEN, PROVINSI } from '../peta/indonesia.js';
import { TETANGGA } from '../peta/tetangga.js';
import { NUSANTARA } from './nusantara.js';
import { BENTANG, BENUA, BUKA, CUACA, KATA_SAMUDRA, LAUT_KITA, PULAU, kataBenua, kataKabupaten, kataNegara, kataProvinsi, kataPulau, kataTetangga } from './sebut.js';

export const naskahIps = () => [...new Set([...BENUA.map((_, i) => kataBenua(i)), ...Object.values(KATA_SAMUDRA), ...NEGARA.map((n) => kataNegara(n.n, n.b)), ...Object.keys(PULAU).map(kataPulau), ...PROVINSI.map(kataProvinsi), ...KABUPATEN.map((k) => kataKabupaten(k.n)), ...TETANGGA.map((t) => kataTetangga(t.n)), LAUT_KITA, BUKA, ...Object.values(BENTANG).map((x) => x[1]), ...Object.values(CUACA).map((x) => x[1]), ...Object.values(NUSANTARA).flatMap((q) => Object.values(q).map((x) => x[1]))])];
