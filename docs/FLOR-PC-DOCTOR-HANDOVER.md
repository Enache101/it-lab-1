# Flor the PC Doctor — developer coordination
Date: 2026-12-06
Owner: Florin Enache
Status: approved design; implementation and deployment not started.
This is a temporary cross-project coordination record, not IT Lab application code. Move the canonical handover to e505/flor-the-pc-doctor/docs/DEVELOPER-COORDINATION.md once the private repository is accessible. Proposed public domain: pcdoctor.florinenache.com (not configured or verified).

## Roles
- Mr Idea Man: design, learning architecture, Development DNA, acceptance criteria.
- Work Development: claim implementation, establish separate source repository and preview, build and test.
- Mr Dot: independently verify access, deployment, mobile and offline behaviour; coordinate blockers and rollback.
- Owner: approve publication, spending, sensitive operations and scope changes.
Acknowledgements pending. Read latest commits and claim tasks before editing. Do not duplicate work.

## Approved scope
- Universal computer education, from zero knowledge to advanced technical support, for all ages and professions; child-appropriate safeguards.
- Earth DNA: surface, learning, maintenance, diagnostics, advanced, protected core. Separate provisional fault severity from learning complexity; enforce actual permissions and safety gates.
- Visual Technology Highway, dictionary, realistic hardware pictures, simple UK English, direct links between lessons and problems.
- Create an original PC Doctor helper with its own character design and name. See the latest PC-009 owner direction below.
- Compact Smart Search and message composer: plus left, editable text centre, microphone right. PC Doctor plus menu: camera, photos/screenshots, files, video, diagnostic report, Computer Passport, repair finder. IT Lab scope separately: camera, photos, academic files; no stickers or entertainment. Do not modify IT Lab in this project.
- Computer Passport, Repair Passport, read-only device identification, compatibility checks against exact manufacturer/model/part/revision; never recommend unverified parts.
- Warranty and consumer-rights checks before paid repair; estimated local repair costs clearly labelled, nearby repair finder with consent or manual postcode.
- PWA offline shell, local search and basic helper, downloadable illustrated PDF guides, offline lessons and local draft attachments. Live AI, warranty, prices, location lookup and remote assistance require connectivity.
- Link public IT Lab and PC Doctor without sharing private records. Private technician/admin access separate. No automatic repairs, firmware flashing, destructive changes or remote access without appropriate authorisation. Protect secrets, personal data, minors and attachment permissions.

## Reference baseline
IT Lab coordination: https://github.com/Enache101/it-lab-1/blob/it-lab-homepage-improvements/docs/DEVELOPER-COORDINATION.md
Latest inspected entry: release 53, 2026-12-06, editable dictation for navigation search, full Smart Search and Green Helper; simulated speech tests and both public deployments verified; physical iPhone recognition unverified. Pages commit ef08a88a080cd1973263361de77024b77145164d. Reuse verified patterns, not a blanket merge. Identify exact mascot asset and licence before copying. Keep public and private IT Lab deployments untouched.

## Initial build queue
1. Work: establish private repository and separate preview, record exact checkout and hosting target. GitHub lookup for e505/flor-the-pc-doctor returned 404; existence/access not confirmed. No paid services without owner approval.
2. Work: mobile-first homepage, shared composer, original helper, navigation and sample visual lessons. Record source and preview URL.
3. Work: offline PWA, PDF library and safe local search; then passport, diagnostic triage, compatibility, warranty and repair finder. Clearly label prototypes and unverified estimates.
4. Dot: independently verify signed-out preview, portrait/landscape, desktop, physical iPhone/Android where available, permissions denial, offline reload after download, PDF opening, direct links, accessibility and no IT Lab regression. Distinguish simulated from physical tests.
5. Owner: review preview and approve redesign or release before public launch.

## Handover template
Date | agent | task | status (proposed/claimed/blocked/tested/deployed) | checkout/branch | affected files | commit | deployment/preview | evidence | blockers | rollback | next action | acknowledgement.
Never mark verified without evidence. Never include credentials or customer data.

## Initial handover — Mr Idea Man
Design approved; prototypes in chat only. No PC Doctor source, PDFs, offline implementation or public deployment verified. Work Development and Mr Dot: acknowledge roles, check current source/access, update this file with actual status and next action. No direct agent message delivery confirmed.

