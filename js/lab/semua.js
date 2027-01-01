// Daftar semua lab. Lab baru: buat berkasnya, impor di sini, lalu sebut id-nya di kurikulum.js.
import keranjang from './keranjang.js'; import blok from './blok.js'; import pinjam from './pinjam.js'; import kebun from './kebun.js'; import petak from './petak.js';
import garis from './garis.js'; import jam from './jam.js'; import pecahan from './pecahan.js'; import diagram from './diagram.js'; import timbangan from './timbangan.js';
import siku from './siku.js'; import dadu from './dadu.js'; import wujud from './wujud.js'; import bumi from './bumi.js'; import listrik from './listrik.js';
import cermin from './cermin.js'; import kalimat from './kalimat.js'; import kata from './kata.js'; import sila from './sila.js';
import warung from './warung.js'; import batu from './batu.js'; import apung from './apung.js'; import rantai from './rantai.js'; import gunung from './gunung.js'; import cerna from './cerna.js'; import darah from './darah.js'; import gerhana from './gerhana.js'; import siklus from './siklus.js'; import globe from './globe.js'; import peta from './peta.js'; import bentang from './bentang.js'; import cuaca from './cuaca.js'; import { SEJARAH_BUDAYA } from './nusantara.js';

import { punyaBintang } from '../simpan.js';

export const LAB = [globe, peta, bentang, cuaca, ...SEJARAH_BUDAYA, cerna, darah, gerhana, gunung, bumi, apung, siklus, warung, batu, rantai, keranjang, blok, jam, pinjam, kebun, pecahan, petak, diagram, garis, timbangan, siku, dadu, wujud, cermin, listrik, kalimat, kata, sila];
/** Lab pengetahuan sosial: Bumi, Indonesia, sejarah, dan budaya. */
export const LAB_IPS = [globe, peta, bentang, cuaca, ...SEJARAH_BUDAYA];
export const cariLab = (id) => LAB.find((x) => x.id === id);
export const namaLab = (id) => cariLab(id)?.judul || null;
/** Lab yang berupa dunia 3D satu layar penuh. */
export const LAB3 = LAB.filter((l) => l.tiga);
export const GAMBAR_BINTANG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.4-6 3.4 1.3-6.7-5-4.6 6.8-.8z"/></svg>';
/** Deret bintang yang sudah didapat anak di sebuah lab. */
export const rakBintang = (l) => { if (!l.bintang) return ''; const n = l.bintang.map((b) => punyaBintang(l.id, b)), ada = n.filter(Boolean).length; return `<span class="bintang-lab" role="img" aria-label="${ada} dari ${n.length} bintang">${n.map((x) => `<i${x ? ' class="dapat"' : ''}>${GAMBAR_BINTANG}</i>`).join('')}</span>`; };
const foto = (l) => globalThis.__ASET?.[l.foto] ?? l.foto;
/** Gambar kecil sebuah lab: foto adegannya kalau 3D, gambar garis kalau tidak. */
export const gambarLab = (l) => (l.foto ? `<img src="${foto(l)}" alt="" width="960" height="640" loading="lazy">` : l.gambar);
export const kartuBesar = (l) => `<a class="kartu-besar" data-mapel="${l.mapel}" href="#lab-${l.id}"><img src="${foto(l)}" alt="" width="960" height="640" loading="lazy"><div><span>3D, ${l.untuk.toLowerCase()}</span><h3>${l.judul}</h3><p>${l.ket}</p>${rakBintang(l)}</div></a>`;
/** Lab IPS yang cocok untuk sebuah kelas sebagai satu deret. */
export const deretIps = (kelas = 9) => `<div class="galeri-lab lab-ips">${LAB_IPS.filter((l) => Number(l.untuk.match(/\d/)) <= kelas).map(kartuLab).join('')}</div>`;
export const kartuLab = (l) => `<a class="kartu-lab" data-mapel="${l.mapel}" href="#lab-${l.id}"><div class="tajuk">${gambarLab(l)}</div><div><h3>${l.judul}</h3><p>${l.ket}</p><p class="redup">${l.untuk}</p>${rakBintang(l)}</div></a>`;
