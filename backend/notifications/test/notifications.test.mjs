import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { createService, hash } from '../worker.mjs';

const encode = x => Buffer.from(JSON.stringify(x)).toString('base64url');
const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: 'SHA-256' }, true, ['sign','verify']);
const publicKey = { ...await crypto.subtle.exportKey('jwk', pair.publicKey), kid: 'test-key', alg: 'RS256' };
function database() {
  const native = new DatabaseSync(':memory:');
  native.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  return {
    prepare(sql) {
      let args = [];
      const statement = native.prepare(sql);
      return { bind(...v) { args = v; return this; }, first() { return statement.get(...args) || null; }, all() { return { results: statement.all(...args) }; }, run() { return statement.run(...args); } };
    },
    async batch(statements) {
      native.exec('BEGIN');
      try { const values = statements.map(s => s.run()); native.exec('COMMIT'); return values; }
      catch(e) { native.exec('ROLLBACK'); throw e; }
    }
  };
}
async function fixture() {
  let t = 1800000000, sends = [], reply = () => Response.json({ ok: true });
  const env = { DB: database(), APP_ORIGIN: 'https://enache101.github.io', ACCESS_ISSUER: 'https://test.cloudflareaccess.com', ACCESS_AUDIENCE: 'students', TELEGRAM_BOT_USERNAME: 'it_lab_test_bot', TELEGRAM_BOT_TOKEN: 'fixture-not-a-real-token', TELEGRAM_WEBHOOK_SECRET: 's'.repeat(40), REVIEW_EVENT_SECRET: 'e'.repeat(40), NOTIFICATIONS_ENABLED: 'true', PRIVATE_RESULTS_READY: 'true', PRIVATE_RESULTS_URL: 'https://private.example.test/results' };
  const service = createService({ clock: () => t, fetcher: async (url, options) => {
    if (url.endsWith('/cdn-cgi/access/certs')) return Response.json({ keys: [publicKey] });
    assert.match(url, /^https:\/\/api.telegram.org\/bot/);
    sends.push(JSON.parse(options.body)); return reply();
  } });
  async function jwt(sub = 'alice', overrides = {}, alg = 'RS256') {
    const h = encode({ kid: 'test-key', alg }), p = encode({ sub, iss: env.ACCESS_ISSUER, aud: ['students'], exp: t + 3600, ...overrides });
    const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, Buffer.from(`${h}.${p}`));
    return `${h}.${p}.${Buffer.from(signature).toString('base64url')}`;
  }
  async function request(path, { method = 'GET', sub = 'alice', token, data, secret, origin } = {}) {
    const headers = { Authorization: `Bearer ${token ?? await jwt(sub)}` };
    if (data) headers['Content-Type'] = 'application/json';
    if (secret) headers['X-Telegram-Bot-Api-Secret-Token'] = secret;
    if (origin) headers.Origin = origin;
    const r = await service.fetch(new Request(`https://service.test${path}`, { method, headers, body: data ? JSON.stringify(data) : undefined }), env);
    return { status: r.status, headers: r.headers, data: await r.json() };
  }
  async function start(sub = 'alice') {
    const r = await request('/v1/telegram/link', { method:'POST', sub, data:{consent:true} });
    assert.equal(r.status, 200);
    return new URL(r.data.url).searchParams.get('start');
  }
  async function webhook(text, chat = 123456, extra = {}) {
    return request('/telegram/webhook', { method:'POST', secret:env.TELEGRAM_WEBHOOK_SECRET, data: { update_id:42, message:{ text, chat:{ id:chat, type:'private' }, from:{ id:chat, is_bot:false }, ...extra } } });
  }
  async function connect(sub = 'alice', chat = 123456) {
    await webhook(`/start ${await start(sub)}`, chat);
    const result = await request('/v1/telegram/confirm', { method:'POST', sub, data:{consent:true} });
    assert.equal(result.status, 200);
  }
  async function event(eventId = 'synthetic_event_0001', sub = 'alice') {
    return request('/internal/review-ready', { method:'POST', token:env.REVIEW_EVENT_SECRET, data:{type:'review.ready',eventId,userId:await hash(`${env.ACCESS_ISSUER}\0${sub}`)} });
  }
  return { env, service, request, jwt, start, webhook, connect, event, sends, advance:n=>{t+=n;}, reply:fn=>{reply=fn;} };
}

