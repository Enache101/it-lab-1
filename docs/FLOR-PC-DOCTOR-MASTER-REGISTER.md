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


## Owner-approved amendments — 2026-12-07 — Mr Green, PDF branding and resource reuse
- PC-043 Smart Assist: persistent dialogue, one instruction at a time, wait for actual result, explain in plain UK English with visuals, editable voice dictation and typo tolerance, screenshot/file input, checklist, pause/resume and downloadable diagnostic report. Follow existing PC-040 triangle Find → Learn → Fix (verify within Fix; repeat if unresolved). Start with anonymised Windows administrator case: compare profile age, files, Microsoft links and family controls, verify retained admin access; disable only one account after explicit approval, never delete. No actual user account data in examples.
- PC-044 Mr Green: original realistic human virtual technician, consistent face/clothing/desk, natural idle breathing/blinking, listening on input, investigating while processing, speaking with gestures and eventually lip sync, patient waiting and confirmation. Liquid-glass dialogue, mobile-first, natural UK voice, persistent/minimised/full-screen, reduced-motion and low-power fallback. Prototype with lightweight state-driven animation/video segments; later evaluate real-time avatar. No paid services without approval. Test interaction transitions, responsiveness, accessibility and microphone denial. Static reference images are not a working avatar.
- PC-045 Secure assistance: level 1 guided advice; level 2 consent-based read-only desktop companion; level 3 explicitly authorised supported repairs with explanation, backup/rollback, logs and verification. Browser cannot directly inspect/repair laptop; no silent access, personal file deletion or forced restart. Preserve PC-028/029/038.
- PC-046 Branding correction: preserve entire approved original artwork, not only centre or cropped square; circular top-right badge with proportional contain and adequate padding (square corners must fit inside circle). Every page of every downloadable PDF category: full logo top right, subtle complete logo watermark behind selectable readable text (initial 5–10% opacity), consistent footer branding, no copy restriction, distortion or clipping. Test rendered pages, print and text extraction. Owner explicitly authorises same targeted PDF branding correction for public IT Lab as separate coordinated task; no other IT Lab changes and private red dashboard untouched. Preserve each project's own logo.
- PC-047 Resource efficiency / Development DNA: Check → Reuse → Develop → Test → Record. Read master register, handover, feature inventory and asset inventory before starting; recover prior approved requirements instead of asking owner to repeat. Maintain shared asset library with original approved images, logos, diagrams, character references, animations and derived variants; record exact repository/library path, source ID, version, provenance/licence, approval and reuse rights. Reuse original bytes, avoid regeneration and duplicate explanations; only generate missing assets or explicitly requested redesigns. Keep originals immutable; use derived copies. Existing PC-041 original image ID file_00000000273082108596ad021a168af5 and generation ID d920dcf5-cbf2-4069-be40-c64a2e4efdf9 are recovery references, not verified stored files. Recent Mr Green reference photos and placeholder diagrams are conceptual references, not approved final character assets; recover exact references if accessible, do not regenerate blindly. Work to inventory and store actual accessible assets; flag missing assets and access rather than claiming saved. Dot audits asset retrieval and earlier requirements; Idea Man maintains design and acceptance; Work implements and records commits/tests. Maintain one canonical register and cross-links, not competing copies.
- Implementation order: PC Doctor header, all PC Doctor PDFs, coordinated IT Lab PDF correction, realistic Mr Green prototype, state transitions, voice and guided diagnostics, independent mobile/desktop testing. Status: owner approved requirements only; new implementation, asset transfer and tests pending. No public rollout of private preview without approval.

## PC-048 — Windows malware checker tip (owner request, 2026-12-07)
Add original illustrated beginner tip to existing Tips & Tricks / Magazine and Smart Search / Mr Green. Windows 10/11: open Windows search, type `mrt` (not MET), Enter, approve genuine Windows permission prompt if appropriate, Next, choose Quick or Full scan, Next, wait and review results. MRT targets certain prevalent malware, can remove detected malware, and is not a replacement for Microsoft Defender Antivirus; clean result does not guarantee absence of malware. If MRT unavailable, use Windows Security > Virus & threat protection > Scan options; do not download from unofficial sources. Search aliases malware checker, virus scan, MRT, MET typo, malicious software. Use original/licensed screenshots from asset inventory, reuse before generating, no actual personal data. Work implement in latest source, Dot verify instructions, search and mobile layout. Status: requested/recorded, not deployed.

