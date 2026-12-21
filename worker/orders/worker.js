/* eg-orders: приймає замовлення з order.js (сторінка підтвердження eg.ua) і шле їх у Telegram-тему.
   Секрети (лише в Cloudflare): TG_BOT_TOKEN. Змінні: TG_CHAT_ID, TG_THREAD_ID (необов'язково), ALLOWED_ORIGINS. */
const ORIGINS = ['https://eg.ua', 'https://www.eg.ua'];
const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const cut = (s, n) => String(s == null ? '' : s).slice(0, n);

function cors(origin, env) {
  const ok = ORIGINS.concat((env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));
  return ok.includes(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } : null;
}

export function format(o) {
  const items = (o.items || []).slice(0, 30).map(i =>
    `• ${esc(cut(i.name, 120))}${i.opt ? ' (' + esc(cut(i.opt, 80)) + ')' : ''} × ${Number(i.qty) || 1}${i.sum ? ' — ' + esc(cut(i.sum, 30)) : ''}`).join('\n');
  const cust = (o.cust || []).slice(0, 12).map(([n, v]) => `${esc(cut(n, 40))}: <b>${esc(cut(v, 300))}</b>`).join('\n');
  return `🛒 <b>Нове замовлення ${esc(cut(o.no, 60))}</b>\n\n${items}\n\n<b>Разом: ${esc(cut(o.total, 40))}</b>\n\n${cust}\n\n<i>eg.ua</i>`;
}

export default {
  async fetch(req, env, ctx) {
    // ТИМЧАСОВО (прибрати після налаштування): GET /ids показує id груп і тем, які бачив бот. Токен не віддає.
    if (req.method === 'GET' && new URL(req.url).pathname === '/ids' && env.TG_BOT_TOKEN) {
      const u = await (await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getUpdates`)).json();
      const seen = {};
      for (const x of u.result || []) { const m = x.message || x.channel_post; if (m) seen[m.chat.id + ':' + (m.message_thread_id || 0)] = { chat_id: m.chat.id, chat: m.chat.title, thread_id: m.message_thread_id || null, text: String(m.text || '').slice(0, 30) }; }
      return new Response(JSON.stringify({ ok: u.ok, error: u.description, found: Object.values(seen) }, null, 1), { headers: { 'Content-Type': 'application/json' } });
    }
    const origin = req.headers.get('Origin') || '';
    const h = cors(origin, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: h ? 204 : 403, headers: h || {} });
    if (req.method !== 'POST' || !h) return new Response('forbidden', { status: 403 });
    const reply = (code, body) => new Response(JSON.stringify(body), { status: code, headers: { ...h, 'Content-Type': 'application/json' } });
    if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return reply(503, { ok: false, error: 'not configured' });

    let o;
    try { const t = await req.text(); if (t.length > 20000) return reply(413, { ok: false }); o = JSON.parse(t); } catch { return reply(400, { ok: false }); }
    if (!o || !o.no || !Array.isArray(o.items) || !o.items.length) return reply(400, { ok: false });

    // дедуп: той самий номер замовлення вдруге не шлемо (Cache API, 30 днів)
    const cache = caches.default;
    const key = new Request('https://eg-orders.invalid/' + encodeURIComponent(cut(o.no, 60)));
    if (await cache.match(key)) return reply(200, { ok: true, dup: true });

    const body = { chat_id: env.TG_CHAT_ID, text: format(o), parse_mode: 'HTML', disable_web_page_preview: true };
    if (env.TG_THREAD_ID) body.message_thread_id = Number(env.TG_THREAD_ID);
    const r = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) return reply(502, { ok: false });
    ctx.waitUntil(cache.put(key, new Response('1', { headers: { 'Cache-Control': 'max-age=2592000' } })));
    return reply(200, { ok: true });
  }
};
