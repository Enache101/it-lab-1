# Issues encountered

Start here to find reported problems, fixes, and verification still needed. This is the initial index of issues recovered from the project handovers and recent releases. Link any older issue found later. Keep reports free of student IDs, private device details and credentials.

| Issue | App | Status and evidence |
| --- | --- | --- |
| [Helper results cover too much of the screen](helper-results-screen-space.md) | Both | See issue record for release and phone verification. |
| [Green Helper shortcut boxes take too much room](green-helper-shortcut-carousel.md) | IT Lab | Carousel published in release 72. Desktop verified; physical iPhone swipe pending. |
| Public and older Pages links served different releases | IT Lab | Historical parity gap. Canonical and legacy versions must be checked separately. [Developer coordination](../DEVELOPER-COORDINATION.md) |
| Guide version differed from the update check | IT Lab | Fixed in the reported release. Keep home, guide and offline cache version checks in regression testing. [Developer coordination](../DEVELOPER-COORDINATION.md) |
| Microphone stalled or froze on iPhone | IT Lab | Keyboard dictation fallback and pull-to-refresh introduced in release 57. Physical verification remains separate from simulation. [Release lessons](../RELEASE-LESSONS.md) |
| BM522 navigation used oversized stacked controls | IT Lab | Grid and One at a time added in release 59. [Developer coordination](../DEVELOPER-COORDINATION.md) |
| Exam practice offered an incorrect 60-minute option | IT Lab | Removed in release 67. The only timed exam option is 90 minutes. [Release lessons](../RELEASE-LESSONS.md) |
| Public site served an older build than the design preview | Mr. PC Doctor | Public rollout corrected. Check actual served version after deployment. [PC Doctor handover](../FLOR-PC-DOCTOR-HANDOVER.md) |
| Short terms and `Srum framework` failed to find Scrum | Both | Shared predictions and correction published in IT Lab 70 and PC Doctor v0.4.4. Live desktop tests recorded; owner iPhone confirmation was pending. [PC Doctor handover](../FLOR-PC-DOCTOR-HANDOVER.md) |
| `No problem` could suggest an unrelated fault | Mr. PC Doctor | v0.4.6 routes explicit no-fault searches to General health only. Live desktop checked. [Release lessons](../RELEASE-LESSONS.md) |

## Add an issue

Create a Markdown file in this folder and link it above. Include the app, first affected release or date if known, the device and browser, exact steps, expected and observed results, cause or open hypothesis, fix, source commit, deployed version, verification and pending checks. Add the reproduction to the [release lessons](../RELEASE-LESSONS.md) if it could recur.
