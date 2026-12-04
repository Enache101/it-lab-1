# Development DNA — Engineering knowledge log
Created 2026-12-03. Companion to APP-DEVELOPMENT-BLUEPRINT.md.

## Mandatory practice
For every meaningful feature, defect, failed attempt, decision or deployment, append a dated record in the same change or a follow-up commit. Record symptoms, environment, evidence, root cause (or unknown), attempted fixes, solution, verification, rollback, reusable lesson and status. Preserve history; correct errors with dated amendments. Never include credentials, private contact details or student records. Record unresolved issues honestly. Future maintainers should read this file and the blueprint before starting, and update both as lessons become reusable.

## Initial records
| Issue | Evidence / lesson | Resolution / status |
|---|---|---|
| Multiple website versions | User reported different mobile and desktop appearances and missing features. | Identify canonical deployment and redirect controlled legacy URLs; unresolved. |
| Public domain requires ChatGPT login | User screenshot and repeated reports. Root cause not established. | Investigate hosting and DNS; verify signed-out access before sharing. Open. |
| QR code sharing | Static image is scannable but not inherently clickable. | Use verified QR plus linked access card and visible URL; prototype reported, live deployment unverified. |
| QR branding | Logo overlays can interfere with decoding. | Use high error correction, quiet zone and decode tests after overlay. Pending. |
| Dark mode contrast | User observed black arrows and text on black background. | Theme-aware semantic colours, contrast checks, Light/Dark/System selector. Pending. |
| Mobile navigation | User reported missing mind map and difficult scrolling. | Add explicit Mind Map Overview menu entry and back/next navigation; test small screens. Pending. |
| Update visibility | User requested noticeable update button. | One-second gentle pulse with reduced-motion fallback and explicit status text. Pending. |
| Contact privacy | Direct messaging links expose number and cannot enforce preapproval. | Protected contact request queue and owner approval; backend pending. |
| Repeated progress checks | User reported concern about credit consumption without implementation. | One feature at a time, evidence-based milestones, avoid parallel edits and duplicate checks. |
| Deployment claims | Development commits do not prove public deployment. | Distinguish designed, implemented, tested, deployed and verified; retain commit and test evidence. |

## Entry template
- Date / feature / issue ID:
- Symptoms and reproduction:
- Environment and evidence:
- Root cause (confirmed or unknown):
- Attempts and outcomes:
- Decision and rationale:
- Solution and commit:
- Verification and remaining limitations:
- Rollback:
- Reusable lesson:
- Status:

## 2026-12-03 — Public student domain cutover and next handoff

