# Skill search — "<query>"

- **Date**: <YYYY-MM-DD>
- **Query source**: <user-supplied | conversation-derived | repo-derived>
- **Mode**: <OK_CANDIDATES | OK_INSTALLED | EMPTY>
- **Sources swept**: anthropics=<N> skills.sh=<N|fail> skillsmp=<N|fail> agentskill.sh=<N|fail> awesome-agent-skills=<N> composio=<N> claude-skill-registry=<N> clawhub=<N> tech-leads-club=<N> agensi=<N> ARD=<N|fail> github-topic=<N>
- **Total surfaced**: <N candidates> (target ≥10)
- **Dropped (hard gates)**: <N> — see "Not recommended" below

## Recommended (top 3 — install candidates)

### 1. <skill-name> · sum <X>/50 · TRUSTED [· VALIDATED]
- **Repo**: `<owner/repo>` · `<license>` · pushed `<date>` · ★ `<stars>` · source `<registry>`
- **Source URL**: <https://github.com/owner/repo/tree/<ref>/skills/<name>>
- **What it does**: <one sentence>
- **Why it fits**: <one sentence — cite the named gap>
- **Input needed**: <what the user must provide>
- **Install** (pinned): `<exact command with SHA/tag>`
- **Example prompt**: `<copy-paste ready invocation>`

### 2. <skill-name> · sum <Y>/50 · <TRUSTED|UNTRUSTED>
- **Repo**: `<owner/repo>` · `<license>` · pushed `<date>` · ★ `<stars>` · source `<registry>`
- **Source URL**: <https://github.com/owner/repo/tree/<ref>/skills/<name>>
- **What it does**: <one sentence>
- **Why it fits**: <one sentence>
- **Input needed**: <…>
- **Install** (pinned): `<command>`
- **Example prompt**: `<…>`

### 3. <skill-name> · sum <Z>/50 · <TRUSTED|UNTRUSTED>
- **Repo**: `<owner/repo>` · `<license>` · pushed `<date>` · ★ `<stars>` · source `<registry>`
- **Source URL**: <https://github.com/owner/repo/tree/<ref>/skills/<name>>
- **What it does**: <one sentence>
- **Why it fits**: <one sentence>
- **Input needed**: <…>
- **Install** (pinned): `<command>`
- **Example prompt**: `<…>`

## Worth considering (positions 4–10+)

Columns: `Stars` is the GitHub star count. `Source` is the registry the
candidate came from. For `skillsmp.com` rows, the row order within the
table reflects stars-first ranking (see SKILL.md step 5).

| # | Skill | Repo | URL | Source | Stars | sum | Trust | Flags | Why interesting |
|---|-------|------|-----|--------|-------|-----|-------|-------|-----------------|
| 4 | <name> | <owner/repo> | [skill](https://github.com/owner/repo/tree/main/skills/name) | skillsmp | 2,140 | <N>/50 | TRUSTED | — | <one-line> |
| 5 | <name> | <owner/repo> | [repo](https://github.com/owner/repo) | anthropics | 312 | <N>/50 | TRUSTED | — | <one-line> |
| 6 | <name> | <owner/repo> | [skill](https://github.com/owner/repo/tree/main/skills/name) | clawhub | 88 | <N>/50 | UNTRUSTED | `license:absent` | <one-line> |
| 7 | <name> | <owner/repo> | [repo](https://github.com/owner/repo) | composio | 540 | <N>/50 | TRUSTED | `compat:weak` | <one-line> |
| 8 | <name> | <owner/repo> | [skillsmp](https://skillsmp.com/creators/owner/repo/skills-name) | skillsmp | 1,030 | <N>/50 | UNTRUSTED | — | <one-line> |
| 9 | <name> | <owner/repo> | [repo](https://github.com/owner/repo) | github-topic | 47 | <N>/50 | TRUSTED | `form:weak` | <one-line> |
| 10 | <name> | <owner/repo> | [page](https://agentskill.sh/skills/name) | agentskill.sh | 220 | <N>/50 | TRUSTED | — | <one-line> |

Manual install commands inline per row when scores are within 3 of the
Recommended cut-off.

## Not recommended (for transparency)

| Skill | Repo | URL | Failing gate | Notes |
|-------|------|-----|--------------|-------|
| <name> | <owner/repo> | [repo](https://github.com/owner/repo) | G1 (tangential to named gap) | description names a different capability |
| <name> | <owner/repo> | [repo](https://github.com/owner/repo) | G3 (archived) | last push <date> |
| <name> | <owner/repo> | [repo](https://github.com/owner/repo) | G6 (`eval()` in install script) | security risk |

## Recommended path (only if the goal spans multiple skills)

1. <skill-A> — <what this step accomplishes>
2. <skill-B> — <what this step accomplishes>

## Notes

<free-form: caveats, sources skipped and why, suggested follow-up queries,
related skills the user already has installed, etc.>
