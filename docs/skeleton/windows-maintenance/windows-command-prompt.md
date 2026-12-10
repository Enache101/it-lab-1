# Windows Command Prompt and BAT reference

## Find

```bat
winget upgrade
pnputil /enum-drivers
sfc /verifyonly
DISM /Online /Cleanup-Image /ScanHealth
chkdsk C: /scan
```

Run the Windows integrity and disk checks in an administrator Command Prompt. CHKDSK /scan is for NTFS. PnPUtil lists third-party driver packages. Confirm the active package before exporting. Use WinGet when installed. Treat scans as on-demand checks and avoid intensive scans on a drive suspected of failing until files are safe.

## Learn and Fix

Review results and follow the [rollback rules](../windows-update-backup-and-rollback.md). These are separate manual actions requiring approval. Replace example values before use.

```bat
winget upgrade --id PACKAGE.ID --exact
pnputil /export-driver oem42.inf "E:\PC-Backup\Drivers"
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

Create the external destination folder before exporting. Verify the selected driver, installer and version. Use DISM repair and then SFC repair when system corruption warrants it. Keep repair commands out of scheduled checks. Driver installation, offline malware scans and disk repair can require a restart, so handle them separately. No forced reboots, bulk driver installs, automatic file deletion or unattended disk erasure.

Sources: [WinGet upgrade](https://learn.microsoft.com/en-us/windows/package-manager/winget/upgrade), [PnPUtil](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pnputil), [SFC](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc).
