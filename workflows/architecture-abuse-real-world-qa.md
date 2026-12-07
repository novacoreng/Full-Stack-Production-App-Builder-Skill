# Architecture, abuse regression and real-world QA
Mandatory applicability review for every build and phase; integrate with existing engineering, security, device QA and user acceptance gates. Source: four user-supplied reference images (two repeat the same 14 checks).

## Architecture
In the TRD document frontend (web/mobile), CDN/static delivery, load balancer/request routing, backend instances, connection pooler, database and Redis/cache. Choose managed equivalents or simpler architecture when justified; three servers and Redis are illustrative, not mandatory purchases. Document trust boundaries, capacity, cost, failure modes, connection limits, cache isolation/invalidation, health checks and scaling triggers. Verify applicable configuration and bounded load/failure tests in authorized staging. Never cache private data publicly or treat cache as authoritative financial state.

## Fourteen abuse regression cases
For each applicable case verify the expected defensive behavior using synthetic accounts and authorized isolated environments:
1. Direct /admin access: deny unauthorized page and API access.
2. Changed URL ID: enforce object ownership and tenant isolation.
3. API key in browser: no privileged secrets in bundles, requests or storage; public scoped keys only where designed.
4. Edited price: compute authoritative totals server-side.
5. Negative item quantity: reject negative, zero where invalid, fractional where invalid, overflow and out-of-range quantities; no side effects.
6. Fake payment: verify provider signature and authoritative settlement, amount and currency.
7. Repeated redemption: enforce atomic eligibility, limits and idempotency under concurrent requests.
8. Admin at signup: server assigns permitted roles; reject privilege escalation.
9. Guessed login code: bounded attempts, expiry, rate limits and single-use verification.
10. AI prompt injection: isolate untrusted content, restrict tools and enforce permissions independently.
11. Script in username: validate input and safely encode output in all contexts.
12. Non-photo upload: verify decoded content, type, size, authorization and safe storage.
13. .env in Git: scan history and artifacts; revoke/rotate exposed credentials.
14. Unauthorized database query: verify least privilege, tenant isolation and RLS or equivalent including views/functions.

## Five real-world interaction scenarios
- No internet: simulate offline and reconnect; show honest status, preserve permitted work, avoid false success and duplicate retries. Verify offline fallback where applicable.
- Large text: test OS font scaling/browser zoom and reflow; no clipped controls, overlap or lost navigation.
- Saved forms: restore permitted drafts after navigation/reload/restart; isolate by account, expire and clear appropriately; never persist passwords, OTPs, payment credentials or sensitive data without justified safeguards.
- Double taps: test rapid repeated actions and concurrent requests; UI pending state plus server-side atomicity/idempotency for consequential mutations.
- Dark mode: test system preference and supported theme switching, contrast, icons, forms, dialogs and readable error states; assess applicability for fixed-theme products.

## Evidence and release gate
After every build assess every item, run applicable regression checks and show each applicable usability scenario working through actual browser/device/simulator interaction with screenshots or recorded observations and test logs. Record PASS/FAIL/BLOCKED/NOT TESTED/NOT APPLICABLE, rationale, build ID, environment, evidence, defect and retest. Do not claim screenshots alone prove backend security. Fix and retest; mandatory unverified or failed acceptance controls block phase completion and production. Offer user full preview testing, repeat full phase roadmap with verified ticks, commit and ZIP status. Preserve existing requirements; consolidate overlapping tests by linking evidence, not silently skipping controls.
