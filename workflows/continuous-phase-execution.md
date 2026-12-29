# Continuous phase execution and user control

## Purpose

This workflow prevents an agent from treating each completed phase as the end of a build session. The default execution mode is continuous, phase-by-phase delivery. The agent must keep moving through the accepted roadmap without asking the user to say "proceed" after every ordinary phase.

## Mandatory continuous execution loop

For every accepted project roadmap:

1. Establish the complete ordered phase list, dependencies, acceptance criteria, approval gates and known blockers.
2. Before a phase, briefly state its objective and scope, then begin it. Do not wait for a routine "proceed" response unless the user explicitly requested per-phase approval.
3. Execute the full phase loop: **Build -> Test -> Verify -> Fix and retest -> Commit and verify checkpoint -> Lock**.
4. Once a phase is genuinely complete and locked, report that it is complete, update the full roadmap and immediately begin the next eligible phase in the same active execution. Do not end the response or task merely to wait for a new user message.
5. Continue through all eligible phases until the accepted roadmap is complete, the user issues STOP or PAUSE, an actual dependency blocks all remaining work, a required approval is outstanding, or the execution environment reaches a genuine time, tool, quota or session limit.
6. Do not mark a phase complete to maintain momentum. A phase with a mandatory failed, untested or blocked dependency remains BLOCKED. Continue other independent, authorized work where possible.
7. Keep the user informed with concise milestone updates. After each phase, show the full roadmap with truthful statuses, evidence/checkpoint and the next phase being started. The update is a progress report, not a request for permission to continue.
8. Do not ask "Should I proceed?" at an ordinary phase boundary. Ask questions only when the answer materially changes requirements, architecture, safety, cost, legal obligations, user-visible behavior or an approval gate.
9. If a question or approval is needed for one action, isolate that action. Continue independent work that does not depend on the answer. Do not bypass the approval or pretend the blocked action was completed.
10. If work must yield because the platform ends execution or a genuine limit is reached, write the exact phase, last verified checkpoint, completed work, outstanding work, approvals and next action to PROJECT_STATE.md and AGENT_HANDOFF.md. Resume from that checkpoint when execution is available again.

Silence is not STOP, PAUSE, rejection or withdrawal of authorization. Do not wait at ordinary phase boundaries for a user response. This rule does not grant permission for actions outside the user's approved scope.

## User control words

Recognize the following commands case-insensitively when the user sends the word as a standalone instruction or clearly directs the agent to use it. Do not trigger a command merely because the word appears in quoted text, code, a document or an unrelated sentence.

| Command | Required behavior |
| --- | --- |
| **STOP** | Stop the build loop immediately. Do not start another phase or initiate another mutation. If an atomic operation is already in progress, reach a safe boundary, avoid leaving a partial destructive operation, record the exact state and stop. |
| **PAUSE** | Finish only the current safe atomic step, save and verify the checkpoint/state, report what is paused and do not start the next phase. |
| **CONTINUE** | Resume from the last verified checkpoint and automatically continue through all eligible, already-authorized phases. |
| **PROCEED** | Start or resume the next clearly described phase/action and continue automatically. It confirms only the scope described; it does not override a separate approval requirement. |
| **STATUS** | Return the current roadmap, phase, blockers, approvals and last verified checkpoint without starting new implementation work. |

Command precedence is **STOP > PAUSE > mandatory approval/blocker > CONTINUE/PROCEED > default continuous execution**. STOP and PAUSE always take effect. CONTINUE and PROCEED never override security controls, legal review, owner permissions, budget limits, destructive-action confirmation or an explicit deployment approval gate.

## Conditional Proceed button at gated phase boundaries

A Proceed button is conditional, not a routine phase-navigation control. After a phase is complete and locked:

- If the next phase/action is already authorized and has no unresolved user decision, continue immediately and do not show a button.
- If the next phase/action needs explicit user approval, show one interactive button with a precise label naming the action and phase, for example **Proceed to Phase 06: Protected Preview** or **Authorize: Create and link the preview project**. State the scope and limits next to it.
- The button must submit an explicit, scoped confirmation. Do not start the gated work until the click/confirmation is received.
- Do not use a generic button to bundle unrelated permissions or bypass independent security, legal, cost, destructive-action, owner-permission or production-release gates.
- Once the user confirms that scope, continue automatically through all subsequent eligible, already-authorized phases.
- If the host cannot render interactive controls, provide a precise text command as a fallback.
- Never imply that clicking a button itself creates a provider resource, passes a test or completes a deployment. Report those only after verification.

Do not show a Proceed button merely because a phase report has been displayed. Show it only when there is a real approval gate.

## Questions and approvals remain normal

Continuous execution is not permission to guess. Obtain the user's answer or explicit approval where required by the existing skill, product contract, platform policy or law. Examples include material unresolved requirements, irreversible/destructive production changes, spending, external communications, credential rotation, sensitive-data processing, legal decisions, brand selection where selection is required, and production deployment.

While waiting for an approval, continue independent tasks and phases that do not depend on it. If every remaining phase depends on the approval, record the exact decision required, the impact and the resume point. Do not repeatedly prompt the user or silently assume consent.

## Vercel deployment stop/go protocol (owner-mandated)

For this MCP repository, deployment attempts are prohibited until the source-code audit and all feasible local build checks are complete. Follow this exact order:

1. **Source audit:** inspect the complete current branch diff against its parent, trace the Vercel entry point and build configuration, inspect dependency/lockfile changes, generated catalog inputs, secrets, public output exposure, and automatic deployment settings. Record findings and remediation.
2. **Local checks:** run available TypeScript type-checking, lint, dependency audit, clean install, catalog/production build, tests, and license inventory. If a check/tool is unavailable or no local checkout/runtime exists, record it as NOT RUN with the reason; do not imply it passed. Add missing scripts only if justified and reviewed.
3. **Change review:** review every source/configuration/test change and the final diff before committing. Do not commit unreviewed code.
4. **Single checkpoint:** consolidate required fixes into one reviewed, verified commit. Avoid a series of speculative fix commits. Confirm the exact commit and clean diff.
5. **Quota check:** inspect current Vercel quota/usage and relevant infrastructure status immediately before deployment. If quota is unavailable or Vercel reports quota/infrastructure failure, stop. Do not retry, redeploy, or create alternate deployments to work around the failure. Record the error and remediation required.
6. **One Preview attempt:** only after steps 1-5 pass, trigger exactly one protected Preview deployment for the verified commit. Verify its result. No automatic deployment or repeated attempt.
7. **Production isolation:** Production must remain untouched. A separate, explicit user approval is required before any production action, and no preview approval implies production approval.

A quota or infrastructure error is a terminal blocker for the current deployment attempt. Do not repeatedly call deployment tools, retry the same deployment, or switch projects/teams to evade limits. Continue only read-only diagnosis or independent local work.

## Execution-session limitation

This workflow governs an active agent execution. It does not create an always-on background process and cannot make an agent continue after the host platform has ended or suspended execution. Never promise work will continue while no execution runtime is active. Persist the handoff so the work can resume without repeating completed phases when the user returns or starts a new run.

## Required phase report

After each phase, report:

- phase name and **COMPLETED** or **BLOCKED** status;
- objective and scope delivered;
- tests, runtime checks and evidence actually obtained;
- issues found, fixes and retest results;
- GitHub checkpoint and verified commit SHA, when applicable;
- full roadmap with completed, active, blocked and pending phases;
- the next eligible phase and the work being started immediately.

Do not report only the latest phase. Never invent test results, commits, approvals, deployments or background execution.
