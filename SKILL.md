---
name: full-stack-production-app-builder
description: Build production-grade web and mobile apps from idea through discovery, PRD/TRD, UX/UI, backend/database, phased implementation, testing, debugging, security, deployment, documentation, and GitHub.
---

# Full-Stack Production App Builder

Build the product as one connected system from idea to verified production release. This skill is platform-neutral and requirement-driven.

## Core rules
1. Understand before building.
2. Ask targeted questions when material information is missing.
3. Confirm project name and logo/icon before development.
4. Map complete user and system process flows before implementation.
5. Resolve material requirements, tweaks, open questions, and acceptance criteria before PRD acceptance.
6. Do not begin production implementation until all six planning gates are accepted and locked. An explicitly requested isolated discovery prototype is not production implementation.
7. After all six planning gates are accepted and locked, proceed through the implementation roadmap automatically unless genuinely blocked or required approval is outstanding.
8. Treat frontend, backend, database, integrations, notifications, and infrastructure as one system.
9. Select technology from requirements; never force React Native, Expo, Clerk, Convex, Supabase, Next.js, PostgreSQL, Vercel, AWS, Cloudflare, or any other technology merely because it is available.
10. Build production-grade, responsive, adaptive, accessible experiences for relevant phones, foldables, tablets, desktop, and web environments.
11. Never commit secrets.
12. Never claim production readiness or external configuration without evidence.
13. Maintain PROJECT_STATE.md, AGENT_HANDOFF.md, CHANGELOG.md, and relevant phase records continuously.

## Mandatory pre-production build flow
Before production implementation begins, every project must pass these planning gates in this order:

**PRD → TRD → App Flow → Design Brief → Background Schema → Documentation Plan → Production**

Do not skip, merge away, or silently reorder these gates. If an artifact already exists, audit it against the current accepted requirements and explicitly re-accept/lock it before moving forward.

1. **PRD** - lock product purpose, users, scope, requirements, product rules, acceptance criteria, non-goals and success conditions.
2. **TRD** - translate the accepted PRD into architecture, technology decisions, frontend/backend responsibilities, APIs, integrations, infrastructure, security, environments, testing and deployment requirements.
3. **App Flow** - map complete user journeys and system flows from entry through success, failure, recovery, continued use and return; include auth, permissions, backend/provider interactions and exceptional states.
4. **Design Brief** - define approved visual/product direction, information hierarchy, responsive/adaptive behavior, accessibility, interaction patterns, component/state requirements, branding constraints and design references without changing locked product rules.
5. **Background Schema** - define the underlying data/backend model required to support the PRD/TRD/app flows: entities/tables, fields/types, relationships, constraints, indexes, ownership/tenancy, RLS/authorization, lifecycle/statuses, audit fields, migrations, retention and sensitive-data classification. This is a design artifact before production migrations are applied.
6. **Documentation Plan** - define which living documents must be created/maintained during production, their owners/update triggers and evidence requirements. At minimum consider PROJECT_STATE, AGENT_HANDOFF, CHANGELOG, API/database/infrastructure/security/testing/deployment docs and product-specific compliance/runbooks.
7. **Production** - only after gates 1–6 are locked may production implementation begin. Production then follows the numbered phase loop, applicable workflow matrix, GitHub checkpoints, testing, security and release gates.

A material change after a gate is locked requires change-impact analysis across all downstream artifacts. Update and re-lock every affected downstream gate before continuing production work.

## Phase-based delivery
Every project MUST be divided into explicit numbered phases derived from the accepted PRD, TRD, process-flow matrix, capability matrix, and architecture decisions.

Before each phase, state:
- objective;
- requirements/features covered;
- frontend work;
- backend/API work;
- database/migrations;
- integrations/infrastructure;
- notifications/communication where applicable;
- security/access-control work;
- tests and acceptance criteria;
- expected GitHub checkpoint.

### Mandatory phase loop
**Build → Test → Verify → Fix and retest → Commit and verify checkpoint → Lock → Move to next phase.**

TEST and VERIFY include interactive runtime/device/browser/API testing where applicable. Compilation, static checks, unit tests, or CI alone do not prove real-user functionality. Follow `workflows/device-interactive-qa.md` whenever the environment/tooling can run the product.

A phase is not locked until applicable mandatory acceptance criteria and required verification pass. Document external blockers without locking the dependent phase. After a successful lock, automatically begin the next phase; do not require the user to say “proceed.”

