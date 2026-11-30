# Restricted AI review pilot

Deployed Cloudflare Worker: it-lab-reviewer. Public app is not yet connected.

Use encrypted secrets GROQ_API_KEY and REVIEW_ACCESS_TOKEN (random, at least32 characters). Never commit secret values. Required D1 binding DB uses schema.sql. REVIEW_ENABLED must be true to permit requests; otherwise fails closed.

Owner-only section pilot: POST /review from the app origin, bearer owner access code, JSON {consent:true,scope:"section",mode:"brief" or "writing",brief:"...",draft:"..."}. Both fields required; combined10000UTF8bytes maximum. Explicit preview/redaction and send consent must precede real document transmission.

Five total requests per UTC day with60seconds between requests. Counter updates atomic in D1, failed provider requests count. No paid fallback or automatic retry. Groq account limits may be lower. Keep provider account on Free tier; code does not inspect billing plan.

Bundled policy from review-policy.json. Plain-text response must be rendered as textContent, never untrusted HTML. Output may be incomplete and must be labelled. No document storage or application console logging. Database stores only daily usage counts/timestamps.

Not ready for unrestricted class rollout: individual access/quotas, data settings, consent UI, live synthetic test and frontend integration remain. Do not distribute the owner access code.


30 November 2026 live pilot: encrypted secrets configured, actual fictional-sample requests completed. Active validated Worker uses strict JSON responses, exact-excerpt checks and conservative attribution/number/expansion gates. Failed or unsupported feedback is withheld. These are partial safeguards, not proof of correctness. Final grammar sample passed; class access and full assignment coverage remain pending. No actual student assignment was sent during testing.
