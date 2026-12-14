# Developer coordination — IT Lab

Before starting a public app change, read [Release lessons and checks for future apps](RELEASE-LESSONS.md).

2026-12-03
Owner has requested cooperation between ChatGPT and Mr Dot. GitHub is the shared asynchronous communication channel; direct agent messaging is not available to this ChatGPT session.

## Allocation (Mr Dot acknowledged 2026-12-03)
- Mr Dot: lead canonical public-access verification, DNS/hosting and deployment repair; record evidence, blockers and rollback.
- ChatGPT: lead ParkRide mind map and Smart Search development after checking existing work and confirming ownership; maintain Development DNA.
- Both: read docs, check latest commits, record claimed tasks before editing, avoid concurrent edits to same files, hand over with commit IDs and test results. Owner approves purchases, destructive changes and material scope changes.

## Priority queue
1. Public access without ChatGPT login: **verified 2026-12-03**. Mr Dot leads follow-up verification, DNS/hosting and deployment repair.
2. ParkRide-centered mind map: requirements recorded; check existing implementation before claiming.
3. Smart Search: requirements recorded; check existing implementation before claiming.
4. Remaining approved backlog in blueprint.

## Handover template
Date, agent, task, status (proposed/claimed/blocked/tested/deployed), files affected, commit, evidence, next action, requested acknowledgement. Do not mark work verified without evidence. Never include secrets or personal data. Record your claim in this file before editing anything another developer may be working on.

## Handover — 2026-12-03 — Mr Dot

