"""Merekam potongan ucapan soal TK sampai kelas 6 menjadi suara/soal/*.mp3 dan js/soal/rekaman-soal.js.

Kebutuhannya sama dengan rekam-suara.py.
Pemakaian: python alat/rekam-soal.py <folder supertonic> <folder whisper> [bagian/jumlah] [--ulang=id,id] [--daftar=berkas.json]
Potongan yang sudah direkam dilewati. Tanpa bagian, daftarnya ikut ditulis dan rekaman yang tidak dipakai dibuang.
"""
import importlib, json, os, re, subprocess, sys
import numpy as np, sherpa_onnx as so
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); R = importlib.import_module('rekam-suara')

KE = os.path.join(R.AKAR, 'suara', 'soal'); os.makedirs(KE, exist_ok=True); COBA, LANGKAH = 3, 10
ID = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split(); EN = 'zero one two three four five six seven eight nine ten eleven twelve'.split()
def bilang(v, en):
    if en: return EN[v] if v < len(EN) else str(v)
    if v < 12: return ID[v]
    if v < 20: return ID[v - 10] + ' belas'
    return ID[v // 10] + ' puluh ' + (ID[v % 10] if v % 10 else '') if v < 100 else str(v)
def rata(t, en): return re.sub(r'\d+', lambda m: ' ' + bilang(int(m[0]), en) + ' ', t.lower().replace('é', 'e'))

def main():
    D, W = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/small-'
    daf = next((a[9:] for a in sys.argv[3:] if a.startswith('--daftar=')), None)
    N = json.load(open(daf)) if daf else json.loads(subprocess.check_output(['node', 'alat/naskah-soal.mjs'], cwd=R.AKAR)); bag = next((a for a in sys.argv[3:] if re.match(r'\d+/\d+$', a)), None)
    ulang = next((a[8:].split(',') for a in sys.argv[3:] if a.startswith('--ulang=')), []); kerja = N
    if bag: b, j = map(int, bag.split('/')); kerja = N[b::j]
    kerja = [x for x in kerja if x[0] in ulang or not os.path.exists(os.path.join(KE, x[0] + '.mp3'))]
    if kerja:
        m = so.OfflineTtsSupertonicModelConfig(duration_predictor=D + 'duration_predictor.int8.onnx', text_encoder=D + 'text_encoder.int8.onnx', vector_estimator=D + 'vector_estimator.int8.onnx', vocoder=D + 'vocoder.int8.onnx', tts_json=D + 'tts.json', unicode_indexer=D + 'unicode_indexer.bin', voice_style=D + 'voice.bin')
        tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=1, provider='cpu')))
        telinga = {l: so.OfflineRecognizer.from_whisper(encoder=W + 'encoder.int8.onnx', decoder=W + 'decoder.int8.onnx', tokens=W + 'tokens.txt', language=l, num_threads=1) for l in {x[2] for x in kerja}}
    for id_, teks, bhs in kerja:
        pilih, en = None, bhs == 'en'
        for _ in range(COBA * (2 if id_ in ulang else 1)):
            g = so.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = R.SUARA, R.LAJU, LANGKAH, {'lang': bhs}
            a = tts.generate(teks, g); sr = a.sample_rate; x = R.rapikan(np.array(a.samples, dtype=np.float32), sr)
            q = telinga[bhs].create_stream(); q.accept_waveform(sr, np.concatenate([x, np.zeros(sr // 2, np.float32)])); telinga[bhs].decode_stream(q); e = R.beda(rata(teks, en), rata(q.result.text, en))
            if pilih is None or e < pilih[0]: pilih = (e, x, q.result.text)
            if e < (0.04 if len(teks) < 25 else 0.1): break
        x = pilih[1]; keras = np.abs(x) > 0.02; x = x * (0.13 / max(1e-4, float(np.sqrt(np.mean(x[keras] ** 2))))); x *= min(1, 0.89 / float(np.abs(x).max()))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'highpass=f=80', '-ar', '24000', '-b:a', '32k', os.path.join(KE, id_ + '.mp3')], input=x.astype(np.float32).tobytes(), check=True)
        print(id_, round(pilih[0], 2), teks, '|', pilih[2], flush=True)
    if not bag:
        I = {x[0] for x in N}
        with open(os.path.join(R.AKAR, 'js/soal/rekaman-soal.js'), 'w') as f: f.write("// Dibuat oleh alat/rekam-soal.py. Isi: nama rekaman yang ada di suara/soal.\nexport const UCAP = new Set('" + ' '.join(sorted(I)) + "'.split(' '));\n")
        for f in os.listdir(KE):
            if f.split('.')[0] not in I: os.remove(os.path.join(KE, f))
        print(len(I), 'potongan')
main()
