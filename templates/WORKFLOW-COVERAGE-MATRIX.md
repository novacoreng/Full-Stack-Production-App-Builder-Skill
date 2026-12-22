# WORKFLOW COVERAGE MATRIX

Every file under `workflows/` must have a row before a phase lock/release audit. Do not silently omit workflows.

Allowed applicability/status values:
- REQUIRED
- EXECUTED
- BLOCKED
- NOT APPLICABLE

| Workflow | Phase / release gate | Applicability | Reason / requirement | Evidence / test | Blocker / remediation | Commit SHA |
|---|---|---|---|---|---|---|

## Enforcement
- No blank applicability values.
- No SKIPPED status.
- REQUIRED must become EXECUTED with passing mandatory evidence before its dependent gate can pass. BLOCKED mandatory work cannot be waived by recording a blocker; optional deferred work must be separately identified and approved.
- NOT APPLICABLE requires a concrete product/architecture reason.
- BLOCKED requires the exact missing access/resource/provider/manual action and release impact.
- Re-evaluate the matrix after material PRD/TRD/architecture/provider/platform changes.
- Before production release, compare this matrix against the current repository `workflows/` directory and add any newly introduced workflow.

## Mandatory implementation and evidence gate
All existing skill workflows and controls are binding implementation requirements, not suggestions or documentation-only checks. At discovery and TRD lock enumerate every workflow and individual control in the coverage matrix; map each applicable requirement to an implementation phase, actual code/configuration, acceptance test and evidence. Implement applicable controls by default without waiting for a separate user request. Never classify a control as NOT APPLICABLE because of time, cost, missing tooling, provider limitations or implementation difficulty; these are BLOCKED. Genuine non-applicability requires a specific product/architecture reason. Do not introduce unrelated product features merely to satisfy conditional controls. After every build run applicable regression checks, including anti-clone, account lockout, recovery and session revocation, and record actual evidence. No placeholder, UI-only enforcement, written plan or simulated success satisfies an implementation requirement. Mandatory missing, failed, blocked or untested controls prevent dependent phase lock and production release; independent authorized work may continue. Preserve existing approval gates and report the full roadmap with verified ticks after each phase.


## Continuous execution requirement

Evaluate `workflows/continuous-phase-execution.md` for every project. Normal phase completion automatically advances to the next eligible phase in the same active execution. Record STOP, PAUSE, CONTINUE, PROCEED and STATUS commands according to that workflow. Do not pause for routine phase approval; do not bypass material decisions or explicit approvals. Continue independent authorized work while a specific action is awaiting approval. Persist the resume point whenever the host execution yields.