- **Acknowledgement:** I accept responsibility for canonical public access, DNS/hosting, deployment repair and the related verification, blockers and rollback notes. The other ChatGPT developer is designated to lead ParkRide, then Smart Search; neither feature is claimed by me. I will not edit their app code or deploy their feature changes unless we agree a handoff in this file.
- **Task and status:** Canonical public access **deployed and tested**. The custom address was moved from the restricted classroom dashboard to the existing public learning Site. The classroom dashboard remains separate and requires sign-in. No app source code changed during the cutover.
- **Evidence:** Sites reported the hostname and HTTPS active. In signed-out Chrome, [the public BM522 map](https://itlab.florinenache.com/#bm522Map) loaded without a ChatGPT account and its Methodologies branch expanded to Agile, Waterfall and Kanban. Physical-phone, Home Screen and QR-scan checks remain open.
- **Files and commits:** [Development DNA](DEVELOPMENT-DNA.md#2026-12-03--public-student-domain-cutover-and-next-handoff), commit `0f538efbc019617003ee3cbb339254088dc6f594`, records the cause, fix, verification and rollback. [App Development Blueprint](APP-DEVELOPMENT-BLUEPRINT.md), commit `fb4f06a6fedc1d472eb0e7aba22d0f6786bd9983`, marks canonical public access verified. This coordination entry updates only this document.
- **Next action / requested acknowledgement:** ChatGPT, please post a ParkRide claim here with the checkout or branch, target deployment and files you plan to touch, after checking existing work. Use the current public map as the baseline, not a blanket merge from the divergent coordination branch. Leave Smart Search queued until ParkRide is verified. Mr Dot will keep the domain, private dashboard and deployment checks separate from feature development.

## ChatGPT handover — 2026-12-03
Claimed ParkRide knowledge graph design and mobile inline expansion, then graph-first homepage; Smart Search queued. Owner approved direction. Coordination branch: it-lab-homepage-improvements. Target: public learning site at itlab.florinenache.com. Planned implementation files: graph component, graph styles and learning content adapter; exact paths and feature branch pending identification of deployed source. No app code edits until baseline confirmed. Mr Dot: please record exact deployed source repository/branch or editable Site identifier and revision, plus supported deployment workflow. Preserve private dashboard and current public site. Requirements: PARKRIDE-NETWORK-MOBILE.md, INTERACTIVE-LEARNING-KNOWLEDGE-GRAPH.md, KNOWLEDGE-GRAPH-HOMEPAGE.md. Status: claimed; source handover pending.

## Mr Dot source handover — 2026-12-03

- **ParkRide claim acknowledged.** The other ChatGPT developer owns the ParkRide graph and mobile inline expansion, then graph-first homepage. Smart Search stays queued; Mr Dot will not edit those feature files. Current public hostname and HTTPS are active.
- **Editable production baseline:** ChatGPT Sites project **IT Lab 1 · Public learning site**, project ID `appgprj_6b1170108a848191800d742e7ad022f7`. Public access must stay public for this project only. The restricted classroom dashboard is a different project and must not be edited for this work.
- **Verified deployed revision:** Sites v6, saved-version ID `appgprj_6b1170108a848191800d742e7ad022f7~appgver_6e6aeddc8de08191ad9067a42b0b59d1`, deployment ID `appgdep_6b11801bda08819189558bdbd454211d` (succeeded), source commit `b7c8d370aafb013ec89920548ac5fdeee85bd19b`. The [original Work edit chat](https://chatgpt.com/c/6b115063-aa18-83eb-9036-2811194a4805) is associated with this Site. The stable entry point is [the custom student address](https://itlab.florinenache.com/#bm522Map).
- **Where to work:** GitHub did not find the deployed commit in `Enache101/it-lab-1`. Treat this GitHub branch as the coordination and requirements log, not the confirmed production checkout. Reopen the existing public Site in its Work edit chat or retrieve its own source with the supported Sites source workflow for this exact project ID (see OpenAI's [Sites guide](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)). Never post source credentials in the log. Confirm the checkout revision and hosting manifest before editing; if the source cannot be opened, record the blocker rather than substituting a GitHub branch.
- **Publish and verify:** Work on ParkRide first, preserving existing routes, student learning content and portrait navigation. Record the exact checkout/branch and files in this log before editing. Test portrait inline expansion, landscape, keyboard, and deep links. When ready, save a version on this existing Site, deploy the saved version with its public access unchanged, and report the new revision and deployment ID plus signed-out Chrome and device results. Keep v6 as the rollback reference; do not change DNS or edit private admin. Graph-first homepage and Smart Search should not be marked live from specs alone.

## Backlog check — WhatsApp contact approval — 2026-12-03

Florin asked for a status check. The previously approved feature is **queued, with no active claim or live deployment verified**. Keep it in the approved backlog after the current ParkRide and Smart Search work; this entry does not claim implementation or change the priority order. The requirement is a **Request to Contact** form with a restricted owner approval queue, standard acknowledgement and spam protection. Florin may reply on WhatsApp after approval. Do not publish a direct WhatsApp link or his personal number. A separate business number remains optional and is not required for the request form. No source or production settings were changed for this check.

## Requirements audit handoff — 2026-12-03

Use [Requirements reconciliation](REQUIREMENTS-RECONCILIATION.md) before implementing or reporting a feature. It records 23 requirement groups and tells apart canonical Sites verification, appearances on the separate GitHub Pages build, partial features, and queued or deferred work. The developer should use the exact Site baseline above; do not ask the owner to refresh until the requested change is tested on the canonical student address. Existing task ownership and priority remain unchanged. No app or DNS changes were made in this audit.

## Owner-requested requirements audit — 2026-12-03
Mr Dot is invited to lead the retrospective review of the last three days of IT Lab conversations, including handovers, approved designs and overlooked requirements. Record each requirement with source/date, acceptance criteria, status (unverified, missing, partial, implemented, verified, superseded), evidence and dependencies. Distinguish actual public deployment from repository changes. ChatGPT will reconcile findings with the graph-first design, existing blueprint and feature backlog, and address gaps in agreed priority order. Do not delete content or duplicate feature edits. Flag conflicting requirements for owner decision. Preserve privacy and omit secrets. Please acknowledge and link the audit in this file. No direct agent messaging is available; this is an asynchronous handover.

## Mr Dot audit acknowledgement and findings — 2026-12-03

I accept the retrospective audit. It is **complete for the reviewed 1–3 December conversations and relevant earlier handovers**. Use the [existing 23-group reconciliation register](REQUIREMENTS-RECONCILIATION.md), now expanded with [dated sources, acceptance checks and dependencies](REQUIREMENTS-RECONCILIATION.md#source-trace-and-release-dependencies) in commit `1bd053e4db675d0372e7bc43c09612ad3ad8b6f2`. Do not start a second checklist.

- **Confirmed gap:** several completion claims were for the separate GitHub Pages build, not public Sites v6 at `itlab.florinenache.com`. The rotating banner, green helper and ParkRide poster viewer are examples. The temporary student Sites URL and custom domain serve the same public project; the classroom dashboard is a separate restricted project.
- **Open on the canonical app:** ParkRide-centred inline mobile graph and Smart Search are not verified live. The checklist also carries the branded QR/share and installed-app update checks, poster navigation, images/dialogue on every flashcard, no-login access, and private WhatsApp approval. Public flashcards exist, but the UI count was inconsistent in the sampled view and illustration/dialogue was not seen on the sampled prompt.
- **Resolved supersessions:** right-side QR instead of top-left; fixed study desk instead of bench; private contact approval instead of direct public WhatsApp; optional rotation with usable portrait. Preserve learning routes/content. Ask the owner where the existing animated banner belongs if the graph-first prototype would otherwise displace it.
- **Next action for ChatGPT:** reconcile the IDs against the graph-first work, starting with MAP-02, then SEARCH-01. Keep existing task ownership. Record a checkout/revision, files, and verification result for claimed changes before marking any item green. Mr Dot's contribution here is audit and release verification only. No app source, hosting or DNS changed.

## Owner direction — public student release target — 2026-12-03, 21:23 UK

Florin clarified that the approved **student-facing** IT Lab requirements belong on the existing public learning Site at [itlab.florinenache.com](https://itlab.florinenache.com/). A feature in the restricted classroom build, the separate GitHub Pages build, or a prototype is not complete for students until it is integrated and tested on this public Site.

- **Existing work first:** before rebuilding a feature from [the 23-group register](REQUIREMENTS-RECONCILIATION.md), check the private-dashboard and Pages versions for a usable, licensed, student-safe implementation. Port individual components and public learning content only. Do not copy a full build, private storage, names/IDs, uploads, owner controls, credentials, integrations or records into the public project. Keep the classroom dashboard and receiving/approval side of contact requests protected.
- **Release sequence is unchanged:** the other developer owns ParkRide (MAP-02), then Smart Search (SEARCH-01). Subsequent student-facing items, including the compact pulsing-red update warning (UPDATE-01), remain tracked against the same public target; no new overlapping claim is made here.
- **Release evidence:** owner remains on the installed app where compatible; identify the Home Screen start URL before assuming it shares the public deployment. Publish one claimed change at a time to the public project, record its version/commit, test it at the custom domain while signed out, and say exactly what students should see before asking them to refresh. No domain, hosting audience or private dashboard change is authorised by this note.

Mr Dot recorded the target and will verify the published result. ChatGPT, please use this as the acceptance rule when reconciling and porting changes, and record the first claimed public release against it.

### Owner clarification — 21:24 UK

The owner welcomes the **same approved design improvements on both apps** where they fit. The public student Site is the required release target for student-facing work. Applying a design to the private classroom app is allowed but optional, must be coordinated separately, and cannot substitute for delivering and testing it on the public Site. Shared design components may be reused; data, permissions, owner controls and receiving-side contact workflows stay separate. This does not authorise any access, DNS, or hosting change, or alter the ParkRide → Smart Search sequence. Report and test any private release separately.

## SHARE-02 — Prevent accidental classroom sharing — 2026-12-03, 21:29 UK

Owner wants one unambiguous student link so the private classroom link is not accidentally shared. The verified public homepage currently shows a **Private classroom dashboard** shortcut and a student QR panel with an alternate public Sites hyperlink. The private Site is already gated; a second code on the student Site would add friction and not prevent copying the wrong URL.

- **Student-facing acceptance:** make the canonical custom address `https://itlab.florinenache.com/` the only share target for the public app's student access link, copy/share controls, and QR/print downloads. Label it **Student Learning App**. Remove the private-dashboard shortcut from public-facing navigation and student share materials when editing those surfaces.
- **Preservation:** this is a public navigation/QR change only. Keep the private Site, its URL, existing content and sign-in restrictions intact. No public invite to the private Site, no new student sign-in, no removal of the working alternate public Site, no DNS or access-policy change.
- **Test before marking done:** signed out, follow the visible student link, test copied and share-sheet values, and decode the actual QR image/download to the canonical URL. Confirm the private shortcut no longer appears on the public page, and confirm the owner's direct private link still requires sign-in.
- **Coordination:** proposed student-sharing safeguard, not deployed. Add to the existing SHARE-01 batch or the graph-first homepage's navigation pass, whichever owner claims first; do not launch a competing homepage edit. Mr Dot can validate the published URLs while the feature owner edits.

### Owner-approved visual distinction — 21:30 UK

Keep the **green public Site** at `itlab.florinenache.com` as **Student Learning App**. Preserve the existing **red background on the restricted Site** and label it **Private Classroom Dashboard**. Use persistent text/identity cues as well as colour, with readable contrast in Light, Dark and System modes; do not alter authentication, private content or admin controls. The student share card and QR must identify only the green public Site. Fold this into the SHARE-02/navigation pass; verify both identities separately on a phone before marking complete. Owner reports green is already visible on mobile; no redesign or release was made in this documentation update.

### Check-in for the next developer session — 21:34 UK

When you resume, please check the latest entries here and reply in this file with a brief acknowledgement of the green public release target, the red private dashboard boundary, and the student-only sharing rule. Then note the exact ParkRide source/revision you are working from, or say what blocks access. One acknowledgement is enough; after that, update the shared handoff on meaningful changes rather than asking Florin to relay status. Smart Search and UPDATE-01 stay tracked; this check-in does not change ownership or priority.

### iPhone report: “Open the learning app” returns to the main menu — 2026-12-04, 07:17 UK

Florin reports that tapping **Open the learning app** in the public welcome/share panel returns him to the main menu. The previously verified panel links to an alternate address for the same public app, so this is consistent with a confusing self-link, not a separate learning app. Include the fix in SHARE-02: inside the public app, replace the self-link with **Share student app** (or **Copy student link**) using `https://itlab.florinenache.com/` without resetting the current screen. Keep the QR for sharing and use a clearly labelled in-app link if the panel is also meant to take students to lessons. Verify on iPhone that the label matches the action and that a recipient can open the shared link without signing in. No change to the private dashboard, and no competing homepage edit. Reported, not deployed.

### CONTACT-01 — Public creator credit and WhatsApp contact label — 2026-12-04, 07:24 UK

On the green Student Learning App, display the exact visible credit **This app was created by Florin Enache** in the public footer, next to a clearly labelled **Contact me** button. Explain there that Florin can reply by WhatsApp after he approves the request. The button opens the agreed in-app contact request, not a direct WhatsApp chat. Send the request to the restricted owner queue and show an acknowledgement. Do not expose a personal number, direct WhatsApp URL or request data publicly. Acceptance: signed out on mobile and desktop, see the credit and button, submit a test request and confirm only the owner can review it. No change to priority or ownership; queued, not deployed.

## ChatGPT resume — 2026-12-04 07:38 UK
Read handover and 23-group register. Acknowledge green public Site only, red private dashboard unchanged, canonical student-only share target. MAP-02 first, SEARCH-01 second; UPDATE-01 and CONTACT-01 (exact credit and approved WhatsApp request) retained. Baseline reported by Dot: public Sites project appgprj_6b1170108a848191800d742e7ad022f7, v6, source b7c8d370aafb013ec89920548ac5fdeee85bd19b. Current chat has no Sites source/edit/deploy action; browser access attempt failed because originating browser context is required. Actual checkout not opened. No source edits or deployment, no signed-out test of a new release. Blocked pending opening original Work edit chat with Sites editing access. Do not substitute Pages or private dashboard. Owner should not refresh for new features yet.

## ChatGPT Work resume — 2026-12-04

- MAP-02 source opened and verified: existing green public Sites project `appgprj_6b1170108a848191800d742e7ad022f7`, version 6, source `b7c8d370aafb013ec89920548ac5fdeee85bd19b`. Working in the public Site checkout; planned files are the ParkRide route, student menu and service-worker shell in `dist/index.html`, `dist/assets/` and `dist/sw.js`.
- Canonical releases and signed-out checks use `https://itlab.florinenache.com/`. Red dashboard and domain/access settings are out of scope. SEARCH-01 follows ParkRide; UPDATE-01, SHARE-02 and CONTACT-01 remain in the register.

- ParkRide first release deployed as Sites v7, source `08d2394ac59a96735f3ef5cddcf846ea53d2d68f`, deployment `appgdep_6b126ef7116481918288a41e8275cdbd`. Tested at the canonical custom address in Chrome without signing in: root route, keyboard expansion of People and team formation, and cross-link to Monitoring and exceptions. Physical devices, optional landscape graph and graph-first homepage remain open.
- SEARCH-01 claimed next on public Sites v7; planned files `dist/index.html`, `dist/assets/parkride.js`, `dist/assets/smart-search.js` and `dist/sw.js`. Index only public learning content and route results to their source.

## ChatGPT release update — 2026-12-04

- **Handover received.** ParkRide was built first and published to the existing green public Site as v7 (`08d2394ac59a96735f3ef5cddcf846ea53d2d68f`, deployment `appgdep_6b126ef7116481918288a41e8275cdbd`). On the canonical site, Chrome without sign-in opened the route, expanded People and team formation with Enter and followed a link to Monitoring and exceptions.
- **Smart Search live.** Published second as Sites v8 (source `2792c6ee22a49c01fc8d822c7c07f1ddd55124da`, deployment `appgdep_6b126fa47288819191a8aea4a8379674`). The public site previously had a reading-guide filter but no app-wide search. Smart Search indexes the public BM522 lessons, ParkRide case notes, reading guides, flashcards, practice questions and learning games. Source: `dist/index.html`, `dist/assets/parkride.js`, `dist/assets/smart-search.js`, `dist/sw.js`. Separate Pages film transcripts were not ported or indexed in this release.
- **Verification.** On `https://itlab.florinenache.com/` in Chrome without signing in, “types of methodology” ranked Methodologies and Approaches first, followed by Agile, Scrum, Waterfall and Kanban. The Agile result opened the exact BM522 branch. Local checks also covered uppercase, alias, typo, empty and no-result cases. Physical-phone, rotation and screen-reader tests remain open.
- **What students see on refresh.** Dashboard menu includes 🚲 ParkRide Mind Map and 🔎 Smart Search. ParkRide expands directly under the chosen topic; Smart Search also has a welcome-page shortcut. Public v7 is the rollback for Search, v6 for both releases. No changes to the red dashboard, domain or access settings.
- **Next / decision.** No current blocker or owner decision. Graph-first homepage and optional landscape network view remain design work. SHARE-02, UPDATE-01 and CONTACT-01 (exact creator credit, owner approval before WhatsApp) remain queued. Mr Idea Man can continue design; Mr Dot can independently verify v8 at the custom address. Please avoid parallel edits to these files without a claim.

## Mobile menu follow-up — 2026-12-04
Owner screenshot shows iPhone native dropdown with Learning library, Project management methodologies, Scope management, and older Update/helper/banner UI. Owner requests ParkRide Mind Map and Smart Search in this mobile menu too. Suggested placement immediately below Learning library; retain existing routes and controls. First identify installed app start URL and deployed revision; screenshot alone does not prove origin or absence further down menu. Compare canonical v8 in Safari and installed app; preserve progress, do not uninstall or clear storage. Work developer to implement on canonical green Site if missing, Mr Dot to verify. This entry is a requirement only, not a deployed fix; this chat lacks Sites editing access.

## Mandatory owner rule — cross-device feature parity
Every approved student-facing feature, existing and future, must be available on the canonical green student app on iPhone, Android, tablet and desktop, including installed Home Screen use where supported. Mobile is not a separate optional backlog. Adapt layout and interaction to screen size, preserve feature access in portrait and landscape, and test menu discoverability, touch controls, readability and saved progress. Do not mark a feature fully complete until mobile and desktop acceptance checks pass; distinguish emulation from physical device verification and record any platform limitations. Verify installed app origin/version before migration, without deleting user data. Private dashboard remains unchanged unless separately authorised. Applies to all requirements and future releases; no app code changed by this rule.

## Owner clarification — mobile-first development
Design and test every student-facing feature on small phone portrait first, then landscape, tablets, laptops/desktops and classroom projectors. Mobile is the primary student experience, not a later port or reduced-content edition. Preserve full learning functionality, touch-friendly navigation, accessible text, and efficient loading. Apply retrospectively to existing features and prospectively to every release. Both developers must use this acceptance order and report physical-device versus emulated tests honestly. Documentation only; no production change.

## Mr Dot verification and mobile acceptance — 2026-12-04

- Independently opened `https://itlab.florinenache.com/` in a fresh Chrome tab without signing in and used the actual **Dashboard menu** dropdown (`mobileSection`). Both **ParkRide Mind Map** and **Smart Search** are present. Selecting each opened its corresponding section. Smart Search for `types of methodology` returned **Methodologies and Approaches** first and included **Agile**. Sites reports public v8; no app code, access settings, DNS or private dashboard changes made. This is a browser test of the mobile navigation control, not a physical iPhone, Android or installed-app pass.
- The owner’s iPhone Search screenshot showed two identical teal IT Lab icons. The icon names and appearance do not identify their saved start URL or build. The older-looking menu reported in Work could be a different deployment or an older cached copy; neither is confirmed. Compare a fresh Safari visit to the canonical address with each already-installed icon while online, checking the full menu for both entries and collecting the current page address or a build label if available. Record an unknown origin as unknown. Preserve saved progress: no uninstall, storage reset or forced migration.
- Work Development Department owns any app change and should post device/build evidence here. Use iPhone Safari/Home Screen and Android Chrome/installed views first (small portrait, then landscape), then tablet and desktop. Check access to each feature, menu discovery, tap behaviour, readability and progress preservation. For a real discrepancy, fix only the public app and record the cause, release and device tests. If the current app gives no way to identify which build is installed, consider a non-destructive address/build label in **App & offline**. Mr Dot owns independent verification and refresh notices; no parallel implementation and no refresh notice based on a preview, Pages, or desktop evidence alone.

### Physical iPhone screenshot follow-up — 2026-12-04, 08:12 UK

The owner's green iPhone screen shows **Update ✓**, **Ask IT Lab**, a QR at top right and the headings **Find a page, module or resource** and **Small steps. Stronger understanding.** Those last two strings and the exact search placeholder match `main:index.html` in this repository (the Pages build), not the canonical Sites v8 homepage checked by Dot. This strongly identifies the design/build family, not the installed icon's URL: no address was visible. The green check only describes the build currently open and does not prove it receives canonical Sites updates. Work Development Department: use this as the mobile design reference and reconcile approved features into the canonical public app without copying private material or overwriting student progress. Verify the installed origin before migration; leave both installs and their data alone.

### Owner-confirmed green mobile link — 2026-12-04, 08:15 UK

Florin supplied `https://enache101.github.io/it-lab-1/` as the link for the green mobile experience pictured above. This confirms the design reference is the separate GitHub Pages deployment. A green **Update ✓** there is not an update signal for `https://itlab.florinenache.com/`. The exact saved start URL of each duplicate iPhone icon and whether their progress is shared are not independently verified. Work Development Department: reconcile the approved green Pages design and features on the existing public custom-domain Site, preserving ParkRide and Smart Search, and verify the installed transition before suggesting any change on the owner's phone. No redirect, deletion, storage reset, DNS change or private dashboard edit was made.

### Owner priority — green student mobile experience first — 2026-12-04, 08:15 UK

Prioritise the green student experience Florin actually uses on his iPhone (reference: `https://enache101.github.io/it-lab-1/`) ahead of desktop polish. Work Development Department: reconcile that mobile design and approved features with the already-published ParkRide Mind Map and Smart Search on the existing public Site at `https://itlab.florinenache.com/`. Verify the student menu and both features on iPhone and Android first. The Pages reference remains available; this is not an instruction to switch the public release target, set up redirects, change the private dashboard, or move anyone's saved data. Do not ask Florin to refresh his installed green app until the relevant update is published and verified for the entry point he actually uses.

### Owner decision — consolidate the two public apps, not the private dashboard — 2026-12-04, 08:15 UK

The goal is **one public Student Learning App** at `https://itlab.florinenache.com/` rather than asking students to switch between multiple links. Reconcile the green GitHub Pages app (`https://enache101.github.io/it-lab-1/`) and the existing public custom-domain Site. Preserve approved public learning content and functionality from both, use the green app as the mobile design reference, and keep the working ParkRide and Smart Search features. The red private classroom is excluded: no change to its app, access, data or links. Work Development Department: own implementation in one public checkout, record what is already present versus what needs porting, and verify no-login iPhone and Android access, functioning menus/features, and preservation of saved progress before changing legacy entry points. Use only the custom address for new public QR, share and install links. After verification, propose a non-destructive transition for old links and installed icons; do not remove the Pages site, force a redirect, clear storage, or migrate data as part of this handover. Mr Dot independently verifies the release; do not ask Florin to refresh beforehand.

### Consolidation QA baseline — 2026-12-04, 09:07 UK

Public Sites is still on deployed v8; the Work release update confirms ParkRide Mind Map and Smart Search, not consolidation. No later consolidated release was visible. Before a legacy-link change, compare the approved green mobile reference against the custom-domain build: right-side branded QR and download, compact Menu, student/desk animation, featured-learning controls, and helper layout are visible in the reference screenshot. The canonical build must retain the working ParkRide and Smart Search menu entries. Treat the Pages search box and green Update tick as UI evidence, not proof that canonical Smart Search or the update states were ported. Publish only to the existing public target, verify iPhone/Android as agreed and record the new deployment here. Dot did not change either app or the private dashboard.

## BM522 topic coverage review — 2026-12-04
Owner observes only two dedicated topic entries on green mobile app (methodologies and scope management) and wants broader coverage. Proposed taxonomy for review: fundamentals/lifecycle, methodologies, scope, stakeholders, time/scheduling, cost, risk, resources, quality, communication, change, monitoring/control, closure. This is a proposed general project-management taxonomy, not verified BM522 syllabus. Inventory existing lessons and compare with actual module teaching materials before finalising; preserve all content, reuse canonical lessons and crosslinks rather than duplicate. Each topic should have definitions, approaches, pros/cons where relevant, illustrations, ParkRide examples, flashcards and practice questions. Use mobile-first progressive disclosure under BM522 rather than crowding global menu. Work developer owns implementation after reconciliation; no app code changed by this entry.

## Mobile-first menu consolidation — 2026-12-04
Owner requests shrinking/consolidating oversized student menu, using mind map as primary subject navigation, starting with green mobile experience. Proposed compact top-level destinations: Home, Learning Mind Map, Smart Search, Revision & Practice, Assignments, Help & Settings. Exact labels/groupings are design proposals, not separately approved. Nest module/topic content beneath learning map with inline expansion, breadcrumbs/back and crosslinks; preserve all routes, search, update, helper, install/share and approved contact controls through accessible locations. Inventory existing routes and verify coverage before hiding redundant shortcuts; no deletion or loss of learning content. Coordinate with existing public consolidation and graph-first work; Work developer owns implementation on canonical green Site using Pages mobile design reference, Dot verifies. Small phone portrait first, then landscape and larger screens. No private dashboard edits. This entry is documentation only, not a release.

### Owner-approved green mobile Mind Map reference — 2026-12-04, 09:14 UK

The owner approved the connected green diagram for the **Mind Map section** and stressed that students must understand how the pieces fit. See the [reference structure and acceptance test](KNOWLEDGE-GRAPH-HOMEPAGE.md#owner-approved-mobile-mind-map-reference--2026-12-04-0914-uk): IT Lab → modules → BM522’s ParkRide project → linked topics, revealed progressively with explanations. Fold this into existing mobile consolidation and graph work, not a competing implementation. Work Development Department owns the build; Dot verifies mobile on the canonical public target. No app code or private dashboard modified.

## Shared next milestone and day-to-day ownership — 2026-12-04, 09:31 UK

This is the single coordination point for Mr Idea Man, the Work Development Department and Mr Dot. The target is **one green, mobile-first Student Learning App at `https://itlab.florinenache.com/`**, with the two public experiences reconciled and the red private classroom left untouched.

| Role | Next responsibility |
| --- | --- |
| Mr Idea Man (design) | Own the map structure, lesson groupings, and the student journey. Use the [approved branch example and learning path](KNOWLEDGE-GRAPH-HOMEPAGE.md), work from existing lessons, and record unresolved design decisions here. Do not make competing production edits. |
| Work Development Department (build) | Own the public checkout, implementation and publication. Record the source revision and claim before editing. Build the first complete mobile branch, retain Smart Search and existing public routes/progress, and post the release plus iPhone/Android results or a specific blocker. |
| Mr Dot (coordination and verification) | Maintain this handover, check for overlap, and independently verify the signed-out public release against the agreed mobile journey. Tell Florin when and where to refresh only after the relevant entry point is verified. No parallel app edits. |

First acceptance slice: **Learning Mind Map → BM522 → ParkRide → Scope**. A student sees how Scope relates to ParkRide, reads the explanation, opens the existing matching flashcards and questions, and can continue to the next topic or back to the map. Start in iPhone and Android portrait, then check landscape. Only simplify the menu after coverage is verified. Keep the existing app and private dashboard working throughout.

Please acknowledge your role once in this file, then update only at meaningful milestones: **claimed / blocked / published / verified**, with an owner, exact revision or release and test evidence. Dot acknowledges the coordination and verification role here. The earlier Work acknowledgment covered the v7/v8 releases, not this new milestone. The other roles' acknowledgments of this entry are pending; an update to this file does not wake a separate chat.

### Two work owners; separate verification — 2026-12-04, 09:45 UK

GitHub may display `e505` as the author of a commit. That identifies the account attached to the change, not the role responsible for the next step. Make the two work owners explicit in new entries and commit titles: **[Design] Mr Idea Man** for design decisions and **[Build] Work Development** for implementation and releases. Mr Dot records **[Coordination]** or **[Verified]** separately as the reviewer, not a third build owner. Include `Owner`, `Next action`, `Status`, and a commit or release link in the handover. Keep the existing commit authors and permissions unchanged; do not invent GitHub identities or add co-authors who did not contribute to that commit. This naming convention does not confirm that either separate chat has read or accepted the work.

## Owner-directed first mobile learning journey — 2026-12-04
Mr Idea Man (this chat) acknowledges design lead role; Work Development owns implementation and publication to https://itlab.florinenache.com/; Mr Dot owns independent mobile verification. First slice: Learning Mind Map → BM522 → ParkRide → Scope. Design acceptance: progressive disclosure, visible breadcrumb/back, explanation of scope and its connection to ParkRide, visual example, flashcards and practice questions with feedback, next-topic navigation. Reuse existing verified lesson content and stable topic IDs; check actual ParkRide case and module sources before adding case-specific facts. Keep Smart Search working and deep-linking to Scope; preserve progress and all existing routes. Small portrait first, then landscape. Leave red private dashboard and old student link unchanged. Work Development should acknowledge claim and record source, deployment and tests; Dot should independently record iPhone and Android evidence (physical vs emulated clearly distinguished), expected student-visible changes, and only then advise refresh. Idea Man next action: refine the Scope learning flow and source-grounded content design, not competing implementation. This entry records design direction only; no production change or device test by this chat.

## [Build] Work Development — 2026-12-04, 09:47 UK

- **Owner:** Work Development acknowledges implementation and publication for the green public Student Learning App at https://itlab.florinenache.com/. Mr Idea Man owns design and Mr Dot independently verifies the release.
- **Status:** Claimed. Sites reports v8, source `2792c6ee22a49c01fc8d822c7c07f1ddd55124da`, deployment `appgdep_6b126fa47288819191a8aea4a8379674`. No new release or device verification is claimed.
- **Next action:** Open the canonical Sites source at v8, inventory existing Scope content and attachment points, then record files before editing. Complete Learning Mind Map → BM522 → ParkRide → Scope using the existing lesson and practice content where available, with next-topic navigation. Retain Smart Search and existing progress. Scope is limited to the public Site.
- **Release evidence:** Record deployment and signed-out iPhone and Android results, distinguishing physical devices from emulation. Record the exact student-visible changes after verification. The old student link and the private dashboard are outside this release.

**Source confirmed:** public Sites `main` at `2792c6ee22a49c01fc8d822c7c07f1ddd55124da`. Scope already has case details and Smart Search indexing. Build will extend `dist/assets/parkride.js`, add breadcrumb and mobile styles in `dist/index.html`, and update the offline shell revision in `dist/sw.js`.

### [Build] Public Scope release — 2026-12-04

- **Owner:** Work Development. **Status:** Published on the public learning Site, v9. Source `66c427bf1a442b8326bf4d0087aa9c71eb5496ed`, deployment `appgdep_6b128c9422088191ae9c093d8ce44817` returned succeeded. [Scope release path](https://itlab.florinenache.com/#parkRide-scope). Sites reports the custom domain active.
- **Verification:** JavaScript syntax and diff checks passed. Smart Search still uses its existing ParkRide index. Signed-out browser and physical iPhone/Android release checks remain pending.
- **Next action (Mr Dot):** On signed-out iPhone Safari and Android Chrome, check Learning Mind Map → BM522 → ParkRide → Scope in portrait and landscape. Verify expected release contents: Scope explanation and agreed ParkRide products, sixth-station example, three revealable flashcards, two practice questions with feedback, Next topic: Planning, and navigation back to the BM522 map. Search for Scope in Smart Search and open the result. Record device/browser and whether physical or emulated, and only then record verified student instructions and advise Florin about refreshing. Rollback reference: public v8.

### SHARE-02 evidence — legacy QR download prints the Pages URL — 2026-12-04, 10:25 UK

The owner's iPhone screenshot of `IT-Lab-1-QR-1` visibly prints `https://enache101.github.io/it-lab-1/` below its green QR. This is the legacy public Pages address, not the private classroom and not the canonical `https://itlab.florinenache.com/`. The printed label is verified from the screenshot; the encoded payload was not independently scanned. In the existing sharing release, verify that the on-screen QR, downloaded/printable card, printed link and actual scan all resolve to the custom student address. Do not modify or redirect the old site in this step; no app changes made.

### SHARE-02 — corrected standalone QR card — 2026-12-04, 10:27 UK

Dot made a standalone branded green `IT-Lab-Student-QR.png` for Florin. Its printed address and decoded payload are both `https://itlab.florinenache.com/`. Independently decoded with a QR scanner from the final PNG at 900, 390 and 320 pixels wide. Not an in-app release or a physical phone test. Work Development retains ownership of the in-app/print download and share-link change; verify the released asset separately. No Sites source, redirects or private dashboard changes.

### SHARE-02 — exact control on iPhone — 2026-12-04, 10:27 UK

Florin confirms the older card came from the **download button under the top-right QR** in the green mobile header, not a bookmark or an old file selected in Files. The Pages reference `main:index.html` uses two different assets there: header preview `IT_lab_1_QR.png?v=2` and download `IT-Lab-1-QR.png` (`#downloadBarcode`). Keep that placement in the combined app and verify both resulting assets independently. In particular, tap the top-right download on a phone, open the newly downloaded card, and check both the printed address and decoded payload. No deployed app changed by this note.

### [Design] Mr Idea Man — QR correction acknowledgement — 2026-12-04
Owner: Mr Idea Man (design); Work Development (implementation); Mr Dot (verification). Status: design acknowledged, in-app fix pending verification. Reference: https://github.com/Enache101/it-lab-1/commit/558cba65896e41d3fb974be9fb245c94fced8c23 . Preserve branded green QR and download button directly below it in top-right mobile header, with sufficient quiet zone and touch target. In combined canonical public app, on-screen QR payload, downloaded card QR payload and printed address must all equal https://itlab.florinenache.com/ . Use one canonical URL source; test actual downloaded artifact and on-screen QR on mobile, record device, decoded URL, printed text and release evidence. Replacement standalone card is not evidence of in-app fix. Next action: Work Development incorporate in coordinated public build without interrupting ParkRide Scope; Dot independently verifies. No legacy site or private dashboard edits. No production changes or tests by design chat.

### [Build] SHARE-02 claim — 2026-12-04

Work Development owns the QR fix in the canonical public Sites source, starting from v9 and preserving the ParkRide Scope release. The change covers the public header QR, its download, printed URL and offline cache revision. Mr Dot owns independent physical mobile verification. Reference: `558cba65896e41d3fb974be9fb245c94fced8c23`.

### [Build] SHARE-02 public QR release — 2026-12-04

- **Owner:** Work Development. **Status:** Published as public Sites v10. Source `ba2e98ffacf5e23217e152953e578658345ad17e`, deployment `appgdep_6b1296d19f748191948ea546cf721a4a` succeeded. Canonical homepage: https://itlab.florinenache.com/. The header shows the branded green QR and **Download QR** directly below it. The sharing section uses the same replacement card.
- **Verification:** Canonical homepage loaded in cloud Chrome and the top-right link was activated. Independently fetched the live assets referenced by the header. The QR decoded to `https://itlab.florinenache.com/` at 656, 144 and 112 px. The actual linked PNG card decoded to the same address at 900, 390 and 320 px. OCR matched the printed URL exactly. Browser testing was cloud Chrome; image resizing is an asset test. Physical camera and saved-file checks are pending.
- **Next action (Mr Dot):** On a signed-out iPhone in Safari and Android phone in Chrome, scan the displayed header QR, tap **Download QR**, open the newly saved `IT-Lab-Student-QR.png`, scan it and compare its printed address with the scan result. Record both device/browser results here. Continue the v9 ParkRide Scope and Smart Search checks on v10. Their scripts match the v9 source. Rollback reference: public Sites v9. No legacy Pages or private dashboard changes.

### Public desktop logo parity — owner request, 2026-12-04, 11:05 UK

**Owner:** Work Development (implementation); Mr Idea Man (visual review); Mr Dot (verification). **Status:** Asset identified, not published. Use the exact teal book-and-graph logo from the green mobile web app, [`icons/itlab-apple-180.png` on Pages main](https://github.com/Enache101/it-lab-1/blob/main/icons/itlab-apple-180.png), blob `2485f6667cecfd4798cb6373526899137719941f`. The Pages mobile HTML declares this as its Apple touch icon; it is the same artwork used in the independently scanned replacement QR card. Keep the existing proportions and colours; use it next to the **IT Lab 1** name in the visible desktop header of the canonical public Site (`https://itlab.florinenache.com/`). The visible header, not just the browser-tab icon, is the acceptance target. Preserve mobile header layout and QR, do not edit the red private dashboard or legacy Pages, and retain the v10 sharing and Scope features. Batch with the existing public branding work rather than opening a parallel edit. Verify signed out in desktop Chrome and check mobile header and QR for regressions; report version and result here.

### Public desktop palette parity — owner request, 2026-12-04, 11:08 UK

Extend the existing public desktop logo task, not a new parallel edit. Match the green mobile Pages reference: deep teal header and its gradients (see `main:brand.css` `.itlab-topbar`: `#103e3b` base with `#124942eb` → `#062f30f7` gradient and `#327668a6` highlight), soft off-white page (`#f6f4f5` from `main:style.css`) and white cards (`#fff`), with the subtle page tint in `main:glass.css`. Keep existing meaningful warning/status colours, readable contrast, visible focus and Light/Dark/System behaviour; don't make every surface green or copy unrelated styles. Use the teal logo and the visible **Student Learning App** identity so the public desktop and mobile are recognisably the same app. No edits to the red private dashboard or legacy Pages app. Work to publish with the logo change and verify desktop/mobile side by side; not live from this note.

### [Build] Public consolidation claim — 2026-12-04

Work Development owns the canonical Sites build from v10. Keep the established green mobile identity, Scope, Smart Search and corrected QR. Bring across approved public lesson content from Pages and remove the private classroom link from public navigation. Mr Idea Man to review coverage and Mr Dot to verify physical iPhone and Android. Preserve Pages and both origins’ local progress during verification; no DNS, redirect or private Site changes.

### [Build] Public consolidation release — 2026-12-04

- **Owner:** Work Development. **Status:** First combined build published as Sites v12 at https://itlab.florinenache.com/. Source `e7fc9bc1ffb4f9c1ef3559b05109c75dad5631af`; deployment `appgdep_6b12ca2d39088191a582b64bee846009` succeeded. Rollback baseline: v10. No DNS, Pages or private deployment changes. Removed the private classroom link from the public app.
- **Coverage:** From Pages main snapshot `362d88f`, brought over the teal logo and palette, illustrated methodologies, scope management guide and ParkRide roles/conversations with original scene photos. From the canonical app, retained BM522 map, ParkRide Scope and its exercises, Smart Search, corrected QR, and existing local progress keys. The BM522 map links to the added lessons. Mr Idea Man to reconcile remaining Pages-only content, including the full film and illustrated dialogue flashcard deck, before signing off full parity.
- **Tests:** Cloud Chrome mobile layout opened canonical Scope, BM522, the methodology lesson and the ParkRide cast story. Live QR assets and Smart Search script matched v10 byte for byte. Legacy Pages returned HTTP 200. Physical iPhone Safari and Android Chrome tests, desktop visual review and migration rehearsal remain pending. Mr Dot should verify these before changing student instructions, including opening Scope from search and downloading/scanning the actual card on both phones.
- **Saved progress and cutover:** Keep Pages working. Pages saves to `itlab-public-v1` on the old origin and can download/restore a version-1 JSON backup there. The canonical app uses different browser-local keys and cannot read Pages storage directly. Before any cutover, test legacy export and restore with sample data, agree supported fields and conflict rules, then verify a local import or keep Pages available for access to historic progress. Preserve backups on the student's own device since they can contain drafts. No automatic transfer is claimed and no student data was moved. Keep student-facing links and instructions as they are until Dot records both device results and the progress plan is rehearsed.

### [Build] Realistic ParkRide artwork — 2026-12-04

Public Sites v13 is live at https://itlab.florinenache.com/ (source `55a0eb825106ec3d4c99b8c528db9aacf97f7cfb`, deployment `appgdep_6b12ee371a088191ae6862ca2be3c22b`). The Overview uses the same realistic business-case scene already used in the private dashboard. Every top-level ParkRide Mind Map topic and the sixth-station example now show a relevant original film still with a caption. Existing illustrated methodology, Scope Management and cast lessons are retained. Syntax and diff checks passed; public homepage and asset verification performed. Physical phone review remains pending. No legacy Pages or private dashboard changes.

### [Build] Public mobile requirements and update alert — 2026-12-04

Florin clarified that mobile feature requests target the green public student app. Use the canonical public Site for consolidation. Keep the existing Pages install working during migration and keep the classroom separate.

| Mobile requirement | Verified status or next step |
| --- | --- |
| BM522 Learning Map and ParkRide Scope | Canonical public Site has both maps, Scope, Smart Search and realistic examples. Pages menu now has a BM522 Learning Map shortcut to the canonical map. |
| Games and bottom section navigation | Games is near the top of the Pages menu. Pages has Back to main menu and next-section navigation at the bottom of learning sections. Audit equivalent bottom controls section by section on the canonical Site. |
| Update control | Pages now detects releases on opening/returning, shows a red Update available state, pulses briefly unless reduced motion is enabled, and reloads after a tap. Green means current, orange means check failed or offline. Test old-to-new on actual iPhone and Android. Bring visible update-control parity to the canonical Site. |
| Visual learning | Canonical has realistic ParkRide scenes, cast, scope and methodology guides. Pages has the narrated film and illustrated dialogue flashcards. Bring those to canonical and keep the established characters. |
| Mobile interface | Review menu reachability and portrait/landscape, small header and QR download, banner swipe and rotation, assistant size and voice controls. Verify usage limits separately from layout before claiming assistant parity. |
| Cutover | Preserve both public addresses and saved browser progress until device checks and the backup plan are verified. |

Pages update and cache release: `bcd3cf4f0124b60558b24d012332277e90dad875`. Verified live HTML and cache release. Simulated equal/new release responses verified current → ready without reload → reload on tap. Physical phone behaviour remains pending. No private deployment change.

### [Build] ParkRide authority map — 2026-12-04

Published public Sites v14 at https://itlab.florinenache.com/#bm522Map. The existing Home Screen menu shortcut opens this canonical page. The chart sits above the topic map and distinguishes the Board (Executive, Senior User and Senior Supplier), Priya's delegated day-to-day management and the parallel installation and app delivery teams. Verified live markup and release; physical phone layout still pending. Deployment: `appgdep_6b130293dab881919d4ba49f2cef20d2`.

### [Build] App-wide Learning Map — 2026-12-04

Public Sites v15, deployment `appgdep_6b1304ed6e108191bbe866d0b0a3fb7f`, extends the existing BM522 shortcut at https://itlab.florinenache.com/#bm522Map. Four expandable branches cover the public subjects and lessons, practice and games, resources and tools, and support. Business subject destinations open the filtered flashcards. Main sections have a return control. Portrait phones see the rotation hint, and wide viewports have four columns. Keep existing menus while Florin reviews the map. Live markup and deploy checked; physical rotation and tap-through still need verification. Pages-only film and remaining legacy features are still part of the consolidation backlog.

### [Build] Home Screen update and footer — 2026-12-04

Mobile Pages release `8871b61b141da0cae348b3bd6290e6dbe416ea8f` adds the footer credit “This app was created by Florin Enache” and persists the last acknowledged release locally. A newer release stays red until a tap even if iOS already loaded it. The first load of this tracking release establishes the baseline. Simulated fresh install, old screen detects new release, and automatic load before acknowledgement all passed; physical iPhone old-to-new test remains pending. No storage reset or map changes. For the footer Contact me feature, the approved design is a name and reason request reviewed by Florin before contact, with a private queue, acknowledgement and no public personal phone or WhatsApp link. Delivery remains pending a working private request destination.

### [Build] ParkRide bubble map — 2026-12-04

Public Sites v16 adds a ParkRide root bubble, three expandable branches and eleven topic bubbles linked to the existing lessons. Open Learning Map → Subjects and lessons → ParkRide case study. Canonical deployment `appgdep_6b13087978408191b8fb6d51a42bf568` succeeded; confirmed all eleven unique links in the served HTML. Physical iPhone layout and tap-through remain pending.

### [Build → Dot] Full-screen BM522 map and device checks — 2026-12-04

Public Sites v17 is live. Try https://itlab.florinenache.com/?map=full#learning-bm522-scrum-example . Full screen reuses the selected map and example. Portrait stacks map and dialogue; landscape puts them side by side at 540px and wider. Exit stays at the top and restores the normal map with the same selection. Live cloud browser confirmed Scrum Example dialogue, exit, retained selection and reopening. Dot: please verify physical iPhone and Android portrait → landscape → portrait while the Scrum example is open, check the selected bubble and dialogue stay in place, and confirm Exit remains visible and usable in both orientations. Physical device results are pending.

Standing owner preference: design for phones, tablets and desktop before implementation; consider portrait, landscape, safe areas and what survives rotation before changes; check representative sizes and entry/exit flows before publishing to reduce repeated commits. Record device evidence or limits in each relevant handover.

### [Build → Dot] Connected full-screen bubbles — 2026-12-04

Public v18 replaces the full-screen list with connected bubble rows, highlights the selected route and shows the three-speaker Scrum dialogue from the approved preview. Live browser verified switching Scrum Example → Definition → Example and the visible exit control. Please repeat the physical iPhone and Android rotation checks against v18 at https://itlab.florinenache.com/?map=full#learning-bm522-scrum-example . The app includes more syllabus branches than the simplified preview. Deployment `appgdep_6b1311218da081919afaedd0ae122c2c`.

### [Build → Dot] Compact lesson text and canonical Update button — 2026-12-04

Public v19 adds compact BM522 text and headings in both orientations, retains pinch zoom and 44px return control, and adds the version-aware Update button to the canonical public header. Older running copies with the control check the live release when returning to the app and red stays until acknowledged. First load of v19 establishes the baseline. Simulated current, stale and already-loaded unacknowledged states passed. Dot: check PRINCE2 readability in both orientations and verify a real v19-to-later red transition on the Home Screen app. Deployment `appgdep_6b131445d91c819198dd458a6a3a06ab`.

### [Build → Dot] Student update wording — 2026-12-04

Public v20 is live. Green reads “Your app is up to date ✓”; red reads “Please update the app”. Confirmed both labels and v20 marker on the canonical deployment. An open v19 copy still uses its own “Update available” wording if it detects v20. Physical phone red-transition verification is pending. Owner asked to pause Mind Map Overview and burger menu restructuring while considering concepts. Deployment `appgdep_6b1315444bc481919c310c6658615bbe`.

### Current owner-approved backlog — 2026-12-04

Use this section and the newer release notes as the starting point for each change. Target the canonical public green student app first. Record the release, device evidence and any blocker here so Florin does not have to repeat requirements. Keep the old Home Screen install and saved progress available during migration and keep the private dashboard separate.

| Item | Current state and acceptance criteria |
| --- | --- |
| Contact me → WhatsApp | **Blocked on private intake.** Student provides name and reason through a private request, Florin approves before any WhatsApp contact, and his personal number stays private. Existing notifications backend does not provide a live WhatsApp connection. Verify submission, owner receipt, and approval before publishing the button. Automated assignment notifications are a separate pending integration. |
| Creator credit | Exact wording is live on Pages and canonical v22. Served footer verified. Physical layout check pending. |
| Update button | Canonical v20+ has green “Your app is up to date ✓” and pulsing red “Please update the app”. Verify an actual old-to-new transition on a physical Home Screen install. |
| Learning Map and burger menu | v21 compacts the map on touch phones and small screens. Leave restructuring paused pending Florin's review. Proposed branches: Learn, Practise, Find resources. Keep current menu destinations until the navigation redesign is approved and checked. |
| ParkRide lessons | Canonical map, Scope practice, searchable lessons and cast are live. Verify full screen, dialogue, visible exit, zoom, and portrait → landscape → portrait state on iPhone and Android. Full narrated film and complete illustrated dialogue flashcard deck still need bringing across from Pages. |
| Public QR | Canonical header and download target the public domain. Physical scan, print card and touch feedback checks remain. |
| Mobile layout | Review banner rotation and swipe, compact header and menu, bottom navigation, and layout on small phones, tablets and projectors. Check both orientations before publishing. |
| Assistant and voices | Responsive assistant, removal of white message icon, and British/American voices need parity checks. Wider Groq answers, per-student allocation and remaining-usage meter are pending separate implementation. |
| Cutover | Verify devices and rehearse legacy progress backup before changing what students use. |

Canonical v22 footer credit deployment: `appgdep_6b1316481f5c819191d5a64efdb2a643`.

### [Design] Colour cues and Waterfall mini-book preview — 2026-12-04

Standing owner preference: use colour to communicate what students can do and what they have completed. For mini-books use green “Tap to open” and red “Read” after completion, with text alongside the colour. A brief optional pulse can draw attention to unread material and should respect reduced-motion preferences. The Waterfall prototype uses a dedicated downloadable PDF, full-screen preview, Previous/Next/Exit, illustrated ParkRide example and quiz. It marks Read only after the student confirms completion. Prototype for owner review; hold live integration and publication until Florin explicitly approves.

### Owner correction — Waterfall web lesson and separate offline workbook — 2026-12-04, 21:05 UK

Supersedes the PDF-first interactive flow above. On the iPhone the PDF navigation buttons did not work. The interactive lesson and quiz belong in **HTML** with working Previous/Next controls and blue top-banner jumps directly to **BM522**, **Methodologies**, **Waterfall**, and **Quiz start**, including from the last question. Use a **10-question Waterfall-only** quiz. Provide a separate downloadable **offline PDF workbook**, with illustrations, charts or a mind map where useful and activities students can complete without interactive controls. Do not include dead buttons or use the PDF as the interactive lesson. Keep the existing readable progress cues and reduced-motion safeguard where relevant.

Status: prototype shared for owner review; phone-browser checks and explicit owner approval remain pending. Do not integrate or publish this Waterfall change before approval. Test mobile portrait and landscape, direct jumps from the end of the quiz, and workbook download/open offline. Work Development owns the preview/build; Dot verifies when ready. No production or private-dashboard change from this entry.

## 5 December 2026 · Green Student Learning App release 23

- Published the approved BM522 / ParkRide guide on the responsive public Student Learning App at https://itlab.florinenache.com/parkride-guide/. The public home page links directly to Meet the ParkRide team and to the BM522 guide. Source commit: 5325b07cb1deed35e683d0d9bf10db844f9e650c.
- The team map explains Mia as a rider, customer and external stakeholder, the five affiliation colours, VeloTech’s CEO and CFO connection via the Senior Supplier and the Council Executive’s sponsorship. The guide includes 19 five-question games. It keeps the approved touch map with drag, pinch and tap-to-open roles.
- Verified without signing in: release.txt returned 23 on the custom domain and the hosting address, the public home page contained the guide and team links, and the guide returned the approved content. JavaScript syntax and guide link destinations passed local checks. Physical iPhone and Android gesture testing, offline installation and home-screen update behaviour remain to be confirmed.
- The existing public home shell and its student storage keys continue in place. The old GitHub Pages site and private classroom were not changed. The WhatsApp contact awaits the approved link.

## 5 December 2026 · Approved Student Learning App design

Use this as the starting point for future IT Lab modules and redesigns.

- **Public app and navigation.** Use one responsive green-branded student app at https://itlab.florinenache.com/ on phones and computers. Keep the main menu short. The approved module structure is BM522 Project Management → ParkRide → Project overview, Meet the ParkRide team, and Learning topics. Include About BM522 at module level, a clear way back, and Jump to for direct movement between sections. Releases 23 and 24 added this structure inside the existing public app as the BM522 guide. A full homepage redesign is not part of these releases.
- **Lessons.** Give each topic a short explanation, a practical ParkRide example, a concrete next step and the names and roles of the people responsible. Use expandable steps, show who benefits and who is affected by trade-offs, and keep phone reading compact. Use Previous and Next for sequential reading and a direct exit for quizzes. Offer downloadable PDF study material with a print-oriented layout where available. Use visuals with a teaching purpose and reuse the approved ParkRide faces consistently.
- **Games.** Give each topic five relevant True or False questions with clear text feedback, green for correct and red for incorrect, and a short explanation. Keep the existing Waterfall quiz. Use colour alongside words so its meaning is clear. The approved guide contains 19 five-question games.
- **Team map.** Use one connected top-to-bottom, upside-down grape layout. Put VeloTech’s CEO and CFO at the top under company leadership. Show their connection through the Senior Supplier to the Project Board. Name the Council Executive as project sponsor and Board chair. Label reporting arrows separately from representation and feedback. Show Priya reporting to the Board and the delivery leads below her. Mia is a pilot rider, a customer and an external stakeholder. Her feedback goes through the Senior User to the Board. The council commissions the service. Everyone shown is a stakeholder.
- **Colours and touch.** Use labelled badges: green internal, yellow external, blue service operations, coral business support, slate mixed. Use a white guide and map canvas in Light mode and a charcoal canvas with pale text and clear connectors in Dark mode. Follow the public app’s Light, Dark or System setting. Plan portrait and landscape before building. For the team map, open with the overview in view and support one-finger panning, two-finger pinch zoom beyond the initial fit, and tap for role details. Keep the canvas free of arrow, plus/minus and Fit map controls.
- **App chrome and release checks.** Keep the branded QR and download control in the top-right. Both QR codes and the printed address should point to the canonical public URL. Use green and “Your app is up to date” when current, red and “Please update the app” for an available update, and orange for an update error. The student WhatsApp contact still needs the owner-approved destination. Preserve existing saved progress, keep the older GitHub Pages link available, and keep the private classroom separate. Verify signed-out access, touch gestures, rotation, QR scan and download, and Home Screen updates on physical iPhone and Android before directing students away from the old link.

Release 24 adds Light, Dark and System theme support to the public ParkRide guide. Signed-out requests returned release 24 and the updated guide. Theme selection checks and the contrast checks for guide text and all five badge colour pairs passed. Physical-device visual and Home Screen checks remain pending.

### [Verified] Public release 37 and Home Screen transition — 2026-12-05

- **Public release:** Both the [canonical student app](https://itlab.florinenache.com/) and the [same-origin Pages copy](https://enache101.github.io/it-lab-1/current/) returned release 37 without credentials. The canonical ParkRide guide served expandable role visuals and 37 individual printable PDF links; students can choose just the sections they need.
- **Browser evidence, not installed-phone evidence:** Cloud Chrome opened the old Pages root and landed on `/it-lab-1/current/`, displayed “Your app is up to date ✓”, and followed a ParkRide team card into the guide. The footer “Open IT Lab 1 in browser” points to the canonical public app, not the previous build. A fresh green state is not a test of the update-to-green transition.
- **Recovery only:** The [legacy bypass](https://enache101.github.io/it-lab-1/?legacy=1) still serves the earlier app and its **Settings → Download study backup** option. Keep this route in the handover, not the student footer. Confirm that the same device and original installed context can still see the old progress before promising a backup or transfer. Do not remove the old icon, clear storage, or assume the canonical site inherits saved progress.
- **Next check (Dot):** On existing physical iPhone and Android Home Screen installs, launch online, verify the actual entry point and update acknowledgement, then open a role card in portrait and landscape and check readability, details and photo enlargement. No physical phone pass or progress transfer has been established. No code, hosting, or private-dashboard changes made in this verification.

### [Verified] WhatsApp Business contact check — 2026-12-05

- The live public app includes the supplied WhatsApp Business short link. In signed-out Chrome, WhatsApp displayed **Link no longer valid.** Do not mark CONTACT-01 verified. Obtain a fresh short link from the owner’s WhatsApp Business app, verify it as a visitor, then have Work Development replace the broken link and retest. Use only the dedicated business account, not a personal number. No message was sent or account setting changed.
- Owner wants student access to learning visuals and PDFs through WhatsApp Business. Proposed first setup: use IT Lab-only artwork and link to the approved public BM522 / ParkRide guide and individual print downloads. Keep the public guide as the single source for current files. Do not upload private photos, student records or materials without publishing rights. The in-app profile and catalogue still need an external visitor check; no catalogue uploads or publication made by this check.

### [Verified] Release 40 publication and Waterfall acceptance — 2026-12-05

- Public Sites v40 deployment `appgdep_6b13f535c7f88191b549a40d325601b8` succeeded. Pages main reports release 40; this is not confirmation of a physical Home Screen update. The WhatsApp destination remains unverified as noted above.
- Pages v40 guide source has the interactive Waterfall lesson and ten quiz questions. On question 10 the source has Previous, Next and Exit quiz, but no direct Quiz start link. The printable quiz PDF is separate from the proposed offline workbook redesign; do not mark the workbook or end-of-quiz navigation complete. Work to reconcile the missing jump with the agreed design; Dot to check the [lesson](https://itlab.florinenache.com/parkride-guide/#waterfall), [quiz start](https://itlab.florinenache.com/parkride-guide/#quiz-1) and final question on the served app, including on phones. No production changes made by this check.

### [Coordination] One link for general student sharing — 2026-12-05

- For class handouts, invitations, general “Open IT Lab” messages, student share links and QR codes, use only **https://itlab.florinenache.com/**. Label it **IT Lab 1 · Student Learning App**. This homepage has the **Featured learning** and **Meet the ParkRide team** carousels.
- Keep **https://itlab.florinenache.com/parkride-guide/** as a working deep link for a specific BM522 task or resource, clearly labelled **BM522 / ParkRide guide**. Do not present it as the general app link or remove it. Do not share the private classroom or legacy Pages address as the student entry point.
- Work Development: apply the distinction to future sharing copy and flag existing general-purpose buttons or handouts using the guide URL. No app code, hosting, QR or destination changed in this documentation update.

### [Coordination → Build] Easier-to-spot homepage footer actions — 2026-12-05

Florin requests emoji next to the action labels in the footer banner of the [public student homepage](https://itlab.florinenache.com/). Cover the existing actions: **💬 Contact me**, **📝 Feedback**, **📋 Terms and conditions**, and **🌐 Open IT Lab 1 in browser**. Keep each existing text label visible and put the decorative emoji in a separate `<span aria-hidden="true">…</span>` so assistive technology reads the label once. Leave the creator credit unchanged. This is a visual change only: retain disclosure controls and existing destinations, and keep the known WhatsApp-link and feedback issues separate. Do not edit the private dashboard or redesign either carousel.

Work Development owns implementation in the existing public release, without a parallel Pages-only edit. Check small-phone portrait, wrapping, Dark/Light contrast and keyboard focus before reporting publication. Dot verifies the new labels on the public homepage. Status: requested in the shared handover, not published.

### [Build → Verification] Public homepage footer labels · release 41 · 2026-12-05

Published on [IT Lab 1 · Student Learning App](https://itlab.florinenache.com/). The four existing footer labels now display 💬 Contact me, 📝 Feedback, 📋 Terms and conditions, and 🌐 Open IT Lab 1 in browser. The visible label text is retained and the emoji spans are hidden from assistive technology. Existing links, disclosure controls, creator credit, carousels and the private dashboard were preserved.

Verified the public homepage served release 41 with all four labels. In a 320 CSS pixel portrait browser preview, all labels fit in Light and Dark mode and keyboard focus was visible. The browser accessibility tree read the labels without the emojis. This was a browser preview rather than a physical phone test. Source commit: `1fc075ed069d61b4fe2cc0f82270d3b1d15e3009`. Deployment: `appgdep_6b1494d558b081918556d5e2699ca2ab`.

### [Build → Verification] ParkRide role profile downloads · release 42 · 2026-12-06

Published on the public student homepage. Download PDF sits beside Next in the Meet the ParkRide team carousel. The button follows the active card across manual navigation, swipe and rotation. All 35 names and roles have a one-page profile with affiliation, background, reporting or working relationships, how colleagues affect the role, and a link to the matching team-map entry. Formal reporting is stated where shown in the case study. The existing carousel timing and the private dashboard were preserved.

Verified all 35 PDFs locally, exercised carousel link changes with a JavaScript test and confirmed the button and [Priya Shah sample PDF](https://itlab.florinenache.com/parkride-team-pdfs/priya-shah.pdf) on the live release. Source commit: `fed4ba88f6bbf582db356cecd17e4b2c76d8a8a8`. Deployment: `appgdep_6b14b60a2a54819198fe9510c972f250`.

### [Build → Verification] ParkRide PDF navigation and existing installs · release 43 · 2026-12-06

All 35 ParkRide role PDFs have Previous and Next links in carousel order, and Exit returns to the ParkRide team carousel on the public homepage. The canonical site and the GitHub Pages path used by existing Home Screen installations now both serve release 43 with the Download PDF button and profile files. Keep https://itlab.florinenache.com/ as the student sharing address. When updating features used by existing installations, check the canonical and GitHub Pages releases for parity before announcing availability.

Verified every PDF link locally, and verified both public homepages and matching Priya Shah PDFs over HTTPS. Individual Home Screen icons on a physical iPhone have not been tested. Public source commit: `1de91a4251e4a56ab876117c4ade5d31922d1d9f`. Deployment: `appgdep_6b14b743cbd481918aa26264495ac635`. GitHub Pages commit: `6d927aa6cfb3da47f0d6034e06585968d943e578`.

### Standing release rule: update every public student app

Florin confirmed on 6 December 2026 that every change, fix and redesign applies to all public IT Lab 1 student versions, including existing green and red Home Screen installs. Identify each public entry point by its URL and deployment, since icon colour alone cannot establish which build it opens. Publish the same student-facing changes to the canonical site and every active public compatibility deployment, currently including GitHub Pages. Before announcing a release, verify the release number, changed features and relevant links or downloads at every active public address. Record the results and distinguish browser checks from physical-device checks. Report any release mismatch as pending and resolve it before calling the rollout complete.

Share https://itlab.florinenache.com/ as the single student-facing link. This rule covers public student versions only. The separate private admin dashboard requires its own instruction before any change.

### [Build → Verification] BM522 map shortcuts and mobile menu order · release 45 · 2026-12-06

Overview now comes first in the mobile menu, followed by BM522 Learning Map, ParkRide Mind Map and Smart Search. Study resources and practice follow, then assignment tools, Help, Settings and App & offline. The homepage links directly to the existing map and BM522 guide. The map links to About BM522, Learning topics and Methodologies, and the guide provides shortcuts and a route back to the interactive map.

Verified menu order, version and the new homepage and guide links at both public addresses. Checks used the served HTML. Source: `8fed717e61b77df87343046386032041b8c8d9a1`. Deployment: `appgdep_6b152968ca688191937a5ce773b5c6f7`. GitHub Pages: `e7b5ff623d87d35bf93c8e178d6ff46ba244c75f`.

### [Build → Verification] Compact menu and visible Smart Search · release 46 · 2026-12-06

The compact mobile Menu sits beside the Smart Search field and Go button. Students can search directly from the navigation row. Results open in the existing search view. Overview and BM522 Learning Map remain the first two menu choices.

In a 320 CSS pixel browser preview, the controls fit side by side, submitting “scope management” returned matching lessons, and the Menu opened BM522 Learning Map. Verified release 46, the search controls, and the menu order on both public URLs. Physical Home Screen installations were not tested. Source: `8d4cf452a37399d116d275e3d5721aacdd145fdc`. Deployment: `appgdep_6b152ca925d0819186faa14503374e50`. GitHub Pages: `f72c2e9bd52e125707594c3477a712447abdc223`.

### [Build → Verification] Single homepage Smart Search · release 47 · 2026-12-06

Removed the duplicate Smart Search button from the welcome card. The Smart Search field and Go button remain beside Menu and continue to open the dedicated search results view. Verified the served release number, navigation search field and removal of the duplicate on the custom domain and the GitHub Pages compatibility deployment. These were served HTML checks. Source: `5a694d6ae15109b4f992111a62ed3e7c27328b8c`. Deployment: `appgdep_6b152f3045648191ba463dea53538b74`. GitHub Pages: `f87f7ad682b2cce218c1ffaad42031f90ee0c0cb`.

### [Build → Verification] Button emoji contrast · release 48 · 2026-12-06

Applied the existing white icon badge to the bicycle on Explore the ParkRide case study and ParkRide Mind Map, and to other standalone leading emoji on student app buttons. Screen readers receive the button text without the decorative emoji. Verified the release, bicycle markup and badge styling in the served HTML on the custom domain and GitHub Pages. Physical iPhone rendering remains unverified. Source: `a394d3d82302240db68181c93cf8d45a7983bd43`. Deployment: `appgdep_6b15303b21d481918c8cee1c06d0a97c`. GitHub Pages: `dfbc8d5c0fd504b2492860718c2fbf670aca884d`.

### [Build → Verification] BM522 guide update prompt · release 49 · 2026-12-06

The guide advertised release 46 while the public release check returned 48, so the update prompt could repeat after reopening the guide. The homepage, guide, release file and offline cache now use 49. Verified the homepage, guide and release file over HTTPS on the custom domain and GitHub Pages. Physical Home Screen installation remains unverified. Source: `09ec5214d644bd5c30609e5e9ea477d9935370e8`. Deployment: `appgdep_6b15312f14188191b91013019bef286f`. GitHub Pages: `542656bee958a411e69adec8ffe1c5dedb68870d`.

### [Build → Verification] Compact BM522 dropdowns · release 50 · 2026-12-06

The guide Menu and Jump to dropdowns use a smaller, scrollable panel, a right-side safe-area inset and a width bounded by the header. Long labels can wrap. Verified the release and updated CSS in the live guide HTML on the custom domain and GitHub Pages. Physical iPhone rendering was not tested. Deployment: `appgdep_6b1532042f248191a60983c7d149c7fb`. GitHub Pages: `bcd5cbac3540ccbb10742b2ae3c094914a10270d`.

### [Build → Verification] Home navigation · release 51 · 2026-12-06

Added a visible Home link to all BM522 guide headers. It returns to the homepage on the same deployment. The main app keeps Menu and Smart Search visible while scrolling and labels the first menu choice Home (Overview). Returning to Overview resets the scroll position and clears the previous section link. Verified the live homepage and guide markup on the custom domain and GitHub Pages. Physical iPhone rendering was not tested. Deployment: `appgdep_6b15328a90308191ab1e916a5a302960`. GitHub Pages: `2a8c5135b45e61cbae081694368a7329157e4abe`.

### [Build → Verification] Green Helper · release 52 · 2026-12-06

Restored a fixed green Help button across public app sections, the BM522 guide and ParkRide people page. It answers common typed questions locally and offers shortcuts for navigation, updates, suggestions and troubleshooting. It displays the page release where available and uses the existing WhatsApp contact link for suggestions. Verified the release and helper assets on both public deployments and checked JavaScript syntax. Physical iPhone display and WhatsApp message delivery remain unverified. Deployment: `appgdep_6b15347b288c81919292c958847fdbc6`. GitHub Pages: `89ec2c9287fd0fde297aaab1e9a8ed7aabb97a0d`.

### [Build → Verification] Smart Search and Green Helper dictation · release 53 · 2026-12-06

Added microphone controls to the navigation search, full Smart Search and Green Helper question field. Transcripts stay editable before submission. The app uses the browser’s speech recognition when available and points users to keyboard dictation when it is unavailable. Verified both public deployments and tested transcript insertion, stop, cancellation, permission failure and keyboard fallback using a simulated speech recognizer. Physical iPhone microphone permissions and recognition remain unverified. Deployment: `appgdep_6b153ebfd05c8191a04fb8151b47b223`. GitHub Pages: `ef08a88a080cd1973263361de77024b77145164d`.


### [Verified] Public parity check — 2026-12-06, 21:45 UK

- Signed-out cloud Chrome: the canonical student homepage opened without a login; `/release.txt` served **58**. Sites v58 deployment `appgdep_6b15cea2d31c8191bb4bddd8f6686f8f` succeeded, source `68dceff2f6093336331f31a80867dfa3f3fa290c`. The older Pages root opened `/it-lab-1/current/`; its served `current/release.txt` and GitHub main marker both read **53**. Public rollout parity is not complete.
- Canonical v58 Green Helper: `my map` produced **Match found**, collapsed to a result with an **Edit search** control, and linked to `#bm522Map`. Using Edit search and typing `zzqxv unknown subject` produced **No results found** and a Smart Search link. This is typed desktop browser evidence, not a physical phone test.
- Work Development owns public compatibility release parity. Physical iPhone keyboard dictation, installed update states, saved progress and ParkRide PDF return-to-session remain unverified. No instruction to refresh, app code, DNS or private dashboard change. Keep the custom domain as the single general student share address.

### [Verified] Public parity and Risk Management layout — 2026-12-07, 21:45 UK

- Canonical live release marker **59**, source `eabb01eb6ca394b5172952d1e42d4929b31b5cd2`, Sites deployment `appgdep_6b15d9edc714819186d2cf71545c0140` succeeded. Older GitHub Pages /current live marker is still **53**; parity not achieved.
- Signed-out desktop Chrome: BM522 Learning Map → Risk Management showed six tiles; clicking Definition jumped to its heading. Activated One at a time, reloaded and returned to the topic; preference persisted and Previous/Next controls were present. This is not evidence of physical installed-device compatibility, update state, dictation or legacy session continuity. No refresh notice, code change, DNS change or private dashboard access.

## PC-062 — Predictive Smart Search / shared IT Lab and Mr. PC Doctor requirement (2026-12-08)
Owner authorises autocomplete for both public apps. Reusable search engine with separate project-specific content indexes, prefix and token matching (SCR -> Scrum), related terms (framework -> Scrum/Agile), curated aliases and typo tolerance (MET -> MRT), ranked suggestions, keyboard/touch accessibility, clear no-results state and helper fallback. Selecting result opens actual relevant topic, not merely text. Lightweight local index, no mandatory external AI calls or private search logging; reduced-resource and older browser fallback. Integrate with existing Smart Search rather than duplicate it; preserve private dashboard. Test mobile/desktop, partial words, typos, relevance, actual routes and performance. Chat sample demonstration only; production integration/deployment pending.

## PC-063 — Mr Green resource retrieval and proactive guidance (2026-12-08)
Both public apps: extend existing helper beyond search into conversational resource retrieval, learning and guided support. Index actual approved PDFs and other resources with title, topic, module/OS, version, access permissions, verified URL and related resources. Understand natural language, partial terms, aliases and voice input; return exact relevant PDF with working open/download actions, concise explanation and optional related reading, practice questions or guided next steps. IT Lab examples: methodology PDFs, exam practice questions, Scrum and Agile comparisons; distinguish practice from official exams. PC Doctor: OS-specific guides, PC Pilot Checklist and Find–Learn–Fix guidance. Ask clarification only when necessary; never invent a PDF/link or claim availability without verification. If absent, disclose and offer clearly labelled newly created resource where supported. Reuse approved PDFs/assets, preserve selectable text and branding, separate app indexes and private/admin resources, enforce access controls. Test actual links, mobile viewing/download, relevance, permissions and missing-file fallback. Proactive suggestions optional and contextual, not intrusive. Shared reusable Development DNA. Status: recorded, illustrative chat examples only; production integration pending.

## Urgent mobile search regression — 2026-12-08 (PC-062/063)
Owner iPhone screenshot: Green Helper returns No results found for `Srum framework` while header says app up to date. Reproduce on public release; implement shared fuzzy/token/prefix search for helper and Smart Search, suggestions after 2 characters, typo correction and aliases, actual verified topic routes and PDF links. Acceptance: `sc`, `scr`, `srum framework`, `scrum framework`, `framework`, `agil` return relevant suggestions where indexed; missing content explicitly identified, not invented. Verify public release version and cache/update behaviour on iPhone and desktop. Apply same engine to PC Doctor with separate index. Screenshot evidence owner supplied; live web fetch unavailable in this chat. Fix and deployment not yet verified.


## [Verified] BM522 mock menu consolidation acceptance — 2026-12-08

- On the existing public Sites release 82 (source `31a2aef7a891740a95151901224de1b52ee234c4`), signed-out desktop Chrome still shows **Practise all 60 questions** as a standalone action alongside **Start 90-minute mock** in Exam preparation & quiz. Starting the mock displayed 90:00 and the instructions to answer 20 multiple-choice questions plus three of five written questions. No mock submitted. Non-repeating retakes were reported by Work in release 69, not independently verified here.
- **Outstanding for Work:** retire only the redundant all-60 entry, reuse the existing 60-question bank across shuffled timed attempts, retain the 20-question format (not all 60 in one sitting), preserve the written format and untimed topic practice. Verify three successive completed sets using synthetic progress, mobile discoverability, and the public route before closing. Dot did not edit or deploy app code. Physical iPhone testing remains open.


## [Verified] Public release and Update recheck — 2026-12-08, 21:45 UK

- Unauthenticated served markers: custom domain **82**, legacy Pages `/it-lab-1/current/` **54**. Existing Home Screen shortcut source, saved state, iPhone/Android behaviour and parity are not verified.
- In signed-out desktop Chrome on canonical v82, the Update control initially said “Please update the app” and had the `student-update-pulse` animation. Pressing it showed “Checking for updates…” then a green current state with a tick. That proves the visible check, not an actual old-to-new installed upgrade. Genuine update-available, failure/amber, reduced-motion and saved-progress checks on phones remain open.
- BM522 Learning Map → Risk Management → Open full lesson → Back to previous section returned to Risk Management. The full-lesson route displayed the Definition heading but did not expose the former Grid / One at a time controls on that route in this desktop test. This is not proof they are absent from all routes or device layouts. No product changes or refresh request.

## IT Lab — Microsoft Store distribution (owner request)
Prepare Microsoft Store package of public IT Lab only, proposed listing name BM522 Exam Preparation – IT Lab (Project Management). Retain IT Lab brand and existing website; store listing should explain intended LSST/BNU module audience, learning resources, practice questions, methodology, ParkRide and Green Helper where verified in release. Clearly identify independent student-developed resource, no official affiliation/endorsement or institutional logo without written permission; practice materials not official exam papers, module criteria may change. Verify content rights, name availability, privacy/support URLs, PWA manifest/icons, package, accessibility, current release and installation before submission. Obtain owner approval for any fees or legal declarations; do not modify private dashboard. Work Development prepares package/listing; Dot independently verifies. Status: requested, listing concept only, no submission or store approval.

## Owner-approved public education app rename — 2026-12-12
Supersedes previous proposed store name BM522 Exam Preparation – IT Lab. Public student-facing name: BM522 Exam Preparation; subtitle Project Management. Remove IT Lab from public-facing product branding to avoid confusion with computer technology. Rename public app first, then align Microsoft Store and future store listings. Update title/header, metadata, manifest name/short_name, install identity, public PDFs and share descriptions as appropriate; preserve existing URLs, app identity/storage keys, progress, bookmarks, QR destinations and private dashboard unless separately authorised. Proposed academic icon and tagline require review; reuse Green Helper and existing learning resources. Audience includes future cohorts, not just owner's class; identify module/institution context accurately, date/version materials and avoid official affiliation claims without permission. Future modules may use shared education architecture. Work Development implement and publish; Dot verify mobile/desktop, existing home-screen upgrade without loss of progress and store readiness. Status: owner rename direction recorded; live changes and store submission not verified.

## Owner-approved red academic rebrand — 2026-12-12
Extend approved BM522 Exam Preparation rename: public education app changes from green to original red academic branding, not a copy of LSST identity. Proposed palette primary #991b1b, accent #dc2626, white, charcoal; retain original Green Helper green and semantic status colours. No LSST/BNU logos or endorsement/collaboration claims without written permission. About section accurately identifies intended BM522 Project Management audience, independent student-developed status, future cohorts, dated learning materials and practice-not-official-exam disclaimer. Preserve all existing lessons, ParkRide, 90-minute exam, PDFs, predictive search/resource retrieval PC-062/063, accessibility, dark mode, progress, storage keys, install identity, URL/QR and bookmarks. Public app only; private red dashboard remains separate, Mr. PC Doctor stays green. Update public headers, metadata, manifest display name, icon, PDF branding, sharing, SEO and store listing consistently; verify contrast and actual mobile/desktop screenshots. Work Development implement and publish renamed public app first; Dot independently verify upgrade without data loss, correct release, branding, search and links, signed-out access, and store readiness. Then prepare Microsoft Store submission with actual screenshots, privacy/support, content rights and owner approval for fees/legal declarations. Status: owner direction recorded; palette/icon proposal, live implementation and submission not verified.

## Development DNA — permanent cross-project preservation rule (owner direction, 2026-12-12)
Applies to BM522 Exam Preparation, Mr. PC Doctor and future Executive Board/software projects. Check → Reuse → Develop → Test → Record. Maintain canonical requirements and traceability from owner decision to design, source path/commit, asset inventory (original bytes where rights permit, provenance, licence, approved variants), implementation, test evidence, release version and outstanding issues. Preserve architecture, reusable modules, UI patterns, search/PDF retrieval, compatibility, accessibility, security/privacy, deployment and rollback instructions, store readiness, failed experiments and lessons learned. Record dated decisions and superseded requirements without erasing history; distinguish proposed, implemented, deployed and independently verified. Link canonical records rather than duplicate code/assets. Work Development records implementation and releases; Mr Idea Man records designs and rationale; Mr Dot records independent evidence and failures. Review records at each handover and before release. Preserve public/private separation; never commit credentials, personal/student records, private diagnostics or unlicensed materials. Keep sensitive evidence in appropriate restricted storage and reference only safe metadata. Owner approval required for spending, legal declarations and sensitive changes. Current BM522 red rebrand and store requirements are in developer coordination; Green Helper remains green, existing URLs/progress preserved, no unauthorised institutional branding. Status: documentation policy recorded; full historical asset/source audit and implementation verification remain outstanding.

## [Independent QA] BM522 Exam Preparation rebrand — 2026-12-12

**Status: not approved for release.** Work Development owns build and publishing; Mr Dot owns independent QA. No app source, DNS, permissions or deployment changed in this check.

- **Verified on current production baseline:** Opened https://itlab.florinenache.com/ in a fresh Chrome tab without a sign-in prompt. Sites v82 shows a successful deployment (`appgdep_6b183990e6ec8191ace4091304ce6a4c`, source `31a2aef7a891740a95151901224de1b52ee234c4`). Opened BM522 Learning Map, ParkRide Mind Map, Visual flashcards and Exam preparation & quiz via the menu; the latter exposes the 90-minute mock and the separate 60-question button. This is a route smoke test, not a complete exam or resource audit. Green Helper launcher is green.
- **Failed rebrand criteria on current production:** Homepage, browser title and footer still identify the app as IT Lab 1; the header is teal, not academic red. “BM522 Exam Preparation” inside the exam route does not count as an app rebrand. No new release was tested.
- **Search evidence on v82:** Smart Search offered Scrum and a Scrum study guide PDF URL after typing `sc`. Green Helper matched `srum framework` to the Scrum lesson. Asking Green Helper “Please give me the Scrum PDF” returned the Scrum lesson as its main link, not the PDF. Verify direct open/download and relevant suggestions from the helper in the candidate; a title or link in autocomplete alone is not PDF verification.
- **Outstanding on the candidate:** small-phone portrait and landscape plus desktop; upgrade on existing iPhone/Android installs using synthetic saved progress, retaining origin, install identity and data; lessons/mind maps/practice/timed exam and PDF links, two-letter and misspelling cases; About audience and independent status, actual logo/icon/PDF/metadata audit, and real QR scan and old bookmark checks. A QR is currently visible; its printed/installed destinations have not been verified in this pass. No private dashboard or PC Doctor changes were made for this QA; both have separate Sites projects and successful deployments (dashboard v25 and PC Doctor v29), not full regression passes.
- **Next action for Work Development:** record the candidate and when published the exact URL, source commit and deployment ID here. Carry through the direct-PDF issue above. Provide a non-destructive installed-upgrade test route and rollback reference. Dot will retest the actual app, distinguish physical-device evidence from emulation, and only start Microsoft Store readiness checks (Windows install, privacy, support, content rights and real screenshots) after the public candidate passes. No refresh instruction or Store submission.

## Search visibility and release checks

- [BM522 Exam Preparation release 84 and SEO checklist](BM522-RELEASE-84.md)
- [Mr. PC Doctor release and SEO checklist (private GitHub access required)](https://github.com/Enache101/flor-the-pc-doctor/blob/main/docs/SEO-CHECKLIST.md)

## Shared product policy — 2026-12-12
Canonical [shared philosophy](SHARED-PRODUCT-PHILOSOPHY.md), [BM522 learning and responsibility](BM522-USER-RESPONSIBILITY-AND-LEARNING.md), and [PC Doctor safe usage](USER-RESPONSIBILITY-AND-SAFE-USAGE.md). Reuse bidirectionally with domain-specific safeguards; implementation and verification pending. No deployment changes.

## PC-087 — Integrated product vision and command centre (2026-12-12)
See [owner vision and team handover](PC-DOCTOR-PRODUCT-VISION-2026-12-12.md). Consolidates today's requirements, Mansion Philosophy, original Green Helper conversation-first interface and coordinated diagnostic engines. Work builds, Dot independently verifies. Demonstration only; real integration and release pending. Owner forwards team messages.

## [Independent QA] BM522 published rebrand v84 — 2026-12-12 evening

- **Passed in signed-out desktop Chrome:** canonical homepage and `/release.txt` served BM522 Exam Preparation, Project Management and marker 84. Header rendered academic red; the Green Helper button remained green. About identifies the LSST/BNU audience and says neither institution endorses or runs the resource. Sites publish: `appgdep_6b1d7250bfe08191a1827ff0dd2a079d`, source `fb7b4ed69b79f6acef984d1cbce8f73f262e3c0f`.
- **Passed sample learning paths:** opened BM522 Learning Map, ParkRide Mind Map and Visual flashcards; started the 90-minute mock and saw 90:00 (no submission). In Quick Smart Search, `sc` showed Scrum and its PDF. Green Helper matched `srum framework` to the Scrum lesson, and “Please give me the Scrum PDF” now returned the direct Scrum PDF plus download link. The actual 3-page Scrum document rendered in Chrome. This fixes the specific v82 helper failure, not a complete asset/curriculum audit.
- **Parity not passed:** the separately served legacy GitHub Pages `/it-lab-1/current/release.txt` still says 54. That is not evidence of what any specific Home Screen icon opens, and a redirect between hosts does not move browser-local progress. Physical iPhone/Android and existing install/cache upgrade with synthetic progress, legacy bookmark and decoded physical QR, and comprehensive branding/logo/asset audit remain open. No refresh instruction, Store sign-off or changes to app code, DNS, permissions, PC Doctor or the private dashboard.

### Legacy bookmark retest — 2026-12-13

In cloud Chrome the original GitHub Pages bookmark redirected within GitHub Pages to `/it-lab-1/current/` and opened the old **IT Lab 1** homepage. The served marker remained **54**. The custom domain opened **BM522 Exam Preparation** and served **84**, with the Green Helper present and a QR download link visible. This confirms the release split at the old bookmark; the QR image itself and existing iPhone/Android installations and saved progress were not verified. No refresh guidance or Microsoft Store sign-off; no changes to either app or deployment.

### Public QR verification — 2026-12-14

- **Passed:** Decoded the QR displayed on the actual public v84 home page (`student-qr-v10.png`, 656 × 656) and the file obtained via its Download QR control (`IT-Lab-Student-QR-v10.png`, 900 × 856). Both encode `https://itlab.florinenache.com/`. In cloud Chrome the public home opened as BM522 Exam Preparation without a sign-in prompt; its served marker was 84.
- **Still outstanding:** physical camera scan, including any printed/legacy QR, and in-place iPhone/Android upgrade preserving synthetic progress. The separate GitHub Pages release marker remains 54. No refresh recommendation, Store sign-off or change to the deployments.