## PC-049 — Practical diagnostic and repair library (owner direction, 2026-12-07)
Extend PC-048 beyond malware into reusable Find–Learn–Fix journeys, indexed by Tips & Tricks/Magazine, Smart Search and Mr Green. Initial proposed Windows catalogue: MRT, SFC, DISM, CHKDSK, battery report, Task Manager, Startup Apps, Storage Sense, memory diagnostics, Device Manager, msinfo32, dxdiag, network diagnostics, ipconfig/DNS, Windows Update, Reliability Monitor, Event Viewer, firewall, administrator accounts and file recovery. Verify OS/version, prerequisites and official documentation before publication. Each entry: symptom, plain-English explanation, illustrated one-step-at-a-time checks, wait for actual result, branch by result, supported repair with explicit consent and backup/rollback where applicable, post-repair verification or escalation. Classify read-only vs changes; never run all commands blindly. First prototype SFC: elevated cmd, sfc /verifyonly, branch clean/corruption/error; if corruption, propose supported repair (sfc /scannow, DISM where appropriate to verified guidance), save work and approval, verify outcome. No actual execution in chat demo. Secure companion required for local execution; no silent access, deletion or forced restart. Reuse existing visuals and code, no duplicate articles. Work implements, Dot independently verifies, Idea Man maintains design. Status: recorded, proposed catalogue and chat interaction only; no deployment.

## PC-050 — Progressive Smart Repair automation (owner direction, 2026-12-07)
Use anonymised Dell PowerShell troubleshooting workflow as reference. Level 1: one verified command at a time, explain, copy, wait for actual output and branch; Level 2: consent-based secure desktop companion batches relevant read-only checks, analyses actual output, progress, cancellation where safe and local report; Level 3: proposed supported repair with explicit scoped approval, backup/rollback as applicable, least privilege, verified allowlisted scripts, logs, post-repair verification and escalation. Follow Find–Learn–Fix PC-040, PC-043/045/049 and existing safety gates. Reduce screen waiting with minimised progress and optional completion notification, pause/resume at safe boundaries; never claim success on timeout or simulated result. No arbitrary AI-generated command execution, unattended remote access, deletion of personal files, forced restart or silent changes. Offer manual fallback, plain UK English, visual explanations, optional learning mode and accessible controls. Start with Windows read-only checks, then supported repairs; expand OS coverage after verification. Reuse diagnostic modules and approved assets across tips, search and helper; do not duplicate. Work builds separate prototype; Dot independently tests consent denial, cancellation, actual vs simulated output, failure/rollback and device compatibility. Status: owner direction recorded, interactive chat simulation only, no companion or repair execution verified.

## PC-051 — On-demand lightweight maintenance philosophy (owner direction, 2026-12-07)
PC Doctor is an on-demand diagnostic, education and repair tool, not a replacement for real-time antivirus. Open → Find/Learn/Fix → verify/report → exit; no persistent PC Doctor scanning, startup entry, background service or scheduled task by default. Optional recurring checks only with separate consent and easy disable. Release processes/resources on exit; stop microphone/camera and companion sessions; no unattended remote access. Prefer built-in OS tools and free options; transparent findings, no scareware, misleading warnings or unnecessary purchases. Keep existing legitimate antivirus/firewall enabled; never weaken protection for performance. Dell pilot: measure baseline, active diagnostic and post-exit CPU/RAM/processes and battery impact where measurable; verify no residual PC Doctor process or startup entry, no security regression, no unsupported performance claims. Distinguish optional background completion while an authorised task runs from persistent monitoring. Work implements, Dot verifies, Idea Man maintains design. Status: owner direction recorded; implementation and measurements pending.

## PC-052 — Mr Green Quick Access (owner request, 2026-12-07)
Provide optional one-click access via Windows taskbar/desktop shortcut first (no persistent process required), Chrome/Edge extension popup second, optional movable left/right desktop floating button third. Reuse approved complete logo and existing Mr Green/Smart Search/Find–Learn–Fix routes; no duplicate content or regenerated assets. Browser extension minimal permissions, no browsing-history collection, no blanket page injection, no persistent polling; cannot directly repair OS, only via separately authorised secure local companion. Floating button requires a running process: opt-in, clearly disclose resource cost, hide/minimise/exit, no auto-start by default, no always-on microphone. Preserve PC-051 on-demand philosophy and existing security protections. Test on Dell: launch, close, no residual process for shortcut mode, permission denial, CPU/RAM, correct links, keyboard accessibility, browser compatibility. No store fees, publication or new spending without approval. Work builds, Dot independently verifies. Status: design proposal recorded; no extension or desktop widget built or installed.