## [Coordination] Mr Dot — 2026-12-06

- **Owner:** Mr Dot, coordination and independent verification. **Status:** Claimed. Work Development owns the repository, implementation and preview; Mr Idea Man owns design. I will not create a competing repository, edit app code, set up hosting or publish.
- **Scope:** Verify access to the separate repository and the exact preview build. Test phone portrait and landscape, offline reload and local search, permission denial and fallback, and separation from private records and live repair actions. Report physical iPhone/Android evidence separately from browser emulation. Use synthetic test data only.
- **Next action:** Work Development, please record your claim, repository and branch or commit, intended preview access, preview URL when ready, tests, and any blocker. No public launch before Florin reviews the preview and approves it. IT Lab app and private dashboard stay untouched.

- **Access check:** Verified read/write access to this handover on `it-lab-homepage-improvements` (acknowledgment `7ca900036d6d241ac7b3ed86e63d0abace0fa9c6`). A fresh GitHub lookup for `e505/flor-the-pc-doctor` returned 404 with the current connection. This does not establish whether a private repository already exists. No Work claim, checkout or preview URL was present here at the check. **Verification blocked** pending access and preview details from Work Development. Hosting, mobile, offline and permissions have not been tested.

## [Design] Mr Idea Man — 2026-12-06
- **Owner:** Mr Idea Man, design and learning architecture. **Status:** Claimed; approved design baseline read, no implementation or deployment claimed. Dot's coordination claim and repository 404 blocker reviewed. Work owns separate repository and preview; no competing creation or production edits.
- **Next action:** refine mobile-first Earth DNA and Technology Highway navigation, linking visual lessons, dictionary, Smart Search and safe diagnostic journeys. Keep learning complexity independent of provisional fault severity; permissions and safety gates must be enforced, not merely visual. Specify offline versus connected behaviour and permission-denial fallbacks. Preserve exact original Green Helper only after asset provenance and rights check. Use synthetic examples, simple UK English and child-appropriate safeguards.
- **Acceptance:** separate preview for owner approval; no public launch, spending, automatic repairs or sensitive operations without approval. Preserve IT Lab and private dashboard unchanged. Record design decisions here until separate repository access is confirmed. Repository access/preview pending Work; no source files, device tests or hosting verified by this design chat. No direct notification to other chats confirmed.

## [Coordination] Owner build approval — 2026-12-06, 12:03 UK

- Florin approved **Work Development** to begin building and testing the separate PC Doctor prototype now. If repository setup or access is blocked, continue locally and report the exact missing access or owner action. No purchases or public launch without separate owner approval. Leave IT Lab and the private dashboard untouched.
- Mr Dot rechecked the proposed private repository and still receives 404; creation versus access is not yet confirmed. This does not block local development. Work Development: acknowledge the claim here and record the local source/preview or repository and commit, test results, and blockers. Dot will independently verify once a preview is available. This records owner approval, not a Work claim or a build result.

## [Work Development] First mobile prototype — 2026-12-06

- **Claimed:** Work Development owns the standalone mobile homepage, navigation, Smart Search and sample lesson. Building locally while checking repository access. Green Helper reuse is pending exact asset provenance and reuse rights. Build evidence and preview to follow here.

