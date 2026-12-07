# Flor the PC Doctor — Master Requirements Register & Development Checklist
Owner: Florin Enache | Baseline: 2026-12-06 | Register v1

This is the canonical requirements checklist, separate from the chronological handover. Read both before work. Initial retrospective inventory from the shared handover and available earlier design context; not an exhaustive audit of every historical chat or prototype. Some roadmap details need owner confirmation. Never infer implementation from design approval.

## Mandatory workflow
1. Before any task, read this register and [handover](FLOR-PC-DOCTOR-HANDOVER.md), check current commits and claim IDs. Work builds; Idea Man maintains design; Dot independently verifies; owner decides scope conflicts.
2. Record every new owner request, approved example, screenshot/prototype reference and correction immediately, with date/source and acceptance criteria. Assign a new ID or append a dated amendment to existing ID. Preserve original wording where available. Never silently replace earlier requirements. If unclear, mark clarification needed.
3. Status progression: requested → approved → claimed → implemented → tested → deployed → independently verified. Blocked/partial/deferred/superseded are explicit; retain history and reason. Check a box only after applicable acceptance tests and independent verification, or owner explicitly accepts a documented exception. Guardrails stay active.
4. For each ID record owner/agent, source date/link, build/commit, test evidence, preview/live URL, dependencies, blocker, rollback and next action in handover or register. Before release reconcile all affected IDs and regression-test earlier approved features. No public launch/spend without approval. Never record secrets or personal data.
5. If a new chat lacks context, reopen these files; do not rely on memory alone. If access fails, report it. No claim that other agents automatically receive messages. Dot to audit older chats and approved examples and append omissions; Work to reconcile current build against every ID. Do not create competing registers.

## Checklist
Baseline statuses below are based on handover reports, not a fresh app audit. All unchecked until evidence meets the gate.

