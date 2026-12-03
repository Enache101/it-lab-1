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
