// No document text, feedback, phone numbers, tokens or full JWTs are logged.
const encoder = new TextEncoder();
const json = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const nowSeconds = () => Math.floor(Date.now() / 1000);
const error = (status, message) => Object.assign(new Error(message), { status });
const b64 = bytes => btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
const decode = text => Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
export async function hash(value) { return b64(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value)))); }
async function equal(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || b.length < 32 || a.length > 8192) return false;
  const x = await hash(a), y = await hash(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
async function body(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw error(415, 'Use application/json.');
  if (Number(request.headers.get('content-length')) > 8192) throw error(413, 'Request too large.');
  const reader = request.body?.getReader();
  if (!reader) throw error(400, 'JSON body required.');
  let chunks = [], size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 8192) { await reader.cancel(); throw error(413, 'Request too large.'); }
    chunks.push(value);
  }
  try {
    const bytes = new Uint8Array(size); let offset = 0;
    for (const c of chunks) { bytes.set(c, offset); offset += c.length; }
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') throw new Error();
    return parsed;
  } catch { throw error(400, 'Invalid JSON.'); }
}
function issuer(env) {
  if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_ISSUER || '') || !env.ACCESS_AUDIENCE) throw error(503, 'Student sign-in is not configured.');
  return env.ACCESS_ISSUER;
}
export function createService({ fetcher = fetch, clock = nowSeconds } = {}) {
  let certCache;
  async function user(request, env) {
    const iss = issuer(env);
    const token = request.headers.get('authorization')?.replace(/^Bearer /, '') || request.headers.get('Cf-Access-Jwt-Assertion');
    try {
      if (!token || token.length > 12000) throw new Error();
      const pieces = token.split('.');
      if (pieces.length !== 3 || pieces.some(x => !/^[A-Za-z0-9_-]+$/.test(x))) throw new Error();
      const header = JSON.parse(new TextDecoder().decode(decode(pieces[0])));
      const claims = JSON.parse(new TextDecoder().decode(decode(pieces[1])));
      if (header.alg !== 'RS256' || typeof header.kid !== 'string' || header.kid.length > 200 || header.crit) throw new Error();
      const t = clock();
      const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
      if (claims.iss !== iss || !aud.includes(env.ACCESS_AUDIENCE) || typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 255 || !Number.isFinite(claims.exp) || claims.exp <= t || (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > t))) throw new Error();
      if (!certCache || certCache.iss !== iss || certCache.until <= t) {
        const r = await fetcher(`${iss}/cdn-cgi/access/certs`, { signal: AbortSignal.timeout(5000), redirect: 'error' });
        if (!r.ok) throw new Error();
        const certs = await r.json();
        if (!Array.isArray(certs.keys) || certs.keys.length > 20) throw new Error();
        certCache = { iss, keys: certs.keys, until: t + 300 };
      }
      const jwk = certCache.keys.find(k => k.kid === header.kid && k.kty === 'RSA' && (!k.alg || k.alg === 'RS256') && (!k.use || k.use === 'sig'));
      if (!jwk) throw new Error();
      const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
      if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, decode(pieces[2]), encoder.encode(`${pieces[0]}.${pieces[1]}`))) throw new Error();
      return await hash(`${iss}\0${claims.sub}`);
    } catch { throw error(401, 'Sign in again to manage notifications.'); }
  }
  function db(env) { if (!env.DB) throw error(503, 'Notification storage is not configured.'); return env.DB; }
  function telegramConfigured(env) {
    return /^[A-Za-z0-9_]{5,32}$/.test(env.TELEGRAM_BOT_USERNAME || '') && !!env.TELEGRAM_BOT_TOKEN && (env.TELEGRAM_WEBHOOK_SECRET || '').length >= 32;
  }
  function sendingConfigured(env) {
    try {
      issuer(env);
      if (!env.DB || (env.REVIEW_EVENT_SECRET || '').length < 32) return false;
      const u = new URL(env.PRIVATE_RESULTS_URL);
      return env.NOTIFICATIONS_ENABLED === 'true' && env.PRIVATE_RESULTS_READY === 'true' && u.protocol === 'https:' && !u.username && !u.password && telegramConfigured(env);
    } catch { return false; }
  }
  async function webhook(request, env) {
    if (!await equal(request.headers.get('X-Telegram-Bot-Api-Secret-Token'), env.TELEGRAM_WEBHOOK_SECRET)) throw error(401, 'Invalid webhook.');
    const update = await body(request), msg = update.message;
    if (!msg || msg.chat?.type !== 'private' || !Number.isSafeInteger(msg.chat.id) || msg.chat.id <= 0 || msg.from?.id !== msg.chat.id || msg.from?.is_bot || typeof msg.text !== 'string') return json({ ok: true });
    const chat = String(msg.chat.id), sql = db(env), t = clock();
    if (/^\/stop(?:@[A-Za-z0-9_]+)?$/.test(msg.text.trim())) {
      await sql.batch([
        sql.prepare("UPDATE notifications SET state='cancelled',updated_at=? WHERE user_id IN (SELECT user_id FROM connections WHERE chat_id=? OR pending_chat=?) AND state='queued'").bind(t, chat, chat),
        sql.prepare('DELETE FROM link_challenges WHERE user_id IN (SELECT user_id FROM connections WHERE chat_id=? OR pending_chat=?)').bind(chat, chat),
        sql.prepare('UPDATE connections SET chat_id=NULL,pending_chat=NULL,pending_until=NULL,enabled=0,generation=generation+1,updated_at=? WHERE chat_id=? OR pending_chat=?').bind(t, chat, chat)
      ]);
      return json({ ok: true });
    }
    const match = /^\/start(?:@[A-Za-z0-9_]+)? ([A-Za-z0-9_-]{43})$/.exec(msg.text.trim());
    if (!match) return json({ ok: true });
    const tokenHash = await hash(match[1]);
    // One transaction: only the current, unexpired challenge can set a pending destination.
    // No outgoing message is sent, and the student must confirm back in the signed-in app.
    await sql.batch([
      sql.prepare(`UPDATE connections AS target SET pending_chat=?,pending_until=?,updated_at=?
        WHERE user_id=(SELECT user_id FROM link_challenges WHERE token_hash=? AND expires_at>?)
        AND NOT EXISTS(SELECT 1 FROM connections AS other WHERE (other.chat_id=? OR other.pending_chat=?) AND other.user_id<>target.user_id)`)
        .bind(chat, t + 600, t, tokenHash, t, chat, chat),
      sql.prepare('DELETE FROM link_challenges WHERE token_hash=?').bind(tokenHash)
    ]);
    return json({ ok: true });
  }
  async function student(request, env, path) {
    const id = await user(request, env), sql = db(env), t = clock();
    if (path === '/v1/notifications' && request.method === 'GET') {
      const c = await sql.prepare('SELECT chat_id,pending_chat,pending_until,enabled FROM connections WHERE user_id=?').bind(id).first();
      return json({ telegram: { available: telegramConfigured(env), connected: !!c?.chat_id, enabled: !!c?.enabled, pending: !!c?.pending_chat && c.pending_until > t, pendingAccount: c?.pending_chat && c.pending_until > t ? `Ending ${c.pending_chat.slice(-4)}` : null }, whatsapp: { available: false, reason: 'Official WhatsApp sender setup is pending.' }, sendingEnabled: sendingConfigured(env) });
    }
    if (path === '/v1/telegram/link' && request.method === 'POST') {
      if (!telegramConfigured(env)) throw error(503, 'Telegram is not configured.');
      if ((await body(request)).consent !== true) throw error(400, 'Linking consent is required.');
      const token = b64(crypto.getRandomValues(new Uint8Array(32))), tokenHash = await hash(token);
      await sql.batch([
        sql.prepare('INSERT INTO connections(user_id,updated_at) VALUES(?,?) ON CONFLICT(user_id) DO NOTHING').bind(id, t),
        sql.prepare('INSERT INTO link_challenges(token_hash,user_id,expires_at,created_at) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET token_hash=excluded.token_hash,expires_at=excluded.expires_at,created_at=excluded.created_at WHERE link_challenges.created_at<=?').bind(tokenHash, id, t + 600, t, t - 60),
        sql.prepare('UPDATE connections SET pending_chat=NULL,pending_until=NULL WHERE user_id=? AND EXISTS(SELECT 1 FROM link_challenges WHERE token_hash=?)').bind(id, tokenHash)
      ]);
      const created = await sql.prepare('SELECT token_hash FROM link_challenges WHERE user_id=?').bind(id).first();
      if (created?.token_hash !== tokenHash) throw error(429, 'Wait one minute before requesting another link.');
      return json({ url: `https://t.me/${env.TELEGRAM_BOT_USERNAME}?start=${token}`, expiresIn: 600, next: 'Open Telegram and press Start, then return here to confirm the account.' });
    }
    if (path === '/v1/telegram/confirm' && request.method === 'POST') {
      if ((await body(request)).consent !== true) throw error(400, 'Notification consent is required.');
      const result = await sql.prepare('UPDATE connections SET chat_id=pending_chat,pending_chat=NULL,pending_until=NULL,enabled=1,generation=generation+1,updated_at=? WHERE user_id=? AND pending_chat IS NOT NULL AND pending_until>? RETURNING user_id').bind(t, id, t).first();
      if (!result) throw error(409, 'No pending account. Start linking again.');
      return json({ connected: true, enabled: true });
    }
    if (path === '/v1/notifications/preferences' && request.method === 'PATCH') {
      const b = await body(request);
      if (typeof b.reviewReady !== 'boolean' || (b.reviewReady && b.consent !== true)) throw error(400, 'Choose whether to receive review-ready alerts. Enabling requires consent.');
      await sql.batch([
        sql.prepare('UPDATE connections SET enabled=?,generation=generation+1,updated_at=? WHERE user_id=? AND chat_id IS NOT NULL').bind(b.reviewReady ? 1 : 0, t, id),
        sql.prepare("UPDATE notifications SET state='cancelled',updated_at=? WHERE user_id=? AND state='queued'").bind(t, id)
      ]);
      return json({ saved: true });
    }
    if (path === '/v1/telegram' && request.method === 'DELETE') {
      await sql.batch([
        sql.prepare("UPDATE notifications SET state='cancelled',updated_at=? WHERE user_id=? AND state='queued'").bind(t, id),
        sql.prepare('DELETE FROM link_challenges WHERE user_id=?').bind(id),
        sql.prepare('UPDATE connections SET chat_id=NULL,pending_chat=NULL,pending_until=NULL,enabled=0,generation=generation+1,updated_at=? WHERE user_id=?').bind(t, id)
      ]);
      return json({ disconnected: true });
    }
    if (path.startsWith('/v1/whatsapp')) throw error(503, 'WhatsApp connection is not available yet.');
    throw error(404, 'Not found.');
  }
  async function ready(request, env) {
    if (!await equal(request.headers.get('authorization')?.replace(/^Bearer /, ''), env.REVIEW_EVENT_SECRET)) throw error(401, 'Invalid service authentication.');
    if (!sendingConfigured(env)) throw error(503, 'Private results and delivery are not enabled.');
    const b = await body(request), t = clock();
    if (b.type !== 'review.ready' || !/^[A-Za-z0-9_-]{16,100}$/.test(b.eventId || '') || !/^[A-Za-z0-9_-]{43}$/.test(b.userId || '') || Object.keys(b).some(k => !['type','eventId','userId'].includes(k))) throw error(400, 'Use a minimal review-ready event, without document text.');
    await db(env).prepare(`INSERT INTO notifications(event_id,user_id,generation,state,next_at,updated_at)
      SELECT ?,user_id,generation,'queued',?,? FROM connections WHERE user_id=? AND enabled=1 AND chat_id IS NOT NULL ON CONFLICT(event_id) DO NOTHING`).bind(b.eventId, t, t, b.userId).run();
    return json({ accepted: true }, 202);
  }
  async function drain(env) {
    if (!env.DB) return;
    const sql = db(env), t = clock();
    await sql.prepare('DELETE FROM link_challenges WHERE expires_at<=?').bind(t).run();
    await sql.prepare('UPDATE connections SET pending_chat=NULL,pending_until=NULL WHERE pending_until<=?').bind(t).run();
    await sql.prepare("DELETE FROM notifications WHERE updated_at<? AND state NOT IN ('queued','sending')").bind(t - 30 * 86400).run();
    if (!sendingConfigured(env)) return;
    // Never retry an ambiguous send after worker termination.
    await sql.prepare("UPDATE notifications SET state='uncertain',updated_at=? WHERE state='sending' AND updated_at<?").bind(t, t - 300).run();
    const batch = await sql.prepare("SELECT event_id FROM notifications WHERE state='queued' AND next_at<=? ORDER BY next_at LIMIT 10").bind(t).all();
    for (const row of batch.results) {
      const claimed = await sql.prepare("UPDATE notifications SET state='sending',attempts=attempts+1,updated_at=? WHERE event_id=? AND state='queued' RETURNING *").bind(t, row.event_id).first();
      if (!claimed) continue;
      const c = await sql.prepare('SELECT chat_id FROM connections WHERE user_id=? AND generation=? AND enabled=1 AND chat_id IS NOT NULL').bind(claimed.user_id, claimed.generation).first();
      let state = 'cancelled', next = t;
      if (c) {
        try {
          const r = await fetcher(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: c.chat_id, text: `Your IT Lab feedback is ready. Sign in to view it: ${env.PRIVATE_RESULTS_URL}`, protect_content: true, link_preview_options: { is_disabled: true } }), signal: AbortSignal.timeout(8000), redirect: 'error' });
          // A response without verifiable Telegram JSON is ambiguous, even if HTTP was 200.
          const result = await r.json();
          if (r.ok && result.ok === true) state = 'accepted';
          else if (result.ok === false && result.error_code === 429 && claimed.attempts < 4) { state = 'queued'; next = t + Math.min(86400, Math.max(60, Number(result.parameters?.retry_after) || 60)); }
          else if (result.ok === false && Number.isInteger(result.error_code) && result.error_code < 500) state = 'failed';
          else state = 'uncertain';
        } catch { state = 'uncertain'; }
      }
      await sql.prepare('UPDATE notifications SET state=?,next_at=?,updated_at=? WHERE event_id=? AND state=\'sending\'').bind(state, next, clock(), row.event_id).run();
    }
  }
  return {
    async fetch(request, env) {
      const origin = request.headers.get('origin'), path = new URL(request.url).pathname;
      let response;
      try {
        if (origin && origin !== env.APP_ORIGIN) throw error(403, 'Origin is not allowed.');
        if (request.method === 'OPTIONS') response = new Response(null, { status: 204 });
        else if (path === '/health' && request.method === 'GET') response = json({ service: 'it-lab-notifications', delivery: sendingConfigured(env) ? 'enabled' : 'disabled', whatsapp: 'not-configured' });
        else if (path === '/telegram/webhook' && request.method === 'POST') response = await webhook(request, env);
        else if (path === '/internal/review-ready' && request.method === 'POST') response = await ready(request, env);
        else response = await student(request, env, path);
      } catch (e) { response = json({ error: e.status ? e.message : 'The request could not be completed.' }, e.status || 500); }
      if (origin === env.APP_ORIGIN) {
        response.headers.set('Access-Control-Allow-Origin', origin);
        response.headers.set('Vary', 'Origin');
        response.headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
        response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
      }
      return response;
    },
    async scheduled(_event, env) { await drain(env); }
  };
}
export default createService();