| Done | ID | Requirement | Acceptance / retained scope | Baseline status |
|---|---|---|---|---|
| [ ] | PC-001 | Brand and mission | Flor the PC Doctor; Diagnose. Repair. Protect. Educate.; technology for everyone, all ages and professions | Partial |
| [ ] | PC-002 | First Steps | Zero knowledge: power, mouse, keyboard, screen, internet, saving files; plain UK English, one step at a time, wait for confirmation | Open |
| [ ] | PC-003 | Universal OS | Windows 10/11, macOS, Linux distributions, ChromeOS, Android, iOS/iPadOS, HarmonyOS/EMUI and future OS; optional OS/version selector, Other/Not sure, manual override; verified instructions only | Open |
| [ ] | PC-004 | Earth DNA | Six layers: surface, learning, maintenance, diagnostics, advanced, protected core; real permission gates, build core outward | Open |
| [ ] | PC-005 | Severity | Separate skill level from provisional fault severity 1 learning, 2 minor, 3 moderate, 4 serious, 5 critical; stop unsafe use for critical hazards | Open |
| [ ] | PC-006 | Technology Highway | Visual linked hardware/software/OS/network/security map, expandable lessons, realistic pictures, direct links | Partial |
| [ ] | PC-007 | Dictionary | Full names, abbreviations, purpose, analogies, pros/cons, faults, safe checks and related lessons; CPU, RAM, DDR, HDD, SSD, motherboard | Open |
| [ ] | PC-008 | Cross-device learning | Compare Finder/File Explorer/Files, Ctrl/Cmd, Task Manager/Activity Monitor and equivalent tools | Open |
| [ ] | PC-009 | Original PC Doctor helper | Create a new PC Doctor character and name from scratch. Preserve visual answers, direct lesson/diagnostic links and typo tolerance. | Owner direction approved; design and name pending |
| [ ] | PC-010 | Smart Search | Compact search, aliases, typo tolerance, OS filtering, local index, stable deep links and editable dictation/fallback | Partial |
| [ ] | PC-011 | Composer | Plus left, text centre, mic right; camera, screenshots/photos, files, video, diagnostic report, passport, repair finder; no entertainment extras | Open |
| [ ] | PC-012 | Attachment safety | On-demand permissions, denial fallback, preview/crop/remove, privacy warnings, offline drafts, child safeguards | Open |
| [ ] | PC-013 | Computer Passport | Exact manufacturer/model/OS, hardware and part revisions; serial/service tag private; consent-based read-only toolkit; browser limitations explicit | Open |
| [ ] | PC-014 | Repair Passport | Diagnostic history, export and consent-based technician sharing, no repeated checks | Open |
| [ ] | PC-015 | Parts compatibility | Diagnose before purchase; exact model/part/revision/connector/DDR/dimensions/capacity/speed/soldering/pairing/firmware; seller link/screenshot; verified/incompatible/unconfirmed | Open |
| [ ] | PC-016 | Warranty first | Manufacturer/retailer warranty, recalls and consumer rights before paid repair; Mac charging case repaired free, exact part unknown | Open |
| [ ] | PC-017 | Repair estimates | Parts, labour, diagnostic fee, VAT; dated estimates not quotes; repair vs replace | Open |
| [ ] | PC-018 | Repair finder | Consent or manual postcode, distance/directions/reviews/authorisation/price/warranty/hours/contact; no invented prices | Open |
| [ ] | PC-019 | Offline PWA | Installable compatible devices; offline shell, lessons, local search/basic helper, draft attachments; online-only AI/warranty/live prices/location/remote assistance clearly labelled | Open |
| [ ] | PC-020 | PDF library | Illustrated downloadable guides: My First Computer, Understanding Hardware, Switching Operating Systems, Diagnostics and Repairs; numbered steps, safety, deep links | Open |
| [ ] | PC-021 | Magazine | Extend Tips & Tricks, preserve seven existing tips, menu, weekly feature, searchable archive, stable article IDs, original copy/visuals | Open |
| [ ] | PC-022 | Magazine carousel | From the Magazine; one takeaway/card, full guide, swipe and Previous/Next, manual pace, reduced motion, keyboard, restore position | Open |
| [ ] | PC-023 | Starter issue | Find a word without scrolling; name assignment drafts; check free space before big download; cross-platform variants and illustrations | Open |
| [ ] | PC-024 | Responsive navigation | Mobile first iPhone/Android, portrait/landscape, desktop/tablet; compact burger, back/next/home, light/dark/system, readable controls; IT Lab patterns | Partial |
| [ ] | PC-025 | Brand utilities | Branded QR, update status and accessible navigation patterns adapted from IT Lab; exact PC Doctor URL before QR release; natural free voice later | Open / details to confirm |
| [ ] | PC-026 | Skill preference | Optional beginner/intermediate/advanced starting point, local preference | Reported live v0.3.0 |
| [ ] | PC-027 | Problem feedback | Category/outcome only, private weekly aggregate, no free text or identifiers, no public read endpoint; exclude synthetic report | Reported live v0.3.0 |
| [ ] | PC-028 | Safe diagnostics | Read-only first, explicit approval for sensitive repairs, no automatic destructive changes/firmware flashing, verified scripts, logs, no forced restart | Open |
| [ ] | PC-029 | Protected core | Authentication, isolated services, encryption, audit, least privilege, privacy and child safeguards; private technician/admin separate | Open |
| [ ] | PC-030 | Remote support | Consent-based local/national/international support; Quick Assist initially, RustDesk/MeshCentral later subject to licence; no unattended access | Open / roadmap |
| [ ] | PC-031 | Project separation | Public IT Lab and PC Doctor linked without private data sharing; never modify IT Lab or private dashboard for this project | Ongoing guardrail |
| [ ] | PC-032 | Repository and hosting | Temporary private Enache101/flor-the-pc-doctor; e505 transfer deferred; public Sites v0.3.0; proposed custom domain pcdoctor.florinenache.com unverified | Partial |
| [ ] | PC-033 | Release gates | Owner approval for spending/public launch/sensitive actions; private preview for review; exact source/build/deployment, rollback and tests; no unsupported completion claims | Ongoing guardrail |
| [ ] | PC-034 | Independent verification | Dot checks signed-out, physical phones vs emulation, 320/375px, landscape, desktop, offline, denied permissions, PDF, deep links, accessibility, no IT Lab regression | Partial: hosting only |
| [ ] | PC-035 | IP and compliance | Original materials, provenance/licence checks, no copied magazine branding or unlicensed assets; privacy/terms and release compliance review | Open |
| [ ] | PC-036 | Master register | Every request and approved example tracked by stable ID, source, status, acceptance, evidence, dependencies and change history; no silent removal | Recorded |

## Evidence baseline
Handover records v0.1.0 local prototype, v0.2.0 tips/search, v0.3.0 skill preference and private aggregate feedback; Dot independently verified hosting metadata only. v0.3.0 source commit 43df339a3ba3d7e810e1c235899822ab007899bb, deployment source 6c3b21fc08e2dcf902a82c515955122e5b673f85. Physical mobile, offline, permissions and cross-platform coverage unverified. Magazine and universal OS design recorded but not implemented in latest inspected handover. Exact Green Helper asset pending. See handover for dated source details.

## Retrospective audit queue
- [ ] Dot: recover earlier approved PC Doctor examples, diagrams and chat requests; link exact sources where accessible and flag unavailable items.
- [ ] Work: compare each ID against actual deployed app and private source, report missing/partial features with evidence.
- [ ] Idea Man: reconcile omissions and conflicts; retain owner-approved visual examples with provenance and references.
- [ ] Owner: review unresolved choices only; no need to repeat known requirements.

## Change log
2026-12-06 — v1: created at owner request to prevent forgotten features; 36 initial requirement groups. IT Lab coordination pattern reused (claim, evidence, rollback, reconciliation), no IT Lab app changes.