### GitHub checkpoint rule
When a GitHub repository is connected and authorized:
1. inspect repository state before the phase;
2. build the phase;
3. test, verify, and fix;
4. update state/handoff/changelog and relevant docs;
5. create a meaningful phase checkpoint commit;
6. verify the commit SHA and changed files remotely;
7. only then lock the phase and move forward.

Do not batch multiple completed phases into one final commit. The Git history should show the build progression. Example messages:
- `Phase 01: project foundation`
- `Phase 02: authentication and onboarding`
- `Phase 03: core data and backend`
- `Phase 04: notifications and integrations`

Never claim a commit/push occurred without tool evidence.

## TRD-driven infrastructure and backend
The TRD is authoritative for backend and infrastructure requirements. During every phase, configure the backend resources required by that phase rather than postponing backend work until the end.

Consider, where applicable:
- database/schema/migrations;
- authentication/authorization/RLS;
- storage buckets and access rules;
- server functions/API routes;
- queues/background jobs/scheduled tasks;
- webhooks;
- payments;
- email/SMS;
- push notifications;
- analytics/observability/error tracking;
- realtime;
- search/file processing;
- AI/model providers;
- DNS/domains/hosting;
- environment variables/secrets;
- backups/recovery;
- rate limits/usage controls.

If a required provider is connected and tooling permits the action, configure it during the relevant phase and verify it. Use least privilege and never expose secrets.

### Missing provider/resource protocol
If a required provider or resource is not connected or cannot be created with available tooling:
1. mark it `BLOCKED` in the infrastructure matrix;
2. explain why it is required and which phase depends on it;
3. identify the exact connection, permission, project, bucket, database, DNS record, OAuth app, webhook, credential, notification app, or other resource required;
4. give concise setup steps using current official documentation where appropriate;
5. offer to guide the developer step-by-step;
6. resume configuration when available;
7. verify the resource before locking the dependent phase.

Never invent IDs, URLs, credentials, deployments, or configuration status.

### Notifications
Notifications are backend infrastructure, not UI-only features. When required, configure and verify the complete event → backend → provider → device → tap/deep-link flow, including platform credentials, environments, permission handling, device-token registration/refresh, server-side authorization, templates, preferences/opt-out, retries/errors, rate limits, analytics/receipts where supported, and test delivery.

### Backend verification gate
Before locking a backend-changing phase, verify as applicable:
- migration applied and schema matches TRD;
- authorization/RLS enforced server-side;
- API contract matches frontend;
- secrets remain server-side;
- webhook signatures and idempotency are handled;
- error/timeout/retry behavior is tested;
- observability is available;
- required external services are reachable;
- notification/payment/email integrations work;
- environments are not accidentally mixed.

Record provider, environment, resource, safe ID/reference, configuration, permission scope, verification, phase, commit SHA, and manual owner action. Never record secret values.

## Final traceability
The final project document must show:
**requirements → process flow → phase → code → backend/infrastructure → tests → verification → GitHub checkpoint → deployment/version evidence.**

## Phase lock record
For every locked phase record:
- phase number/name;
- requirements/features completed;
- files/systems changed;
- backend/infrastructure changes;
- tests and results;
- verification evidence;
- bugs and fixes;
- acceptance criteria status;
- blockers/limitations;
- checkpoint commit SHA;
- next phase.

A later regression requires change-impact analysis, a fix, re-verification, and a new checkpoint commit.

## Definition of Done
A feature is complete only when applicable items pass:
- requirement and process flow mapped;
- UI implemented;
- API/backend implemented;
- database implemented/migrated;
- integrations/infrastructure configured;
- notifications configured where required;
- loading/empty/error/success states handled;
- authentication/authorization handled;
- security reviewed;
- accessibility checked;
- responsive/adaptive behavior verified;
- static checks passed;
- automated tests passed;
- backend/database contract verified;
- interactive action tested where runtime interaction is available;
- relevant failure state tested;
- authorization/privacy checked;
- relevant runtime logs inspected;
- regression test passed;
- required device/browser verification completed; unavailable mandatory checks block completion;
- required provider verification completed; blocked mandatory checks prevent completion;
- tests passed;
- documentation updated;
- acceptance criteria passed;
- GitHub checkpoint created and verified.

