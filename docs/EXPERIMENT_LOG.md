# Experiment and verification log

Dates use Asia/Seoul.

## 2026-10-27 — kickoff and rejected premise

- Read handoff; connected existing local Git repository to the user-provided GitHub repository.
- Verified remote owner, public visibility, default branch main, account push permissions and starting SHA `ab2b2d95dd796b61a0643b35d0a5ffa3e7388b88`.
- Detailed user clarification rejected the entrance-queue premise. Current concern is seated attendance-verification duration, estimated about five minutes, unmeasured.
- Reviewed primary related-work pages listed in SOURCES.md. No competitor performance benchmark or full-paper review claimed.
- Locked synthetic model/hypotheses before writing simulation code. No field data collected. No school improvement or independent student implementation established.

Subsequent verification commands and observed outputs will be appended after execution.

### Engine verification, before browser implementation

- Starter documentation commit `96c41f3b366d14d7c05b1bbc3a8bfcdd32284627` pushed and verified with `git ls-remote`.
- GitHub Issues #1–#6 created and read back. Issues #1 and #6 retain the empirical and student-evidence gates.
- `node --test tests/engine.test.ts tests/workflow.test.ts tests/scenario.test.ts tests/export.test.ts`: **21 passed, 0 failed**.
- `node node_modules/typescript/bin/tsc --noEmit`: passed.
- Test scope: exact FCFS and workflow fixtures, deterministic ties, idle time, metric denominators, target equality, invalid inputs, conservation/no overlap across varied workloads, reproducible generator and versioned JSON/CSV export.
- Locked fixture: serial 268 s, parallel 78 s, parallel nearest-rank P95 reporting wait 26 s. These are arithmetic results for synthetic assumptions; no field interpretation.

### Synthetic study and browser implementation

- Pushed engine revision `2c9e8e1ef8c8fa1eee612c5a86c0d3b35a923380`, then ran `node scripts/experiment.ts` with clean model/experiment sources. Exact raw records in `experiments/2026-10-27-synthetic-v1.json`.
- All four preregistered sensitivity points executed. Reporting durations x2/x4 reject H2. Reporting-dominant counterexample rejects H1 and H2; only 1.37% completion-time difference. See EVALUATION.md.
- Added browser app, source-version stamping, local preview server and repeatable GitHub Actions checks. `node scripts/build.mjs` typechecks before emitting browser code.
- Browser QA caught a reset-method shadowing bug and mobile grid min-content overflow; both were fixed and rechecked. Exact fixtures, invalid range handling, reset, custom editing, 100-group limit, desktop layout and narrow mobile layout were inspected. No console errors after final reload.
- Actual browser JSON-download verification was rejected by automatic permission review. It was not retried through another surface. JSON/CSV unit serialization remains verified; issue #4 retains this end-to-end verification gap.
- Screenshots captured in `docs/images/`; browser temporary viewport override reset after mobile checks.
- Actual observation/model validity and independent student engineering contribution remain unverified at this stage.
- Final boundary review found that halving the minimum UI report duration must remain a supported service duration. Lowered the primitive positive bound to one microsecond and added a regression fixture. The current suite has **22 passing tests**; the original 21-test result above remains the historical first engine check.

### Remote verification

