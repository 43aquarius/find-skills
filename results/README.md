# results/

**Schema-only directory.** This folder holds the canonical output schema for
`find-skill` runs (`_TEMPLATE.md`). Actual run outputs are **not** written
here — they go to the invocation's current working directory.

## Where output goes

Each invocation writes one markdown summary to:

```text
<CWD>/find-skill-<YYYY-MM-DD>-<query-slug>.md
```

where `<CWD>` is the user's working directory when they invoked the skill,
`<YYYY-MM-DD>` is the UTC date, and `<query-slug>` is the query lowercased,
alnum-only, joined with `-`. Collisions on the same day get `-2`, `-3`, …

This keeps each project's discovery history with the project, and stops the
skill bundle from accumulating cross-project clutter.

## Schema

`_TEMPLATE.md` is the canonical output schema. Read it (do not edit it per
run), fill in the sections, save under the CWD filename above.

If the output format changes, update `_TEMPLATE.md` and the matching
description in SKILL.md step 9 in the same commit so they stay in sync.

The chat reply only inlines the **Recommended** block (top 3). All other
candidates (positions 4–10+, hard-drop rejections, source-sweep counts,
notes) live in the file so the user can browse without re-prompting.
