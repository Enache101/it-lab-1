# IT Lab 1 development roadmap

| Priority | Feature | Status | Evidence or remaining work |
| --- | --- | --- | --- |
| 1 | Green QR with original logo | Completed | Top-left header QR, replacing the homepage copy. Software decoding verified at five Chromium viewport sizes. |
| 2 | Animated homepage and rotating banner | Completed | Horizontal slides rotate every two seconds. Swipe or use Previous and Next for manual control. Details from the earlier homepage plan are tracked below. |
| 3 | Site-wide responsive layout | Completed | Checked 109 Chromium screen and viewport combinations, including phone landscape and large text. Fixed narrow-screen audio overflow and enabled projector text scaling. ParkRide diagrams keep their own scroll areas. Real-device Safari and Android Chrome testing remains a release QA item. |
| 4 | Responsive green assistant | Completed | Compact launcher and narrower panel. Header and question form stay visible while the conversation, help details and shortcuts scroll together. Tested in Chromium across seven viewports, including a simulated keyboard resize, and on standalone pages and offline. Physical iPhone keyboard testing remains pending. |
| 5 | Remove the assistant's white message icon | Completed | Removed the white Hello bubble from the robot artwork. The launcher, motion settings and offline helper remain available. |
| 6 | British and American male and female voices | Pending | Verify availability, naturalness and licence terms before integrating free voices. |
| 7 | Assistant gestures | Pending | Review existing animations, then add waving, pointing, thinking and celebrating. |
| 8 | Text visibility, contrast and accessibility | Pending | Audit readability, focus and keyboard use across supported themes. |
| 9 | IT Lab Originals | Pending | Create original educational videos, study guides, quizzes and mock examinations. |
| 10 | Dashboards, assignment checks, meetings and booking | Pending | Inspect existing features, then implement and test each improvement in sequence. |
| 11 | Privacy, copyright, terms and owner permissions | Pending | Establish publication rights and server-enforced access before exposing protected material or student information. |
| 12 | Testing and publishing | In progress | Ongoing for each release. The QR and homepage banner have each passed their feature tests. |

Use **Blocked** when a specific dependency prevents work. Before each feature, inspect the existing implementation and preserve its Git baseline. Keep changes scoped to one feature, test before publishing and verify the deployed version. Use free, legally permitted resources. Purchases, repository deletion and ownership changes require explicit approval. Keep student information and copyrighted university materials protected.

## Requirements recovered from earlier IT Lab discussions

- **Homepage and installation.** The Go to menu gives direct access to the learning library, quizzes, narrated film and assignment checker. All menu entries have emoji labels, and the homepage retains the rotating Featured learning banner. Keep Add to Home Screen instructions and test installation on supported devices.
- **Assistant and ParkRide voices.** Keep the interactive assistant voice controls and the film soundtrack as separate deliverables. The captioned 32-chapter film, searchable companion and short four-voice sample are published. Trial free, appropriately licensed voices in a short three- or four-character conversation, review it with Florin, then synchronise captions and chapter timings if the full soundtrack is replaced.
- **Assignments.** Track assignment briefs and codes, deadlines, teacher names, previous and upcoming work, and separate checker workflows for reports, essays or portfolios, and presentations. Include structure, formatting, word count, references, in-text citations, contents and AI declarations where required. Verify module and timetable details against the latest class information before publishing.
- **Accounts and workspace.** Plan verified student and teacher roles, owner-only administration, class invitations and private student files and quiz results. Add explicit sharing, cloud autosave, version history, offline sync and Microsoft 365 integration only when access controls and storage are ready. Keep the protected class register gated.
- **Groups and booking.** Track access codes for groups of up to four, private collaboration and rehearsals, and teacher booking for 15-minute slots with conflict prevention and Excel export. Use consent and access controls for meeting records.
- **Rights and hosting.** Preserve source provenance and licences. Keep teacher materials private where rights are unresolved. Track terms acceptance and privacy controls. The custom domain and possible Cloudflare Pages migration remain pending. Verify any new deployment before changing the QR destination or DNS.


## General questions in Ask IT Lab

**Pending.** Add an opt-in online mode for general questions, with the local IT Lab guide retained for offline use. The existing Groq-backed Cloudflare Worker handles owner-only assignment feedback. General chat requires a separate route, student authentication, request quotas and explicit consent for the submitted question. Show each signed-in student their own allowance and remaining questions using the server’s count. The offline helper already includes an AI usage limits shortcut and answers common questions about allowances. Keep credentials in encrypted Worker secrets, keep document uploads out of chat and use no paid fallback. Free provider quotas are shared. Verify provider data settings and test with fictional questions before opening the feature to students. Live web search is a separate capability.