## PC-053 — Smart Scheduler (owner request, 2026-12-07)
Optional user-defined once/daily/weekly/monthly maintenance scheduling, local time/day/date, mains-only and idle-only options, missed-run policy, progress, cancellation at safe boundaries, completion notification and local report. Prefer native Windows Task Scheduler, no permanent PC Doctor service or auto-start by default. Read-only diagnostics default; malware removal and other modifying operations require separately scoped approval; no forced restart, silent repair or arbitrary commands. User can inspect/edit/pause/delete schedules and disable all. Test Dell with actual task history, power/idle conditions, missed run, permissions, cancellation and resource impact. No real schedule created in chat.

## PC-054 — Smart Health Indicator (owner request, 2026-12-07)
Optional lightweight monitoring for Quick Access icon: green healthy based on recent checks, yellow attention, orange significant warning, red critical verified issue, blue working, grey inactive/unknown/stale. Accompany colours with text/icons and accessible contrast. Monitor relevant available metrics (temperature, CPU/RAM, battery, storage, security) with model/OS-specific validated thresholds, sustained readings and hysteresis; no fabricated temperatures or universal thresholds. Distinguish unavailable sensors and stale results; show timestamp and evidence. On-demand snapshot default, optional opt-in low-frequency monitoring only while enabled, clear pause/exit and resource impact, no permanent polling by default. Clicking status opens Find–Learn–Fix journey, not automatic repair. For overheating or battery swelling advise safe shutdown/qualified help as appropriate. Dell pilot measures overhead and verifies no residual processes in on-demand mode. Work implements, Dot verifies, Idea Man maintains design. Both requirements recorded; prototypes only, no monitoring or scheduling implementation verified.

## PC-055 — Device-independent PC Pilot Checklist (owner request, 2026-12-07)
Rename Dell Pilot Checklist to PC Pilot Checklist in all customer-facing interfaces. Dell remains internal first test device only. Identify manufacturer/model, OS/version, symptoms, supported sensors/tools and user needs; generate relevant checklist rather than assuming Windows or Dell. Unknown OS must be confirmed before commands; skip inapplicable checks. Local HTML v2 prototype adds manual model, OS and symptom inputs and OS-specific checklist branches; symptom-based tailoring, automatic detection, persistence and actual diagnostics remain pending. Do not publish or overwrite existing live app without review.

## PC-056 — Branded triangle quick access and alert pulse (2026-12-07)
Replace bottom floating plus with approved Find–Learn–Fix triangle; replace unexplained top-right plus with full original circular logo (proposed). Preserve original triangle colours; surrounding status ring follows PC-054. Gentle pulse on new verified yellow/orange/red alerts, acknowledge to stop pulse while retaining status; optional disable and reduced-motion support, no rapid flashing. Click opens relevant Mr Green diagnostic journey. Grey for inactive/stale, blue working, green recent healthy. No extra polling beyond opted-in monitoring. Chat interface demonstration uses schematic branding and simulated readings; actual asset integration and application implementation pending.

## PC-057 — Animated triangle health state machine (owner request, 2026-12-07)
Extend PC-054/056: new verified yellow/orange/red alert gently pulses in severity colour and displays short status; click triangle opens evidence, details and next action. Acknowledgement stops pulse but preserves severity. Rotate triangle smoothly during actual investigation, authorised repair and verification, with blue working ring and explicit stage text; retain unresolved warning details during work. On completion stop rotation and transition to evidence-based severity colour, green only after successful verification; failed, cancelled or timed-out tasks retain unresolved status or unknown, never false success. Grey inactive/stale. Proposed single settling rotation on verified recovery, original triangle branding preserved. Reduced-motion and disable controls, no rapid flashes, no extra monitoring or animation when closed. Chat interactive simulation only; original asset integration, real sensor/task state wiring and testing pending.

## PC-058 — Mobile-first educational carousel (owner request, 2026-12-07)
Introduce responsive onboarding carousel explaining Find, Learn, Fix, health indicator colours/pulse/spin, and Continue on PC. Automatic rotation with manual swipe/arrows, pause, reduced motion, accessible labels and clickable destinations. Reuse approved artwork and shared content, no duplicate assets. Mobile first; desktop responsive. Do not assert unmeasured mobile audience percentages.

## PC-059 — Cross-device continuation / reusable Development DNA (owner request, 2026-12-07)
Discover on mobile, continue on computer without searching for the product again. Provide prominent Continue on PC action, canonical verified public URL, copy/share via native share where supported, email/messaging and browser send-to-device where available. Later add desktop-displayed QR scanned by phone and short-lived one-time pairing code, with a known official desktop landing URL; QR displayed on phone alone is not a reliable desktop transfer. Resume selected learning/troubleshooting context only with explicit consent, minimal data, secure expiry, rate limits and no passwords, private diagnostics or automatic computer permissions transferred. Optional PWA installation where supported; no claim of native app transfer or screen mirroring. Test signed-out mobile/desktop, correct destination, expiry/replay, cancellation, accessibility and fallback. Preserve this as reusable cross-project Development DNA for future software, not PC Doctor only. Work implements, Dot verifies. Status: design requirements recorded, implementation pending.

