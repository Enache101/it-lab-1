# Developer coordination — IT Lab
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