- **Symptom:** `itlab.florinenache.com` returned a ChatGPT sign-in page for signed-out visitors. The separate public learning deployment opened without an account.
- **Confirmed cause:** the custom hostname was attached to the restricted classroom dashboard in ChatGPT Sites, not the public learning deployment. Making the dashboard public was rejected as unsafe because admin functions and student records must remain private.
- **Changes:** backed up the Site bindings and DNS settings. Verified the separate classroom URL still required sign-in. Removed only the old hostname binding and attached the hostname to the existing public learning Site. Florin replaced the two Site-provided TXT verification values in Hostinger. The `itlab` CNAME remained unchanged. The classroom Site's audience and the other DNS records were not changed. No app code was deployed from this GitHub branch for the cutover.
- **Observed transition:** the first check returned HTTP 404 while Sites was applying the new binding. Waited for the host to finish; no further DNS changes were needed.
- **Verified result:** Sites reported the new domain and SSL active. Signed-out Chrome opened [the public BM522 Learning Map](https://itlab.florinenache.com/#bm522Map) and expanded **Methodologies and Approaches** to show Agile, Waterfall and Kanban. The owner was notified. The separate classroom dashboard remains restricted. Physical-phone, installed Home Screen, QR-scan and other legacy-address checks are not part of this verification.
- **Rollback:** keep both Sites and their audience settings intact. If a rollback is needed, first coordinate with Florin, reattach the hostname to its former restricted Site only if authorised, and check the newly issued DNS instructions before restoring service. Verification values can change on reattachment. Do not publish the classroom dashboard or commit its records.
- **Reusable lesson:** confirm which deployment actually serves the hostname, preserve private admin access, capture a rollback baseline, and prove public behaviour in a signed-out browser. A Git commit or an active HTTPS certificate alone does not prove the correct site is live.
- **Status:** canonical public access **verified**. This dated entry supersedes the initial open public-login row above, not the wider consolidation, QR or device-testing backlog.

### Shared handoff — one change at a time

1. **ParkRide mind map — next, implementation not verified.** The live map currently uses BM522 Project Management / the IT Lab booking-system example. Reuse the existing published map and the ParkRide material already developed; do not build a second map or duplicate lesson assets. First reconcile the source for the public Sites release with the GitHub code. Then make ParkRide the centre, preserve existing menu and return navigation, and test the branch links on narrow and desktop layouts before publishing. See [ParkRide requirements](PARKRIDE-MIND-MAP.md).
2. **Smart Search — after ParkRide, implementation not verified.** Reproduce with `methodology` and `types of methodology` on the canonical public site. Index public content only and verify that a result opens the correct lesson or map branch. See [Smart Search requirements](SMART-SEARCH.md).
3. **Coordinate before editing.** Use this branch as the shared requirements and evidence log. At this check it diverged from `main` (9 ahead, 73 behind before this entry); no open PR was returned. Do not merge it wholesale or deploy it as-is. Before starting an implementation, record the task, target checkout/deployment, working branch or PR, and what you expect to touch. Coordinate if someone already owns those changes. Record commit, live URL, tests, and limits separately.
4. **Reference:** Florin reports that [Diagram Design](resources/DIAGRAM-DESIGN.md) has been starred for later. It was not adopted or tested as part of this work.

## ChatGPT release update — 2026-12-04

- **Handover received.** ParkRide was built first and published to the existing green public Site as v7 (`08d2394ac59a96735f3ef5cddcf846ea53d2d68f`, deployment `appgdep_6b126ef7116481918288a41e8275cdbd`). On the canonical site, Chrome without sign-in opened the route, expanded People and team formation with Enter and followed a link to Monitoring and exceptions.
- **Smart Search live.** Published second as Sites v8 (source `2792c6ee22a49c01fc8d822c7c07f1ddd55124da`, deployment `appgdep_6b126fa47288819191a8aea4a8379674`). The public site previously had a reading-guide filter but no app-wide search. Smart Search indexes the public BM522 lessons, ParkRide case notes, reading guides, flashcards, practice questions and learning games. Source: `dist/index.html`, `dist/assets/parkride.js`, `dist/assets/smart-search.js`, `dist/sw.js`. Separate Pages film transcripts were not ported or indexed in this release.
- **Verification.** On `https://itlab.florinenache.com/` in Chrome without signing in, “types of methodology” ranked Methodologies and Approaches first, followed by Agile, Scrum, Waterfall and Kanban. The Agile result opened the exact BM522 branch. Local checks also covered uppercase, alias, typo, empty and no-result cases. Physical-phone, rotation and screen-reader tests remain open.
- **What students see on refresh.** Dashboard menu includes 🚲 ParkRide Mind Map and 🔎 Smart Search. ParkRide expands directly under the chosen topic; Smart Search also has a welcome-page shortcut. Public v7 is the rollback for Search, v6 for both releases. No changes to the red dashboard, domain or access settings.
- **Next / decision.** No current blocker or owner decision. Graph-first homepage and optional landscape network view remain design work. SHARE-02, UPDATE-01 and CONTACT-01 (exact creator credit, owner approval before WhatsApp) remain queued. Mr Idea Man can continue design; Mr Dot can independently verify v8 at the custom address. Please avoid parallel edits to these files without a claim.
