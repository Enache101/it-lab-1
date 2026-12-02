# IT Lab 1 development roadmap

| Priority | Feature | Status | Evidence or remaining work |
| --- | --- | --- | --- |
| 1 | Green QR with original logo | Completed | Top-left header QR, replacing the homepage copy. Software decoding verified at five Chromium viewport sizes. |
| 2 | Animated homepage and rotating banner | Completed | Slides now move horizontally. Chromium checks covered real-time auto-rotation, both directions, reduced motion and offline reload, from 320 to 1920 pixels wide. |
| 3 | Site-wide responsive layout | Pending | Audit all primary views and shared controls on phone, tablet, laptop and projector layouts. |
| 4 | Responsive green assistant | Pending | Review the existing viewport adaptations and test the assistant across screen sizes. |
| 5 | Remove the assistant's white message icon | Pending | Identify and remove the extra welcome icon while retaining the launcher. |
| 6 | British and American male and female voices | Pending | Verify availability, naturalness and licence terms before integrating free voices. |
| 7 | Assistant gestures | Pending | Review existing animations, then add waving, pointing, thinking and celebrating. |
| 8 | Text visibility, contrast and accessibility | Pending | Audit readability, focus and keyboard use across supported themes. |
| 9 | IT Lab Originals | Pending | Create original educational videos, study guides, quizzes and mock examinations. |
| 10 | Dashboards, assignment checks, meetings and booking | Pending | Inspect existing features, then implement and test each improvement in sequence. |
| 11 | Privacy, copyright, terms and owner permissions | Pending | Establish publication rights and server-enforced access before exposing protected material or student information. |
| 12 | Testing and publishing | In progress | Ongoing for each release. The QR and homepage banner have each passed their feature tests. |

There are no confirmed blockers at this stage. Use **Blocked** when a specific dependency prevents work. Before each feature, inspect the existing implementation and preserve its Git baseline. Keep changes scoped to one feature, test before publishing and verify the deployed version. Use free, legally permitted resources. Purchases, repository deletion and ownership changes require explicit approval. Keep student information and copyrighted university materials protected.
