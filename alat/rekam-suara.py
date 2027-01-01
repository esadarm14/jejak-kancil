"""Merekam kalimat Kancil menjadi suara/kancil/*.mp3 dan js/lab/suara-kancil.js.

Butuh: node, ffmpeg, pip install sherpa-onnx numpy soundfile, dan dua model dari rilis k2-fsa/sherpa-onnx:
Supertonic 3 (pengisi suara) dan Whisper small (pemeriksa pelafalan).
Pemakaian: python alat/rekam-suara.py <folder supertonic> <folder whisper> [bagian/jumlah] [--semua]
Kalimat yang sudah punya rekaman dilewati. Tanpa bagian, daftar waktunya ikut ditulis.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np, sherpa_onnx as so, soundfile as sf

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KE = os.path.join(AKAR, 'suara', 'kancil'); os.makedirs(KE, exist_ok=True)
SUARA, LAJU, LANGKAH, JEDA, COBA = 1, 0.96, int(os.environ.get('LANGKAH', 16)), 0.3, int(os.environ.get('COBA', 4))
UCAP = [('…', ' apa?'), ('25 cm', 'dua puluh lima sentimeter'), ('2 sampai 4 jam', 'dua sampai empat jam'), ('6 meter', 'enam meter'), ('vitamin K', 'vitamin ka')]

def naskah():
    k = "Promise.all([import('./js/lab/naskah.js'),import('./js/lab/naskah-ips.js')]).then(([m,i])=>console.log(JSON.stringify([...new Set([...m.naskah(),...i.naskahIps()])].map(t=>[m.sidik(t),m.kalimat(t)]))))"
    return json.loads(subprocess.check_output(['node', '-e', k], cwd=AKAR))
SATUAN = 'nol satu dua tiga empat lima enam tujuh delapan sembilan'.split()
def bilang(n):
    if n < 10: return SATUAN[n]
    if n < 20: return {10: 'sepuluh', 11: 'sebelas'}.get(n, SATUAN[n % 10] + ' belas')
    for b, k in ((1000, 'ribu'), (100, 'ratus'), (10, 'puluh')):
        if n >= b: return ('se' + k if n // b == 1 else bilang(n // b) + ' ' + k) + (' ' + bilang(n % b) if n % b else '')
def ucapan(t):
    for a, b in UCAP: t = t.replace(a, b)
    for a, b in (('×', 'dikali'), (' = ', ' sama dengan '), (' + ', ' tambah '), ('°C', ' derajat Celsius'), ('°', ' derajat')): t = t.replace(a, b)
    t = re.sub(r'\bx\b', 'eks', t)
    return re.sub(r'\d+(?:\.\d{3})*', lambda m: bilang(int(m[0].replace('.', ''))), t)
# Kata yang diucapkan dalam bahasa Inggris, satu kalimat utuh.
INGGRIS = {'ball', 'fish', 'apple', 'balloon', 'umbrella', 'hat', 'great job'}
def rata(t): return re.sub(r'[^a-z0-9]', '', t.lower().replace('ngg', 'ng'))
def beda(a, b):
    a, b = rata(a), rata(b); d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1] / max(1, len(a))
def rapikan(x, sr):
    k = np.flatnonzero(np.abs(x) > 0.012); return x[max(0, k[0] - int(.03 * sr)):k[-1] + int(.09 * sr)] if len(k) else x

def main():
    D, W = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/small-'
    bag = next((a for a in sys.argv[3:] if '/' in a), None); semua = '--semua' in sys.argv; N = naskah(); kerja = N
    if bag: b, j = map(int, bag.split('/')); kerja = N[b::j]
    kerja = [q for q in kerja if semua or not os.path.exists(os.path.join(KE, q[0] + '.json'))]
    if kerja:
        m = so.OfflineTtsSupertonicModelConfig(duration_predictor=D + 'duration_predictor.int8.onnx', text_encoder=D + 'text_encoder.int8.onnx', vector_estimator=D + 'vector_estimator.int8.onnx', vocoder=D + 'vocoder.int8.onnx', tts_json=D + 'tts.json', unicode_indexer=D + 'unicode_indexer.bin', voice_style=D + 'voice.bin')
        tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=1, provider='cpu')))
        pendengar = {b: so.OfflineRecognizer.from_whisper(encoder=W + 'encoder.int8.onnx', decoder=W + 'decoder.int8.onnx', tokens=W + 'tokens.txt', language=b, num_threads=1) for b in (('id', 'en') if any(t.strip('.!? ').lower() in INGGRIS for q in kerja for t in q[1]) else ('id',))}
    for id_, K in kerja:
        bagian, waktu, t, buruk = [], [], 0.0, []
        for teks in K:
            bhs = 'en' if teks.strip('.!? ').lower() in INGGRIS else 'id'; telinga = pendengar[bhs]; teks = ucapan(teks)
            pilih = None
            for _ in range(COBA):
                g = so.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = SUARA, LAJU, LANGKAH, {'lang': bhs}
                a = tts.generate(teks, g); x, sr = rapikan(np.array(a.samples, dtype=np.float32), a.sample_rate), a.sample_rate
                q = telinga.create_stream(); q.set_option('max_tokens_per_second', '16'); q.accept_waveform(sr, np.concatenate([x, np.zeros(sr // 2, np.float32)])); telinga.decode_stream(q); e = beda(teks, ucapan(q.result.text))
                if pilih is None or e < pilih[0]: pilih = (e, x, q.result.text)
                if e < 0.04: break
            if pilih[0] >= 0.1: buruk.append((round(pilih[0], 2), teks, pilih[2]))
            x = np.concatenate([pilih[1], np.zeros(int(JEDA * sr), np.float32)]); bagian.append(x); t += len(x) / sr; waktu.append(round(t, 2))
        with tempfile.TemporaryDirectory() as d:
            sf.write(d + '/a.wav', np.concatenate(bagian), sr)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d + '/a.wav', '-af', 'highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=9', '-ar', '24000', '-ac', '1', '-b:a', '48k', os.path.join(KE, id_ + '.mp3')], check=True)
        json.dump(waktu, open(os.path.join(KE, id_ + '.json'), 'w'))
        for b in buruk: print('periksa', *b, flush=True)
    if not bag:
        I = {id_: json.load(open(os.path.join(KE, id_ + '.json'))) for id_, _ in N}
        with open(os.path.join(AKAR, 'js/lab/suara-kancil.js'), 'w') as f: f.write('// Dibuat oleh alat/rekam-suara.py. Isi: sidik kalimat dan waktu berakhirnya tiap kalimat, dalam detik.\nexport const REKAMAN = ' + json.dumps(I, separators=(',', ':')) + ';\n')
        for f in os.listdir(KE):
            if f.split('.')[0] not in I: os.remove(os.path.join(KE, f))
        print(len(I), 'rekaman', round(sum(v[-1] for v in I.values())), 'detik')
if __name__ == '__main__': main()
