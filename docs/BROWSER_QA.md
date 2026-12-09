# Browser verification — 2026-10-27

Local static preview at `http://127.0.0.1:4173/`; HTTP 200 verified. Tested with the supported in-app browser UI automation, not a separate browser driver. This is a local preview, not a hosted or school deployment.

| Check | Observed result |
| --- | --- |
| Locked fixture in browser | Serial 268 s, parallel 78 s, parallel P95 wait 26 s; matches engine tests. |
| Single generated group, seed 0, count=10, report=5, target=15 | Both totals 15 s, wait 0, target crossing 0/1; boundary equality correct. |
| Input edits before rerun | JSON/CSV buttons disabled; visible rerun-needed status. |
| Minimum count time greater than maximum | Error shown; old result cannot be exported. |
| Reset after invalid input | Restores locked source, six groups and 268/78 s results. |
| Custom G01 count time 32 -> 1 | Input source becomes custom synthetic; serial total becomes 237 s. |
| 100 generated groups | 100 table rows; chart explicitly shows first 10 only, preserving all raw event data in model results. |
| Minimum UI durations, one group, count/report=0.001 s | Both totals display 0.002 s; half-duration sensitivity remains valid; no error shown. |
| Narrow mobile viewport | 390x844 override produced a 375 px client area after scrollbar; body scroll width=375, no document-level horizontal overflow. Tables can scroll within their own containers. |
| Console after final reload | No error-level browser logs. |

## Bugs found and corrected

- A button originally had `id="reset"`, which shadowed `HTMLFormElement.reset()` via named properties. Renamed to `reset-scenario`, then verified reset from an invalid generated scenario and from edited data.
- Grid tracks initially honored table min-content width on mobile, causing horizontal overflow. Used zero-minimum fractional tracks and `min-width:0` on panels, then verified body width equals client width.

## Export limitation

The actual browser download action was **rejected by the automatic permission review**: the local page was not granted download authority. No workaround or alternate download surface was used. JSON/CSV serialization, metadata and JSON round-trip checks passed in unit tests, but browser download completion is **not verified**. Keep issue #4 open for an authorized user-side smoke check.

## Screenshots

Captured from the local synthetic fixture after fixes. Source was an explicitly marked modified working tree based on engine revision `2c9e8e1`; the footer/export metadata does not pretend it was a clean release build. The final build can stamp the final clean commit without changing model output.

- [Desktop](images/2026-10-27-desktop.png)
- [Mobile overview](images/2026-10-27-mobile.png)
- [Mobile comparison and timeline](images/2026-10-27-mobile-results.png)

Screenshots document software behavior only. They establish no school result or independent student authorship.

## Peer-timed baseline panel follow-up

- Local page reloaded to replace a cached earlier prototype. Verified displayed seating=1 min 43 s, class sum=2 min 40 s, phase sum=4 min 23 s, eight rows, G12 cumulative=160 s. Synthetic serial total remains 268 s and is shown in a separate section.
- Verified source labels: peer measurement relayed by user; one series; instrument/date/raw timestamps unknown; combined turns not split. Roster 120 is distinguished from actual session attendance.
- At a 390x844 override, client width and body scroll width both 375 px; eight baseline rows preserved. Viewport reset after checks. No error-level browser logs.
- [Desktop baseline](images/2026-10-27-peer-baseline-desktop.png), [mobile baseline](images/2026-10-27-peer-baseline-mobile.png). Captured from the working implementation based on source snapshot commit `8ea6825`; no clean-release SHA inferred from screenshots.
- Did not retry the previously denied browser download action. Existing serializer verification and its documented end-to-end download limitation are unchanged.

## Planned independent-start decision follow-up

- Verified visible status: “변경 결정 · 아직 미시행”, matching the user's confirmation of next-time implementation and collective committee decision.
- Conditional panel shows previous assumed study start 4 min 23 s, planned study start 1 min 43 s, new attendance completion **unknown**. Assumptions are visible and scope is students not assigned checking duties; committee work/study start is not zero.
- Previous measured-report panel retains 103/160/263 and eight rows, labelled previous-process baseline. No old class durations assigned to new committee checks.
- Desktop and narrow mobile checks passed: 375 px client/body widths, no overflow, no error-level console logs. Temporary viewport reset. [Desktop](images/2026-10-27-planned-dependency-desktop.png) and [mobile](images/2026-10-27-planned-dependency-mobile.png) screenshots from working source based on decision snapshot `d252c5d`.
- Browser download remains untested after the earlier denial; no retry was attempted. This UI verification establishes software behavior, not implementation or intervention results.
# Rotating checking duty — 2026-10-27 follow-up