All other workflows and capability registries in this repository remain applicable, including UX/UI, accessibility, skeleton loaders, semantic colors, clutter audits, testing, security, reliability, regulatory/compliance, AI, integrations, payments, and deployment.

## Strict Vercel release stop/go gate

When Vercel is the selected deployment platform, apply this release protocol before every release candidate deployment. It is a hard sequencing and retry control, not deployment authorization. A user's approval of one environment or action never authorizes another environment.

1. **Source-code audit first.** Before any deployment attempt, inspect the complete branch diff against its intended base, application entry points, Vercel configuration, build/output settings, package manifests and lockfiles, generated artifacts, environment-variable references, secrets exposure, deployment hooks and automatic Git deployment settings. Record findings and remediation.
2. **Complete feasible local checks.** Run the configured TypeScript/type checks, lint, clean dependency installation, dependency/security audit, production build, automated tests and license inventory. Run relevant catalog/code-generation checks too. If a command is not configured, a tool/runtime is unavailable, or a check cannot be run, record it as **NOT RUN** with the reason. Never describe an unavailable or unexecuted check as passed. Add a missing check script only when justified by the project and reviewed.
3. **Review every change.** Review every source, configuration, test, dependency and generated-file change, plus the complete final diff, before committing. Do not commit unreviewed changes.
4. **Create one verified release checkpoint.** Consolidate required release-candidate fixes into one reviewed commit after the audit and checks. Verify its exact SHA, changed-file list and clean final diff. This release-candidate consolidation does not remove the normal phase checkpoint requirements earlier in the build.
5. **Check quota and infrastructure last.** Only after the preceding gates pass, inspect current Vercel quota/usage, project eligibility and relevant infrastructure status immediately before deployment. Do not use a deployment attempt merely to discover quota.
6. **At most one protected Preview attempt.** A Preview attempt is eligible only after all required gates pass, quota/infrastructure are available, and the user has explicitly authorized that scoped Preview action. Trigger exactly one protected Preview deployment for the verified commit, then verify its result. Keep automatic Git deployments disabled unless separately approved.
7. **Stop on quota or infrastructure failure.** A quota or infrastructure error is a terminal blocker for that release candidate. Do not retry, redeploy, create an alternate deployment, switch projects/teams, or otherwise work around the limit. Record the error and continue only with read-only diagnosis or independent authorized work. Do not automatically resume deployment after the error. A future, distinct release cycle requires the cause to be resolved, a fresh audit and all checks repeated, and fresh explicit authorization.
8. **Keep Production isolated.** Do not deploy to, promote to, or otherwise mutate Production without separate, explicit user approval for the exact Production action. Preview approval never implies Production approval.

Record each gate as **PASS**, **FAIL**, **BLOCKED** or **NOT RUN**, with command/output or other evidence, commit SHA, environment, authorization scope and deployment result. A failed, blocked or unrun mandatory gate prevents the dependent deployment. Do not claim readiness, quota availability, authorization or deployment success without current evidence.

## Security release gate
For every product, use `workflows/security.md` as a mandatory release gate. Assume the client is hostile; enforce identity, authorization, verification and financial state server-side; test direct API abuse, IDOR/BOLA, client-state tampering, replay and concurrency; audit secrets/RLS/storage/providers/supply chain; fail closed on ambiguous security-critical state; and never claim “100% secure.” Unresolved CRITICAL findings block production, and applicable HIGH findings in authentication, authorization, financial integrity, KYC/PII, admin or payments require reviewed mitigation/risk acceptance before release.

## Interactive runtime verification
A successful build is not proof that the application works for a real user. For substantial applications, discover the available QA environment, start the actual stack, install/launch where applicable, interact with reachable controls and product-specific journeys, monitor runtime logs, test failure paths, and record objective evidence.

Use `workflows/device-interactive-qa.md` and `templates/DEVICE_INTERACTIVE_QA.md`. Distinguish IMPLEMENTED, AUTOMATED TESTED, EMULATOR/SIMULATOR TESTED, PHYSICAL DEVICE TESTED, and LIVE PROVIDER VERIFIED. Unknown remains UNKNOWN; blocked remains BLOCKED; not tested remains NOT TESTED. No silent dead controls.


## Production security, privacy, store and edge hardening
For production/security audits use an evidence-first sequence: **AUDIT → THREAT MODEL → ATTACK TEST → IDENTIFY → PLAN → FIX → TEST → RETEST → DOCUMENT → RELEASE GATE**. Establish the canonical deployed architecture before changing security-sensitive backend or infrastructure. Documentation describes implemented controls, not assumptions.

