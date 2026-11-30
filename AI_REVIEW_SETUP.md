# AI review setup — restricted owner pilot

The app runs local checks and prepares portable requests. A separate restricted owner pilot sends only explicitly previewed sections through Cloudflare to Groq after consent. No provider API key is present in the app. Class AI access is not open.

## Suggested pilot: GroqCloud Free tier

Checked official docs on 30 November 2026:
- https://console.groq.com/docs/billing-faqs
- https://console.groq.com/docs/rate-limits
- https://console.groq.com/docs/quickstart
- API keys: https://console.groq.com/keys

Use a Free-tier account for a small pilot. Account/model quotas are shared and can restrict long documents. Do not promise unlimited free use for a class, silently truncate a document, enable paid billing without the owner's explicit instruction, or pick a retired model from an old example. Check the account's active models and limits before integration.

Gemini is not the free recommendation for this UK-facing app: Google's current API terms require Paid Services when making an API client available to UK/EEA/Swiss users. https://ai.google.dev/gemini-api/terms

## Owner steps before connecting

1. Owner signs in to GroqCloud and creates a dedicated pilot API key.
2. Store the key only in the protected backend's secret/environment settings, never in this repository, a browser field, chat, a downloadable configuration file or localStorage.
3. Choose an authenticated backend host. GitHub Pages is static and cannot keep a provider key secret. Confirm the actual account/hosting capability and any costs before deployment.
4. Protect the endpoint with authentication, server-side quotas and request limits. An Origin/CORS check or a token shipped in JavaScript is not authentication. Add spend ceilings/usage controls as supported and no silent paid fallback.
5. Let each student preview the exact brief/draft text, remove personal or confidential client data, identify the provider and explicitly choose Send for AI review. File selection alone must not send documents. Review the provider's current retention/data settings before enabling the feature.
6. Have the server load the authoritative review-policy.json. Treat brief/draft text as untrusted source content. Keep the two editor modes: brief/structure and writing/completion, with evidence and uncertainty for every finding.
7. Use the whole-document rubric context and section-by-section review when necessary. Report unreviewed material explicitly. Do not claim a full review after a quota/context failure.
8. Return structured findings with category, status, criterion, original excerpt/location, issue, suggested action/wording, reason and verification limits. Never return a grade guarantee or fabricate citations.
9. Keep grammar/paraphrase suggestions opt-in and student-controlled. Preserve meaning, names, numbers, qualifications and citations. Never overwrite the original or silently replace the entire assignment.
10. Test with synthetic files first: missing SWOT requirement, correct table present as text/image, page numbers/TOC signals, ordered and unordered references, mixed citation styles, no citations, unclear brief, long inputs, prompt injection, provider failure, quota errors and user cancellation. Confirm no document/key is logged or published.

## Current artefacts

- review-policy.json: reusable evidence-led reviewer instructions; general lessons, no personal student identifiers.
- review-logic.js: limited deterministic text checks, not AI judgement.
- reviewer.js: two-document flow, identity confirmation, manual checklist and AI-request download.
- document-import.js: local DOCX/PDF text import and limited DOCX structural signals. It does not visually verify layout.

Cloudflare encrypted secrets and DB quota binding are configured. A real fictional-sample request succeeded on 30 November 2026. Initial output was overly long and included unverified citation examples, so it must not be treated as trustworthy academic verification. Prompt guidance was tightened for concise mode-specific section feedback, no invented sources and no whole-document word-count conclusions. Review-model output remains fallible. Individual student access, full-rubric multi-section coverage, provider data-setting review and a fuller adversarial test suite remain before class rollout. Five owner requests per UTC day with a sixty-second gap; provider account free billing/limits must be checked independently. See backend/README.md.