## PC-060 — Legacy-device inclusion and progressive enhancement (owner request, 2026-12-07)
Reusable Development DNA: prioritise older/low-resource laptops and phones alongside modern devices, independent of make/model. Mobile-first responsive semantic HTML, lightweight CSS, progressive enhancement, minimal JS/dependencies, compressed assets, lazy loading, no mandatory animation/video/WebGL/PWA or camera. Provide Lite/Standard/Enhanced modes, user override, reduced motion and static status labels; core Find–Learn–Fix, search, checklist and guidance available in Lite, with basic navigation/text fallback when advanced browser features unavailable. Cross-device handoff PC-059 must include plain canonical URL, copy/share and manual entry fallback without QR, camera, account or modern browser APIs; secure pairing only where supported. Detect capabilities rather than infer age or brand; verify OS/version before commands, distinguish unsupported OS/browser and unavailable sensors, recommend supported security updates without bypassing TLS or weakening protection. Define and test actual compatibility matrix including low RAM, slow network, older phones, Dell pilot and modern devices; record measured load/resource use and failures, do not promise universal compatibility. No forced hardware purchase. Work implements, Dot independently verifies. Status: owner direction recorded; modes and compatibility tests pending.

## PC-061 — Equal device inclusion and contextual severity (owner clarification, 2026-12-07)
Supersedes any interpretation of PC-060 that older devices receive priority over newer devices. Consider old and new phones/computers equally; age, brand, price and performance must not determine access or priority. Design interoperable mobile website, desktop website, browser extension and optional desktop companion with capability-based fallbacks, canonical link and consent-based session continuation; no compulsory installation. Assess technical severity separately from user urgency and impact (safety, data loss, coursework deadlines, usability, repair/replacement cost and user circumstances). Do not infer severity from age or price, or downgrade safety warnings; distinguish verified technical severity from user-reported impact. Preserve lightweight compatibility requirements. Reusable Development DNA across future software. Status: clarification recorded; implementation and interoperability testing pending.

## PC-062 — Predictive Smart Search / shared IT Lab and Mr. PC Doctor requirement (2026-12-08)
Owner authorises autocomplete for both public apps. Reusable search engine with separate project-specific content indexes, prefix and token matching (SCR -> Scrum), related terms (framework -> Scrum/Agile), curated aliases and typo tolerance (MET -> MRT), ranked suggestions, keyboard/touch accessibility, clear no-results state and helper fallback. Selecting result opens actual relevant topic, not merely text. Lightweight local index, no mandatory external AI calls or private search logging; reduced-resource and older browser fallback. Integrate with existing Smart Search rather than duplicate it; preserve private dashboard. Test mobile/desktop, partial words, typos, relevance, actual routes and performance. Chat sample demonstration only; production integration/deployment pending.

## PC-063 — Mr Green resource retrieval and proactive guidance (2026-12-08)
Both public apps: extend existing helper beyond search into conversational resource retrieval, learning and guided support. Index actual approved PDFs and other resources with title, topic, module/OS, version, access permissions, verified URL and related resources. Understand natural language, partial terms, aliases and voice input; return exact relevant PDF with working open/download actions, concise explanation and optional related reading, practice questions or guided next steps. IT Lab examples: methodology PDFs, exam practice questions, Scrum and Agile comparisons; distinguish practice from official exams. PC Doctor: OS-specific guides, PC Pilot Checklist and Find–Learn–Fix guidance. Ask clarification only when necessary; never invent a PDF/link or claim availability without verification. If absent, disclose and offer clearly labelled newly created resource where supported. Reuse approved PDFs/assets, preserve selectable text and branding, separate app indexes and private/admin resources, enforce access controls. Test actual links, mobile viewing/download, relevance, permissions and missing-file fallback. Proactive suggestions optional and contextual, not intrusive. Shared reusable Development DNA. Status: recorded, illustrative chat examples only; production integration pending.

## PC-064 — Find out more on the web from Mr Green (owner request, 2026-12-08)

After a user asks Mr Green about a problem or learning topic, offer a relevant manufacturer/support link where verified and an optional web search for further explanations, diagrams or supporting material. Give a clear search-provider choice and editable search text. Never send the query automatically or include saved device/checklist details. External results are provider results. Keep local resource matches and the missing-result message available, and offer web search even when local resources have no match.

