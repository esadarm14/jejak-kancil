// Membuat transaksi Midtrans Snap untuk akun yang sedang masuk. Harga selalu diambil dari database, bukan dari peramban.
const SITUS = 'https://esadarm14.github.io/jejak-kancil/';
const ASAL = new URL(SITUS).origin;
const env = (n: string) => Deno.env.get(n) ?? '';
const kunci = (n: string, lama: string) => { try { return JSON.parse(env(n)).default ?? env(lama); } catch { return env(lama); } };
const jawab = (status: number, isi: unknown) => new Response(JSON.stringify(isi), { status, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': ASAL, 'Access-Control-Allow-Headers': 'authorization, apikey, content-type', Vary: 'Origin' } });
async function rpc(nama: string, isi: unknown) {
  const j = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/${nama}`, { method: 'POST', headers: { apikey: kunci('SUPABASE_SECRET_KEYS', 'SUPABASE_SERVICE_ROLE_KEY'), 'Content-Type': 'application/json' }, body: JSON.stringify(isi) });
  const t = await j.text(); if (!j.ok) throw new Error(JSON.parse(t || '{}').message ?? 'database'); return t ? JSON.parse(t) : null;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return jawab(200, {});
  if (req.method !== 'POST') return jawab(405, { message: 'Metode tidak dikenal' });
  const u = await fetch(`${env('SUPABASE_URL')}/auth/v1/user`, { headers: { apikey: kunci('SUPABASE_PUBLISHABLE_KEYS', 'SUPABASE_ANON_KEY'), Authorization: req.headers.get('Authorization') ?? '' } });
  if (!u.ok) return jawab(401, { message: 'Masuk dulu' });
  const { id } = await u.json(), { paket } = await req.json().catch(() => ({}));
  if (!['1b', '6b', '12b'].includes(paket)) return jawab(400, { message: 'Paket tidak dikenal' });
  try {
    const o = await rpc('midtrans_baru', { p_user: id, p_paket: paket });
    if (o.tautan) return jawab(200, { tautan: o.tautan, kode: o.kode });
    const server = ((await rpc('kunci_midtrans', {})) || env('MIDTRANS_SERVER_KEY')).trim();
    const alamat = env('MIDTRANS_MODE') === 'produksi' ? 'https://app.midtrans.com' : 'https://app.sandbox.midtrans.com';
    const s = await fetch(`${alamat}/snap/v1/transactions`, {
      method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Basic ${btoa(server + ':')}`, 'X-Override-Notification': `${env('SUPABASE_URL')}/functions/v1/midtrans-notif` },
      body: JSON.stringify({
        transaction_details: { order_id: o.kode, gross_amount: o.harga }, customer_details: { email: o.email },
        item_details: [{ id: o.paket, price: o.harga, quantity: 1, name: 'Akses Keluarga Jejak Kancil' }],
        callbacks: { finish: `${SITUS}#akun` }, expiry: { unit: 'hours', duration: 24 },
      }),
    });
    const d = await s.json().catch(() => ({}));
    if (!s.ok || !d.redirect_url) { console.error('snap', s.status, d.error_messages); await rpc('midtrans_batal', { p_kode: o.kode }); return jawab(502, { message: 'Midtrans belum bisa dihubungi' }); }
    await rpc('midtrans_tautan', { p_id: o.id, p_tautan: d.redirect_url });
    return jawab(200, { tautan: d.redirect_url, kode: o.kode });
  } catch (e) { console.error('bayar', (e as Error).message); return jawab(/too many/.test((e as Error).message) ? 429 : 500, { message: (e as Error).message === 'too many' ? 'too many' : 'Gangguan server' }); }
});