test('fails closed when student identity or database is absent', async () => {
  const f = await fixture(); delete f.env.ACCESS_ISSUER;
  assert.equal((await f.request('/v1/notifications')).status, 503);
  assert.equal((await f.request('/health')).data.delivery, 'disabled');
});
test('rejects expired, wrong issuer/audience, unsigned algorithm and tampered tokens', async () => {
  const f = await fixture();
  for (const [claims, alg] of [[{exp:1},'RS256'],[{iss:'https://evil.test'},'RS256'],[{aud:['other']},'RS256'],[{},'none'],[{nbf:1900000000},'RS256']]) {
    assert.equal((await f.request('/v1/notifications',{token:await f.jwt('alice',claims,alg)})).status,401);
  }
  const token = await f.jwt();
  assert.equal((await f.request('/v1/notifications',{token:token.slice(0,-4)+'abcd'})).status,401);
});
test('link only becomes active after signed-in owner confirmation and consent', async () => {
  const f=await fixture(), code=await f.start();
  assert.equal(code.length,43);
  const stored=await f.env.DB.prepare('SELECT * FROM link_challenges').first();
  assert.notEqual(stored.token_hash,code);
  await f.webhook(`/start ${code}`);
  assert.equal((await f.request('/v1/notifications')).data.telegram.pending,true);
  assert.equal((await f.request('/v1/notifications')).data.telegram.connected,false);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',sub:'bob',data:{consent:true}})).status,409);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',data:{consent:false}})).status,400);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',data:{consent:true}})).status,200);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',data:{consent:true}})).status,409);
  assert.equal(f.sends.length,0);
});
test('forged webhook, group messages and mismatched senders cannot link', async () => {
  const f=await fixture(), code=await f.start();
  assert.equal((await f.request('/telegram/webhook',{method:'POST',secret:'bad',data:{}})).status,401);
  await f.webhook(`/start ${code}`,123456,{chat:{id:123456,type:'group'}});
  await f.webhook(`/start ${code}`,123456,{from:{id:654321,is_bot:false}});
  assert.equal((await f.request('/v1/notifications')).data.telegram.pending,false);
});
test('expired and reused tokens fail; repeat links are rate limited', async () => {
  const f=await fixture(), code=await f.start();
  assert.equal((await f.request('/v1/telegram/link',{method:'POST',data:{consent:true}})).status,429);
  f.advance(601); await f.webhook(`/start ${code}`);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',data:{consent:true}})).status,409);
  const next=await f.start(); await f.webhook(`/start ${next}`); await f.webhook(`/start ${next}`,999999);
  assert.equal((await f.request('/v1/notifications')).data.telegram.pendingAccount,'Ending 3456');
});
test('another student cannot attach an already linked Telegram account', async () => {
  const f=await fixture(); await f.connect();
  await f.webhook(`/start ${await f.start('bob')}`);
  assert.equal((await f.request('/v1/telegram/confirm',{method:'POST',sub:'bob',data:{consent:true}})).status,409);
});
test('only trusted service can enqueue; events deduplicate and messages contain no homework', async () => {
  const f=await fixture(); await f.connect();
  assert.equal((await f.request('/internal/review-ready',{method:'POST',data:{type:'review.ready'}})).status,401);
  await f.event(); await f.event(); await f.service.scheduled({},f.env); await f.service.scheduled({},f.env);
  assert.equal(f.sends.length,1);
  assert.equal(f.sends[0].text,`Your IT Lab feedback is ready. Sign in to view it: ${f.env.PRIVATE_RESULTS_URL}`);
  assert.equal((await f.env.DB.prepare('SELECT state FROM notifications').first()).state,'accepted');
});
test('delivery off until private results are ready; WhatsApp remains unavailable', async () => {
  const f=await fixture(); f.env.PRIVATE_RESULTS_READY='false';
  assert.equal((await f.event()).status,503); await f.service.scheduled({},f.env);
  assert.equal(f.sends.length,0);
  assert.equal((await f.request('/v1/whatsapp/link',{method:'POST'})).status,503);
});
test('opt out cancels queued alerts and disconnect removes the destination', async () => {
  const f=await fixture(); await f.connect(); await f.event();
  await f.request('/v1/notifications/preferences',{method:'PATCH',data:{reviewReady:false}});
  await f.service.scheduled({},f.env); assert.equal(f.sends.length,0);
  await f.request('/v1/telegram',{method:'DELETE'});
  assert.equal((await f.request('/v1/notifications')).data.telegram.connected,false);
});
test('one student cannot disconnect another; /stop cancels delivery', async () => {
  const f=await fixture(); await f.connect(); await f.event();
  await f.request('/v1/telegram',{method:'DELETE',sub:'bob'});
  assert.equal((await f.request('/v1/notifications')).data.telegram.connected,true);
  await f.webhook('/stop'); await f.service.scheduled({},f.env);
  assert.equal(f.sends.length,0);
  assert.equal((await f.request('/v1/notifications')).data.telegram.connected,false);
});
test('Telegram rate limit retries only after provider wait; ambiguous failure never auto retries', async () => {
  const f=await fixture(); await f.connect(); await f.event();
  f.reply(()=>Response.json({ok:false,error_code:429,parameters:{retry_after:120}},{status:429}));
  await f.service.scheduled({},f.env); await f.service.scheduled({},f.env);
  assert.equal(f.sends.length,1); f.advance(121);
  f.reply(()=>{throw new Error('ambiguous timeout')});
  await f.service.scheduled({},f.env); f.advance(600); await f.service.scheduled({},f.env);
  assert.equal(f.sends.length,2);
  assert.equal((await f.env.DB.prepare('SELECT state FROM notifications').first()).state,'uncertain');
});
test('untrusted origins and document text in readiness payload are refused', async () => {
  const f=await fixture();
  assert.equal((await f.request('/v1/notifications',{origin:'https://evil.test'})).status,403);
  assert.equal((await f.request('/internal/review-ready',{method:'POST',token:f.env.REVIEW_EVENT_SECRET,data:{type:'review.ready',eventId:'synthetic_event_0001',userId:'a'.repeat(43),draft:'private document'}})).status,400);
});

test('expired pending destinations are cleared even while sending is disabled', async () => {
  const f=await fixture(); await f.webhook(`/start ${await f.start()}`);
  f.env.NOTIFICATIONS_ENABLED='false'; f.advance(601);
  await f.service.scheduled({},f.env);
  assert.equal((await f.env.DB.prepare('SELECT pending_chat FROM connections').first()).pending_chat,null);
  assert.equal(await f.env.DB.prepare('SELECT * FROM link_challenges').first(),null);
});