- Workbench commit `ebcc1e334c62bf212b137a2796afc88622964a33` pushed; `git ls-remote origin refs/heads/main` matched the local HEAD. Working tree clean after commit.
- [GitHub Actions run 40462892254](https://github.com/J0hns0n-K/FlowBench/actions/runs/40462892254) returned `status=completed`, `conclusion=success` for that exact source SHA. Automated scope: dependency lock install, 22 numerical tests, typechecked browser build, synthetic experiment reproduction.
- Rebuilt the local preview from the clean published workbench commit; source metadata correctly records its SHA without a dirty suffix.
- Linked evidence in issue comments; closed #2/#3/#5 for their documented research/software/synthetic scopes. #1/#4/#6 remain open. No observation, school intervention or student-authored work was inferred from CI success.

### Follow-up — one-class-at-a-time clarification

- User clarified “한 반씩 해” in response to the sequential-versus-simultaneous question. Recorded serial class structure as explicit self-report in ADR-006; no measured time, school effect or independent authorship was added.
- Updated current context in the browser and export limitations. Numerical scheduling and existing synthetic results are unchanged. Historical experiment JSON and screenshots are preserved.
- Prepared a blank anonymous observation sheet, including counting/reporting timestamps and handoff-gap residuals. No observation, permission or measurement is represented as completed.
- Follow-up checks: `node --test tests/export.test.ts` — 4 passed; `node scripts/build.mjs` — typecheck/build passed; `git diff --check` — passed. Scheduling code was not changed and historical numerical results were not regenerated.

### Follow-up — image-derived group sizes

- User supplied a roster image and requested excluding penalty information. Counted only visible nonempty name rows by group: G6=7, G7=19, G8=21, G9-A=17, G9-B=14, G10=23, G11=14, G12=4; total 119 across eight groups.
- Classification: provisional image-derived roster-size aggregate, not independently verified session attendance or complete population. Actual verification scope remains to be confirmed.
- No names, individual scores or source image copied into the repository. No timing values inferred; no simulation input or historical synthetic result changed. Documentation-only update, so numerical tests were not rerun.

### Follow-up — roster scope confirmed, one additional participant

- User confirmed the listed groups are evening-study participants and reported one newcomer in G9-B. Updated current roster aggregate from G9-B=14 / total=119 to **G9-B=15 / total=120**, still eight groups.
- Stored only the aggregate correction, not the individual's name. Scope is now explicitly user-confirmed; actual session attendance and timing remain unmeasured.
- Retained the original 119-row image observation in history. No algorithm, synthetic fixture or earlier numerical outcome changed. Documentation-only consistency/diff checks; no repeated numerical tests needed.

### Follow-up — no individual roll call

- User clarified informal checking of seated students without individual name-calling. Added ADR-009 and C17; kept this as user-report rather than independently observed method or accuracy.
- Updated the observation protocol to allow unobservable count stages to remain missing; combined class-turn timing must not be split into fabricated component durations. No fixed seconds-per-student formula introduced.
- Documentation-only change. Numerical engine, locked synthetic data and published experiment outcomes are unchanged.

### Follow-up — preparation is a separate phase

- User refined timing: roughly ten-second countdown before a minute-25 deadline, seating/settling about one-to-two minutes, then verification about one-to-two minutes. Settling was emphasized. All are unmeasured estimates; hour, overlap and precise interval boundaries are unknown.
- Added ADR-010 and SESSION_PHASES_KO.md. Earlier five-minute context is not verification-only latency. Existing engine remains scoped to verification V, not preparation P or total T=P+V.
- Updated observation sheet with countdown, deadline, first-check and last-report markers on one clock. Qualified current browser and export scope without fitting timings or altering scheduling/locked fixtures.
- Checks: four export tests passed; typechecked browser build passed; whitespace/diff check passed. The numerical scheduling engine is unchanged.

### Follow-up — reported 60-second entry/seating and 120-second verification

- User refined phase estimates to entry-to-all-seated approximately 60 s and verification approximately 120 s. Added ADR-011/C19 and a provenance-labelled JSON record; observation date, instrument and raw timestamps remain unknown.
- The reported phase sum is 180 s, not an independently measured whole-session total; extra settling gap and deadline-relative offsets are unresolved. Observation sheet now records entry I and seated S as well as D/A/F.
- Updated live context without allocating aggregate verification time to individual classes or recalibrating synthetic fixtures. Scheduling code and earlier numerical outcomes remain unchanged.
- Checks: typechecked browser build and `git diff --check` passed. No new numeric behavior was introduced, so numerical tests were not repeated.

### Follow-up — chapel-room clock and aggregate identifiability

- User confirmed consulting the chapel-room clock. Updated timing provenance and measurement method, retaining unknown clock resolution, raw readings and observation date. The 60 s / 120 s values remain approximate, user-reported durations.
- Executed existing `compareWorkflows` on two synthetic eight-group examples: (count=14 s, report=1 s) gives serial 120 s / parallel 22 s; (count=1 s, report=14 s) gives serial 120 s / parallel 113 s. This demonstrates non-identifiability from aggregate time, not a fitted school prediction.
- Documented inputs, hand calculations and limitations in IDENTIFIABILITY_KO.md. No engine, locked fixture or timing value changed; field validation and student-authorship evidence remain open.

### First peer-timed combined-turn series and baseline display

- Preserved source snapshot and ADR-013 in commit `8ea6825e5f308506010c0acfa9f44f6225cae1c0` before display implementation. User reported a friend timed seating=103 s and class turns `[10,34,29,18,19,26,20,4]` s. Sum=160 s; reported phase sum=263 s. Instrument/date/raw boundaries/turnout remain unknown.
- Added a pure, validated accounting module and a separately labelled baseline panel. No count/report split, counterfactual candidate or improvement claim is generated from the record. Original synthetic engine and fixtures are preserved.
- `node --test tests/engine.test.ts tests/workflow.test.ts tests/scenario.test.ts tests/export.test.ts tests/observed.test.ts`: **27 passed, 0 failed**, including five baseline tests for arithmetic, cumulative sums, provenance, copying and invalid input.
- Typechecked browser build and whitespace/diff check passed. Desktop/mobile QA verified 103/160/263, eight rows and preserved synthetic result; no horizontal overflow or console errors. Screenshots and detail in BROWSER_QA.md.

### Collective decision — independent study start, planned

- User reported a change: students start study after seating; committee checks attendance separately. Follow-ups confirmed next-time implementation (not already running) and collective committee discussion/decision. No sole individual proposal or measured benefit attributed.
- Source decision and ADR-014 committed before implementation in `d252c5dccaccdb7dc6819d4f69fea0cd3e68cd45`. Created field-validation issue #7. Native GitHub integration returned repository write 403; the previously verified existing Git account successfully created the issue, without changing permissions.
- Added pure dependency-DAG scheduling with null propagation, cycle/reference validation and zero-duration milestones. Conditional comparison gives 263/103 s for non-checking students under explicit assumptions. Committee verification completion, study start, person-time and actual measured advance remain null.
- Full suite reached **35 passed, 0 failed**; focused dependency tests (8) rerun after validation/role-scope refinements passed. Typechecked build and diff checks passed. No old snapshot or synthetic fixture changed.
- Desktop/mobile QA confirmed planned status, visible assumptions, unknown attendance completion and preserved previous baseline. No horizontal overflow or console errors. Screenshots in BROWSER_QA.md.
- Prepared a separate blank observation form for actual study start, committee timing/person-time, accuracy and interruptions. No implementation, observation or approval is fabricated by the form or graph.
### Rotating duty and assigned-seat hypothesis — 2026-10-27

- User confirms committee membership, rotating duties, and individual assigned seats. User's vacant-seat idea is an untested hypothesis, separate from the collective policy decision. Source snapshot committed as `3b62616e37640127774d060e44d7c4b2d77533aa`.
- Added role-specific pure model and selector. Checker start/advance stay null; another member's checking turn uses the existing conditional non-checker branch. No new checking-time estimate is invented.
- Full numerical suite: **37 passed, 0 failed**. Typechecked build and diff whitespace checks passed. Desktop/mobile behavior and source labels verified; details in BROWSER_QA.md.
- Expanded blank observation sheet with duty role, aggregate vacant/uncertain counts, method and optional disjoint work stages. No actual intervention measurement or accuracy result recorded. Field issue #7 remains open.
### First directly performed committee check — 2026-10-28

- Preserved initial report before display work in commit `c1eed13d75f81f30fe27013910b312de1a80a0e8`: seating 101 s, user's own checking 102 s, scanning assigned seats plus peer enquiries; qualitative immediate study start confirmed. Accuracy follow-up stored separately: user says all non-out students were in the chapel, without official cross-check/denominator supplied.
- Descriptive report comparison gives 58 s / 36.25% checking difference, 2 s seating difference. Keeps measured study advance, exact study latency and verified accuracy null; negative checking differences remain negative. No causal or person-time calculation.
- Full suite **40 passed, 0 failed** with typechecked build. New tests cover arithmetic/unknowns, unsupported provenance/status/values and slower outcomes/source isolation. Browser display verified, eight previous baseline rows and synthetic result preserved. Evidence details in BROWSER_QA.md. Field validation issue #7 remains open.
### Evidence-connected project overview — 2026-10-28

- Rewrote README around the evolving question, corrected premise, actual field performance, complementary engineering models, adverse synthetic results and contributor roles. Added a research/development index and an explicit update protocol.
- Current quantitative block uses the existing validated accounting and a reviewed-report index. CI checks a fingerprint of source/tests, data, project documents and generation/build/experiment inputs. New direct-performance records require review before inclusion; narrative and screenshot updates remain editorial work.
- Typechecked browser build passed. Isolated-copy probes passed for a clean overview, stale-source rejection, unreviewed-record rejection, slower-result rendering (200 s produces 40 s / 25% longer), and LF/CRLF normalization. The probes changed only an ignored fixture copy; original field records were preserved.
### Second report — prior information and consecutive comparisons, 2026-10-29

- Preserved raw report/context and follow-up answers before implementation in `5ec84f7c8591b3e6bc2749923d7483b2f512cc32`. Seating 72 s / checking 78 s; cafe 6 known through prior authorization; separate class G10=20/G11=4; disjoint categories and two grade-level enquiries. Immediate study start confirmed; session accuracy result not supplied.
- Generalized validated accounting for consecutive direct reports and category/context counts. Descriptive differences: 24 s / 23.53% against 102 s; 82 s / 51.25% against initial 160 s. Unknown accuracy, enquiry duration, actual turnout and exact study latency remain unknown.
- Full suite **44 passed, 0 failed**; focused 12 accounting tests rerun after prior-knowledge guard refinement passed. Typechecked build passed. Browser verified both records, context, unknown latest accuracy, preserved eight-row baseline and mobile width; details in BROWSER_QA.md.
- Overview and browser now share the explicit reviewed-report index. README narrative advances from first-trial framing to prior-information comparability and transfer costs. Earlier records, synthetic experiment and conditional graph remain separate.
### Local precedent and timing-scope clarification — 2026-10-29

- Preserved a user-relayed graduate recollection of brief earlier use at roughly 70–80 students, with usual duration recalled as 2–3 min. User explicitly clarified seating is included. Kept as a separate historical source, not a direct-performance record or measured mean; current direct-report count stays 2.
- Revised README/contribution/related-work framing to credit prior local practice and distinguish current application, evidence gathering and modeling from origination. Recorded enquiry-count importance as practitioner judgement needing prospective validation. No timing parameters or numerical engine changed.
- Reviewed the complete overview narrative and synchronized its evidence block; link/freshness checks recorded with this update. Historical timing is not used as a checking-only baseline or fitted sample.
### Guided model review — enquiry count and duration, 2026-10-29

- Preserved the user's synthetic duration choices, correct A=120/B=135 totals and response-speed observation. Prompt structure and question counts were assistant-provided. Updated workbook from no submitted entry to a specifically attributed first reasoning entry.
- Assisted clarification separates total enquiry time from per-event mean and gives a strict 15 s mean threshold for two questions under fixed disjoint scan/record costs. Added a single DAG regression fixture for the submitted aggregate cases, tie boundary, assisted 110 s counterexample and unknown question duration. No individual durations inferred from the submitted aggregate 45 s.
- Focused dependency suite: **11 passed, 0 failed**; typechecked browser build passed. No runtime implementation or field timing changed. Current direct-performance records remain two; synthetic reasoning is indexed separately.
### Separate-session enquiry intervals — 2026-10-29

- User supplied 14 s and 13 s; clarified they belong to another session than the existing 72/78 s report. Preserved as a separate enquiry-only source with unknown whole-session duration and timing metadata. Arithmetic: sum 27 s / mean 13.5 s. No residual/subgroup data transferred from other sessions.
- README, source/claim/contribution records and observation form distinguish two complete reports plus a separate partial record. Runtime model and tests unchanged; document-link and overview freshness checks used for this record update.
### Linked checking total for the enquiry session — 2026-10-29

- User added total checking 103 s and reported no other work while waiting for answers. Preserved a follow-up linked to inquiry-only-session-01; the original interval-only snapshot remains intact. This is the same separate session, not an additional observation.
- Under contained/disjoint reported intervals: 14+13=27 s, mean=13.5 s, residual=103-27=76 s, enquiry share=26.21%. Do not split residual into scan/record time or interpret it as recoverable person-time. No prior session contexts transferred.
- Updated README/table-scope labels, source/claim/contribution records, issue scope and field report. No numerical engine or tests changed; overview freshness and local-link checks used for this evidence/document update.

### First-contact conditional enquiry rule — 2026-10-31

- User supplied specific-destination closure and follow-up to the supervisor or other leaders when not well known. Preserve the original order, stopping rule and uncertainty clarification as separate source snapshots. No new observed session or stage time added.
- Codex implemented `inquiry-policy.ts`: explicitly synthetic specificity/uncertainty inputs, uncertainty priority, peer-report closure or alternative follow-up contacts, independent verification not established and unknown duration preserved. Vague information is routed to follow-up as an assisted rule. Later contacts, actual truth and UI integration are outside this module.
- Five new tests passed, including an explicitly precise-but-uncertain report, unknown/zero time, invalid inputs and a confidently wrong hypothetical report that the procedure cannot distinguish from a correct one. Full suite: **50 passed, 0 failed**. Typecheck and browser build passed. Code, flags and tests are assisted artifacts, distinct from student-supplied process rules.

### Weighted first-enquiry scenarios and browser comparison — 2026-11-02

- Built weighted cohort aggregation and two-condition comparison using the existing policy. Conserves case counts, distinguishes first questions from cases needing later follow-up, and preserves unknown total whenever positive-weight cases lack time. Zero-weight unknown duration does not contaminate the sum. Later enquiries and whole verification remain unknown.
- Added JSON/CSV with owned raw inputs, summary/cohort rows, policy/aggregation versions, rule sources, provenance and assumptions. Tests parse escaped CSV, including embedded quote/newline metadata, verify column alignment and prevent spreadsheet formula interpretation.
- Five new aggregation/export tests; full suite **55 passed, 0 failed**, typecheck/build passed. Focused suite rerun after strengthening CSV assertions passed. Browser desktop/mobile checks cover defaults, blank/zero time, stale result invalidation, unequal case counts, excessive totals, reset and JSON/CSV previews. No actual download attempted.
- Default ten-case/ten-second example and all new code/tests are assisted work, not student-produced field observations or independent software authorship. No new field session or measured improvement added. Contract, screenshot evidence and next hand-prediction exercise: INQUIRY_SCENARIOS_KO.md.

### Prior-information path after student workflow review — 2026-11-04

- User confirmed all three summarized paths, including skipping a question when destination is already known through own authorization. Preserved the reviewed text and reply; this adds no field observation and does not resolve the unrelated 4/1/25 exercise context.
- V2 aggregation includes optional synthetic priorKnown with explicit checker-authorization source. Skipped + peer-closed + follow-up counts conserve total workload. First enquiry count excludes known cases. Information acquisition/maintenance/handoff cost and later/whole times remain null. Existing no-prior inputs retain their previous numeric results.
- Four new tests cover paired reallocation from 0 through 6 known cases, all 5,000 cases known with null unasked time, combined bounds/source validation and v2 JSON/CSV reproduction/source/unknown cost. Full **59 passed, 0 failed**; typecheck/build passed.
- Desktop/mobile checks confirmed defaults (same ten cases, enquiries 10→7, first-time sum 100→70 s, follow-up cases four in both), queried-only null propagation, all-known zero first enquiries, combined limit, three-segment bars and v2 content previews. No actual download attempted. Contract and evidence: INQUIRY_SCENARIOS_KO.md. Code/defaults/tests assisted; workflow review credited to student.

### Saved guided report-consistency practice — 2026-11-16

- User reported saving the assistant-provided function. Inspected the actual file: null/blank guards, trimmed equality and conflict return were present. Eight representative cases and typecheck passed before edits. Removed a harmless duplicate semicolon and corrected a stale scaffold comment; no logic correction was needed.
- Added two contract tests for null/blank precedence in either position, trimmed agreement, symmetric conflicts and preserving distinct case-sensitive codes. Full **61 passed, 0 failed**; typechecked build passed.
- Code and tests are assisted; the user entered/saved the provided example. This is not independent algorithm design, field evidence, UI integration or established school conflict-handling policy. Agreement of reports does not verify their truth. No browser actions were needed for this isolated function.

### Guided unknown-marker addition and priority regression — 2026-11-17

- User added the exact trimmed 모름 condition but initially placed it after equal-answer closure. Direct execution showed 모름/병원 and 병원/모름 returning unknown, while 모름/모름 returned same. An assistant-authored regression failed: focused suite 2 passed / 1 failed.
- Assistant explained the early return and requested moving the marker check above equality. The user reordered the saved source; focused suite now **3 passed, 0 failed**, including whitespace-wrapped markers and both argument orders.
- Full **62 passed, 0 failed**, typechecked build passed. Student authored the guided condition/reordering; requirement, diagnosis and tests are assisted. This does not establish independent defect discovery or a new field policy. Helper remains separate from the UI; only the exact trimmed literal 모름 is treated as an unknown marker.

### Two-answer helper connected to synthetic browser form — 2026-11-17

- Added report-consistency-ui.ts calling the existing helper directly; no helper logic, enquiry scenario contract or field records changed. Panel shows same/conflict/unknown, explanations and trimmed inputs. Presets use the student's hospital/classroom case and assisted whitespace/missing cases. Inputs are not persisted or exported.
- Full **62 passed, 0 failed**, typechecked build passed. No redundant automatic test was added for the thin display adapter; actual browser QA verified all states, presets, blank and wrapped-marker inputs, Enter submission and stale-result hiding.
- Desktop/mobile proof and limitations are in REPORT_COMPARISON_KO.md. At 390×844, page width 375 px and no overflow/errors. Actual downloads not attempted. UI and QA assisted; student's guided marker condition/reordering retains its separate attribution.

### Versioned two-answer comparison records — 2026-11-17

- Added report-comparison-export.ts, calling the unchanged helper. Records preserve raw/normalized values, schema/model version, timestamp, nullable source revision/fingerprint, rules and synthetic/verification boundaries. CSV uses JSON-valued cells to distinguish null, blank and literal text while preserving special characters.
- Four new tests cover JSON round-trip/replay, unknown metadata, CSV preservation and malformed-input rejection. Full **66 passed, 0 failed** and typechecked build passed. UI previews share one run; edits clear old content and disable format buttons.
- Browser checks verified spaced agreement, missing/blank inputs, raw and normalized JSON values, matching CSV metadata, preset replacement and stale-content invalidation. Actual CSS widths were 984 and 300 px under requested 1280×900 / 390×844 overrides; no horizontal overflow or logged warnings/errors. Details and images: REPORT_COMPARISON_KO.md. Actual file download not attempted. No new field data or student-authored export implementation.

### Shared whitespace normalizer, behavior preserved — 2026-11-18

- Verified the user's saved guided helper: null stays null; edge spaces around 병원/모름 are removed; whitespace-only becomes empty text; internal space in 학교 카페 remains. No field measurement or independent student design inferred.
- Codex replaced repeated trimming in comparison and record creation with trimDestination; UI reads run.normalized. Raw values, missing-before-equality order and report-comparison-v1/schema 1 are unchanged.
- Existing **66 passed, 0 failed**, typechecked build passed. Existing comparison and serializer fixtures cover behavior and raw/normalized preservation; no duplicate tests added. No browser recheck for this internal refactor; screenshots remain the dated 11/17 evidence.

### Student prediction: internal space preserved — 2026-11-18

The user predicted conflict for assistant-provided hypothetical inputs (학교 카페 / 학교카페), explaining the internal whitespace. Direct execution on unchanged source 523ef70fad38baa1c3d70c555e83a0db6ed6cc66 matched, with distinct normalized strings. See student-internal-space-prediction-2026-11-18.json. Text disagreement does not establish different physical destinations. No source/policy changes or duplicate automated tests; this documentation-only update does not rerun the existing 66-test suite or browser QA.

### Strict versus explicit-alias comparison — 2026-11-18

- Connected the assistant-implemented label helper to a second result beside unchanged strict comparison. Student-selected 병원 / hospital yields conflict / same. One shared frozen exact hospital → 병원 rule; other labels remain literal, missing information remains unknown in both paths. No actual-location finding.
- Added three meaningful tests for dual-rule boundaries/unknown priority, replay from the v2 JSON alias table, and 22-column CSV retention. Full **69 passed, 0 failed**, typechecked build passed. Metadata remains nullable; raw strings and distinct normalization stages retained.
- Browser checked defaults/presets, wrapped hospital, Hospital, blanks, 모름, Enter, stale dual results/previews and v2 content. Desktop 1280×900 (document 1265 px); mobile 390×844 (document 375 px). No overflow/warnings/errors, override reset. Proof in REPORT_COMPARISON_KO.md. No physical download, new field data or independent student implementation/UAT.

### Identical reports, opposite hypothetical site truth — 2026-11-18

- Codex constructed four explicitly synthetic worlds after implementation: translated and identical hospital-label pairs, each with same-site and different-site settings. Student's earlier pair selection remains separate from this assisted counterexample construction.
- Existing comparison code receives only the report strings. Each of two identical-input groups produces equal complete comparison records despite opposite hypothetical site truth. The universal implication alias-label same → physical-site same has a counterexample. Empirical accuracy remains null; no prevalence or field-error estimate is derived.
- Source-versioned/fingerprinted evidence is saved in experiments/2026-11-18-label-limits-v1.json. label:limits reproduces and compares it, ignoring only generatedAt/sourceRevision. CI now runs the check. Full existing **69 tests and typechecked build passed**; no redundant unit test or browser recheck for this evaluator-only change. See LABEL_COMPARISON_LIMITS_KO.md.
- A deliberately incorrect saved witness claiming site truth was identified was rejected; restoring the original artifact restored a passing reproduction. Saved comparison metadata is also checked against the artifact root and raw inputs.

### Sequential enquiry trace state/time core — 2026-11-18

- Added synthetic-only enquiry-trace-v1 core, max 32 anonymous contacts. Prior-known skips enquiries; first peer reuses existing rule. Later target order/disposition are supplied records, not inferred school policy. Missing later disposition stays unknown even for a specific answer; reported stop retains unestablished criteria/verification.
- Sequential nonoverlapping contact-only offsets propagate unknown duration; known subtotal and zero remain distinct. Search/gaps/information/scanning/rechecking costs and whole verification are excluded/unknown. Rejects contacts after closure or unrecorded disposition.
- Seven meaningful tests cover first rule, missing later criteria, explicit paths/stops, unknown offsets/subtotals, skip/no-start, snapshot/JSON replay, invalid data and bounds. Full **76 passed, 0 failed**, typechecked build passed. No UI/export changes, browser recheck or new field evidence. Contract: ENQUIRY_TRACE_KO.md.

### Enquiry trace browser connection — 2026-11-18

Connected unchanged core to editable contact cards, four synthetic presets, state/offset table and source-stamped JSON preview. Browser verified states, unknown-time propagation, skip, invalid paths, add/remove and stale-record invalidation; desktop/mobile proof in ENQUIRY_TRACE_KO.md. Existing 76 tests/build checked, no duplicate display tests. UI/QA assisted, no new field observations or later-policy approval.

### Trace replay core — 2026-11-18

Added bounded JSON parsing/version/provenance validation, deterministic recalculation and mismatch-field reporting. Four tests cover reordered JSON/unknowns, changed/missing outputs, invalid records and the self-consistent-edit limitation. Metadata is untrusted; no source authenticity, field verification or import UI claimed. Implementation/tests assisted.

### Trace JSON import adapter — 2026-11-18

Connected replay core to paste/import UI; only matching calculated records load. Preserves anonymous IDs and assigns unused IDs on add. Desktop QA covered null-time round-trip, tampered total, invalid JSON/recovery and custom IDs. Existing 80 tests/build checked. No authenticity/field-verification claim; previous no-import-UI scope is superseded for this adapter.

### Mobile replay audit and feedback invalidation — 2026-11-18

Checked mobile generate→replay→re-edit with null total and known subtotal17→19. Fixed previous replay-success text surviving input edits; verified it clears and returns only after another successful replay. Screenshot and scope matrix in REPRODUCTION_CHECK_KO.md. No calculation change or duplicate display test; no new field/authenticity/download claim.

### Contact-duration visualization — 2026-11-18

Added per-contact duration bars scaled only to the largest known interval. Unknowns are unscaled text, explicit zero stays zero and skipped enquiries have no bars. Core/JSON contracts unchanged. Browser verified10/null/7, zero/unknown and skip cases on desktop/mobile; no errors/overflow. Existing80 tests/build checked; no duplicate display-only tests. Assisted implementation and synthetic inputs.

### Trace CSV summary/contact rows — 2026-11-18

Added34-column CSV with summary1 row and contact rows, JSON-valued cells and retained input/unknowns/zero/metadata/assumptions. Three new tests; full83 tests/build passed. Browser checked unknown/skip row counts, stale invalidation, unchanged JSON preview and mobile layout. No actual file download or CSV import. Implementation and QA assisted.

### Fixed enquiry trace JSON/CSV reproduction — 2026-11-20

Eight assistant-constructed post-implementation cases cover start/skip/peer closure/waiting/later disposition/unknown time/zero. Runner checks expected results, JSON replay,34-column CSV summary/contact rows and compares the complete saved bundle using original run metadata plus matching current source fingerprint. Explicit --write regenerates evidence; CI default only checks. Modified saved CSV was rejected; original restored and all8 passed. Existing83 tests/build passed. No new core/UI policy or browser QA, field data, empirical accuracy or independent student test design.

### Unified verification runner — 2026-11-20

Added verify command for existing83 unit tests, overview freshness, typechecked build, two label/site witnesses and eight saved trace fixtures. Uses node executable/root cwd, stops on first failure, and does not regenerate saved experiment records. CI shares it and keeps legacy sensitivity generation separate. Implementation/QA assisted; no UI/core changes or new field results.

All5 stages passed locally. Intentionally mismatching the README fingerprint caused stage2 failure and stages3–5 did not run; original README restored and freshness passed. Tracked experiment files remained unchanged. No redundant orchestration unit test added.

### Project overview review — 2026-11-24

Reorganized README around corrected problem, all five committee-check sessions, engineering choices, bounded synthetic results, roles and reproducible verification. Existing observations/interval conditions and generated evidence block retained; no new field data or model change. Updated project review date and current functionality, preserving unverified boundaries. Editorial work assisted.

### User-selected hypothetical leader stop — 2026-12-03

Recorded the selected action, with reason/times unprovided. Structured the uncertain peer hospital / leader classroom case using existing reported-stop semantics. Added one cross-format acceptance test for chosen closure, two unknown intervals, not-established verification and preservation of not-recorded behavior. Formalization/test assisted; no global policy, UI or empirical-data change.

## 2026-12-09 — Saved design choice in browser

Connected the Dec 3 hypothetical choice to a preset without changing the trace model or fixed eight-case experiment. Browser JSON and edited-disposition checks preserve unknown timing and unverified closure. No new empirical session, time reduction or accuracy result is added. Implementation/QA by Codex.

## 2026-12-10 — Saved-choice attribution regression

The original loader checked final state only; alternative valid reported-stop traces could receive the specific student-choice note. A dedicated reader now checks the recorded case and evidence bounds before import. Three regression tests added. No general trace-model changes, fixed-evidence regeneration or empirical measurements. No new browser QA in this session.