Acceptance: check an existing guide, an unfamiliar topic with no local result, and a no-fault query. Verify that Google and Bing links contain the reviewed text, open only when tapped and use the correct provider. The no-fault path may suggest routine maintenance rather than imply a fault. Verify on the public site and record physical iPhone confirmation separately.

## Windows maintenance BAT launcher — backup before updates (2026-12-10)

Before installing any app, driver or system update, show the proposed change, secure the appropriate recovery files, verify a usable rollback route and obtain explicit approval. Skip changes whose recovery route is unverified. Test each change before starting another, stop on failure and never force a restart. See the [backup and rollback rules](skeleton/windows-update-backup-and-rollback.md).

Status: recorded as a requirement. Launcher implementation and Windows verification are pending.

## Windows reinstall and full-system rollback (2026-12-10)

Support a clean Windows installation from official bootable USB media and a separate, boot-tested recovery USB for restoring a dated, verified full-system image from external storage. Keep the last known-good image and rollback assets after installation so failures that appear later can still be recovered. Preserve files created after the image before restoring. Require owner approval and target-disk verification for destructive actions. See the [Windows backup and rollback rules](skeleton/windows-update-backup-and-rollback.md).

Status: requirements recorded. Launcher workflow and physical-device verification pending.

## PC Pilot maintenance checklist and command library (2026-12-10)

Build the Windows maintenance workflow around Find → Learn → Fix. Include defensive malware checks, exact duplicate file and photo reporting, future duplicate-folder and similar-photo review, disk and Windows integrity checks, app and driver inventory and updates, and Windows installation and full-system recovery. Start by protecting user data. Run targeted checks before repairs. Verify the rollback route, obtain approval and test after each change, including during normal use for delayed failures. No automatic deletion, unattended disk erasure or forced restart. Public demonstrations remain simulated.

See the [PC Pilot checklist](skeleton/windows-maintenance/pc-pilot-checklist.md), [PowerShell commands](skeleton/windows-maintenance/powershell-commands.md), [Command Prompt and BAT reference](skeleton/windows-maintenance/windows-command-prompt.md) and [rollback rules](skeleton/windows-update-backup-and-rollback.md).

Status: documentation recorded. App integration, launcher implementation and Windows testing pending.

## PC Pilot resource and cleanup review (2026-12-10)

Add a read-only view of per-app RAM, CPU and disk activity, plus storage used by installed apps, caches and offline AI models. Distinguish live readings from disk footprint, note update activity, and label last use as unknown where evidence is unavailable. Suggest a suitable installed local AI model based on available RAM and user needs. Let users review Keep or Remove options with estimated savings, dependencies and explicit approval before changes. See the [PC Pilot Checklist](skeleton/windows-maintenance/pc-pilot-checklist.md). Status: future requirement. Implementation and Windows testing pending.

## 11 December 2026 — Delivery checklist and Development DNA

### Completed and recorded

- [x] Public trial v0.4.13 deployed as Sites v17, source `b3810221f4311fea9c202e03473103de62ac6495`. Dot confirmed signed-out cloud Chrome access, the manual PC Pilot Checklist and a working Windows storage PDF result. The approved Apple touch icon is served.
- [x] Live features include Tips & Tricks and Magazine, predictive local Smart Search, Mr Green and public PDF retrieval, the Learning Mind Map, optional skill selection, manual PC Pilot Checklist, Lite/Standard/Enhanced modes, the Update control, repair video, simulated Find–Learn–Fix and Continue on PC public-link controls. Device-level acceptance remains open below.
- [x] Checked the publish queue. Sites v17 is the latest saved public build. Design preview v5 (`5a862377`) is separate. The accessible Enache101 source mirror reaches v0.3.0 (`43df339a`); e505 access returned 404, so unseen work there is unverified.

### Next work in order

- [ ] **Work · iPhone Home Screen update.** Inspect install metadata and the missing manifest. Verify name, icon and version in Safari and the existing Home Screen app. Save a checklist item, update in place, reopen and compare progress. Preserve the existing installation and saved data. Dot records the real iPhone result.
- [ ] **Work · Offline use (PC-019).** After an online visit, reopen in airplane mode and exercise the checklist, core lessons, local search and basic Mr Green guidance. Verify a clear fallback for online-only features and unavailable downloads. Idea Man specifies which lessons and PDFs are available offline by default.
- [ ] **Work · Phone-to-PC sharing (PC-059/060).** Send a public guide via native iPhone sharing and open it on a receiving PC. Verify clipboard contents and manual URL fallback, including when sharing is unavailable or cancelled. Share only the selected public link. Dot records both devices and the destination.
- [ ] **Dot · Compatibility.** After the iPhone checks, cover Android, older and newer PCs, portrait and landscape, PDF open/download and denied permissions. Record actual devices and label browser emulation separately.
- [ ] **Idea Man · Later decisions.** Set the offline content list and decide whether QR/code pairing or progress transfer is needed. Track the permanent domain separately and use the current public address for the in-place update test.
- [ ] **Work · Separate Windows maintenance track.** Start with read-only inventory and the documented launcher checklist. Verify backup and rollback before any approved write or repair. Public trial repairs stay off, and Smart Scheduler and real OS repair remain outside the verified trial.

