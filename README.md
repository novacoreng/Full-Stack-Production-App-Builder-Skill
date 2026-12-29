# Full-Stack Production App Builder

A reusable AI-agent skill for taking web and mobile applications from idea to verified production release.

## Canonical source package

This repository contains the actual skill source, not only a prompt or README.

- `SKILL.md` - canonical skill instructions and execution rules
- `workflows/` - discovery, requirements, PRD, TRD, UX/UI, UI quality/accessibility, web/mobile, adaptive/foldables, frontend/backend, API/database, auth/payments, infrastructure, testing, debugging, security, supply chain, performance, deployment, GitHub, legal/compliance, and tool orchestration
- `templates/` - PRD, TRD, Product Contract, process flows, feature matrix, infrastructure matrix, test-admin lifecycle, testing, security, deployment, database, project state, handoff, and device test matrix
- `references/` - platform, accessibility, security, engineering standards, Android, iOS, web, and foldable guidance
- `adapters/` - ChatGPT, Claude, and Codex platform notes
- `examples/` - phase reporting example

## Mandatory build loop

Every implementation phase follows:

**Build → Test → Verify → Fix and retest → Commit and verify checkpoint → Lock → Move to next phase.**

A phase cannot be locked while required tests, acceptance criteria, integration checks, security checks, runtime verification, UI/accessibility verification, or documentation remain unresolved.

The detailed release gates are defined in `workflows/build-quality-gates.md` and should be applied to every implementation phase and release candidate.

## UI quality is a build gate

The builder does not treat UI as decoration or a compile-only concern. Every user-facing screen must be verified for visual hierarchy, semantic colors, spacing, typography, loading/skeleton/empty/error/success states, clutter, responsive/adaptive behavior, keyboard/focus behavior, accessibility, and runtime interaction. Automated checks are combined with manual browser/device verification where applicable.

## GitHub-first development

When GitHub tooling is available, the skill asks for or confirms the target repository before implementation, inspects it, checkpoints changes, commits meaningful milestones, and verifies remote state. It never claims a push occurred without tool evidence.

## Connected infrastructure

The builder treats infrastructure as part of the application. It selects only the services actually required by the accepted product/technical requirements and can orchestrate supported providers such as Supabase, Vercel, Cloudflare, AWS, OneSignal, payment/email/SMS providers, storage, observability, and AI services.

If a required project, folder, bucket, DNS record, OAuth application, webhook, credential, or other resource cannot be created by connected tooling, the skill marks it blocked, explains exactly what the developer must create, provides the smallest step-by-step setup, and resumes after confirmation. It never invents infrastructure or silently substitutes mocks.

## Technology selection

Technology is requirement-driven. React Native, Expo, Clerk, Convex, Next.js, Supabase, or any other framework/service is not mandatory merely because it is familiar. The builder evaluates requirements, platforms, existing infrastructure, cost, scalability, security, maintainability, team constraints, and migration impact, then records the selected architecture and rejected alternatives.

## Test-admin verification

After a successful non-production build/deployment, products with an admin role receive a dedicated test-admin lifecycle. Credentials are temporary/rotatable, least-privilege, non-production by default, stored only in approved secret storage, and never committed or printed. The agent uses the account to verify admin UI and backend authorization boundaries and cleans it up when the test window ends.

## Secure delivery and reliability

The skill adds dependency/secret/SAST/SCA checks, SBOM/dependency inventory where appropriate, protected CI/CD environments, artifact/commit traceability, health/readiness checks, observability, rate limits, idempotency, retries/timeouts, backups/restore, rollback, disaster recovery, incident runbooks, and cost/usage controls according to product risk.

## Engineering standards

The skill uses current standards as verification references, including OWASP ASVS, OWASP SAMM, NIST SSDF, NIST's generative-AI SSDF profile where applicable, and WCAG 2.2 for web accessibility. These are engineering baselines, not claims of certification or legal compliance.