- Role selector: other member checking gives conditional study start 103 s; self checking gives unknown study start and unknown advance. Attendance completion remains unknown in both views. The UI labels the selector as a model view rather than an actual duty assignment.
- Assigned seats and vacant-seat checking appear as user-reported context and an untested user idea. No vacancy-to-absence rule or numeric speedup generated.
- Desktop and 390x844 mobile checks passed; client/body widths both 375 px, no error-level console logs. Temporary viewport reset. Previous baseline and separate synthetic fixture remain intact.
- [Desktop](images/2026-10-27-rotating-duty-desktop.png), [mobile](images/2026-10-27-rotating-duty-mobile.png), captured from modified source based on research snapshot `3b62616`.
- Existing tab was stranded on an earlier connection-refused error page; a fresh IAB tab loaded the running local preview. No browser download attempted.
## First direct committee-check report — 2026-10-28

- Verified latest panel displays 101 s seating, 102 s checking, 58 s / rounded 36.3% descriptive difference and first-report status. Presence is user-reported; independent accuracy/denominator remain unknown. Immediate study start remains qualitative.
- Previous eight baseline rows and synthetic serial 268 s remain unchanged. Prior 103/160 dependency model explicitly labelled 10월 27일 사전 모델, not updated into a measured study gain. No error-level console logs.
- [Screenshot](images/2026-10-28-first-committee-report.png) captured from working source based on report snapshot `c1eed13`. No new layout styles or browser downloads introduced.
## Second direct report and context — 2026-10-29

- Latest display: seating 72 s, checking 78 s, 24 s / rounded 23.5% shorter than the preceding 102 s report. History retains both direct records; original peer table retains eight rows.
- Context: cafe 6, separate class 24, disjoint total 30 context students, two grade-level enquiries. Prior authorization is shown as a condition; no attendance denominator or zero enquiry time derived. Latest accuracy is unknown rather than copied from the earlier report.
- Desktop screenshot: [second report](images/2026-10-29-second-committee-report.png), working source based on snapshot `5ec84f7`. At 390x844 override client/body widths both 375 px; no overflow or error-level browser logs. Viewport reset after checking. No download attempted.

## Synthetic first-enquiry comparison — 2026-11-02

- New comparison panel uses student-described first-contact conditions with explicitly hypothetical counts/times. Defaults: A closes 6 / requires follow-up 4; B closes 4 / requires follow-up 6; ten first enquiries and 100 s first-enquiry sum in each. Additional enquiry count, follow-up time and whole verification time stay unknown.
- Clearing B time yields null total, 0 s known subtotal and ten unknown-time cases. Editing hides stale results and disables preview controls. Explicit 0 s differs from a blank value. Unequal case counts are labeled. Sum above 5,000 displays an error and hides results; reset restores the defaults.
- JSON/CSV previews retain raw inputs, two model versions, source revision, three rule-source paths and null/`unknown` values. Actual file download was not attempted; the prior #4 limitation remains unchanged.
- Direct field-report panel is explicitly labeled as the two-record directly reported total series, not the newest of all field observations. Existing queue fixture remains 268/78 s.
- [Desktop proof](images/2026-11-02-inquiry-comparison.png), [mobile proof](images/2026-11-02-inquiry-comparison-mobile.png), captured from working source based on `84618c3` with content fingerprint. At 390×844, document width 375 px, both result cards one column at width ~313.6 px; no page overflow. Viewport reset. Error-level browser logs empty.

## Prior-known path and v2 result provenance — 2026-11-04

- Defaults: ten hypothetical cases each; A skipped/peer-closed/follow-up 0/6/4, first enquiries 10, time 100 s; B 3/3/4, enquiries 7, time 70 s. Prior, peer and follow-up segments/legend agree. Information acquisition/handoff and whole-process time remain unknown.
- B blank time yields seven unknown queried cases, not ten; all ten prior-known with zero queried counts and blank time gives first enquiry 0 / time 0 s while information/whole costs remain unknown. Prior-known counts participate in the 5,000-case bound. Editing invalidates results and previews; reset restores defaults.
- JSON reports schema 2 / enquiry-scenarios-v2, prior count/source, seven enquiries, null information cost and four rule sources. CSV content includes the prior-known row and unknown-cost/source columns. Actual file downloads not attempted.
- [Desktop](images/2026-11-04-prior-information.png), [mobile](images/2026-11-04-prior-information-mobile.png), captured from working source based on `4916379` with fingerprint. At 390×844, page width 375 px, one-column result cards ~313.6 px; no overflow or browser errors. Viewport restored.

## Two-answer synthetic comparison — 2026-11-17

- New panel calls compareDestinations directly. Default student-selected 병원/반 displays conflict. Preset with surrounding whitespace displays same with both trimmed values 병원. Both 모름 displays unknown despite equal text, exercising the student's corrected priority.
- Empty second answer and whitespace-wrapped 모름 return unknown; Enter submits. Editing hides the previous result until comparison or a preset runs. Result code, Korean explanation and normalized values agree.
- [Desktop](images/2026-11-17-report-comparison.jpg), [mobile](images/2026-11-17-report-comparison-mobile.jpg), captured from working source based on `7eae790` and fingerprint. JPEG signatures verified. At 390×844, page width 375 px and input/result widths ~313.6 px; no horizontal overflow or browser errors. Viewport restored.
- Existing cohort example and field-history panels still load independently. No actual attendance decision, network form submission, storage/export of these inputs or browser download added/tested. Student screen review is not yet reported.

