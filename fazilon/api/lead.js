/*
 * POST /api/lead — saytdagi arizani Telegram'ga (admin lichkasiga) yuboradi.
 * Vercel Environment Variables:
 *   TELEGRAM_BOT_TOKEN — @BotFather bergan token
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

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = (process.env.TELEGRAM_CHAT_ID || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  if (!token || !chatIds.length) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return res.status(500).json({ ok: false, error: 'not_configured' });
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    return res.status(400).json({ ok: false, error: 'bad_json' });
  }

  // Honeypot: botlar yashirin "website" maydonini to'ldiradi — jimgina "ok" qaytaramiz
  if (body.website) return res.status(200).json({ ok: true });

  const data = {};
  for (const k of Object.keys(LIMITS)) data[k] = clean(body[k], LIMITS[k]);
  const digits = data.phone.replace(/\D/g, '');
  if (data.name.length < 2 || digits.length < 9) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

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
  const utm = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
  ]
    .map(k =>
      body[k] ? `${k.replace('utm_', '')}=${html(clean(body[k], 100))}` : ''
    )
    .filter(Boolean);
  if (utm.length) meta.push(`📊 Reklama: ${utm.join(', ')}`);
  if (body.fbclid) meta.push('📣 Manba: Facebook/Instagram reklama');
  if (meta.length) lines.push('', ...meta);

  const text = lines.join('\n');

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
    const failed = results.filter(r => !r.ok);
    if (failed.length === results.length) {
      console.error('Telegram xatosi:', JSON.stringify(failed));
      return res.status(502).json({ ok: false, error: 'telegram' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Telegram so'rovi bajarilmadi:", e);
    return res.status(502).json({ ok: false, error: 'telegram' });
  }
};
