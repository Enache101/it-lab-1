# Mr. PC Doctor Windows VM verification

## Find

- Verify the public release and build identifier. Use a disposable Windows 11 VM and a separate Windows 10 test profile where needed. Start with official installation media and a known-good checkpoint. Check the host's Windows edition and virtualisation support before configuring Hyper-V.
- Model the relevant laptop characteristics with a user-reviewed profile: Windows edition and build, approximate RAM and disk pressure, and representative apps. Use sample files and test accounts. Keep real disk images, credentials, serial numbers, school files, and personal data off the VM and out of GitHub. Leave host-drive sharing and USB passthrough disabled for modification tests.

## Learn

- Run public site checks first: menu, Smart Search, Mr Green, PC Pilot Checklist, and the PowerShell & CMD Find → Learn → Fix sequence. Test copies one command at a time in the correct Windows shell. Never test with live malware.
- Checkpoints make the guest repeatable. They do not prove that laptop hardware, firmware, drivers, battery or iPhone Home Screen behaviour will match the VM. Do not promote a hardware-specific change based on a guest result alone.

## Fix

- Exercise only the approved change inside the guest. Capture comparable Before and After results and record the Recovery route. Revert the checkpoint and verify the old state is restored. Keep automated repairs disabled in the public trial.
- Before touching a real PC, verify the real device's own backup and rollback path, then get separate approval for each change. A VM checkpoint is not a backup of the real PC.
- Test the existing installed iPhone Home Screen app on a physical iPhone: update and reopen with saved checklist progress, then reopen offline and check access and search. Share a public guide from iPhone, then open it on a real PC. Use test progress, and preserve existing user data.

Report release or commit, tester, device or VM profile, steps, expected and actual result, evidence, blocker and next step. Mark unrun tests pending.
