// Tombol Tanya di situs mengarah ke sini, lalu diteruskan ke WhatsApp. Nomornya ada di Vault (nomor_wa), tidak di kode situs.
const env = (n: string) => Deno.env.get(n) ?? '';
const rahasia = () => { try { return JSON.parse(env('SUPABASE_SECRET_KEYS')).default ?? env('SUPABASE_SERVICE_ROLE_KEY'); } catch { return env('SUPABASE_SERVICE_ROLE_KEY'); } };
let nomor = '';

Deno.serve(async (req: Request) => {
  if (req.method !== 'GET') return new Response('hanya GET', { status: 405 });
  if (!nomor) {
    const j = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/nomor_wa`, { method: 'POST', headers: { apikey: rahasia(), 'Content-Type': 'application/json' }, body: '{}' }).catch(() => null);
    const n = j?.ok ? await j.json() : null; if (/^\d{9,15}$/.test(n ?? '')) nomor = n;
  }
  if (!nomor) return new Response('WhatsApp belum bisa dibuka. Coba lagi sebentar.', { status: 503 });
  const teks = (new URL(req.url).searchParams.get('teks') ?? '').slice(0, 500);
  return new Response(null, { status: 302, headers: { Location: `https://wa.me/${nomor}${teks ? `?text=${encodeURIComponent(teks)}` : ''}`, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
});