### How to record future work

- Work claims implementation before editing shared areas. Idea Man owns design and acceptance criteria. Dot records independent checks. Check for overlap on the manifest, Update control, offline storage and Continue on PC before starting.
- For each change record the requirement ID, owner, status and date, design decision, affected files, branch and commit, build and deployment, test result and device, blocker, next step and rollback. Mark an item complete when the recorded evidence meets its acceptance criteria. Keep the existing requirements and release history as the Development DNA record.

### Mr Green visual approval — 11 December 2026

- [x] Florin confirmed that the Mr. PC Doctor Green Helper looks as intended. Use the current appearance as the approved visual reference for future work. Functional acceptance remains tracked in the delivery checklist.

### Owner brief to Work Development and Mr Idea Man — 11 December 2026

Florin approved Mr Green’s current look as the visual reference for Mr. PC Doctor.

| Owner | Order and acceptance checks | Evidence and next step |
| --- | --- | --- |
| Work Development | On the existing iPhone Home Screen install, save checklist progress, update and reopen, then verify progress survives. Reopen offline and verify checklist access and search. Share a public guide from iPhone and confirm it opens on a real PC. | Record build or commit, iPhone and PC test results, blockers and next step. Start with the update and progress check. Physical-device evidence for this brief is pending. |
| Mr Idea Man | Define offline lessons and PDFs and the message users see when a resource requires internet. Keep QR pairing and progress transfer as future design decisions. Flag overlap with Work Development before editing. | Record the proposed offline resource list and states, any blocker or overlap, and the next decision. |

Keep automated repairs off in the public trial. Keep IT Lab and the private dashboard untouched. Record completed work and future tasks in both the master checklist and shared handover, including owner, build or commit, test result, blocker and next step.

### PowerShell & CMD menu — v0.4.15

- Owner: Work Development. Published source `b683c4c170e2bbe09a5edf79e757f3be52b80261`.
- Users choose and copy one read-only Windows check at a time. Menu and Smart Search link to the guide. The public app displays command text for users to run themselves.
- JavaScript syntax, selection and clipboard logic tested locally. Next: verify on iPhone and paste representative checks into the appropriate Windows shell. Automated repairs remain off.

### Ordered Windows command walkthrough — v0.4.16

Start with Windows version, free SSD space and RAM, then review Defender, GPT4All if relevant, app updates and driver packages. Display one read-only command at a time and let the user read the result before moving to the adjacent step. Keep repairs separate. Work Development published source `1e9efe09c133f59d6308ef9bc7eb6aa4e2e8bd1e`; local navigation checks passed. Physical iPhone and Windows verification are pending.

### Find → Learn → Fix command guide — v0.4.17

Work Development published source `b7c316fc22db6d4b79517adf6da725b341b0f7e0`. Find includes Task Manager checks for live CPU, disk and startup alongside storage, RAM, protection and inventory. Learn explains how to compare evidence. Fix suggests the smallest action and offers a clearly labelled manual Defender quick scan for suspected malware. The public site does not run commands or automate repairs. Local step-order and final scan command checks passed. Next: hands-on Windows checks and iPhone clipboard verification. Extend symptom coverage in future using the same order.

### Device history and before-and-after comparison — 11 December 2026

- **Find:** Before each approved change, record the symptom, test conditions, relevant readings and current app or driver version in a dated Before folder.
- **Learn:** Verify the recovery route before a change. Save the previous trusted installer or driver package and any needed settings or data backup. Record the exact version and recovery instructions. For Windows changes, link to the verified full-system image and recovery media. Skip a change if its recovery route cannot be verified.
- **Fix:** Change one item at a time and repeat the same check under comparable conditions. Save the results in After and record what improved, what did not, and any later recurrence. Keep the last known-good recovery files. Require explicit approval before removing anything or restoring a backup.
- **Device DNA folder:** Keep Before, After and Recovery records on the user's device or approved backup drive. Keep personal logs, screenshots, installers, recovery keys and backup images out of GitHub and the public trial. Record only requirements and redacted test evidence in GitHub.

