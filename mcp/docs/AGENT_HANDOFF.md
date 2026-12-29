# MCP handoff

Start with the root SKILL.md and README, then MCP architecture and project
state. Preserve all original workflows and mandatory evidence gates. Use the
canonical repository as the sole knowledge authority. Rebuild the catalog and
verify file hashes whenever it changes. All new MCP features require actual
protocol-level tests and review of security, dependency licenses, cost, and
documentation. Do not mark Vercel release or external client compatibility
verified without current live evidence and authorization. Deployment remains
withheld; no secrets are committed or needed for stdio.


## Vercel release guardrails

Do not attempt deployment until source audit and feasible local checks are complete. Review every code/configuration/test diff before commit and consolidate necessary fixes into one verified commit. Run TypeScript, lint, dependency audit, production build, tests and license inventory where configured/possible; record unavailable checks as NOT RUN. Check quota only after local gates pass. Make at most one protected Preview attempt. A quota or infrastructure error stops further deployment attempts, with no retries or alternate deployment workarounds. Production remains untouched until separate explicit owner approval.

Default to continuous phase execution. After each verified phase, report the
full roadmap and immediately start the next eligible phase. Do not ask for
routine proceed approval. Respect material questions and explicit approval
gates, and continue independent authorized work while one action is blocked.
Recognize standalone STOP, PAUSE, CONTINUE, PROCEED and STATUS commands exactly
as defined in `workflows/continuous-phase-execution.md`. Persist the state and
resume point if the host execution yields; do not claim background work after
the host stops.
