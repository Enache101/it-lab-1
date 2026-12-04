# Graph-first IT Lab homepage
2026-12-03 — owner approves direction, implementation pending.
Make IT Lab the root of an interactive learning network, with module branches and ParkRide as the central product within its project-management case study. Progressive disclosure: tapping a node reveals its child nodes locally, with inline explanations and meaningful cross-links. Support multiple levels, collapse, back, home, breadcrumbs, reset, pan and zoom. Landscape full-screen graph and portrait inline expandable view; rotation optional. Keep search, accessibility, private dashboard and essential navigation available. Use shared content source; preserve original content and routes until coverage, accessibility and mobile tests pass and owner approves removal. Prototype ParkRide first, then migrate homepage in stages. Do not merge divergent branches or change hosting without coordination. See INTERACTIVE-LEARNING-KNOWLEDGE-GRAPH.md and PARKRIDE-NETWORK-MOBILE.md. No application code changed in this record.

## Owner-approved mobile mind map reference — 2026-12-04, 09:14 UK

Use a connected visual tree in the **Learning Mind Map section of the green public student app**. The reference shows a dark green root and case-study nodes, pale green rounded module and topic nodes, and visible connecting lines. The instructional goal is that students can understand *why* a topic belongs under a module or case, not just see another list of buttons.

```text
IT Lab
├── BM522 · Project Management
│   └── ParkRide project
│       ├── Methodologies
│       ├── Scope
│       ├── Risk
│       ├── Stakeholders
│       ├── Cost
│       └── Quality
├── BM562 · Consulting
└── MG529 · Marketing
```

Show modules first. Tapping BM522 reveals ParkRide and its place in the module. Tapping ParkRide reveals its relevant topics; tapping a topic opens its explanation and lesson link directly beneath the node. Use short relationship cues where useful, e.g. **“ParkRide is the BM522 case study”** and **“Scope shows what ParkRide will and won’t deliver”**. Clearly distinguish parent–child lines from optional related-topic links. Keep additional verified topics and modules discoverable without showing every branch at once. The pictured branches are examples, not a complete syllabus. Do not imply ParkRide belongs to BM562 or MG529.

Acceptance: from the mobile menu, a signed-out first-time student can follow IT Lab → BM522 → ParkRide → Scope in small-phone portrait, tell how the four levels relate, and return one level without losing context. No forced rotation, horizontal clipping, or dependence on colour alone. Provide keyboard and screen-reader equivalent, then test on iPhone and Android in portrait and landscape. Preserve existing content, search, URLs and saved progress. This is a design acceptance note, not a release.