## Legal/compliance audit

The skill includes a dedicated legal/privacy/compliance workflow covering age/child privacy, third-party resource loading, analytics/session replay, commercial email, subscriptions/automatic renewal, user uploads/copyright, privacy/consent controls, and owner-only external actions.

The workflow is an engineering audit, not legal advice. Jurisdiction and product applicability must be established and material legal conclusions should be reviewed by qualified counsel.

## Installation

### Claude
Use this repository as the canonical skill folder or package the folder with `SKILL.md` as its root when uploading a Claude Skill.

### Other Agent Skills-compatible platforms
Use `SKILL.md` as the canonical entry point and load supporting workflows/references as needed.

## Production principle

The skill does not declare a project production-ready merely because it builds. Required requirements, integrations, infrastructure, tests, security, privacy/compliance checks, UI/accessibility gates, deployment, observability, recovery, and verification gates must pass.

## Mandatory anti-clone and account lockout review
Apply `workflows/anti-clone-account-lockout.md` in every build and applicable post-phase regression. Enforce server-side sensitive logic, entitlements and prompts, secret and source-map protection, protected-route authorization, rate and row limits, and production artifact inspection. For password authentication enforce the 3rd/15-minute, 6th/30-minute, 7th/reset-required account lockout and 25 requests per IP per rolling 15 minutes, with verified recovery and session revocation. Mandatory failures or unverified controls block acceptance.

## Mandatory implementation and evidence gate
All existing skill workflows and controls are binding implementation requirements, not suggestions or documentation-only checks. At discovery and TRD lock enumerate every workflow and individual control in the coverage matrix; map each applicable requirement to an implementation phase, actual code/configuration, acceptance test and evidence. Implement applicable controls by default without waiting for a separate user request. Never classify a control as NOT APPLICABLE because of time, cost, missing tooling, provider limitations or implementation difficulty; these are BLOCKED. Genuine non-applicability requires a specific product/architecture reason. Do not introduce unrelated product features merely to satisfy conditional controls. After every build run applicable regression checks, including anti-clone, account lockout, recovery and session revocation, and record actual evidence. No placeholder, UI-only enforcement, written plan or simulated success satisfies an implementation requirement. Mandatory missing, failed, blocked or untested controls prevent dependent phase lock and production release; independent authorized work may continue. Preserve existing approval gates and report the full roadmap with verified ticks after each phase.

## Full-Stack Production App Builder MCP

The MCP is an additional, read-only interface to this same skill, not a replacement
for it. It generates its catalog from the original Markdown files in this
repository (including SKILL.md, workflows, references, templates, adapters and
examples). The original requirements, phase gates, branding approvals, security
controls and evidence rules remain authoritative. When those files change, rebuild
the catalog; there is no separate hand-maintained knowledge copy.

### Install and start locally (stdio)

Prerequisites: Git, Node.js 22 or 24, and npm. Clone the implementation branch
until it is merged into main:

```sh
git clone --branch mcp-production-app-builder https://github.com/novacoreng/Full-Stack-Production-App-Builder-Skill.git
cd Full-Stack-Production-App-Builder-Skill
npm ci --ignore-scripts
npm run build
npm test
npm run audit:licenses
```

Use your absolute checkout path in a stdio-capable MCP client's configuration.
For example, in clients using the common `mcpServers` JSON format:

```json
{
  "mcpServers": {
    "production-app-builder": {
      "command": "node",
      "args": ["/absolute/path/Full-Stack-Production-App-Builder-Skill/mcp/src/stdio.mjs"]
    }
  }
}
```

For Codex use its local MCP configuration (for example in `~/.codex/config.toml`):

```toml
[mcp_servers.production_app_builder]
command = "node"
args = ["/absolute/path/Full-Stack-Production-App-Builder-Skill/mcp/src/stdio.mjs"]
```

