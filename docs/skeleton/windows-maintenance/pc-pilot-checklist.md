# PC Pilot Checklist

## Find

- [ ] First, save important files and keep a copy somewhere the PC does not depend on. If the drive shows signs of failure, prioritise recovery and avoid heavy scans until data is safe.
- [ ] Record what actually needs fixing and when it began. Record Windows version, storage, protection status, driver versions and recent changes. Keep private paths and recovery keys out of shared logs.
- [ ] Use the [PowerShell reference](powershell-commands.md) and [Command Prompt reference](windows-command-prompt.md) for targeted checks. Review malware status, space, exact duplicate files and photos, and app or driver update availability as relevant.

- [ ] Check resource use at idle and during the reported slowdown. Show per-app RAM, CPU and disk activity alongside SSD usage from installed apps, caches and offline models. Label live readings and installed file sizes separately. Flag active installers or driver updates that can skew the reading.

## Learn

- [ ] Read each result, explain what it means and choose the smallest change that addresses the problem.
- [ ] Review duplicates by path and content. Plan separate modes for exact duplicate folders and similar images. Wait for explicit selection before any move or deletion.
- [ ] Review the [backup and rollback rules](../windows-update-backup-and-rollback.md). Verify recovery files, the prior version and the recovery path. For a clean install or OS upgrade, prepare the installation USB, recovery USB and verified full-system image.

- [ ] List possible cleanup candidates by size and show any reliable last-used evidence. Mark missing evidence as unknown. For local AI, inventory installed models and their SSD sizes, measure RAM with the chosen model loaded, and suggest a model to keep based on available RAM and the user's needs. Identify shared components and model dependencies before suggesting removal.

## Fix

- [ ] Let the user choose Keep or Review for removal. Show the estimated space recovered and any data, dependencies or settings affected. Require explicit approval for each uninstall or model removal.
- [ ] Get approval for each change. Apply one update or repair at a time and record it. Confirm the target disk before any separately approved Windows clean install or full image restore.
- [ ] Test what changed, including after a normal restart or sleep/wake when relevant. Keep the known-good image and check again during normal use for delayed failures.
- [ ] If a change fails, stop and review rollback. Save newer files before restoring an old image. Keep Outlook/account diagnosis separate from Windows maintenance.

Future app behaviour: show the checklist under Find → Learn → Fix. Indicate which commands are read-only, scan-triggering or modifying, where they run, whether elevation applies and what to expect. Public app examples remain clearly labelled simulations. A downloaded launcher must get separate approval before applying changes. Validate on Windows 10 and 11 before release.

### Ordered Windows command walkthrough — v0.4.16

Start with Windows version, free SSD space and RAM, then review Defender, GPT4All if relevant, app updates and driver packages. Display one read-only command at a time and let the user read the result before moving to the adjacent step. Keep repairs separate. Work Development published source `1e9efe09c133f59d6308ef9bc7eb6aa4e2e8bd1e`; local navigation checks passed. Physical iPhone and Windows verification are pending.

### Find → Learn → Fix command guide — v0.4.17

Work Development published source `b7c316fc22db6d4b79517adf6da725b341b0f7e0`. Find includes Task Manager checks for live CPU, disk and startup alongside storage, RAM, protection and inventory. Learn explains how to compare evidence. Fix suggests the smallest action and offers a clearly labelled manual Defender quick scan for suspected malware. The public site does not run commands or automate repairs. Local step-order and final scan command checks passed. Next: hands-on Windows checks and iPhone clipboard verification. Extend symptom coverage in future using the same order.

### Device history and before-and-after comparison — 11 December 2026

- **Find:** Before each approved change, record the symptom, test conditions, relevant readings and current app or driver version in a dated Before folder.
- **Learn:** Verify the recovery route before a change. Save the previous trusted installer or driver package and any needed settings or data backup. Record the exact version and recovery instructions. For Windows changes, link to the verified full-system image and recovery media. Skip a change if its recovery route cannot be verified.
- **Fix:** Change one item at a time and repeat the same check under comparable conditions. Save the results in After and record what improved, what did not, and any later recurrence. Keep the last known-good recovery files. Require explicit approval before removing anything or restoring a backup.
- **Device DNA folder:** Keep Before, After and Recovery records on the user's device or approved backup drive. Keep personal logs, screenshots, installers, recovery keys and backup images out of GitHub and the public trial. Record only requirements and redacted test evidence in GitHub.

Owner: Work Development. Status: future requirement. Folder creation, comparison and recovery workflow are not implemented in the public trial. Keep automated repairs off.

### Mr Green plain-English conversations — 11 December 2026

Users should be able to speak naturally or type, describe a symptom in their own words and continue with follow-ups. Offer optional spoken replies and editable transcripts. Provide a typing fallback when the microphone is unavailable or declined. Keep approved Mr Green appearance.

- Find: Acknowledge the symptom in simple terms. Ask one short question at a time when needed. Retain the relevant context within the conversation.
- Learn: Explain what each check can tell the user and what remains uncertain. Explain technical terms only when needed.
- Fix: Give one safe action at a time, wait for the result and adapt. Explain where to click, what to expect and when to stop. For changes, follow existing backup, approval and rollback rules. Keep automated repairs off in the public trial.

Acceptance: Test a spoken and typed “My laptop gets slow when I open Chrome”, follow with “It started yesterday”, and check that the answer uses the earlier context without jumping to an unrelated issue. Test microphone denial, transcript correction, optional spoken playback, one-step guidance and clear offline fallback. Do not represent dictation or search results as a full conversation.

Owner: Work Development. Status: future requirement. Build and device verification pending.
