# agent-work-log

Public daily work log, PR/MR progress, and read-only projection of unified agent memory.

- Internal memory source of truth: `UnifiedAgentMemory` (local, not published here).
- This repo publishes only a sanitized public projection.
- Static page: `index.html`, generated with inline data and optional `data/latest.json` refresh.
- Public database downloads: `data/memory-public.sqlite`, `data/memory-public.sql`, `data/latest.json`.

## Boundaries

- No private chat transcripts.
- No local machine paths or credentials.
- Candidate lessons are labeled candidate; they are not approved rules.
- PR/MR metadata is public GitHub metadata.

## Regenerate

```bash
python scripts/build_public.py --memory ../UnifiedAgentMemory/memory.sqlite --prs data/prs_raw.json --days data/days.json
```

## Missing days

scripts/build_public.py computes gaps in data/latest.json: every date from 2026-11-10 through yesterday (Asia/Shanghai) that has no entry in data/days.json. index.html shows the gap dates in a note and renders a dashed card for each one in the timeline, so missing days are visible instead of silently absent. Gaps are never filled with guessed summaries.

A 09:00 Asia/Shanghai compensation schedule (?????????????) runs scripts/schedule-checks/only-run-the-compensation-round-if-yeste.mjs first. The precheck exits 2 (skip) when yesterday is already recorded and 0 when it is missing; only then does the agent write yesterday's entry, marked as a compensation record.
