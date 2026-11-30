# IT Lab private notification backend

Status: implemented and locally tested backend foundation. **Not deployed or connected to student accounts.** Sending is OFF by default. This is a separate Worker; it does not replace `backend/worker.mjs` or open the owner-only reviewer to students.

## What it implements

- Verified Cloudflare Access RS256 identity, pinned team issuer and application audience. Client-supplied user IDs are never accepted on student endpoints.
- Telegram one-time linking: 256-bit random token, hash-only storage, ten-minute expiry, one new link per user per minute. Open Telegram, press Start, return to the signed-in app and confirm the pending account. Consent is required twice: linking and enabling alerts.
- An account cannot attach a Telegram destination already held or pending for another account. Only verified private chats are accepted. Group chats are ignored.
- Review-ready preference, disconnect and Telegram `/stop`. No document or feedback text in Telegram.
- Authenticated internal readiness events, a D1 outbox, event deduplication, cron delivery, bounded retries for an explicit Telegram 429, and no automatic retries after ambiguous sends. “Accepted” means Telegram API acceptance, not device delivery or reading.
- WhatsApp endpoints return unavailable. No pretend connection or collection of phone numbers.
- No third-party dependencies or student data in logs. D1 stores pseudonymous user IDs and Telegram chat IDs, pending links and delivery metadata. These remain personal data; disclose this clearly before opt-in.

## Before activation

1. Connect the owner's Cloudflare account. Create a NEW Worker `it-lab-notifications` and a NEW D1 database. Bind it as `DB`. Apply `schema.sql`; add the returned D1 binding to `wrangler.jsonc` using its real database name and ID. Do not reuse the reviewer quota database.
2. Provide real student authentication. Configure a Cloudflare Access application and identity policy covering eligible students, not just the owner's login. Set `ACCESS_ISSUER` to the exact `https://TEAM.cloudflareaccess.com` origin and `ACCESS_AUDIENCE` to the Access application's audience. Only a signed token for this issuer and audience is accepted. No wildcard audience or anonymous access. The GitHub Pages app has no such student-login flow today: it still needs a tested sign-in integration or a protected student portal before these endpoints can be offered to a class. Re-check Cloudflare plan limits before choosing the class identity service.
3. Create the owner's Telegram bot through the official BotFather. Set `TELEGRAM_BOT_USERNAME` as a variable. Set `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET` and `REVIEW_EVENT_SECRET` as **encrypted Worker secrets**. The last two should be independent random secrets of at least 32 characters. Never paste these into chat, GitHub, browser storage, frontend code or command arguments. Configure the official Telegram `setWebhook` endpoint to the deployed `/telegram/webhook`, using the matching secret token. Do not expose the bot token in logs while configuring it.
4. Build and verify authenticated review jobs and private feedback storage/retrieval. The current reviewer returns feedback synchronously to its owner and has no private student result page. Only the review service, after safely committing a finished result, may emit the readiness event. It must derive the student's ID from verified identity, not from a submission's userId. This event adapter does not itself prove a review completed.
5. Set `PRIVATE_RESULTS_URL` to the real HTTPS sign-in-protected results page. This worker sends a generic link, with no result token, job ID, homework or feedback in the URL/message. The results service must independently enforce ownership on every result access. `PRIVATE_RESULTS_READY=true` is an operator assertion only; it does not secure a public page automatically.
6. Add the app UI: notifications status, Connect Telegram, pending account confirmation, explicit opt-in, review-ready preference, disconnect. Display WhatsApp as unavailable. Do not show a fake success when the API is not configured. CORS permits the exact `APP_ORIGIN` only; browser calls use signed bearer tokens and no cookies. Access tokens must not be stored in localStorage. Establish a tested supported login transport for the chosen app origin.
7. Run the local tests, apply Cloudflare route/rate limits, configure Access policy and webhook, then test in staging with the owner's explicit opt-in. Only set `NOTIFICATIONS_ENABLED=true` after the complete flow works. Do not reset or bypass the current reviewer's quota. No real messages were sent during development.

The committed Wrangler file intentionally has no invented D1 ID, Access audience, bot name, results URL or secrets. It starts disabled. `observability.enabled=false` avoids request logging for the link/webhook service. Confirm account-wide logging/retention settings separately.

## API contract

All responses use `Cache-Control: no-store`. JSON request size is limited to 8 KiB. Student endpoint identity is a verified Cloudflare Access JWT, supplied through a protected Access assertion or an Authorization bearer token. These are distinct from the internal service secret.

| Method/path | Purpose | Input |
| --- | --- | --- |
| GET `/health` | Minimal public deployment health | None |
| GET `/v1/notifications` | Own status and capabilities | Verified student identity |
| POST `/v1/telegram/link` | Issue link | `{ "consent": true }` |
| POST `/v1/telegram/confirm` | Confirm pending account and opt in | `{ "consent": true }` |
| PATCH `/v1/notifications/preferences` | Choose review-ready alerts | `{ "reviewReady": false }`, or true plus consent true |
| DELETE `/v1/telegram` | Disconnect; cancel queued alerts | None |
| POST `/telegram/webhook` | Telegram update | Official webhook secret header |
| POST `/internal/review-ready` | Review service only | Minimal event and service bearer secret |

Internal event: `{ "type": "review.ready", "eventId": "stable_opaque_event_id", "userId": "verified_identity_hash" }`. `userId` is base64url SHA-256 of exact `ACCESS_ISSUER + "\0" + verifiedJWT.sub`. Use a stable event ID of 16–100 URL-safe characters; the queue deduplicates within its retention period. No document contents, titles, grades, feedback or email addresses are accepted. Service authentication is server-to-server; never expose it to the app.

A 202 response intentionally does not reveal whether an account exists or opted in. The event may be ignored when no eligible connection exists. Changing preference or relinking invalidates prior queued events by connection generation. Disconnect cancels queued work; it cannot recall an already accepted or in-flight message. A Telegram timeout can mean acceptance: `uncertain` events require operator investigation rather than blind retries. Authentication keys cache for five minutes; a rotated unknown key is rejected until cache refresh, never accepted unverified.

Cron processes at most ten due events every five minutes. Completed/failed metadata is retained for 30 days; pending links expire after ten minutes. The current code does not implement full account deletion or bulk administrative export, and needs an account lifecycle policy before class rollout. Chat IDs are stored in D1 without additional application-level encryption; restrict Cloudflare/D1 access. Provider and infrastructure quotas/costs require verification before rollout. No promise of unlimited free service.

## Validation

Run on Node 24: `npm test` and `npm run check`. Uses Node's built-in SQLite with a D1-shaped adapter, real RSA signatures and mocked provider responses. This is local SQL/API validation, **not** a Cloudflare D1/cron or real-device integration test. No packages or paid services are installed by running it.

Official implementation references:
- https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- https://developers.cloudflare.com/d1/worker-api/d1-database/
- https://core.telegram.org/bots/features#deep-linking
- https://core.telegram.org/bots/api#setwebhook
- https://core.telegram.org/bots/api#sendmessage
