# Release lessons and checks for future apps

Owner direction recorded 8 December 2026. Applies to IT Lab, Mr. PC Doctor, and future public apps. Read this before starting a build or release. Add new evidence here when a regression exposes a missing check.

## Why did IT Lab reach release 70?

Release 70 was a deployment number. The available history does not establish that there were 70 defects. Some releases delivered planned or newly requested features. Others fixed problems we could have caught earlier by testing the whole journey that the owner expected to use.

| What happened | What to check next time |
| --- | --- |
| The app grew in increments. The BM522 map, search, dictation and exam preparation were delivered or refined in separate releases. The mock format changed once the old exam cover confirmed that students choose three written questions. | Confirm the shape of the feature before implementation. For an exam, write down the time limit, question counts, choice rules, marks and expected feedback. Use old papers as a format reference and write original practice content. Bundle related, ready changes where practical. |
| The public build could lag behind the design or another public address. Mr. PC Doctor’s approved design was in a private preview while the public site served the older build. An IT Lab parity check found release 58 on the custom domain and 53 on the older Pages route. | Map the approved source, release target, public URL, redirects, QR and installed entry point. Verify the published URL signed out and check any older public entry points still in use. Confirm intentional differences explicitly. |
| The homepage, guide and update check did not always agree on version. In release 49’s handover, the guide advertised 46 while the public check returned 48. | Use one release value in the build wherever possible. Check the version displayed by each entry point, the release endpoint, asset revisions and offline cache. Open an older installed app and update it without clearing saved data. |
| Desktop or simulated checks did not prove the iPhone journey. The earlier dictation work passed simulation, but the owner later reported a freeze when tapping the microphone on iPhone. | Test Safari on a physical phone and the installed Home Screen shortcut if supported. Cover typing, keyboard dictation, permission denial, navigation and update behaviour. Record the device and browser used, and keep physical verification pending when the device is unavailable. |
| Search passed common lookups but missed actual queries. The owner tried `Srum framework` and saw no results. The older matcher expected longer typo tokens and treated terms narrowly. | Turn the owner’s exact input into a regression test. Reuse one search engine across both apps with separate resource lists. Test from every search entry point, including the helper on subpages. |
| Finding a result and opening it were separate risks. Students needed the actual lesson, PDF or practice questions. | Follow the displayed result. Confirm the lesson opens at the right section, PDFs open and download, and practice starts. For missing PDFs, say so and offer the relevant online resource when available. |

Sources: [IT Lab developer coordination](DEVELOPER-COORDINATION.md) and [Mr. PC Doctor handover](FLOR-PC-DOCTOR-HANDOVER.md). Release 70 and PC Doctor v0.4.4 passed public Chrome checks for the tested search journeys. The owner’s physical iPhone check was pending when this record was written.

## Before building

Review the files most relevant to the task. Start with the current requirements register and project handover, then check the feature inventory, prior decisions, design and asset records, tests and release notes where available. Follow their links to the relevant source. When records disagree, check the latest owner decision and the live or tested behaviour, then flag any conflict that affects the work.

Bring forward practical suggestions supported by what you find. Point to the source file and explain what can be reused, what check we nearly missed, or what earlier failure could repeat. Make reversible choices within the approved scope and record them. Ask the owner when an unresolved decision changes the scope or outcome.

1. Read the current handover and approved requirements. Check the live version, existing implementation, shared components and asset inventory. Record the owner of the change and the target deployment.
2. Define the user journey from entry to outcome. Include the wording users actually type, the controls they tap, device and layout variants, and what they should see after success or failure.
3. Reuse approved assets, routes, patterns and shared logic. Keep data and permissions specific to the app. If a similar feature exists, check whether it can be extended before creating another version.
4. Agree acceptance checks before implementation. For a reported defect, reproduce it from the normal user entry point and turn it into a test that fails on the old build.

## Before publishing and reporting verification

| Check | Evidence to record |
| --- | --- |
| Build and preview | Source commit, version, preview, checks run and known limits. |
| Public release | Deployment ID, exact public URL, visible version, signed-out result, and any compatibility URLs or QR destinations checked. |
| Mobile and desktop | Browser and device, key interactions using touch or keyboard, and actual links opened. Record simulation and physical tests separately. |
| Upgrade | Open the earlier version, use its Update action, reopen and confirm the new version, plus continued access to a saved preference or result. Check offline reopening if the app supports it. |
| Independent check | Give Mr Dot the exact URL, version, queries or actions, and expected results. Record pass, fail or pending. The owner should be able to ask for progress without having to rediscover or re-explain prior defects. |
| Recovery | Record the last known good version and how to roll back. After publishing, verify the real public journey again and distinguish **published** from **verified on the owner’s device**. |

## Regression cases to carry forward

- **IT Lab search.** Type `Sc` and `Scr` in Smart Search and Green Helper. Scrum should appear before submission. Ask `Srum framework` and confirm the correction and actual Scrum lesson. Ask `Scrum PDF`, then open and download the guide. Ask for exam questions as a PDF and check that the available online practice is offered if no public PDF is indexed.
- **Mr. PC Doctor search.** Type `MR` and confirm the suggestions include MRT. Submit `MET` and confirm it reaches the MRT tip. Ask Mr Green for `Windows storage PDF` and open and download the actual guide.
- **No-fault and symptom searches.** In Mr. PC Doctor, `no problem` and `everything works fine` should offer only an optional General health check. `My laptop keeps freezing` should lead to the checklist with Slow or freezing selected. Confirm that unmatched terms show no results and that clicking a search result does not overwrite stored checklist progress.
- **BM522 exam practice.** The full mock starts at 90:00. It presents 20 shuffled A–D questions and a choice of three out of five written questions. The written models appear after submission. Retrying draws a different combination. Topic practice is untimed.
- **Mobile layout and dictation.** Open the compact helper on a narrow screen, test a match and a miss, try microphone fallback and confirm the typed input remains usable. Open the Learning Map and try Grid and One at a time.
- **Distribution.** Check the shared address, QR, installed shortcut and update indicator against the version that was actually published.

## Record a lesson when something goes wrong

Add the date and release, the user’s exact steps, the expected and observed result, the confirmed cause or open hypothesis, the fix and the regression check. Record where the fix was published and who verified it on which device. When a lesson applies across projects, link it from the relevant handover so the next builder sees it before repeating the work.

## Copy this skeleton for a new app or feature

```markdown
# App or feature name

## 1. Purpose
Who will use it:
What they need to do:
How we will know it works:

## 2. Scope and reuse
Approved requirements and handover:
Existing code, assets and public routes to reuse:
Public and private boundaries:

## 3. Build and test
Normal user journey:
Known failure to reproduce and regression test:
Desktop, mobile and Home Screen checks:
Fallback for missing content or unavailable capabilities:

## 4. Release
Source commit and version:
Public URL, legacy entry points and QR destination:
Update and saved-data check:
Rollback version:

## 5. Verification and lessons
Published:
Verified on desktop:
Verified on the owner's device:
Independent verifier and evidence:
Pending checks or blockers:
Lesson to carry into future builds:
```

Use the skeleton in the project handover. Fill it in as the work progresses so a new builder can pick up the current state.
