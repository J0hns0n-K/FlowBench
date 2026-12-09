# FlowBench

**What should have to finish before students can start studying?**

[![Verify research workbench](https://github.com/J0hns0n-K/FlowBench/actions/workflows/verify.yml/badge.svg)](https://github.com/J0hns0n-K/FlowBench/actions/workflows/verify.yml)

FlowBench is a browser-native TypeScript research prototype for seated attendance verification. It models what happens when students start studying after seating while a committee member checks attendance separately. The design keeps **study-start dependencies, checking workload and the strength of a report's evidence** distinct.

The investigation began with an entrance-queue assumption. Junmo clarified that students enter freely, take assigned seats and are checked one class at a time; there was no entrance queue. The committee collectively chose to begin study after seating. Junmo performed checks and reported their timing, enquiries and context. These accounts redirected the engineering problem toward dependency structure and exception handling. [Decision history](docs/DECISIONS.md).

The current workbench compares anonymous hypothetical workflows, accounts for reported observations, and makes calculations reproducible. It runs locally without IoT hardware. Operational reports and software verification have separate evidence records.

## Evidence from the actual procedure

<!-- FLOWBENCH:CURRENT:START -->
<!-- Evidence fingerprint: fa56c1ad835805315709caa45a39d6331cf701f28a0affdc84d8ca5a92095501 -->
This series contains reports with both seating and checking durations, through the linked report received **2026-10-29**: **2** reports. Separate enquiry/checking-only observations are described below. Report dates are not independently confirmed observation dates.

| Report | Seating | Attendance verification | Source |
| --- | --- | --- | --- |
| Earlier class-by-class procedure · received 2026-10-27 | 103 s | 160 s, summed across 8 class turns | [Peer timing relayed by Junmo](data/peer-timed-baseline-2026-10-27.json) |
| Committee-check report 1 · received 2026-10-28 | 101 s | 102 s | [Direct performance reported by Junmo](data/committee-observation-2026-10-28.json) |
| Committee-check report 2 · received 2026-10-29 | 72 s | 78 s | [Direct performance reported by Junmo](data/committee-observation-2026-10-29.json) |

The latest checking duration in this seating/checking series is **82 s (51.25%) shorter** than the earlier combined-turn sum. Relative to the preceding direct-performance report, checking was 24 s (23.53%) shorter. These are descriptive comparisons of different sessions and methods. Timer metadata and completion boundaries remain incompletely documented; they are not causal estimates or average improvements.

Latest context: 6 students at the school cafe and 24 in a separate class, 30 distinct students by explicit confirmation; 2 grade-level enquiry events. These counts are not a measured vacant-seat count or verified attendance denominator. Cafe attendance was already known through Junmo's prior authorization; Information availability is a possible confounding factor, not a demonstrated cause of the timing difference.

Non-checkers reportedly began study after seating. Exact study-start latency and the checker's study start remain unknown. No missed-student result was supplied for the latest session. An independently audited error rate has not been established. [Full report](docs/SECOND_COMMITTEE_OBSERVATION_KO.md).
<!-- FLOWBENCH:CURRENT:END -->

The two paired reports above sit within **five committee-check sessions**, plus the earlier peer-timed baseline. Three additional sessions preserve different measurement boundaries:

| Additional report received | Checking evidence | Interpretation and source |
| --- | --- | --- |
| 2026-10-29, separate enquiry-timed session | Reported total 103 s; questions 14 s + 13 s | Conditional residual 76 s is not a separately measured scanning interval. [Record](docs/INQUIRY_TIMING_01_KO.md) |
| 2026-10-30, stage-by-stage session | Conditional checking sum 123 s; questions 40 s; recheck 25 s | Countdown/seating sum 41 s; full stage sum 164 s assumes consecutive, complete intervals. Recheck was an informal chart browse. [Record](docs/STAGE_TIMING_01_KO.md) |
| 2026-10-31, separate stage session | Conditional checking sum 78 s; question 11 s; recheck 21 s | Preparation sum 60 s; full stage sum 138 s under the same interval assumption. Zero suspected seat changes was self-reported. [Record](docs/STAGE_TIMING_02_KO.md) |

These records motivate the model without calibrating a causal improvement rate. Two sessions each had two questions, but their enquiry totals differed: 27 s and 40 s. Question count alone does not determine duration. Prior authorization knowledge, scanning, rechecking and preparation also vary. Non-checkers reportedly started study after seating; exact start latency, checker interruption and independently audited error rates remain unknown.

## Engineering that makes the investigation inspectable

| Component | Design choice and verification | Inspect it |
| --- | --- | --- |
| Deterministic scheduling | Stable ties, explicit reporting resources and identical paired workloads. Hand-calculated fixtures and no-overlap/conservation checks. | [FCFS engine](src/engine.ts) · [workflow contract](docs/MODEL.md) |
| Dependency graph | O(V+E) milestone calculation. An unknown duration propagates through dependent paths while independent study-start paths can remain calculable. Checker/non-checker roles stay separate. | [Scheduler](src/dependencies.ts) · [contract](docs/DEPENDENCY_MODEL.md) |
| Conditional enquiries | Prior-known cases can skip first enquiries. Workload is conserved across skipped, peer-report closure and follow-up outcomes; information costs remain unknown. | [Policy](src/inquiry-policy.ts) · [scenario contract](docs/INQUIRY_SCENARIOS_KO.md) |
| Sequential contact traces | Reuse the first-peer rule; preserve later continue/stop/unrecorded dispositions as inputs. Unknown times propagate through offsets while known subtotal remains separate. | [Trace core](src/enquiry-trace.ts) · [editable browser panel](docs/ENQUIRY_TRACE_KO.md) |
| Evidence and replay | Field accounting validates provenance and boundaries. Versioned synthetic JSON/CSV preserves inputs, rules and unknowns; recalculation reports inconsistent saved fields. | [Field accounting](src/observed.ts) · [replay](src/enquiry-trace-replay.ts) · [CSV](src/enquiry-trace-csv.ts) |

The browser uses these same pure functions. Charts and tables distinguish a known interval, explicit zero and an unknown duration. A later contact marked as stopped retains unestablished stopping criteria and independent verification. JSON replay checks calculation consistency; a self-consistent edit to both inputs and outputs can pass, so it does not authenticate the source.

![Synthetic contact durations: known 10 s and 7 s, unknown middle interval, unknown total](docs/images/2026-11-18-trace-duration.jpg)

The image is a synthetic demonstration. A known subtotal 17 s does not become the total when another interval is unknown.

## Results that expose the model's limits

The [locked synthetic study](docs/EVALUATION.md) produces 268 s versus 78 s for a favorable six-group fixture, and only a 1.37% difference for a reporting-dominated counterexample. Longer reporting times reject the proposed waiting-time condition. These are conditional software experiments, separate from school observations.

In the [prior-information comparison](docs/INQUIRY_SCENARIOS_KO.md), both conditions contain ten hypothetical cases. Moving three cases to prior information reduces first enquiries from 10 to 7 and their assumed time from 100 to 70 s, while four cases still need follow-up. Acquisition/handoff costs and later work are unknown, so this is not a net saving estimate. The prior-information branch followed Junmo's review of the actual procedure.

A separate [label/site identifiability argument](docs/LABEL_COMPARISON_LIMITS_KO.md) holds visible reports fixed across four invented worlds. Two identical-input groups admit both same-site and different-site truth. Junmo selected the translation example 병원 / hospital; strict text comparison and the declared alias yield different label results, but neither identifies the same physical hospital. These counterexamples were assistant-constructed after implementation and are not field-validation samples.

Verification currently includes **84 unit tests**, two label/site limitation witnesses and [eight fixed enquiry traces](data/enquiry-trace-fixtures-v1.json) reproduced across core calculations, JSON replay and CSV. The fixed traces retain unknown and zero times, missing later decisions and prior-information skip. Saved evidence carries source revisions and content hashes and is checked without regeneration; a deliberately changed saved CSV was rejected. [Reproduction record](docs/REPRODUCTION_CHECK_KO.md).

## People, provenance and scope

| Contributor | Documented role |
| --- | --- |
| Junmo | Corrected the operational premise, performed checks and supplied timing/context, described and reviewed first-contact rules, sought prior users' experience, and selected hypothetical examples. Added/reordered an unknown-answer condition with guidance and entered a supplied whitespace-helper example. |
| Student committee, peer timer and graduate | The procedure change was a collective committee decision. A peer supplied the initial timing; a graduate recalled earlier local use of a similar checking method. |
| Codex assistance | Mathematical formalization, main implementation, interfaces, formal counterexamples, tests, export/replay tooling and documentation. Guided student edits are recorded separately from independent work. |

The [contribution ledger](docs/CONTRIBUTIONS.md) and [workbook](docs/STUDENT_WORKBOOK.md) link these roles to dated evidence. Junmo's guided reasoning about enquiry count versus response duration is preserved in the [submitted exercise](docs/STUDENT_REASONING_01_KO.md). Repository commit ownership follows the owner's account settings; the ledger records who actually performed each kind of work. In an assisted hypothetical design task, Junmo [selected closure on a leader report after an uncertain peer report](data/student-leader-closure-choice-2026-12-03.json). The browser preset loads this saved choice directly. This specific disposition is recorded and checked across trace, JSON and CSV; it does not establish a general school policy.

[Related research](docs/RELATED_WORK.md) and the [oral local precedent](docs/LOCAL_PRECEDENT_KO.md) bound the novelty claim. FlowBench's focus is the fit between this seated procedure, explicit dependencies and inspectable evidence. Origination of vacant-seat checking is not established. Other checkers' information access and workload, later stopping criteria and independently audited accuracy remain unverified. The prototype does not operate as a live attendance adjudication system.

## Reproduce and review

Requires Node.js 24+ and pinned dependencies. With pnpm 11.25.0:

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm dev
```

With dependencies already installed, `node --run verify` runs the same five checks: unit tests, overview freshness, typechecked build, label/site witnesses and saved enquiry JSON/CSV fixtures. It stops at the first failure without regenerating saved experiments. Open http://127.0.0.1:4173/ for the local workbench. CI uses the same verifier and separately reproduces the original synthetic sensitivity study.

Start with the [current project review](docs/PROJECT_STATUS_KO.md), [reproduction commands and boundaries](docs/REPRODUCTION_CHECK_KO.md), or [document index](docs/INDEX.md). [Open issues](docs/ISSUES.md) retain the remaining validation work. JSON/CSV content and replay have been checked; actual browser file-download completion remains open in [#4](https://github.com/J0hns0n-K/FlowBench/issues/4).

The [overview maintenance protocol](docs/OVERVIEW_MAINTENANCE.md) ties this document to reviewed source evidence and engineering changes. New field reports require explicit review; synthetic fixtures do not add observation sessions.
