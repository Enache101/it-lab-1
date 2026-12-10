# PowerShell commands

Run these in Windows PowerShell. Use an administrator window for Defender scans if required. On managed devices follow organisational policy.

## Find

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber, LastBootUpTime
Get-Volume | Select-Object DriveLetter, FileSystemLabel, HealthStatus, SizeRemaining, Size
Get-CimInstance Win32_PnPSignedDriver | Select-Object DeviceName, DriverVersion, DriverProviderName, InfName
Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated, QuickScanEndTime
Get-MpThreatDetection
```

Defender commands apply where Microsoft Defender Antivirus is available. Review detections in Windows Security. A clean scan is one piece of evidence.

### Exact duplicate files and photos

Change the example path to a folder you own. Leave the extension filter off to include all files, or enable it for photos only. The report shows copies with the same SHA-256 hash. It does not identify resized, edited or visually similar photos. Skip junctions and symbolic links, report unreadable items, and review cloud placeholders before scanning, since reading them may download them.

```powershell
$folder = Join-Path $env:USERPROFILE 'Pictures'
$files = Get-ChildItem -LiteralPath $folder -File -Recurse -ErrorAction Continue |
    Where-Object { -not ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) }
# $files = $files | Where-Object { $_.Extension -in '.jpg','.jpeg','.png','.heic','.webp','.tif','.tiff','.gif' }

$files | Group-Object Length | Where-Object Count -gt 1 |
    ForEach-Object {
        $_.Group | ForEach-Object {
            Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256 -ErrorAction Continue
        }
    } | Group-Object Hash | Where-Object Count -gt 1 |
    ForEach-Object { $_.Group | Select-Object Hash, Path }
```

Duplicate folder detection is a future app feature. Compare sorted relative paths and file hashes between folders, including empty directories where relevant. Flag incomplete scans and never treat equal names or sizes as proof. Keep a separate review mode for visually similar photos.

## Learn and Fix

Run a Defender quick scan only after approval. Defender may act on detections according to its policy. Use Windows Security for quarantine review. Save the scan result and review any active warning before doing maintenance.

```powershell
Start-MpScan -ScanType QuickScan
```

Sources: [Defender scan](https://learn.microsoft.com/en-us/powershell/module/defender/start-mpscan), [Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash).