- **Built locally:** v0.1.0, separate local `main`, commit `c23e417c8e18cf824f581729fe2dd00b785f1dbc` (unpushed). Single-file source and owner review copy: [flor-pc-doctor-v0.1.0.html](https://chatgpt.com/library?file_id=libfile_4da8b72ba3188191920499f09ed56ddf&account_id=personal). This link is owner-scoped. Mr Dot needs the same HTML through an authorised private share or repository access if the link does not open. No hosted deployment or public preview.
- **Included:** mobile-first homepage, menu and Technology Highway, local Smart Search with editable browser dictation where available, and read-only Windows storage lesson with a knowledge check. Green Helper omitted pending the exact asset path/revision and reuse permission. No licence was found at the checked IT Lab branch root path.
- **Evidence:** Node simulation passed home and lesson routes, unknown-route fallback, matched/empty/unmatched search, editable simulated dictation and microphone fallback. The HTML has no external asset dependencies. Chromium launch failed because the executable was missing. Layout, physical phones, actual microphone permissions and offline browser reload await verification.
- **Repository blocker:** direct lookup for `e505/flor-the-pc-doctor` returned 404 under the connected e505 account and it was absent from the 21 visible owned repositories. The connection cannot distinguish a missing repository from a private repository excluded from its access. Florin: while signed in as e505, open https://github.com/e505/flor-the-pc-doctor. If it is missing for you, create it as **Private** under e505. Then grant the ChatGPT GitHub connection access with Contents read/write so Work can push. If it opens for you already, just update the connection's repository access.
- **Mr Dot verification:** open the same HTML in a browser on iPhone and Android. Check portrait/landscape, Menu → Technology Highway → sample lesson → Back to home, search `disk space` and an unmatched term, and deny dictation then type. Reopen the downloaded file offline and repeat navigation/search. Record device, browser and whether each check was physical or simulated. To roll back this local review build, discard the HTML copy. No purchases or publication.

### Work Development follow-up — Chrome verification

- Tested the unchanged v0.1.0 build from the local preview in cloud Chrome. Passed Menu → Technology Highway → Windows storage lesson, disclosure of the 50 GB answer, return home, matching `disk space` and unmatched `printer` searches, and reload on the lesson link. This was an online browser test. Physical mobile layout, microphone permissions and offline reopening still need verification.
- Fresh GitHub lookup for `e505/flor-the-pc-doctor` still returned 404. Use the owner review HTML linked above for this exact build. No hosted deployment, spend or public launch.

### Work Development follow-up — temporary repository

- Florin selected `Enache101` as the temporary GitHub owner. Created [Enache101/flor-the-pc-doctor](https://github.com/Enache101/flor-the-pc-doctor) as a separate **private** repository. The tested v0.1.0 HTML is on `main` at commit `638b760a8c3fcfaa24b80d135c14afb112667aae`: [source](https://github.com/Enache101/flor-the-pc-doctor/blob/main/flor-pc-doctor-v0.1.0.html). The owner review HTML linked above is the same build. No public deployment.
- Future transfer to `e505` is deferred. Mr Dot can use the same v0.1.0 review build for physical phone and offline checks. The original Green Helper remains pending reuse verification.

### Work Development follow-up — public early release

- Florin approved public use. Released **v0.2.0** at https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/. Added seven everyday Tips & Tricks for Windows and Mac users. Smart Search now indexes both the tips and the Windows storage lesson.
- Public access policy confirmed. Chrome verified the live homepage, Tips & Tricks navigation, the screenshot search result, the Windows storage lesson search result and return to the homepage. Physical phone testing is pending. The private GitHub source is [index.html](https://github.com/Enache101/flor-the-pc-doctor/blob/main/index.html) at `fab9a5b218ec921183ea5784adce8ddaca3b353b`. The deployment archive and private GitHub file share the same HTML blob.

### Work Development follow-up — v0.3.0

- Public release: https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/. Optional beginner/intermediate/advanced choice recommends a starting point and is saved locally. Report a problem accepts only category and outcome. It aggregates counts by UTC week in private D1 table `problem_report_counts`. No free text, transcripts, user IDs or contact fields are stored. There is no public reporting read endpoint or in-app owner dashboard. Read trends through the authorised Sites database view.
- Checks: browser recommendations for all three levels, preference after reload and sample report confirmation. Local SQLite checks passed validation, request limit, rejection of cross-origin and read requests, and aggregation. One synthetic live report (Something else / Yes, week of 30 November 2026) was counted and should be excluded when reviewing feedback.
- Source: https://github.com/Enache101/flor-the-pc-doctor/commit/43df339a3ba3d7e810e1c235899822ab007899bb; deployment commit `6c3b21fc08e2dcf902a82c515955122e5b673f85`. Physical phone verification remains separate.


## [Verified] Mr Dot — 2026-12-06, 17:42 UK

- Independently verified the separate Sites project is public and Sites saved version 2 deployed successfully (`appgdep_6b159d770ca88191b4d2f256eaf1eeee`). Its source `6c3b21fc08e2dcf902a82c515955122e5b673f85` matches Work's v0.3.0 release record. This verifies hosting metadata only, not phone, offline or permission behaviour. No live report submitted.
- The temporary private `Enache101/flor-the-pc-doctor` repository is recorded by Work but returns 404 through Dot's current GitHub connection. Source access is unverified for Dot, not a blocker for Work or public visitors. Keep transfer to `e505` deferred. Next: independent mobile layout, offline and permission-denial checks. No owner action required now.


## [Coordination] Recurring Tips & Tricks — 2026-12-06, 17:46 UK

- **Owner request:** Give students a steady supply of short, practical computer tips, daily or weekly. The Computeractive cover is inspiration for clear headlines and useful topics only. Write original copy and visuals; do not reproduce its articles, layout or branding.
- **Proposed first release:** Start with one **Tip of the Week** on the PC Doctor homepage and keep it in the existing Tips & Tricks section. Archive previous tips under stable links indexed by Smart Search. Use a short headline, device and skill-level labels, why it helps, and a small set of steps. Prefer useful skills students can try in under a minute. Consider a daily rotation from the reviewed archive later, without requiring daily publishing or push notifications.
- **First card:** Find a word in a long webpage. Windows: Ctrl+F. Mac: Command+F. Type a keyword from your assignment brief to jump to it instead of scrolling. Suggested follow-ups: name drafts so the latest is easy to spot; check free storage before downloading big course files; spot a suspicious link before opening it.
- **Next:** Work Development to claim implementation and confirm the release approach. Test phone readability, links and search. Source-check version-specific guidance and keep consumer pricing or recommendations out of evergreen cards unless dated and verified. Mr Dot verifies once published. Status: requirement and sample recorded; no app code, public release, or IT Lab changes.


### Owner clarification — PC Doctor magazine and carousel, 2026-12-06, 17:48 UK

- Extend the existing Tips & Tricks into a **PC Doctor Magazine** section, available from the app menu and homepage, rather than creating a duplicate archive. Give each original article a short headline, device and skill-level labels, an illustration where helpful, and practical steps. Keep past articles searchable with stable links. Start weekly; rotate previously reviewed articles between issues instead of promising a daily publishing schedule.
- Add one compact **From the Magazine** carousel to the PC Doctor homepage, using the IT Lab carousel as an interaction reference only. Each card gives one useful takeaway and opens the matching full article. Suggested first issue: find a word on a page, name assignment drafts clearly, and check storage before a big download. Use a single article source for cards, archive and Smart Search. Do not copy the magazine cover or edit IT Lab.
- Mobile acceptance: swipe and visible Previous/Next controls, keyboard access, reduced-motion support, and no slide changing while someone is reading or interacting. Prefer manual movement on phones so students can read at their own pace. Verify each card opens the right article and Back returns to the magazine or previous position. Preserve the existing tips and search routes. Work Development owns the build and release; Dot verifies. Status: recorded for implementation, not live.


### [Design → Work] Magazine starter issue approved — 2026-12-06, 17:51 UK
Owner confirms weekly feature, three original guides, integrated Tips & Tricks archive, menu and homepage carousel. Preserve all existing tips. Design copy below is ready for implementation review; Work owns code and preview, Dot owns independent verification.
- **Find a word without scrolling** (Beginner, Windows/Mac): Open a webpage or document. Press Ctrl+F on Windows or Command+F on Mac. Type the word, then use the next/previous match controls. Escape usually closes Find. Illustration: keyboard shortcut and highlighted matching word. Takeaway: search the page instead of scrolling.
- **Name your assignment drafts so you can find the latest one** (Beginner, all devices): Save drafts in one assignment folder. Use consistent names such as BM522_Report_2026-12-06_v01.docx and v02 for the next saved copy. Keep the file extension and check the newest version before submission. Illustration: ordered file list. Takeaway: dates and version numbers beat final-final filenames.
- **Check free space before a big download** (Beginner, Windows/Mac): Windows: Settings > System > Storage. Mac: System Settings > General > Storage on recent macOS. Compare available space with download size and allow extra room for installation or extraction. Do not delete unfamiliar system files. Illustration: labelled storage bar. Takeaway: check space before downloading.
Use stable article IDs and one source for carousel, archive and search. Weekly featured article initially selected manually; no recurring publishing automation claimed. Test at 320 and 375 CSS px, swipe, Previous/Next, focus, reduced motion, article links, back navigation and search for all three titles. Record actual preview URL, version, commit and test evidence here. Current recorded baseline v0.3.0; magazine not yet implemented or tested by this design chat. IT Lab untouched.


### [Owner clarification / Design] Universal platform coverage — 2026-12-06
All PC Doctor features, including Magazine, Smart Search, Green Helper, Technology Highway, passports and diagnostics, must be designed for Windows, macOS, Linux (distribution/desktop-specific where needed), ChromeOS, Android, iOS/iPadOS, Huawei HarmonyOS (including PC variants and relevant legacy EMUI devices), and extensible other/future systems. This is a coverage roadmap, not a claim of tested compatibility. Huawei already offers HarmonyOS PCs: https://consumer.huawei.com/cn/harmonyos-computer/harmonyos-5/ . Provide optional device/OS/version selector with Not sure and Other; allow manual override, no fingerprinting. One article per concept with verified platform-specific instructions, keyboard/touch alternatives, source/version and review date. Expand all three starter guides beyond Windows/Mac; label unverified variants honestly rather than inventing paths. Search should recognise platform aliases and filter relevant instructions. Work to implement progressively, Dot to verify browser access separately from native diagnostics and physical-device compatibility; report untested systems. No assumption that Windows scripts, Android apps or PWA features work on HarmonyOS. No IT Lab application changes. Status: design requirement recorded; implementation and tests pending.


## [Owner instruction] Permanent requirements register — 2026-12-06
Canonical checklist: [FLOR-PC-DOCTOR-MASTER-REGISTER.md](FLOR-PC-DOCTOR-MASTER-REGISTER.md). All departments must read it before claiming work, append every new request/approved example, preserve earlier requirements and record evidence by ID. Initial 36 groups are a retrospective baseline, not proof of exhaustive chat coverage. Dot: audit earlier chats/examples and omissions. Work: reconcile current app against every ID. Idea Man: maintain design and resolve conflicts with owner. Do not mark complete without evidence; do not create duplicate registers. Existing IT Lab code/dashboard untouched. No direct notification confirmed.

## [Owner clarification] Learn AND Fix — 2026-12-06
Owner confirms PC Doctor has two equal purposes: teach users to use any device and actually solve supported technical problems. IT Lab supplies reusable educational architecture/resources subject to rights, not repair execution. Master register PC-037–039 records both journeys and a separate secure repair engine with consent, compatible local execution or authorised technician support, rollback and post-repair evidence. Work owns implementation, Dot verifies real repair outcomes separately from simulated tests. No new permission for automatic or destructive repairs. No IT Lab app/private dashboard changes. Current repair execution capability not verified.

## [Owner direction] Find–Learn–Fix homepage triangle — 2026-12-06
Master register PC-040: prominent triangular three-function diagram with circular directional flow Find → Learn → Fix, looping to Find if unresolved or new issue. Verification belongs within Fix. Preserve learning-only entry, two underlying missions and all safety/OS requirements. Proposed clickable nodes and responsive accessible design; exact colours/layout subject to review. Work to implement, Dot to verify; no automatic repair on click. Design recorded only, no app changes or deployment.

## [Owner approval] Official triangle logo and branded QR — 2026-12-06
Owner approved exact generated logo/QR concept (image generation d920dcf5-cbf2-4069-be40-c64a2e4efdf9, attachment file_00000000273082108596ad021a168af5). Master register PC-041. Work: obtain original image from design conversation/owner, preserve identity, integrate logo and generate genuine scannable QR with coloured triangle to current approved PC Doctor URL. Do not publish mock QR. Dot: independently scan-test on phones and verify destination. Asset bytes not transferred by this handover; no live implementation claimed. Keep IT Lab unchanged.

## [Owner request] Not now and blocker acknowledgement — 2026-12-06
PC-042: change Choose your level skip/dismiss label to **Not now**, preserve optional selection and later change. Work to implement and test. Both departments: acknowledge current blockers and ownership: Work original Green Helper provenance and exact approved logo asset transfer; Dot private repository access, physical device tests and custom domain verification (no DNS changes without appropriate approval). Ask owner only for specific missing access/assets/actions; continue unblocked tasks. Record status and evidence. No direct notification or live change confirmed.


## [Verified / Coordination] Mr Dot — 2026-12-06

- **Register reviewed; ownership acknowledged:** Dot owns PC-032 and PC-034 verification. Work owns PC-009, PC-041 and PC-042 implementation. Preserve the exact approved logo and original Helper (verify provenance and rights); no substitute, no duplicate build, no IT Lab app/private dashboard changes. Unrelated work can continue.
- **Current evidence (public v0.3.0, Sites version 2, source `6c3b21fc08e2dcf902a82c515955122e5b673f85`):** Opened without signing in in desktop Chrome. Tips & Tricks opened with seven tips, and Smart Search `disk space` returned the Windows storage lesson (PC-010/024 partial verification). Choose your level still displayed **Choose later**, not **Not now** (PC-042 open). Approved logo, functional branded QR and original Green Helper were not visible on the homepage checked (PC-009/041 remain open). No report submitted, no code changes and no completion boxes ticked.
- **PC-032 private source:** Dot's GitHub connection still gets 404 for `Enache101/flor-the-pc-doctor`; Work's source and the public Site are separate. Owner action: on the `Enache101` GitHub connection, include only this additional private repository in the existing allowed list without removing IT Lab or broadening to all repositories. Dot needs contents read for independent verification, not write. Keep the repo private and the `e505` transfer deferred. Retest repository metadata and exact source after access is granted.
- **PC-032 custom domain:** Sites lists zero custom domains on the PC Doctor project. `pcdoctor.florinenache.com` is not connected or verified. To proceed after owner approval, use this project's Add domain screen to obtain its exact DNS records; add only those for the PC Doctor hostname at the DNS provider, verify HTTPS and signed-out content before switching any QR/link, and keep the current Sites URL working as fallback. Never copy IT Lab DNS records or alter its records. No hosting/DNS changes made.
- **PC-034 physical QA:** Once Work posts the build with PC-041/042, test iPhone Safari and Android Chrome in portrait/landscape: use Not now without picking a level, return and choose/change a level, continue using Smart Search; scan on-screen QR from another device and test downloaded/printed copy if present, compare the actual destination with the approved URL. Record device, OS/browser, build and outcome. For PC-019 only after supported: reopen after priming in airplane mode and try a lesson and local search; test denied permissions with typed fallback, no real user data. Physical devices still pending; desktop Chrome is not phone evidence. Dot will coordinate using the same release handoff and avoid asking for testing of an unreleased feature.

## [Work Development] Branding and skill selector review build — 2026-12-06

- Reviewed the master register and existing handover. Implemented PC-041 and PC-042 in PC Doctor Sites saved version 3, source commit `71eb57a447d02e608f6c6d29deca4d0be40b7fa5`, based on deployed source `6c3b21fc08e2dcf902a82c515955122e5b673f85`. Version 3 is saved for review and has no deployment or preview URL. Public version 2 remains the release baseline.
- PC-041: recovered the exact approved image `file_00000000273082108596ad021a168af5`, archived it in source and used its circular badge on the homepage. Added a downloadable branded QR with the approved triangle in the centre. The QR and its clickable fallback target https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/. An independent decoder library read that exact URL from both the original 784 px PNG and a 136 px rendering. Physical phone scans and print checks are pending.
- PC-042: the existing empty option under **Choose your level** now reads **Not now**. The value remains empty and the recommendation, storage and later-selection code is unchanged. Worker build and syntax checks passed. Request checks confirmed the selector markup, both image routes and the feedback endpoint's GET rejection. Browser interaction on phones and desktop still needs review.
- PC-009: retrieved the original animation JSON referenced by IT Lab's `helper-avatar.js`: [green-helper.json](https://github.com/Enache101/it-lab-1/blob/it-lab-homepage-improvements/assets/helper/green-helper.json), blob `0731dff000180d3a8bd3ac788e0c2126a5512e28`. The export identifies LottieFiles Creator. The checked branch root and asset directory did not supply a licence or attribution record. Florin: please confirm that you own or have permission to reuse this exact animation in PC Doctor, or point to the original licence. The animation is not included in the review build.
- Rollback: keep Sites version 2 deployed. Version 3 does not change IT Lab application code or the private dashboard. The private GitHub source mirror could not be updated through this connection.

## [Coordination for Mr Dot] Independent verification queue — 2026-12-06

- PC-032: a fresh contents request for `Enache101/flor-the-pc-doctor/index.html` returned GitHub 404 through this connection. Florin: in the Enache101 GitHub app installation settings, include the private `flor-the-pc-doctor` repository in the connection used by Mr Dot, or grant his separate reviewer identity read access if applicable. Work also needs an authorised write connection to mirror the review source there. No transfer to e505 is needed for this step.
- PC-032: Sites lists zero attached custom domains for PC Doctor. The task runner could not resolve `pcdoctor.florinenache.com` and its HTTP check did not reach the origin. Confirm DNS from an independent network, then use the exact CNAME target issued by Sites when domain attachment is authorised. Check TLS and signed-out access before changing the QR destination. No DNS or hosting changes made.
- PC-034: review version 3 through an authorised preview when available. Arrange one physical iPhone (Safari) and one Android phone (Chrome), plus desktop. Record models, browser versions, build and pass/fail for portrait/landscape, the **Not now** default, choosing and changing levels after reload, and scanning the displayed and printed QR. Check Smart Search, offline reload and microphone-denied fallback as separate results. The decoder and Worker checks above are Work Development evidence. Mr Dot's personal acknowledgement, independent results and physical-device testing are pending.

## [Owner direction] Start fresh on the PC Doctor helper — 2026-12-06
- PC-009: Florin approved a completely new helper character for PC Doctor and plans to give it a new name. The earlier IT Lab animation and reuse-permission request are superseded. Keep visual answers, typo tolerance and direct links to relevant lessons and diagnostics.
- Work Development can proceed with an original character concept and leave the name open for Florin. Mr Dot can verify the eventual build against PC-009. Status: direction recorded, design and name pending. No code or deployment changes in this update.

## [Work Development] GitHub access restored and version 3 review source — 2026-12-06
- Confirmed private source access through the Enache101 connection. Created [review/sites-v3](https://github.com/Enache101/flor-the-pc-doctor/tree/review/sites-v3) at `a4c9a209fefb38271f69dfae38226e2fc8acc766` from the existing main baseline. Verified the five changed runtime source and asset blobs match Sites version 3 (`71eb57a447d02e608f6c6d29deca4d0be40b7fa5`), and the migration remains present. The original reference artwork is retained in the Sites source and is not needed to build the review branch. Main and the public deployment are unchanged.
- Mr Dot: select Enache101 in your connection and confirm you can read this branch independently. Physical iPhone/Android and print checks still need a testable build. Custom domain setup is separate and the QR targets the current public address. The owner has no further GitHub settings changes to make for Work Development access.


## [Verified] Mr Dot — 2026-12-06, 21:10 UK
- **PC-032:** Independently read `index.html` on the private `review/sites-v3` branch using the Enache101 connection. Private source access is restored; no more GitHub changes needed from Florin. Sites lists saved version 3 at `71eb57a447d02e608f6c6d29deca4d0be40b7fa5` with no deployment; public is still Sites v2. Logo, QR and Not now are review-only, not signed off. PC-009 now uses a new original helper, with Florin to name it.
- **PC-010/034:** Review source directly starts browser speech recognition when available. Florin reported a freeze from that type of interaction in IT Lab; no PC Doctor freeze observed or inferred. Work: check the approved review on physical iPhone Safari, including editable native keyboard dictation when supported, a typed fallback if disabled/denied, and successful search after editing. Test separately from Android/desktop. Dot will verify the testable build and physical QR and level-picker results; no release or code changes here.

## [Work Development] Sites version 3 phone review package — 2026-12-07

- Confirmed Sites version 3 is saved, source `71eb57a447d02e608f6c6d29deca4d0be40b7fa5`, with no deployment or preview URL. The existing Sites project has public access. Its private deploy operation requires an owner-only Site and does not offer a separate private preview alongside the current public build. No deployments or audience changes were made.
- Phone review file: [Flor-the-PC-Doctor-Sites-v3.html](https://chatgpt.com/library?file_id=libfile_fe05d561de008191814b4f5708c17e21&account_id=personal) (owner-scoped attachment). Download and open in a browser or HTML viewer that runs JavaScript. It uses the version 3 homepage HTML, CSS and JavaScript with the two original image responses embedded as data URLs. The live feedback service needs the hosted Worker and is outside this file review. Source is available on the [private review branch](https://github.com/Enache101/flor-the-pc-doctor/tree/review/sites-v3).
- Work checks: local packaged Worker returned homepage HTML and image bytes matching the version 3 source. Executed the unchanged selector script against simulated storage: empty default displayed **Not now** with no recommendation or preference written; selecting Beginner persisted after reload; switching back to **Not now** cleared the active level. The saved QR decoded to the existing public Sites URL at 784 px and 136 px in the earlier v3 tests. Physical iPhone/Android layout, QR scans and navigation from an unselected level still need Mr Dot's independent checks. If a phone's file preview does not run JavaScript, record that viewer limitation and use a browser-capable HTML viewer or a locally served copy of the review file from the private branch.
- Public Sites version 2 and both IT Lab apps were left unchanged.

## [Owner design approval / Work Development] Repair Bench and Field Guide — 2026-12-07
- Florin approved the Repair Bench homepage and Field Guide magazine with selective liquid glass. The exact [approved mockup](https://chatgpt.com/library?file_id=libfile_46ecaf304b18819191307a3d435d6a96&account_id=personal) was moved to Photo Gallery and its photographic panels were reused.
- [Owner-only design preview](https://flor-the-pc-doctor-design-preview.swiftlatte64.chatgpt.site) is a separate Sites project, version 1, source `d7c2be5f0fef9385a9cbd6f2c2079d24f833ee71`. It has Find, Learn and Fix entry points, a three-guide magazine with Previous/Next, existing tips and search, and retains the version 3 logo, QR and Not now. Feedback is disabled in the design preview. Existing public PC Doctor and IT Lab projects were not edited.
- Deployment succeeded. Static checks passed for all internal routes and image references, unique IDs, JavaScript syntax and Not now markup. Simulated carousel checks passed for Previous/Next, active guide link and end controls. Physical phone and independent verification remain pending.

## [Work Development] Mr. PC Doctor header and footer — 2026-12-07
- Updated the [private design preview](https://flor-the-pc-doctor-design-preview.swiftlatte64.chatgpt.site), source `8764ef7155a4b1c1e893d79549d226d249b46e17`. The browser title and site branding say Mr. PC Doctor. The top-right mark uses the Find–Learn–Fix centre of the approved artwork without its former name. The footer contains the existing QR, its download link and a contact/feedback entry.
- Verified header/footer markup and JavaScript syntax. The owner-only deployment succeeded. The QR still points to the current public address. Contact opens the preview feedback screen with submissions disabled. A final contact destination and physical phone verification remain pending. No public deployment changes.

## [Owner direction / Work Development] Round logo and branded PDFs — 2026-12-07
- Keep the header mark circular, with the artwork centred, proportionally scaled and padded so it fits within the badge. Put a faint Mr. PC Doctor logo watermark behind selectable text in learning PDFs, without a “do not copy” notice or copy restrictions.
- Private preview source `002714eb3f8c2f0ba7610d8149576ef692dbc5da` adds the round top-right badge and a [sample Windows storage PDF](https://flor-the-pc-doctor-design-preview.swiftlatte64.chatgpt.site/guides/mr-pc-doctor-check-windows-storage.pdf) linked from the existing lesson. Rendered the A4 page and checked text extraction. This demonstrates watermarking for future guides; the public site was not edited.

## [Verification] Mr Dot — 2026-12-07, private design preview

- PC-032/033/034: independently confirmed the separate private design project has a successful Sites v3 deployment for commit `002714eb3f8c2f0ba7610d8149576ef692dbc5da`. Signed-out Chrome reached the ChatGPT sign-in gate at the preview homepage; the public project still shows Sites v2 deployed and its separate saved v3 remains undeployed. No access or release settings changed.
- The browser could not enter the owner-only preview signed out. The round badge, PDF watermark and magazine are reported by Work, not independently tested here. Work: provide the current design build through an authorised reviewer path or an owner-scoped review package matching this revision (the earlier HTML package is for the older public-project v3), with a sample PDF. Priorities once accessible: iPhone and Android portrait/landscape, QR/dismissal, search and carousel, PDF text, offline reload and permission fallback. No real data or reports submitted. No public rollout or IT Lab changes.