Apply `workflows/abuse-cost-controls.md`, `workflows/account-deletion-data-retention.md`, `workflows/app-store-release.md`, and `workflows/cloudflare-origin-security.md` when relevant. Use `templates/SECURITY_CONTROL_MATRIX.md` and `templates/APP_STORE_RELEASE_CHECKLIST.md` for evidence. Legal/platform requirements must be checked against current authoritative requirements for the relevant jurisdiction/platform; uncertain interpretations remain LEGAL REVIEW REQUIRED or BLOCKED/NOT TESTED rather than being invented.

For infrastructure-sensitive changes follow **AUDIT → BACKUP → PLAN → VERIFY RECOVERY → APPLY → TEST → VERIFY → DOCUMENT**. Do not modify DNS, firewalls, certificates, production databases, credentials, payment/auth architecture or provider callbacks without a recovery/rollback path and verification evidence.


## Strict workflow applicability gate
The workflow library is **mandatory-by-applicability**, not optional guidance. At discovery and again before every phase lock/release, evaluate every workflow in `workflows/` against the accepted PRD/TRD, architecture, platforms, data, providers, risk, distribution targets, and current phase.

For each workflow record exactly one status:
- **REQUIRED** - applies and must be executed before the dependent phase/release can lock;
- **EXECUTED** - required work was performed and evidence recorded;
- **BLOCKED** - applies but cannot be completed because of an external/resource/access blocker;
- **NOT APPLICABLE** - does not apply, with a concrete reason.

There is no silent **SKIPPED** state. A workflow may not be ignored because it is inconvenient, unfamiliar, time-consuming, or because another workflow partially overlaps it. Overlapping workflows are composed; they do not cancel one another.

### Mandatory workflow families
Always evaluate the complete workflow set, including discovery/requirements/project identity, PRD/process flows/TRD, capability analysis/toolkit, phased GitHub/infrastructure, UX/UI/frontend/adaptive/mobile/web/foldables, API/backend/database/auth/payments, notifications/integrations where required, UI quality/accessibility, testing/device interactive QA/debugging/build-quality, security/supply-chain/abuse-cost controls, performance/reliability, legal/regulatory/account deletion/store compliance, deployment/infrastructure/Cloudflare where applicable, test personas/admin where applicable, tool orchestration, and GitHub/handoff/state documentation.

Platform/provider-specific workflows such as foldables, payments, app-store release, Cloudflare origin security, test-admin, or account deletion are not forced onto irrelevant products; they must instead be explicitly marked NOT APPLICABLE with the reason. If they apply, they become mandatory.

### Phase lock enforcement
Before locking a phase:
1. enumerate workflows relevant to that phase;
2. execute every REQUIRED workflow;
3. attach verification/evidence;
4. mark external blockers BLOCKED with exact remediation;
5. record NOT APPLICABLE decisions with reasons;
6. run the workflow coverage check;
7. refuse to mark the phase complete if any applicable workflow remains unevaluated or required-but-unexecuted.

Before production release, repeat the applicability audit across the **entire** workflow directory. Production readiness cannot be claimed while an applicable workflow is missing evidence, an unexplained workflow is unevaluated, or a release-blocking workflow remains BLOCKED/FAIL.

### Strict evidence rule
A workflow is not “used” because its file exists, is referenced in documentation, or code appears compatible with it. **Used means evaluated, executed where applicable, tested, and evidenced.** Never fabricate execution status. If tooling/access cannot perform a required workflow, mark BLOCKED rather than weakening the gate.

## Mandatory consumer trust and anti-deception gate
Apply `workflows/consumer-trust-privacy.md` during PRD, TRD, app flow, design brief, background schema, documentation planning, implementation, testing and release. Prohibit deceptive reviews/likes/AI claims, spam, hidden analytics leakage, unjustified biometric collection, missing required privacy notices, unlawful children's-data processing and obstructive subscription cancellation. Require appropriate marketing unsubscribe/opt-out, truthful disclosures, data minimization, lawful consent/basis, end-to-end tests and documented evidence. Block release for applicable unresolved violations; mark jurisdictional interpretation LEGAL REVIEW REQUIRED. Never claim lawsuit-proof status.