Use the absolute executable path to Node if your client does not inherit PATH.
On Windows, use forward slashes or escaped backslashes in JSON. Do not use
`npm start` as the MCP client command: npm may emit non-protocol text to stdout.
The direct Node entry point emits only MCP protocol messages to stdout.
After updating the checkout, run `npm ci --ignore-scripts` and `npm run build`
again before reconnecting. No token, database, OpenAI key or external service is
required for stdio. Install only trusted revisions.

### What clients can discover

| Tool | Behavior |
| --- | --- |
| `list_knowledge` | List documents with category, URI, line count and SHA-256; supports pagination. |
| `search_knowledge` | Ranked lexical search by terms and exact phrase, with bounded excerpts, matched terms, source paths, line ranges and hashes. No embeddings or external API. |
| `read_knowledge` | Read exact source lines, with paging and source digests. An arbitrary filesystem path is not accepted. |
| `get_workflow_bundle` | Starting document list for build, security, testing, branding, documentation or release. Not a substitute for the full coverage matrix. |

Every canonical document is also exposed as a `skill://full-stack-production-app-builder/...`
resource. Six prompts are available: `plan_build`, `plan_security`,
`plan_testing`, `plan_branding`, `plan_documentation`, `plan_release`. Each takes
the confirmed project context. Example: “Use the production-app-builder MCP
to read SKILL.md, enumerate applicable controls, and create the full phase
roadmap for this existing app. Record blockers; do not deploy.”

For clients that do not expose resources or prompts, call the four tools directly.
The server does not edit a project, launch tests, provision infrastructure,
generate logo boards, execute shell commands, or deploy an app. A connected
agent must perform and verify that work using its own authorized capabilities.
MCP prompts alone cannot guarantee that a client follows every directive.

### Local HTTP development

The optional Streamable HTTP endpoint is stateless and loopback-only locally.
Generate a fresh secret, store it in your local secret manager, then provide it
as the process environment variable `MCP_ACCESS_TOKEN` (64 lowercase hex digits).
For a temporary POSIX shell session:

```sh
export MCP_ACCESS_TOKEN="$(node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))")"
npm run serve
```

For PowerShell, set `$env:MCP_ACCESS_TOKEN` to a generated 64-character hex token
and run the same npm command. The endpoint is
`http://127.0.0.1:3000/api/mcp`; connect a compatible Streamable HTTP client
that can send `Authorization: Bearer <your-token>` on every request. Never share
a token in chat, screenshots, a URL, a tracked config or logs.
During local testing, a separate client must receive the token securely.

### Required environment and connected services

| Variable | Required | Meaning |
| --- | --- | --- |
| `MCP_ACCESS_TOKEN` | HTTP only | 64 lowercase hex characters from a cryptographically random 32-byte secret; missing/invalid value disables HTTP. |
| `MCP_ALLOWED_ORIGINS` | No | Comma-separated exact HTTPS origins (local HTTP loopback origins also allowed). Empty rejects all browser Origin headers. Native clients without Origin work. |
| `PORT` | No | Local HTTP port (default 3000). Vercel manages its own listener. |

`.env.example` documents names only. Node does not auto-load that file: set
environment variables in the process or use Node's explicit environment-file
support with a private, ignored file. The only target external hosting service
is Vercel. npm is needed for dependency installation/audit, and GitHub is the
canonical source. No managed database or paid AI API is used.

### Vercel deployment (withheld pending approval and verification)

