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