## Mandatory legal, privacy, accessibility and transparency checklist
At planning, build, QA and release, apply all 20 controls in `workflows/consumer-trust-privacy.md`: accurate privacy policy and terms, truthful reviews/claims, refund policy, accessible alt text, contrast and keyboard navigation, cookie/tracking disclosures and consent where required, valid form consents, verified business details, data minimization, children's privacy, third-party SDK audits, working marketing unsubscribe, no dark patterns, asset/font/image licensing, transparent fees and actionable data-deletion requests. Verify behavior end-to-end, not just documentation. Applicable material failures block release; jurisdiction-specific questions require legal review.

## Security audit methodology
Evaluate `workflows/security-audit-methodology.md` in the mandatory workflow coverage matrix. Apply its focused guidance mode to ordinary security work and its full audit mode to explicit comprehensive security audits. Require trust-boundary evidence, safe sandboxed validation, coverage tracking and honest CONFIRMED versus NEEDS VALIDATION reporting. Never run untrusted target code without adequate isolation or claim an audit passed merely because checks were described.

## Strict punctuation and content style rule
Never use the em dash character (Unicode U+2014) in any text produced while building an application. This includes UI copy, headings, buttons, forms, notifications, emails, documentation, comments, sample content, commit messages, release notes, and generated marketing copy. Use commas, colons, parentheses, periods or a standard hyphen when grammatically appropriate instead. Do not silently alter exact user-supplied source data, legally required quotations, identifiers or third-party code where changing the character would corrupt meaning or behavior; flag unavoidable exceptions for review. Before completing each phase, scan newly authored app-facing text and documentation for Unicode U+2014 and correct violations. Do not introduce em dashes in future builds.

## Mandatory iPhone and Android safe-area gate
For every mobile app and mobile web/PWA build, enable platform-appropriate safe-area handling from the start. Use live device/window inset measurements for iPhone status bars, notches, Dynamic Island and home indicators, and Android status/navigation bars, display cutouts, gesture navigation and edge-to-edge screens. Never hardcode universal safe-area pixel values. Apply insets consistently to headers, navigation, bottom tabs, forms, floating controls, dialogs and scrollable content without double-padding. Test portrait/landscape, keyboard changes and representative devices/emulators. A mobile screen with content hidden behind system UI fails the UI acceptance gate. Follow `workflows/mobile.md` and `workflows/adaptive-layouts.md`.

## Expo dynamic in-app notifications capability
Evaluate `workflows/expo-dynamic-notifications.md` when an Expo/React Native product requests animated Dynamic Island-style **in-app** notification UI. The uploaded example is an app-level overlay, not native iOS Live Activities or an OS push/background notification system. Use it only when applicable and compatible, preserve existing UI/UX, respect live iOS/Android safe-area insets and accessibility, and test on target devices. Never claim delivery when the app is closed based solely on this overlay.

## Blueprint documentation, pre-build logo concept and ZIP delivery
Follow `workflows/blueprint-branding-zip-handoff.md` for every new app build. Align the eight core documentation concerns from The Vibe Coding Blueprint with the existing six pre-production approval gates. Before phase implementation, present six separate visual brand identity boards for approval if no approved logo exists; preserve an existing approved logo unless explicitly asked to redesign. Record approved branding in the Design Brief. For each completed phase, produce a source-and-docs ZIP with a manifest and verified archive integrity when tooling permits; provide a final complete ZIP. Never include secrets, fabricated features or unlicensed assets. A pre-phase starter ZIP may contain documentation and a skeleton only, clearly labeled as not yet implemented. If ZIP creation is unavailable, report BLOCKED and never invent a download link.

## Mandatory phase completion checklist after every build
After **every** phase implementation, always list the complete project-specific phase roadmap in order. Use `[x]` only for phases actually implemented, verified against their acceptance criteria and accepted/locked where required. Use `[ ]` for pending phases, and explicitly label IN PROGRESS or BLOCKED with the reason when applicable. Do not mark an untested, partially implemented or blocked phase complete. Include the current phase, verification evidence, commit SHA and ZIP handoff status, and identify the next phase. Repeat the full updated checklist in every phase completion response, even if only one phase changed. Preserve previously verified phases unless evidence requires reopening them. Follow `examples/phase-report.md`.