The root `vercel.json` configures a Node.js Web Standard Function at
`/api/mcp`, a deterministic catalog build, a dedicated empty public output
directory and disabled automatic Git deployments. See
[Vercel Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js)
and [Git deployment configuration](https://vercel.com/docs/project-configuration/git-configuration).
The source is prepared for Vercel, but there is no live URL or verified cloud
deployment yet.

Before an authorized deployment, use the repository root and Node 22/24,
run the tests, dependency audit and license inventory, and review the release
gate in [MCP architecture and security](mcp/docs/ARCHITECTURE.md). Check
the hosting plan's usage limits and eligibility; Vercel Hobby is not a promise
of free commercial hosting. Configure the token in encrypted environment
settings, enforce a platform-side rate limit suitable for expected traffic and
verify the exact deployed commit and catalog digest. Keep automatic Git
deployment disabled unless the owner separately approves a change.
Use a protected preview first, then run an actual remote MCP-client smoke
test including unauthorized/invalid-origin/over-budget requests before any
production release. No automatic deployment is performed by CI.

Before any Vercel deployment, the skill enforces a strict stop/go sequence: complete the source-code audit, run all feasible local checks, review every change, consolidate release fixes into one verified commit, and only then inspect quota/infrastructure. A protected Preview is limited to one attempt and requires passing gates, available quota and explicit Preview authorization. Quota or infrastructure errors stop further attempts for that release candidate; no retries or alternate deployment workarounds are allowed. Production remains isolated and requires separate explicit approval. Unavailable checks are recorded as NOT RUN, never assumed to pass. See [the canonical Vercel release gate](workflows/continuous-phase-execution.md#vercel-deployment-stopgo-protocol-owner-mandated).

Remote clients need support for Streamable HTTP with a fixed bearer header.
OAuth discovery, dynamic registration, interactive login, public marketplace
submission, shared multi-tenant accounts, and legacy HTTP+SSE are not implemented.
ChatGPT or other hosted clients that require OAuth or cannot send a fixed header
are not verified as compatible. Do not claim an installation in any client until
that client connects successfully.

### Backup and restoration

The Git repository and pinned lockfile are the durable source; the generated
knowledge catalog is reproducible and excluded from Git. There is no persistent
user database. To restore locally, check out a known-good commit, run
`npm ci --ignore-scripts`, `npm run build`, `npm test`, `npm audit` and
`npm run audit:licenses`; compare source/catalog hashes with checkpoint evidence.
For HTTP rotate the access secret after suspected exposure, reconfigure clients,
and revoke the old deployment/old token if applicable. For a future Vercel
rollback, select the previously verified deployment, confirm token/environment
configuration, and run smoke tests; do not restore secrets from Git.

### Licensing and verification

No root repository license was present during the audit. Public GitHub
visibility is not permission to redistribute or relicense the original skill.
The dependency inventory is in [mcp/docs/dependency-licenses.json](mcp/docs/dependency-licenses.json);
the direct dependencies are the official MCP TypeScript SDK and Zod, both MIT.
Keep dependency notices intact. See [MCP project evidence](mcp/docs/PROJECT_STATE.md)
for current local results, known limitations and remaining release gates.


## Continuous phase-by-phase execution

The builder runs the accepted roadmap in **continuous mode** by default. It announces each phase, executes build/test/verification/fixes/checkpoint/lock, reports the completed phase and full roadmap, then immediately starts the next eligible phase. It does not ask for routine "proceed" approval after every phase. Questions and explicit approvals remain required for material decisions and gated actions. While an approval is pending, independent authorized work continues.

User control words are case-insensitive standalone instructions:

- **STOP**: halt the build loop.
- **PAUSE**: save a safe checkpoint and suspend before starting another phase.
- **CONTINUE**: resume from the last verified checkpoint.
- **PROCEED**: confirm the described next action and resume continuous execution.
- **STATUS**: show progress without starting implementation.

STOP takes precedence over PAUSE, then mandatory approval/blockers, then CONTINUE/PROCEED. These commands never bypass safety, legal, budget, destructive-action or deployment approvals. Silence is not STOP. See [continuous phase execution](workflows/continuous-phase-execution.md) and [the execution-state template](templates/CONTINUOUS-EXECUTION-STATE.md).

Continuous mode applies while an agent execution is active. It cannot keep running after the host platform ends or suspends that execution. In that case, persist PROJECT_STATE.md and AGENT_HANDOFF.md and resume from the last verified checkpoint when execution is available again.
