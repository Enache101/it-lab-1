# Reusable application development blueprint
Version 1.0 — 2026-12-03
Derived from IT Lab 1 planning. Requirements are not evidence of implementation.

## Delivery sequence
1. Inventory existing repositories, deployments, domains, features and permissions. Identify canonical source and URL. Back up before changes; never delete or transfer without approval.
2. Separate public learning/content from authenticated administration. Enforce permissions server-side; keep private data out of public assets.
3. Build responsive navigation, accessible theme controls (Light, Dark, System), high contrast, text scaling, visible arrows, keyboard and screen reader support, touch targets at least 44 CSS px. Test older devices and projectors. Respect reduced motion.
4. Build access and sharing: stable URL, verified QR with quiet zone and optional tested logo, clickable/tappable card, visible URL, copy/share/download, device-specific PWA installation guidance and fallback.
5. Build modular content: overview mind map, topic branches, definitions, approaches, advantages/disadvantages, consistent visuals, flashcards, quizzes, narration, back/next navigation.
6. Build update lifecycle: red one-second gentle pulse only when update available, solid red for reduced motion, amber during update, green after success; preserve user progress and handle errors.
7. Add creator attribution, stable link, version and copyright year; use contact request approval rather than exposing personal numbers. Secure backend, consent, minimal data, spam controls, retention and owner review.
8. Add private administration only after public core is stable: roles, groups, booking conflict prevention, assignment checks, export, integrations and feedback.
9. Audit original and third-party rights, licences, trademarks, privacy and terms. Keep restricted materials private; create original educational resources independently. No implied institutional endorsement.
10. Test, commit, deploy, verify public access in signed-out browser, verify mobile/desktop and accessibility. Record evidence and rollback instructions.

## Operating rules
One feature at a time; reuse existing code; free-first; no purchases without approval; no destructive changes without approval. Avoid duplicate agents editing the same deployment. Use meaningful milestone reports, not repetitive checks. Distinguish proposed, implemented, tested and deployed. Never claim completion without evidence. Keep secrets, personal contact numbers and student records out of repositories. Maintain dated commits, change log and checklist. For each new app adapt this blueprint to its requirements, not blindly copy private data or branding.

## IT Lab 1 specific backlog (2026-12-03)
- [x] Restore signed-out public access at https://itlab.florinenache.com (verified 2026-12-03; see [Development DNA](DEVELOPMENT-DNA.md#2026-12-03--public-student-domain-cutover-and-next-handoff)).
- [ ] Check legacy URLs and redirect where possible. Keep the classroom dashboard separate and restricted.
- [ ] Separate public student learning from protected future admin.
- [ ] Complete branded QR, green-to-red access link, enlargement, download/share and installation options.
- [ ] Top-menu theme selector, contrast fixes, accessible arrows, responsive layouts.
- [ ] Preserve 14 existing menu sections; add Mind Map Overview as 15th, near top.
- [ ] Complete methodologies and scope management content, interactive branches, visual dialogue flashcards, films, quizzes, mock exams, rotating banner.
- [ ] Update button lifecycle and reduced-motion support.
- [ ] Creator footer and version display.
- [ ] Private contact request approval, acknowledgement, spam protection and optional future business messaging.
- [ ] Responsive green helper, remove redundant icon, licensed British/American male/female voices, gestures.
- [ ] Future admin: roles, group codes, booking, assignment review, meetings, Microsoft 365, exports, feedback.
- [ ] Rights audit, privacy, terms, backups, signed-out and device testing.
Previously reported work: GitHub development branch, homepage animation and shortcuts committed; QR and contact prototypes designed separately. Live deployment and current canonical source not verified by this record.
