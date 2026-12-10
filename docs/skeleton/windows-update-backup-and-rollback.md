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