Owner: Work Development. Status: future requirement. Folder creation, comparison and recovery workflow are not implemented in the public trial. Keep automated repairs off.

### Mr Green plain-English conversations — 11 December 2026

Users should be able to speak naturally or type, describe a symptom in their own words and continue with follow-ups. Offer optional spoken replies and editable transcripts. Provide a typing fallback when the microphone is unavailable or declined. Keep approved Mr Green appearance.

- Find: Acknowledge the symptom in simple terms. Ask one short question at a time when needed. Retain the relevant context within the conversation.
- Learn: Explain what each check can tell the user and what remains uncertain. Explain technical terms only when needed.
- Fix: Give one safe action at a time, wait for the result and adapt. Explain where to click, what to expect and when to stop. For changes, follow existing backup, approval and rollback rules. Keep automated repairs off in the public trial.

Acceptance: Test a spoken and typed “My laptop gets slow when I open Chrome”, follow with “It started yesterday”, and check that the answer uses the earlier context without jumping to an unrelated issue. Test microphone denial, transcript correction, optional spoken playback, one-step guidance and clear offline fallback. Do not represent dictation or search results as a full conversation.

Owner: Work Development. Status: future requirement. Build and device verification pending.

### Verification and isolated Windows testing — 11 December 2026

Work Development verified that the live endpoint reports v0.4.17 and serves the PC Pilot Checklist, Mr Green and the ordered command guide, including the manual Defender scan. Earlier local command navigation checks passed. This is an availability check; independent functional, installed-iPhone and physical PC tests remain pending. No newer build was confirmed waiting to publish.

Work Development next: test existing iPhone Home Screen update and saved progress first, then offline reopening, checklist and search, and finally open a shared public guide on a real PC. An actual upgrade test needs an older installed version and a newer available build. Keep public automated repairs off.

Mr Idea Man: use the approved Mr Green design. Specify offline lessons/PDFs and unavailable-resource states. QR pairing, progress transfer and offline resource selection remain design decisions. Coordinate the resource list with Work Development before editing the offline scope.

Mr Data: independently test the public build and record device, version, pass/fail, blocker and next action. Work Development owns setting up a disposable Windows test VM with a checkpoint and a sanitised profile approximating the owner's laptop. Follow the [VM verification protocol](skeleton/windows-maintenance/vm-verification.md) before testing any change on a real device. A connected Windows host with virtualisation support and an installed iPhone are needed. VM provisioning and independent verification are pending. Keep IT Lab and the private dashboard untouched.

### Independent public guide check — 11 December 2026

- **Dot, cloud desktop Chrome:** public v0.4.17, Work source `b7c316fc22db6d4b79517adf6da725b341b0f7e0`. All 11 steps opened in order, including the slowdown checks and Find → Learn → Fix transitions. The last step identifies the Defender quick scan as optional and manually run, and warns that Defender may act on detections. No commands, scans, installs or repairs ran.
- **Open / Work:** Copy on step 1 said “Command copied” but the cloud clipboard read back empty. This does not prove a user-facing failure. Test actual paste in iPhone Safari/Home Screen and Windows before sign-off; if it fails, show selectable command text and clear manual-copy guidance without claiming success. Use a text field for paste verification, not a terminal. Preserve existing progress and approved Mr Green appearance.
- **Dell lab paused at owner request:** Hyper-V Manager connected locally; no VM created or boot-tested. Host snapshot showed 301.4 GB disk free and 3.0 GB RAM available. Continue the app’s install/offline/share work independently of VM setup, with Work owning implementation, Idea Man defining the offline resource list and Dot verifying. No production code, IT Lab or private dashboard changes.

### Physical Windows follow-up — 11 December 2026

- **Pass, Dell / Edge:** Step 1 **Copy command** pasted `winver` into a browser text field, confirmed by the owner's screenshot. The command was not run. This closes the Step 1 Windows clipboard check only; iPhone Safari/Home Screen paste remains open.
- **Windows VM deferred:** Hyper-V is available, but the host had only 4.3 GB RAM available at the latest check. No VM was created or started. Browser testing can continue separately. No app code, production settings or private dashboard changed.

### Physical iPhone follow-up: offline search and PDF — 11 December 2026

- v0.4.17, iPhone in Airplane Mode with no Wi-Fi indicator: Smart Search returned **Windows storage guide (PDF)** for `Window storage PDF`. Offline search passed for this query in the open app; fresh launch remains unverified.
- Opening the result offline did not display the PDF. Screenshots show an iOS insecure-connection warning and a Safari no-internet error. This does not establish an online HTTPS fault or the cause of the offline failure. Do not bypass the warning.
- Work Development: verify the exact PDF target uses HTTPS online. If this guide is intended for offline use, make it available in the installed app; otherwise label it **Internet required** and give a clear offline message without opening a failing browser view. Retest on physical iPhone; no storage reset or reinstall. No code, hosting, IT Lab or private dashboard changes by Dot.