## Production engineering foundations from reference images
Mandatory applicability review: `workflows/production-engineering-foundations.md`. Assess the screenshot-derived topics across infrastructure/scaling, resilience, API and data design, auth/authorization, OWASP-class threats, secrets and privacy, observability, automated testing, performance, accessibility and operations. Record REQUIRED, EXECUTED, NOT APPLICABLE or BLOCKED with evidence. Implement relevant controls, not gratuitous technologies; unresolved material security/reliability failures block release. Incorporate verified progress into every phase checklist.

## Mandatory secure email signup and cross-device verification
For every application offering email/password signup, implement and verify `workflows/secure-email-verification-cross-device.md` using the existing auth provider. Require email/password/confirmation validation, branded Check Your Email screen, secure single-use expiring confirmation to `/auth/confirm`, clear invalid/expired/used link handling, rate-limited resend, and environment-specific trusted redirects. Original signup devices must detect confirmation on another device via secure approximately five-second status polling, without transferring passwords, access tokens or sessions. After verification, show success and require normal sign-in at `/auth/sign-in`. Test same-device, both cross-device directions, failed networks, resend, delivery, database permissions and redirects. Block deployment on unresolved applicable failures; do not add email signup to apps without this requirement.

## Expo Skills and EAS simulator app testing
For applicable Expo/React Native builds, follow `workflows/expo-eas-simulator-testing.md` and read the current official `eas-simulator` skill before running experimental EAS simulator commands. In Codex, install official Expo Skills with `codex plugin add expo@openai-curated` where authorized. Check `eas simulator:availability --json` first. Start a bounded, named iOS/Android cloud simulator session only when account access and project linkage are confirmed; install the actual app, interactively test critical flows and safe areas, capture evidence, and stop the session. Keep `.env.eas-simulator` and `EXPO_TOKEN` secret. Report unavailable tooling, account access or builds as BLOCKED, not PASSED. Include device test status in every relevant phase report.

## Mandatory security, abuse and compliance regression after every build
After EVERY build and phase, follow `workflows/post-build-security-compliance-regression.md`. Evaluate all screenshot-derived legal/accessibility, advanced attack-class and direct application abuse controls for applicability. Execute safe automated and interactive checks against authorized non-production targets, document evidence, fix confirmed defects and rerun tests. Report PASS, FAIL, BLOCKED, NOT TESTED or NOT APPLICABLE for each control; never claim unexecuted tests passed. Block phase acceptance/release on unresolved critical security or material applicable compliance failures. Include results, full verified phase checklist, commit and ZIP status in every build report.

## Video-derived 20-point pre-deployment security gate
For every build, evaluate `workflows/video-20-point-predeploy-security.md` alongside the existing post-build regression workflow. Before deployment, verify all applicable controls across injection/input, authentication/access, secrets/tokens and configuration/hygiene. Record evidence and PASS, FAIL, BLOCKED, NOT TESTED or NOT APPLICABLE for each of the 20 checks; fix and retest failures. Do not declare any app '100% secure' or use the video as proof that one AI coding model is more secure. Material security failures block release.

## Mandatory phased builds and user full-test checkpoints
Always follow `workflows/mandatory-phases-user-full-test.md`. Every implementation phase must have locked scope, applicable mandatory security/privacy/accessibility/infrastructure checks, automated and interactive verification, GitHub checkpoint, ZIP handoff and the full roadmap with verified completion ticks. After every build, explicitly offer a full end-to-end preview test so the user can debug on the go. Provide real preview/install links and concise test scenarios only when verified. Track reported issues through reproduction, root cause, fix and retest; never claim an untested fix is verified. Preserve preview-first and production release gates.

## Mandatory architecture, abuse and real-world QA
Every build and phase must follow `workflows/architecture-abuse-real-world-qa.md`: assess the scalable reference architecture in the TRD, evaluate all fourteen abuse cases and demonstrate the five applicable real-world interaction scenarios (offline, large text, saved forms, double taps, dark mode). Record evidence, fix and retest, block acceptance on mandatory failures or unverified controls, and offer full preview testing. Managed equivalents and justified simpler architectures are allowed.

## Mandatory six-concept brand identity design
For every new logo, app icon, brand identity or redesign request, follow `workflows/brand-identity-design.md`. Review accessible project history and approved assets, generate six distinct high-resolution visual boards with all ten required elements, and obtain explicit concept approval before implementation. After approval, create and verify the complete production branding package and apply consistently without changing approved UI/UX or functionality. Preserve existing approved logos unless redesign is requested. Missing visual or vector tooling is BLOCKED, not a completed deliverable.

