# Green Helper shortcuts take too much screen space

Owner reported 8 December 2026 on iPhone. Opening Green Helper showed four quick-action boxes together. Choosing Suggest a feature left the four boxes and search form above the response, obscuring the surrounding page.

- **Expected:** One shortcut visible at a time inside the helper. Keep search and microphone easy to reach. Selecting a shortcut shows the answer in the compact view.
- **Fix:** A manually controlled carousel now contains Find my way, App updates, Suggest a feature and I’m stuck. Previous/Next controls and horizontal swipes move between shortcuts. No automatic rotation. Selecting a shortcut opens the compact response, including the existing contact link where applicable.
- **Public release:** [IT Lab 72](https://itlab.florinenache.com/?release=72), source `f225eb1c60c83b07a51fc915e7965d2c91fc534b`, deployment `appgdep_6b18045040888191a5b4dcef8e0c66bf`.
- **Evidence:** Live desktop Chrome displayed one shortcut, navigated to Suggest a feature, showed a compact response and the WhatsApp link, then returned to the selected shortcut via Edit search. Simulated touch test passed. Physical iPhone swipe and narrow-screen layout remain pending.