### Comparison record content previews — 2026-11-17

- Opened the separate JSON/CSV disclosure; spaced hospital answers preserve original spaces in raw, remove them in normalized and yield same. Both 모름 and a blank input yield unknown. JSON includes source revision with dirty suffix and full SHA-256 fingerprint. CSV retains the same run timestamp and source metadata.
- Editing hides results, clears/hides preview and disables both format buttons. Resubmission enables fresh previews; preset selection clears the previous preview. No physical file download attempted. Missing-source fallback covered by unit tests only.
- Requested desktop/mobile overrides 1280×900 and 390×844; actual DOM CSS width 984 / 300 px, document width 973 / 288 px, preview width approximately 871 / 234 px. Narrow layout uses one column and stays within viewport. Warnings/errors empty. Temporary override reset. The first preset action immediately after reset did not apply; re-observation and selection confirmed the final spaced-input same record.
- Proof: [desktop JSON](images/2026-11-17-report-record.jpg), [narrow CSV](images/2026-11-17-report-record-mobile.jpg). Assistant QA only; no student UAT claimed.

### Dual strict/alias result cards and v2 previews — 2026-11-18

- 병원 / hospital gives strict conflict and alias same; wrapped hospital retains original spaces in JSON raw, has hospital after trim and 병원 after alias. Hospital remains conflict in both. Both 모름 and blank yield unknown in both. Existing differing/edge-space presets retain conflict/conflict and same/same; Enter submits.
- Editing hides both results, clears/hides record content and disables format buttons. Presets clear earlier previews. JSON schema 2 includes hospital-label-v1 and exact alias table; CSV preview has 22 columns and both results. Actual file downloads not attempted.
- 1280×900: two 545.5 px cards, document width 1265 px. 390×844: one column, document 375 px, cards/preview approximately 313.6 px. No overflow or warning/error logs. Temporary viewport reset and final preset shows conflict/same.
- Proof: [desktop](images/2026-11-18-alias-comparison.jpg), [mobile](images/2026-11-18-alias-comparison-mobile.jpg). Assistant QA; same labels do not establish the same physical hospital or attendance, and student UAT remains unreported.

### Enquiry trace panel — 2026-11-18

Verified default unknown disposition/30sec, first-peer closure, later reported stop, unknown duration/17sec subtotal, prior-information skip, add/remove correction of invalid paths, stale result/JSON clearing, and source-stamped JSON. Desktop1280×900/document1265px and mobile390×844/document375px showed no overflow or warning/error logs. Override reset. Proof: [desktop](images/2026-11-18-enquiry-trace.jpg), [mobile](images/2026-11-18-enquiry-trace-mobile.jpg). No physical download or student UAT.

### Trace JSON replay UI — 2026-11-18

Verified unknown-total/17sec subtotal round-trip, changed total rejection, malformed JSON rejection/recovery, custom IDs P7/C1/C2 retained and new C3 assigned on add. Existing inputs remain intact on failed import. No warnings/errors. Desktop proof: [replay](images/2026-11-18-trace-replay.jpg). No new mobile QA or downloads; source authenticity/attendance are not verified.

### Mobile trace replay/re-edit audit — 2026-11-18

390x844: generated unknown-time JSON, replayed/imported, edited first duration10→12; known subtotal17→19 while total stayed null. Found stale replay-success text after edits; invalidation now clears it. Verified hidden result/empty status after editing and renewed status after re-import. Document375px/input313.6px, no overflow/warnings/errors, override restored. [Proof](images/2026-11-18-trace-replay-mobile.jpg). No downloads or field observations.

### Per-contact duration bars — 2026-11-18

Verified10/null/7sec displays known bars100%/70% and an unscaled unknown marker, keeping totalnull/subtotal17. Verified0/null/0 displays zero-width known bars; prior-information skip displays no bars. Desktop1280/document1265px; mobile390/document375px; no overflow/warnings/errors, viewport restored. Proof: [desktop](images/2026-11-18-trace-duration.jpg), [mobile](images/2026-11-18-trace-duration-mobile.jpg). No total-time ratio, field observation or location inference.

### Trace CSV content previews — 2026-11-18

Verified34 columns/summary+3 contacts for unknown-time example, one summary for skip, stale preview/format clearing and both buttons disabled after edits. JSON still yields null total/subtotal19 after first interval edit12. Mobile390/document375/preview313.6px, no overflow/warnings/errors; override reset. [Proof](images/2026-11-18-trace-csv-mobile.jpg). No physical download or CSV import.

## Student-selected trace preset — 2026-12-09

Local HTTP 200 and browser preset loading checked. The saved Dec 3 JSON produces P1→L1, reported-stop-after-follow-up, enquiryTotalSec null, unknownDurationCount 2 and independentVerification not-established in the JSON preview. Changing the later disposition to not-recorded clears the choice note, disables export and recalculates to unknown disposition. This is assisted browser QA, not student UAT or field validation. No mobile, network-failure simulation or actual download check was performed in this session.

![Selected hypothetical trace](images/2026-12-09-student-choice.jpg)
