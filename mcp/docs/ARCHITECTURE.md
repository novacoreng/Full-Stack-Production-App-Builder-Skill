# MCP architecture and release gates

## Accepted implementation scope

The owner asked to extend the existing builder skill with a local and remote MCP,
knowledge retrieval, tools, prompts, security, tests, free dependencies, README
and Vercel readiness without deployment. This is a read-only repository extension,
not a rebuild of the existing skill or an end-user application.

Planning artifacts in required order:

1. PRD: expose canonical guidance in MCP clients without inventing execution
   capabilities. Acceptance: complete byte-exact knowledge coverage, source
   attribution, both transports, real client tests and installation instructions.
2. TRD: Node 22/24, official SDK, Zod, static catalog generated from canonical
   Markdown, read-only resources/tools/prompts, stateless HTTP JSON responses,
   bearer authorization, loopback-only local HTTP, Vercel Web Request handler.
   No database, embedding API, account system, OAuth or paid services.
3. App Flow: clone and install -> generate catalog -> connect client -> initialize
   -> list tools/prompts/resources -> retrieve and cite canonical content -> agent
   applies relevant workflows -> report actual evidence. Missing/invalid path or
   inputs return errors; HTTP missing token fails closed; invalid authentication,
   origin, method, oversized input or exhausted budget are rejected.
4. Design Brief: no new consumer UI or brand assets. Preserve the approved
   existing skill name and all original source; text outputs are navigable by
   path/line with digest, next-page pointers and explicit limitations.
5. Background Schema: generated immutable catalog of path, SHA-256 and document
   content with full catalog digest; in-memory lexical window index and per-warm
   instance request timestamps; no user persistence, schema migration or tenancy.
6. Documentation Plan: README install/env/deploy/services/restore; this document
   and PROJECT_STATE/AGENT_HANDOFF/CHANGELOG; pinned dependency license inventory;
   evidence-producing CI. Update on every relevant change.

Production deployment is deliberately not an accepted gate. This code and local
testing is a non-production implementation candidate. No public release, live
integration, or downstream app build is represented as complete.

## Architecture

Canonical repository Markdown -> build script -> generated catalog -> read-only
knowledge service -> MCP SDK -> stdio or stateless Streamable HTTP. The Vercel
handler imports the same implementation; no runtime Git/network fetch, external
API or database. Each returned document identifies source and digest. Updates
require rebuilding and restarting/redeploying the checked-out revision.
Search is lexical, not semantic, exhaustive or a guarantee of relevance. A
bundle provides entry points only: the agent must enumerate every applicable
control using SKILL.md and the coverage matrix.

## Security and scope

| Control | Implementation/evidence |
| --- | --- |
| Remote authentication | Fail closed without a 32-byte hex bearer secret. Constant-time digest comparison. No token in URLs, response or logs. Rotate by replacing secret and redeploying/restarting; revoke any old deployment. |
| Origin/host protection | Reject unapproved Origin; local HTTP accepts only 127.0.0.1's exact bound Host. TLS/host routing on Vercel must be verified after approved preview. |
| Read-only least privilege | No filesystem reads from client arguments, writes, dynamic execution, network fetch, provider credentials or external actions. Fixed document allowlist and readonly tool annotations. |
| Resource bounds | 64 KiB actual and declared request limits, one RPC object, bounded inputs/excerpts/list pages and 128 KiB per source. Reject compressed input. Authorized request budget 120/minute per warm process, 16 concurrent, HTTP 429. |
| Abuse and cost | Process budget is not global, not IP-based and resets on cold starts. Unauthorized requests still invoke a serverless function. Verify upstream per-IP/global request protections and budget/alerts before any public deployment. No claims of distributed limits. |
| Auth policy | Password failure lockout, recovery and session revocation are canonical knowledge retrieved for future password-auth apps; they do not apply to this fixed-token service with no sign-in accounts. An account system would require every applicable auth control. |
| Sensitive data | Catalog only includes named Markdown directories and root skill/README; symlinks rejected. Review every changed source for sensitive content before sharing. No project query storage, telemetry, OAuth or user database. Treat knowledge as guidance, not authority to ignore client/owner permissions. |
| Supply chain | Exact SDK/Zod versions, lockfile integrity, npm ci without lifecycle scripts, live npm audit, installed notices and license inventory review. No dependency source vendored. |
| UI/device/Expo/branding | No UI, mobile binary, app icon or logo request, so device/store/Expo simulation and six-board design are not applicable for this extension. Canonical workflows remain unchanged and mandatory for relevant app projects. |
| External integrations | No payment, email, SMS, KYC, account lifecycle, database, notifications, live deployment or backup data; these controls are not applicable to this specific read-only service. Missing required hosting checks remain BLOCKED rather than N/A. |