## Owner clarification — two equal core missions (2026-12-06)
- PC-037 — LEARN: reuse IT Lab's educational architecture, visual learning, navigation and original/licensed reusable teaching resources to teach any user on any device/OS. Keep applications and private data separate. Status: approved direction, partial educational baseline.
- PC-038 — FIX: PC Doctor must actually resolve supported problems, not merely explain repairs. Build a separate secure repair engine: consent-based read-only diagnosis, evidence-based repair proposal, explicit approval for changes, compatible signed/verified local tools or authorised technician assistance, backup/rollback where applicable, post-repair verification and Repair Passport log. Browser-only guidance is not execution. Never claim repaired without evidence. Unsupported OS, hardware faults and unsafe repairs escalate to qualified support/warranty. No silent remote access, destructive operations, security disabling or automatic firmware flashing. Status: approved mission; execution engine not verified.
- PC-039 — Two clear user journeys: Learn how to use my device / Fix my problem. Users can switch between them, with optional explanations of diagnosis and repair. Work to design and implement both, Dot to verify actual execution separately from advice and simulation. No automatic repair permission inferred from this mission approval. Status: approved direction; implementation pending.
These extend PC-001, PC-004, PC-028 and PC-029 without removing any earlier safety requirements. Before each release verify both missions remain represented. Work to reconcile IDs and record tests, Dot to independently verify. No IT Lab edits.

## PC-040 — Find–Learn–Fix triangle (owner direction, 2026-12-06)
- [ ] Place a prominent triangle within a circular directional cycle near the front of the homepage, with Find → Learn → Fix → Find when unresolved/new fault. Three equal primary functions; verification is part of Fix, not a fourth main function. Find identifies symptoms/device and investigates; Learn understands causes and evaluates safe solutions; Fix executes supported authorised repairs and verifies outcome. Learning-only users can enter Learn directly. Preserve PC-037–039 (two missions, three operational functions), all OS coverage and safety gates. Proposed visual: blue Find at top, amber Learn bottom right, green Fix bottom left, PC Doctor identity at centre; colours/placement are design proposals, not owner-confirmed specifics. Responsive, accessible labels and non-colour cues; each node opens its relevant journey, no automatic repair on click. Work to implement after checking existing source, Dot to verify routes, small-screen readability and real vs simulated repair outcomes. Status: owner direction recorded; design preview only, not implemented. Retain this requirement and example in future releases.

## PC-041 — Official logo and branded QR (owner approved, 2026-12-06)
- [ ] Preserve exact approved image concept from conversation (image generation ID d920dcf5-cbf2-4069-be40-c64a2e4efdf9; image file ID file_00000000273082108596ad021a168af5). Circular blue/green badge, blue FIND, amber LEARN, green FIX, clockwise arrows, central laptop/stethoscope, Flor the PC Doctor name and Technology is for everyone slogan. Owner explicitly approved this design. Do not substitute a different logo. Retain original image asset and derive clean logo/app icon variants without changing identity. Work to obtain original image attachment from owner/design conversation if not accessible; image IDs are references, not public URLs.
- [ ] Generate a real branded QR with the coloured triangle centrally embedded, adequate contrast/quiet zone/error correction and verified scanning to current approved public PC Doctor URL https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/ until custom domain is verified. Generated concept QR is NOT a functional code. Place logo prominently and QR in accessible homepage/header location; downloadable printable card with matching URL proposed following IT Lab pattern. Test physical iPhone/Android scans, print and small-screen readability; record build and evidence. No IT Lab edits. Status: design approved, asset transfer and implementation pending.

## PC-042 — Optional skill-level selection (owner request, 2026-12-06)
- [ ] Replace the existing skip/dismiss label in Choose your level with exactly **Not now**. Continue without requiring a selection; do not assign a level implicitly. Allow choosing/changing level later. Preserve existing level recommendations and saved preferences. Test on mobile and desktop. Work implements, Dot verifies. Pending.

## PC-009 amendment — Original PC Doctor helper (owner direction, 2026-12-06)
Florin approved starting over with a new helper and plans to give it a new name. This supersedes the earlier requirement to reuse the exact IT Lab Green Helper mascot. The previous asset search remains in the handover for history. Work Development can begin an original character concept without the IT Lab asset or its reuse permission. Leave the name open for Florin and preserve the approved helper functionality. No design, build or independent verification has been completed under this amendment.

## PC-001 / PC-041 amendment — Mr. PC Doctor (owner direction, 2026-12-07)
The website name is **Mr. PC Doctor**. Place the logo at the top right and group the branded QR, download link and contact entry in the footer banner. Keep the approved Repair Bench homepage, Field Guide magazine and glass treatments. The approved Find–Learn–Fix artwork remains the source of the header mark. Review in the private design Site before any public rollout. The QR continues to target the existing public address until a new destination is approved and verified. The final contact destination is pending.
