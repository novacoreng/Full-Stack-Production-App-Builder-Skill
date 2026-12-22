# Continuous Execution State

Update this file at phase boundaries and whenever execution must yield.

- Execution mode: CONTINUOUS / PAUSED / STOPPED / BLOCKED
- Last user control command: NONE / STOP / PAUSE / CONTINUE / PROCEED / STATUS
- Active phase:
- Last verified checkpoint:
- Last verified commit SHA:
- User-approved scope:
- Outstanding user questions or approvals:
- External blockers and exact remediation:
- Next eligible action:

## Complete roadmap

| Phase | Objective | Status (PENDING / ACTIVE / COMPLETED / BLOCKED) | Evidence / tests | Commit SHA | Dependency / next action |
| --- | --- | --- | --- | --- | --- |

## Resume instructions

1. Verify the current branch and latest commit before editing.
2. Read SKILL.md, this state file and AGENT_HANDOFF.md.
3. Reconcile the roadmap against the repository and actual evidence.
4. Respect STOP/PAUSE and all outstanding approval gates.
5. If authorized to continue, resume at the first eligible incomplete phase and keep progressing automatically.
