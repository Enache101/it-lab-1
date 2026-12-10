# PC Pilot Checklist

## Find

- [ ] First, save important files and keep a copy somewhere the PC does not depend on. If the drive shows signs of failure, prioritise recovery and avoid heavy scans until data is safe.
- [ ] Record what actually needs fixing and when it began. Record Windows version, storage, protection status, driver versions and recent changes. Keep private paths and recovery keys out of shared logs.
- [ ] Use the [PowerShell reference](powershell-commands.md) and [Command Prompt reference](windows-command-prompt.md) for targeted checks. Review malware status, space, exact duplicate files and photos, and app or driver update availability as relevant.

## Learn

- [ ] Read each result, explain what it means and choose the smallest change that addresses the problem.
- [ ] Review duplicates by path and content. Plan separate modes for exact duplicate folders and similar images. Wait for explicit selection before any move or deletion.
- [ ] Review the [backup and rollback rules](../windows-update-backup-and-rollback.md). Verify recovery files, the prior version and the recovery path. For a clean install or OS upgrade, prepare the installation USB, recovery USB and verified full-system image.

## Fix

- [ ] Get approval for each change. Apply one update or repair at a time and record it. Confirm the target disk before any separately approved Windows clean install or full image restore.
- [ ] Test what changed, including after a normal restart or sleep/wake when relevant. Keep the known-good image and check again during normal use for delayed failures.
- [ ] If a change fails, stop and review rollback. Save newer files before restoring an old image. Keep Outlook/account diagnosis separate from Windows maintenance.

Future app behaviour: show the checklist under Find → Learn → Fix. Indicate which commands are read-only, scan-triggering or modifying, where they run, whether elevation applies and what to expect. Public app examples remain clearly labelled simulations. A downloaded launcher must get separate approval before applying changes. Validate on Windows 10 and 11 before release.
