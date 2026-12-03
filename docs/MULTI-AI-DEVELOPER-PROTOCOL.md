# Multi-AI Developer Collaboration Protocol
Version 1.0 — 2026-12-03
Companion to DEVELOPMENT-DNA.md, APP-DEVELOPMENT-BLUEPRINT.md and REUSABLE-APP-FRAMEWORK.md.

## Purpose
Enable two or more AI developers to cooperate on one project without relying on the owner to remember or relay every instruction. GitHub is the durable asynchronous source of truth, not a live agent messaging service.

## Starting a new project
1. Owner defines objectives, budget, permissions and approval boundaries.
2. Create a project-specific DEVELOPER-COORDINATION.md and link the reusable blueprint and DNA.
3. Give each agent the repository, branch and coordination link; ensure each has appropriate access and acknowledges responsibilities.
4. Inventory actual deployed source and current state before editing. Assign unique task owners and dependencies. Use separate feature branches where possible.
5. Before editing, record task claim, agent, branch, base commit, target deployment, intended files and tests. Resolve overlapping claims before proceeding.
6. Record progress, failed attempts, blockers, decisions and evidence. Do not expose secrets or personal data.
7. Review changes, test, merge only with appropriate approval, and coordinate deployment ownership. Verify actual public deployment independently of source commits.
8. Record handover, commit IDs, test results, rollback and reusable lessons. Release task claims when finished or explicitly reassigned. Preserve history and use dated corrections.
9. Agents must actively read the coordination file when starting or resuming; it does not automatically notify or wake them. Use supported notifications or scheduled checks only when configured.
10. Scale by assigning roles such as feature development, hosting, accessibility, security, QA and documentation. Keep one accountable owner per task; owner retains final approval.

## Task record
Task ID | agent | status | branch/base commit | files | dependencies | target | evidence | next action | last updated.
Statuses: proposed, claimed, blocked, implemented, tested, deployed, verified, handed over.
No duplicate claims or blanket merges from divergent branches. No purchases, destructive changes or material scope changes without owner approval. Use least privilege, separate credentials and isolated environments.

## Historical case study: IT Lab 1
On 2026-12-03, owner appointed ChatGPT and Mr Dot as cooperating developers. ChatGPT created DEVELOPER-COORDINATION.md (commit 20001ab35603c906740c8f068061f032b59b2387). Mr Dot subsequently acknowledged ownership of DNS, hosting and public access, and recorded signed-out Chrome verification of the public BM522 map. ChatGPT read and confirmed the handover record (blob 05b641c23dc9ea28bf73b45fd317f57c4d3ae60b). ChatGPT owns ParkRide then Smart Search; planned code changes must be claimed before editing. Mr Dot recorded the public cutover in Development DNA commit 0f538efbc019617003ee3cbb339254088dc6f594. Physical phone, Home Screen and QR checks remained open. This records reported verification, not independent retesting by ChatGPT. Feature implementation remains pending in this snapshot.
Lesson: distinguish documentation, source changes and live deployments; use the current deployed baseline and avoid conflicting edits. The owner initially relayed the coordination link because direct agent messaging was unavailable.

## Future startup instruction
Read our Multi-AI Developer Collaboration Protocol, Development DNA and App Development Blueprint. Create a project-specific coordination record, agree roles and task claims, and coordinate all changes through GitHub. Adapt the workflow to the new project; never copy private data or secrets.
