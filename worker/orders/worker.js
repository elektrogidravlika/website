/* eg-orders: приймає замовлення з order.js (сторінка підтвердження eg.ua), шле їх у Telegram-тему
   і зберігає в базу офісного застосунку (розділ «Замовлення», D1 eg-office).
   Секрети (лише в Cloudflare): TG_BOT_TOKEN. Змінні: TG_CHAT_ID, TG_THREAD_ID (необов'язково), TG_SHIP_THREAD_ID (необов'язково: тема відправки), ALLOWED_ORIGINS, OFFICE_URL (необов'язково).
   Прив'язка D1 (Settings -> Bindings -> D1 database): ім'я DB, база eg-office. Без неї замовлення йдуть лише в Telegram. */
const ORIGINS = ['https://eg.ua', 'https://www.eg.ua'];
const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const cut = (s, n) => String(s == null ? '' : s).slice(0, n);
const OFFICE = 'https://eg-office.elektrogidravlika.workers.dev';

// Таблиця та сама, що в office-app (src/orders.js). Створюється сама, якщо її ще нема.
const DDL = `CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT, no TEXT NOT NULL UNIQUE, source TEXT NOT NULL DEFAULT 'eg.ua',
  items TEXT NOT NULL DEFAULT '[]', total TEXT NOT NULL DEFAULT '', customer TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'new', ttn TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')), updated_by TEXT)`;

// Зберігає замовлення в базу. Повертає id рядка (новий або вже наявний) або null.
export async function saveOrder(db, o, source) {
  if (!db) return null;
  await db.prepare(DDL).run();
  const items = (o.items || []).slice(0, 30).map(i => ({ name: cut(i.name, 120), opt: cut(i.opt, 80), qty: Number(i.qty) || 1, sum: cut(i.sum, 30) }));
  const cust = (o.cust || []).slice(0, 12).map(([n, v]) => [cut(n, 40), cut(v, 300)]);
  if (typeof o.call === 'boolean') cust.push(['Перед відправленням', o.call ? "Потрібно зв'язатися" : 'Можна відправляти']);
  await db.prepare('INSERT OR IGNORE INTO orders (no, source, items, total, customer) VALUES (?1, ?2, ?3, ?4, ?5)')
    .bind(cut(o.no, 60), source, JSON.stringify(items), cut(o.total, 40), JSON.stringify(cust)).run();
  const row = await db.prepare('SELECT id FROM orders WHERE no = ?1').bind(cut(o.no, 60)).first();
  return row ? row.id : null;
}

function cors(origin, env) {
  const ok = ORIGINS.concat((env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));
  return ok.includes(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } : null;
}

// Телефон у вигляді +380XXXXXXXXX: такий Telegram робить натискним.
const phone = v => { const d = v.replace(/\D/g, ''); return /^0\d{9}$/.test(d) ? '+38' + d : /^380\d{9}$/.test(d) ? '+' + d : v; };

// Повідомлення для теми «Замовлення»: сума зверху, далі товари та клієнт окремими блоками.
export function format(o, link) {
  const items = (o.items || []).slice(0, 30).map(i =>
    `<b>${esc(cut(i.name, 120))}</b>${i.opt ? ' (' + esc(cut(i.opt, 80)) + ')' : ''}\n${Number(i.qty) || 1} шт.${i.sum ? ' · ' + esc(cut(i.sum, 30)) : ''}`).join('\n\n');

  // поля клієнта розкладаємо за підписом (сторінка може бути uk/en/fr); невідомі лишаються з підписом
  const who = [], rest = [], notes = [];
  let invoice = '';
  for (const [n, v] of (o.cust || []).slice(0, 12)) {
    const label = cut(n, 40), val = cut(v, 300).trim();
    if (!val) continue;
    if (label === 'Видаткова накладна') invoice = '🧾 <b>Потрібна видаткова накладна</b>';
    else if (/тел|phone|tél/i.test(label)) who.push('📞 ' + esc(phone(val)));
    else if (/mail|пошта$|почта$/i.test(label) && val.includes('@')) who.push('✉️ ' + esc(val));
    else if (/ім.?я|имя|піб|фио|name|^nom|прізвище|фамил/i.test(label)) who.unshift('👤 <b>' + esc(val) + '</b>');
    else if (/комент|коммент|comment|примітк/i.test(label)) notes.push('💬 ' + esc(val));
    else rest.push(label ? `${esc(label)}: ${esc(val)}` : esc(val));
  }
  const block = lines => lines.length ? `<blockquote>${lines.join('\n')}</blockquote>` : '';

  // true/false з галочки на сайті; якщо поля нема, рядок не пишемо
  const call = o.call === true ? "❗️ <b>ПОТРІБНО ЗВ'ЯЗАТИСЯ</b>" : o.call === false ? '✅ <b>Можна відправляти</b>' : '';

  // накладна стоїть одразу під рядком про відправку
  const marks = [call, invoice].filter(Boolean).join('\n');

  return [
    `🛒 <b>Замовлення № ${esc(cut(o.no, 60).replace(/^#\s*/, ''))}</b>\n💰 <b>${esc(cut(o.total, 40))}</b>`,
    marks,
    block(items ? [items] : []),
    block(who),
    block(rest),
    block(notes),
    link ? `<a href="${esc(link)}">Відкрити в EG Офіс →</a>` : ''
  ].filter(Boolean).join('\n\n');
}

// «Можна відправляти одразу» (call === false) йде в тему відправки. Усе інше, а також якщо тему не задано або
// Telegram туди не прийняв, — у тему замовлень, щоб заявка не загубилась.
export async function send(env, o, text) {
  const post = thread => {
    const body = { chat_id: env.TG_CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true };
    if (thread) body.message_thread_id = Number(thread);
    return fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  };
  if (o.call === false && env.TG_SHIP_THREAD_ID) {
    try { const r = await post(env.TG_SHIP_THREAD_ID); if (r.ok) return r; console.error('ship topic', r.status, await r.text()); }
    catch (e) { console.error('ship topic', e); }
  }
  return post(env.TG_THREAD_ID);
}

export default {
  async fetch(req, env, ctx) {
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

    // спершу в базу офісу (якщо прив'язана); помилка бази не заважає Telegram
    let id = null;
    try { id = await saveOrder(env.DB, o, origin.replace(/^https?:\/\//, '')); } catch (e) { console.error('db', e); }
    const link = id ? `${env.OFFICE_URL || OFFICE}/#/orders/${id}` : '';

    const r = await send(env, o, format(o, link));
    if (!r.ok) return reply(502, { ok: false });
    ctx.waitUntil(cache.put(key, new Response('1', { headers: { 'Cache-Control': 'max-age=2592000' } })));
    return reply(200, { ok: true });
  }
};
