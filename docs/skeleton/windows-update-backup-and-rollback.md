# Windows update backup and rollback

Applies to the Mr. PC Doctor BAT launcher and any future Windows maintenance automation.

1. Default to checking for updates. Show the current version, proposed version and publisher for each item. Install one approved item at a time. Keep bulk updates out of unattended runs.
2. Save the recovery material before changing anything. Record its location and confirm the files can be opened. Use a dated folder outside the app installation directory. Keep a separate copy of critical recovery files on an external drive or other storage accessible if Windows fails to start.
3. Apps: record the exact version, architecture and source. Obtain the previous installer from the publisher or an approved package source. Export settings and back up app data separately, since a reinstall may not reverse a data-format change. A WinGet export is inventory, not an installer backup. Verify the publisher signature where available and check the older version's downgrade instructions.
4. Drivers: identify the device and its active driver package and version. Export the current third-party driver package with PnPUtil where supported, or obtain the matching previous OEM installer. Check whether Device Manager offers Roll Back Driver and document the alternative if unavailable. A driver-store export does not include BIOS or firmware.
5. Windows system changes: create and verify a restore point where supported. Back up personal files separately. For major Windows changes, check that a tested image or other recovery route is available. BIOS and firmware require a separately approved vendor recovery or downgrade procedure.
6. If a usable rollback path is missing, flag the item and skip it in the launcher. If a rollback would reintroduce a known security risk, explain the trade-off and seek an updated fix or another approved recovery route.
7. After each change, test the affected feature before proceeding. If it fails, stop the remaining updates, show where recovery files are saved and follow the documented recovery route after explicit approval. Log versions, backup location, result and restart requirements. The launcher must not force a restart.

Acceptance: test with an available recovery path, a missing prior installer or driver, and a failed update. Confirm the failed or skipped item does not trigger another install.

References: [Microsoft System Restore](https://support.microsoft.com/en-us/windows/experience/backup-recovery/system-restore), [Microsoft PnPUtil](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pnputil).

## Clean Windows installation and full-system recovery

- Prepare separate bootable USBs for official Windows installation and image recovery. Use Microsoft's Media Creation Tool and a blank USB of at least 8 GB for Windows. Creating recovery or installation media can erase the chosen USB. Confirm the target before writing it.
- Before upgrading or reinstalling, make an entire-system image on a separate external drive using an imaging tool that supports the device and its Windows version. Include the Windows, boot and recovery partitions and any volumes required for the user's setup. Also back up irreplaceable files separately and confirm legitimate access to BitLocker recovery keys before rebooting. Store keys separately and keep them out of logs and GitHub.
- Boot the recovery USB and confirm it sees the internal drive, external backup and dated image. Validate the backup and test a restore to a spare drive or appropriate test environment when possible. A successful media boot alone does not establish that restore works.
- Require explicit approval and confirm the target disk before a clean install or full image restore. Both can overwrite the target. Disconnect the backup drive during clean installation. Use a Windows edition the device is licensed for. No unattended disk erasure or restore from the BAT launcher.
- Keep the last known-good image and prior installers and drivers after the initial smoke test. Recheck over normal use, including restarts and sleep/wake cycles. If a fault appears days later, first consider rolling back the affected app or driver. Before restoring an old image, copy out newer files created since the snapshot.
- For a Windows 11 to Windows 10 reversal, treat Windows' built-in Go back option as time-limited, usually 10 days. Plan around the verified pre-upgrade disk image. Before reconnecting a restored Windows 10 system, confirm applicable support or ESU coverage and advise the owner of the security trade-off. Do not promise a rollback if no working recovery route is available.

References: [Microsoft installation media](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/create-installation-media-for-windows), [Microsoft Go back](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/go-back-to-the-previous-version-of-windows), [Veeam Agent Free](https://www.veeam.com/products/free/microsoft-windows).

### Device history and before-and-after comparison — 11 December 2026

- **Find:** Before each approved change, record the symptom, test conditions, relevant readings and current app or driver version in a dated Before folder.
- **Learn:** Verify the recovery route before a change. Save the previous trusted installer or driver package and any needed settings or data backup. Record the exact version and recovery instructions. For Windows changes, link to the verified full-system image and recovery media. Skip a change if its recovery route cannot be verified.
- **Fix:** Change one item at a time and repeat the same check under comparable conditions. Save the results in After and record what improved, what did not, and any later recurrence. Keep the last known-good recovery files. Require explicit approval before removing anything or restoring a backup.
- **Device DNA folder:** Keep Before, After and Recovery records on the user's device or approved backup drive. Keep personal logs, screenshots, installers, recovery keys and backup images out of GitHub and the public trial. Record only requirements and redacted test evidence in GitHub.

Owner: Work Development. Status: future requirement. Folder creation, comparison and recovery workflow are not implemented in the public trial. Keep automated repairs off.