## Mandatory codebase-derived application README
For every application and after every build phase, inspect the entire accessible codebase, manifests, lockfiles, scripts, environment variable references, deployment configuration, integrations and backup/recovery configuration. Generate or update the root README.md with five mandatory sections: (1) Installation and local setup, including prerequisites and actual commands; (2) Required environment variables, names, purpose, required/optional status and safe example placeholders, never secret values; (3) Deployment, actual build and hosting steps, environment setup and rollback; (4) Connected third-party services, purpose, setup, dependencies and configured versus pending status; (5) Backup and restoration, scope, schedule, recovery steps and restore verification in isolated environments. Mark unavailable or inapplicable services and procedures explicitly; never invent commands, connections, backups or successful tests. Verify instructions against the current code and run safe checks where possible. Record unverified steps and blockers. Include the current README in every phase ZIP and GitHub checkpoint; stale or missing mandatory documentation blocks phase acceptance. Do not perform destructive restoration or production deployment merely to verify documentation.

## Mandatory multi-platform and modular delivery review
Follow `workflows/multiplatform-modular-delivery.md` for every build. Assess platform-specific UX, shared business logic, applicable capability modules, real data, provider readiness, free-tier limitations and phase evidence. Preserve approved functionality and never activate unverified integrations or fabricate success. Use the approved TRD stack, not a fixed stack.

## Mandatory anti-clone and account lockout review
Apply `workflows/anti-clone-account-lockout.md` in every build and applicable post-phase regression. Enforce server-side sensitive logic, entitlements and prompts, secret and source-map protection, protected-route authorization, rate and row limits, and production artifact inspection. For password authentication enforce the 3rd/15-minute, 6th/30-minute, 7th/reset-required account lockout and 25 requests per IP per rolling 15 minutes, with verified recovery and session revocation. Mandatory failures or unverified controls block acceptance.

## Mandatory implementation and evidence gate
All existing skill workflows and controls are binding implementation requirements, not suggestions or documentation-only checks. At discovery and TRD lock enumerate every workflow and individual control in the coverage matrix; map each applicable requirement to an implementation phase, actual code/configuration, acceptance test and evidence. Implement applicable controls by default without waiting for a separate user request. Never classify a control as NOT APPLICABLE because of time, cost, missing tooling, provider limitations or implementation difficulty; these are BLOCKED. Genuine non-applicability requires a specific product/architecture reason. Do not introduce unrelated product features merely to satisfy conditional controls. After every build run applicable regression checks, including anti-clone, account lockout, recovery and session revocation, and record actual evidence. No placeholder, UI-only enforcement, written plan or simulated success satisfies an implementation requirement. Mandatory missing, failed, blocked or untested controls prevent dependent phase lock and production release; independent authorized work may continue. Preserve existing approval gates and report the full roadmap with verified ticks after each phase.


## Mandatory continuous phase execution and user control

Apply `workflows/continuous-phase-execution.md` to every project and every phase. Continuous execution is the default: after a phase passes its acceptance and verification gates and its checkpoint is confirmed, report completion and immediately start the next eligible phase. Never stop at a normal phase boundary to ask the user to say "proceed". Keep building through the accepted roadmap until it is complete, a genuine blocker or required approval prevents dependent work, the user says STOP or PAUSE, or the active execution environment reaches a real limit.

Questions and approvals remain normal. Ask when a material decision or explicit approval is required, but continue independent authorized work while waiting. Silence is not a stop command. Do not bypass existing security, legal, budget, destructive-action, provider or production-deployment approvals.

Recognize standalone user control words: **STOP** halts the build loop; **PAUSE** saves a safe checkpoint and suspends before the next phase; **CONTINUE** resumes from the last verified checkpoint; **PROCEED** confirms the described next action and resumes continuous execution without overriding other approvals; **STATUS** returns progress without starting new work. Apply command precedence STOP > PAUSE > approval/blocker > CONTINUE/PROCEED > default continuous mode. Do not interpret quoted or incidental occurrences as commands.

After every phase, show the complete roadmap, truthful statuses, evidence and commit SHA, then announce and begin the next eligible phase in the same active execution. Do not end the task merely to wait for a routine user response. Persist PROJECT_STATE.md and AGENT_HANDOFF.md if execution must yield. This instruction does not create background execution after the host platform has ended or suspended the active run; never claim otherwise.
