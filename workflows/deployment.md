# Deployment

Separate development, preview/test, staging, and production environments.

## Pre-deployment

Verify:
- target commit/artifact;
- build and test status;
- dependency/security/secret checks;
- environment variables and secrets by name/scope;
- database migrations and rollback;
- storage and RLS/authz;
- webhooks and signature verification;
- domains/DNS/TLS where applicable;
- provider quotas/cost limits;
- backups and restore capability;
- observability and alerting;
- rollback strategy.

## Deployment

Use protected production environments and least-privilege deployment credentials. Do not deploy unverified working-tree changes.

## Vercel release stop/go controls

When Vercel is the target, apply the owner-mandated release sequence documented in `SKILL.md` and `workflows/continuous-phase-execution.md`: source audit, feasible local checks, review every change, one consolidated verified release checkpoint, then quota/infrastructure inspection. Only one protected Preview attempt is permitted, after all gates pass, quota is available and the exact Preview action is explicitly authorized. A quota or infrastructure error ends attempts for that release candidate; do not retry or use alternate projects/deployments to evade the failure. Production requires separate explicit approval and must remain untouched otherwise. Record missing checks as NOT RUN and preserve the exact evidence and commit SHA.

## Post-deployment

Run:
- health/readiness checks;
- authenticated smoke tests;
- critical user-flow E2E tests;
- admin test account verification in non-production/staging where applicable;
- error/log checks;
- notification/webhook checks;
- performance sanity checks;
- database and storage verification.

Record the deployed commit/version and evidence.

## Failure

If any mandatory gate fails, mark the release **NOT PRODUCTION READY**, identify the blocker, and fix/retest. Never hide deployment failures behind a successful build command.


## Interactive release gate
A successful deployment/build is not sufficient for production readiness. Before release, complete all interactive browser/device/API checks that the available environment supports, classify unavailable physical devices/providers explicitly, inspect runtime/backend logs, and attach the QA matrix/final verification evidence. Mandatory unverified high-risk flows remain production blockers.


## Infrastructure-sensitive change protocol
For DNS, firewall, TLS/certificates, credential rotation, database/networking, payment/auth providers, callbacks and similar high-risk production changes use:

**AUDIT → BACKUP → PLAN → VERIFY RECOVERY → APPLY → TEST → VERIFY → DOCUMENT**

Do not destructively migrate infrastructure merely to match a preferred architecture. Keep infrastructure/security commits separate from unrelated UI changes. If access is unavailable, mark the work BLOCKED rather than claiming implementation.
