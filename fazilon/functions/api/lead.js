/*
 * POST /api/lead — saytdagi arizani Telegram'ga (admin lichkasiga) yuboradi.
 * Cloudflare Pages Function. Sozlamalar (Settings → Variables and Secrets):
 *   TELEGRAM_BOT_TOKEN — @BotFather bergan token (Secret sifatida saqlang)
 *   TELEGRAM_CHAT_ID   — admin chat_id (bir nechta bo'lsa vergul bilan: 111,222)
 * Muhim: admin avval botga /start yozgan bo'lishi kerak, aks holda bot unga yoza olmaydi.
 */

const LIMITS = {
  name: 80,
  phone: 20,
  company: 120,
  product: 200,
  quantity: 40,
  comment: 1000,
};
const LABELS = {
  name: '👤 Ism',
  phone: '📞 Telefon',
  company: '🏢 Kompaniya',
  product: '🎁 Mahsulot',
  quantity: '🔢 Miqdor',
  comment: '💬 Izoh',
};
const LANG_NAMES = { uz: "O'zbek (lotin)", cyr: "O'zbek (kirill)", ru: 'Rus' };
const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

function clean(v, max) {
  return (
    String(v == null ? '' : v)
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, max)
  );
}
function html(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export function buildMessage(body) {
  const data = {};
  for (const k of Object.keys(LIMITS)) data[k] = clean(body[k], LIMITS[k]);
  const digits = data.phone.replace(/\D/g, '');
  if (data.name.length < 2 || digits.length < 9) return null;

  const lines = ['<b>🟢 Yangi ariza — fazilon.uz</b>', ''];
  for (const k of Object.keys(LABELS)) {
    if (!data[k]) continue;
    const val =
      k === 'phone'
        ? `<a href="tel:+${digits}">${html(data.phone)}</a>`
        : html(data[k]);
    lines.push(`${LABELS[k]}: ${val}`);
  }
  const meta = [];
  const lang = clean(body.lang, 5);
  if (lang) meta.push(`🌐 Til: ${LANG_NAMES[lang] || html(lang)}`);
  const utm = UTM_KEYS.map(k =>
    body[k] ? `${k.replace('utm_', '')}=${html(clean(body[k], 100))}` : ''
  ).filter(Boolean);
  if (utm.length) meta.push(`📊 Reklama: ${utm.join(', ')}`);
  if (body.fbclid) meta.push('📣 Manba: Facebook/Instagram reklama');
  if (meta.length) lines.push('', ...meta);
  return lines.join('\n');
}

export async function onRequestPost({ request, env }) {
  const token = env.TELEGRAM_BOT_TOKEN;
  const chatIds = (env.TELEGRAM_CHAT_ID || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  if (!token || !chatIds.length) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return json(500, { ok: false, error: 'not_configured' });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: 'bad_json' });
  }
  if (!body || typeof body !== 'object') {
    return json(400, { ok: false, error: 'bad_json' });
  }

  // Honeypot: botlar yashirin "website" maydonini to'ldiradi — jimgina "ok" qaytaramiz
  if (body.website) return json(200, { ok: true });

  const text = buildMessage(body);
  if (!text) return json(400, { ok: false, error: 'invalid' });

  try {
    const results = await Promise.all(
      chatIds.map(chat_id =>
        fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        }).then(r => r.json())
      )
    );
    if (results.every(r => !r.ok)) {
      console.error('Telegram xatosi:', JSON.stringify(results));
      return json(502, { ok: false, error: 'telegram' });
    }
    return json(200, { ok: true });
  } catch (e) {
    console.error("Telegram so'rovi bajarilmadi:", e);
    return json(502, { ok: false, error: 'telegram' });
  }
}

export function onRequest() {
  return new Response(
    JSON.stringify({ ok: false, error: 'method_not_allowed' }),
    {
      status: 405,
      headers: { Allow: 'POST', 'Content-Type': 'application/json' },
    }
  );
}