## Licensing review

Repository root contained no license grant. The repository is public, but no
license has been invented or applied. Existing upstream attribution in
`workflows/security-audit-methodology.md` and
`workflows/expo-dynamic-notifications.md` is retained. No source/asset from those
upstream projects has been copied into the MCP implementation. The direct SDK
and Zod dependencies are MIT; npm installs dependency notices under node_modules.
The generated inventory checks metadata and notice hashes for all 95 installed
dependencies: 85 MIT, 7 ISC, 2 BSD-3-Clause and 1 BSD-2-Clause. Re-audit any
dependency change, including notice obligations before redistribution. This
is an engineering license inventory, not legal clearance for distribution
of the skill repository.

## Release gate

- Confirm owner permission for remote access and public/commercial distribution;
  resolve hosting plan eligibility and costs before deployment.
- Review current GitHub commit, all source metadata, lockfile, and CI evidence.
  Re-run live dependency audit, tests and secret/asset review.
- Configure encrypted environment secrets and a protected preview; verify
  platform-side request/cost limits and TLS/host routing. No cloud credentials
  are required or provisioned by the MCP itself.
- Verify Vercel builds the function and packages the generated catalog; inspect
  output for accidental static file exposure and fail-closed behavior.
- Smoke test real hosted MCP initialization, every tool, resources/prompts,
  authentication, origin, oversized body, rate limits, and client behavior.
- Obtain explicit deployment authorization; only then consider production.
  Automatic Git deployment stays disabled. Record deployment identifier, commit,
  test evidence and rollback plan. Do not mark the cloud gate complete based
  on a successful local test.


## Owner-mandated Vercel deployment controls

The deployment sequence is strictly gated: **source-code audit -> local checks -> review every code change -> one consolidated verified commit -> quota/infrastructure check -> exactly one protected Preview attempt**.

Before any deployment attempt, audit the complete source diff, Vercel entry point/configuration, generated catalog, package manifests and lockfile, secrets/public output, and automatic deployment settings. Run TypeScript type checks, lint, clean dependency installation, dependency/security audit, production build, tests and license inventory locally wherever the project/tooling supports them. The current package scripts do not define dedicated TypeScript or lint commands; do not claim those checks pass unless a real configured command is run. Mark unavailable checks NOT RUN with reasons.

Every code/configuration/test change must receive a documented diff review before commit. Consolidate required fixes into one reviewed, verified checkpoint commit. Check Vercel quota and infrastructure availability only after local gates pass. Trigger one protected Preview deployment at most. Any quota or infrastructure error ends deployment attempts for this release candidate: no repeated retries, alternate deployments or quota workarounds. Production remains untouched until the owner gives separate explicit approval. Preview authorization never implies Production authorization.

## Continuous phase execution

The MCP server instructions and all six prompts require continuous progression
through every eligible authorized phase. The agent reports each locked phase and
the full roadmap, then starts the next eligible phase without a routine user
"proceed" prompt. STOP, PAUSE, CONTINUE, PROCEED and STATUS are standalone user
control words. They never bypass approval, security, legal, budget, destructive
action or deployment gates. A blocked dependency does not prevent independent
authorized work. The state and handoff are persisted when execution yields.
This behavior is limited to an active host execution and is not an always-on
background service.
