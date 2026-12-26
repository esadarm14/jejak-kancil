// Menerima kabar pembayaran dari Midtrans. Hanya kabar dengan tanda tangan yang cocok dan jumlah yang tepat yang membuka akses.
const env = (n: string) => Deno.env.get(n) ?? '';
const rahasia = () => { try { return JSON.parse(env('SUPABASE_SECRET_KEYS')).default ?? env('SUPABASE_SERVICE_ROLE_KEY'); } catch { return env('SUPABASE_SERVICE_ROLE_KEY'); } };
async function rpc(nama: string, isi: unknown) {
  const j = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/${nama}`, { method: 'POST', headers: { apikey: rahasia(), 'Content-Type': 'application/json' }, body: JSON.stringify(isi) });
  const t = await j.text(); if (!j.ok) throw new Error(`${nama} ${j.status}`); return t ? JSON.parse(t) : null;
}
const sama = (a: string, b: string) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('hanya POST', { status: 405 });
  const n = await req.json().catch(() => null), vault = await rpc('kunci_midtrans', {}).catch(() => null);
  const tanda = (vault || env('MIDTRANS_SIGNATURE_KEY') || env('MIDTRANS_SERVER_KEY')).trim(); // akun Midtrans baru memisahkan Signature Secret Key dari Server Key
  if (!n || !tanda) return new Response('tidak lengkap', { status: 400 });
  const h = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(`${n.order_id}${n.status_code}${n.gross_amount}${tanda}`));
  if (!sama([...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, '0')).join(''), String(n.signature_key ?? ''))) return new Response('tanda tangan tidak cocok', { status: 403 });
  try {
    const s = n.transaction_status, lunas = s === 'settlement' || (s === 'capture' && n.fraud_status === 'accept');
    if (lunas) { if (!(await rpc('midtrans_lunas', { p_kode: n.order_id, p_harga: Math.round(Number(n.gross_amount)) }))) console.error('pesanan tidak cocok', n.order_id); }
    else if (['expire', 'cancel', 'deny'].includes(s)) await rpc('midtrans_batal', { p_kode: n.order_id });
    else if (['refund', 'partial_refund', 'chargeback'].includes(s)) console.error('perlu dilihat pengelola:', s, n.order_id);
    return new Response('ok');
  } catch (e) { console.error('notif', (e as Error).message); return new Response('ulangi', { status: 500 }); } // Midtrans akan mengirim ulang
});