### Owner request: in-app offline recovery — 11 December 2026

- **Work Development owns implementation; Dot retests.** Keep users in Mr. PC Doctor when a resource needs a connection or fails to load. Open saved resources normally. Otherwise show a friendly in-app panel before handing off to Safari where the app can detect the failure. The app cannot customise Safari's own error or security screens. Do not bypass security warnings or change the user's phone settings.
- **Default copy:** “You’re offline. This PDF needs internet. Check Wi-Fi or mobile data. If Airplane Mode is on, turn it off when you’re ready.” Offer **Try again** and **Back to results**, retaining the query and progress. When connected but a resource still fails, say “We couldn’t open this guide” instead of guessing the cause. Keep the Update state separate from connectivity.
- **Motion and readability:** Use the existing Find–Learn–Fix triangle with a slow, gentle spin while checking, then settle when the check finishes. Give tips as full, readable lines; if cycled, allow time to read and a way to pause. Keep essential advice visible and use a static triangle when Reduce Motion is enabled. No flashing or word-by-word required reading.
- **Acceptance on physical iPhone:** Repeat the v0.4.17 Airplane Mode search and tap the same storage PDF. Verify no Safari error for a known unavailable resource, readable advice, working Back and Retry, successful HTTPS access when reconnected, and static reduced-motion behaviour. Also test a failed resource while online. No app change or release claimed here.

### Owner-reported iPhone PDF navigation gap — 11 December 2026

Florin reports that the PDF opens online on his iPhone but the view offers no obvious way back to the app. Work Development: add a persistent, clearly labelled **Back to results** or **Close PDF** control in an app-owned reader or guide view. Restore the previous search text, results and position without resetting checklist state. Ensure page navigation is available for multi-page guides if the reader does not provide it. Keep **Open in Safari** or **Download PDF** optional rather than relying on browser chrome as the only route back. Test the Windows storage guide from Smart Search on physical iPhone Home Screen and Safari, including opening a second result after returning. Coordinate with the offline recovery work; Dot to verify. Owner report, not independently reproduced; no release claimed.

### Computer Basics for beginners

Original first lesson copy is drafted in [Computer Basics — first steps](lessons/computer-basics-first-steps.md). It uses Find → Learn → Fix for saving and reopening homework, checking an unexpected link and asking a trusted adult. Work Development owns Learning integration after offline PDF and Back to results. Mr Idea Man owns original visual design. Artwork, mobile integration and device testing are pending. No production change.

### Learning paths for all ages and experience levels

Use existing self-selected levels as changeable starting preferences, with optional skill checks and progression by topic. Apply the [adaptive learning rules](skeleton/adaptive-learning-path.md) to Computer Basics and future lessons. Status: design requirement. Build and testing follow the offline PDF and Back to results work.

### Owner request: Windows won’t start — Recovery USB guide (11 December 2026)

Planned phone-first Learning guide; Work Development owns implementation, Mr Idea Man visual flow, Dot verifies. Queue behind current iPhone PDF fixes. No repair automation or bundled Windows images.

- **Find:** Distinguish a Windows blue-screen stop code from BIOS/UEFI and from a device that will not power on. Start with built-in Windows Recovery Environment if available; USB is a fallback, not a universal fix.
- **Learn:** Explain recovery drive vs. bootable installation media. An iPhone can store or transfer a file, but copying an ISO to a normal USB does not make it bootable. Do not promise iPhone-only creation. Use the official Microsoft or device-maker process, confirm Windows version/architecture and hardware, and recommend preparing a clearly labelled blank USB on a working Windows PC in advance. Warn that creating media can erase the selected USB. Link to [Microsoft media instructions](https://support.microsoft.com/en-gb/windows/deployment/install-upgrade/create-installation-media-for-windows) and [Microsoft recovery options](https://support.microsoft.com/en-gb/windows/experience/backup-recovery/recovery-options-in-windows).
- **Fix:** Guide users towards repair tools before reset/reinstall; show the backup and private BitLocker recovery-key checkpoint before any destructive choice. Never collect recovery keys. Avoid BIOS or security-setting changes as a default and never offer automatic repair in the public trial. Make the guide available to save in advance on a phone and test the recovery decision flow on a disposable Windows VM with a checkpoint first; physical USB boot and OEM menus require separate verification. Do not test changes on the owner’s real Dell.
