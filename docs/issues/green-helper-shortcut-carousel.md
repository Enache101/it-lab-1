# Green Helper shortcuts take too much screen space

Owner reported 8 December 2026 on iPhone. Opening Green Helper showed four quick-action boxes together. Choosing Suggest a feature left the four boxes and search form above the response, obscuring the surrounding page.

- **Expected:** One shortcut visible at a time inside the helper. Keep search and microphone easy to reach. Selecting a shortcut shows the answer in the compact view.
- **Release 72 implementation:** A manually controlled carousel now contains Find my way, App updates, Suggest a feature and I’m stuck. Previous/Next controls and horizontal swipes move between shortcuts. No automatic rotation. Selecting a shortcut opens the compact response, including the existing contact link where applicable.
- **Public release:** [IT Lab 72](https://itlab.florinenache.com/?release=72), source `f225eb1c60c83b07a51fc915e7965d2c91fc534b`, deployment `appgdep_6b18045040888191a5b4dcef8e0c66bf`.
- **Evidence:** Live desktop Chrome displayed one shortcut, navigated to Suggest a feature, showed a compact response and the WhatsApp link, then returned to the selected shortcut via Edit search. Simulated touch test passed. Physical iPhone swipe and narrow-screen layout remain pending.

## Current implementation

Both public apps display ten suggestions inside the empty Green Helper search field, one at a time, sliding right to left every second. The shared carousel pauses while editing, while the assistant is hidden, and when the device requests reduced motion. Ask uses the current suggestion when the input is empty.

| App | Public release | Deployed source |
| --- | --- | --- |
| IT Lab | [74](https://itlab.florinenache.com/?release=74) | `f2e744dc2413aa740067733ce6738fbd717b4998` |
| Mr. PC Doctor | [0.4.9](https://flor-the-pc-doctor.swiftlatte64.chatgpt.site/?release=0.4.9#assistant) | `9ce5d8835d10741024696f89b4c34e43f2e0c041` |

Live desktop Chrome checks: the IT Lab carousel reached Scrum framework and typing Sc showed the Scrum lesson and PDF. PC Doctor rotated back to Windows storage PDF and submitting it returned the guide. Physical iPhone verification remains pending.

## Main Smart Search rollout — 11 December 2026

Extend the shared in-field suggestion carousel to the main Smart Search bar. Mr. PC Doctor is first, with rotating suggestions in Smart Search and Mr Green. Preserve typed and dictated queries, reduced motion and one-second right-to-left rotation. IT Lab's main Smart Search carousel is deferred until IT Lab work resumes next year. Its Green Helper carousel remains available.
