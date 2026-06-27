# Rejection log

Skills evaluated through the `find-skill` workflow and rejected. Recorded so
the same candidate is not re-evaluated next quarter.

**Format** — one entry per candidate, dated. Include the rubric axis (or hard
gate) that failed and the rationale. If the candidate becomes promotable later
(license added, redundancy resolved by removing an overlapping installed
skill), note the date and condition under "Re-evaluate trigger".

**Pre-flight P3** of the workflow greps this file before any external search.
A fresh-enough rejection (≤90 days) with the same failure reason still
holding ends the run.

---

## 0oooooooo0/skillless

- **Date evaluated**: 2026-06-27
- **Source tier**: Tier 3 (GitHub raw discovery; not in any curated awesome-list as of evaluation date)
- **License**: present (verify on adoption — not blocking)
- **Maintenance**: pass (active 2026)
- **Frontmatter health**: n/a — package is a *plugin bundle* (three skills + slash commands), not a single SKILL.md candidate
- **Body quality**: pass — concrete architecture, three-skill split (auto-discovery / skill-search / skill-installer)
- **Footprint**: **fails** — always-loaded auto-discovery skill fires on every prompt to surface recommendations; this is exactly the context cost `find-skill` is designed to avoid
- **Fit**: pass (5/5 on the named gap — it does discover skills)
- **Non-redundancy**: **FAILS** — overlaps entirely with `find-skill`, but with opposite stance:
  - `skillless`: auto-fires, ambient recommendation, prioritizes coverage
  - `find-skill`: explicit-trigger only, audited adoption, prioritizes trust + pinning
  - The two cannot coexist without `skillless`'s auto-fire trampling `find-skill`'s "When NOT to invoke" rules.
- **Security (G6)**: not assessed (rejected before reaching G6)
- **Trust (G7)**: UNTRUSTED — small repo, unrecognized owner; would route to OK_CANDIDATES even if other axes passed
- **Decision**: **Reject** — primary failing axis: Non-redundancy + Footprint. The package is well-built; the design philosophy is what's incompatible.
- **Re-evaluate trigger**: only if (a) the project explicitly wants ambient recommendation, or (b) `skillless` ships an opt-in mode where auto-discovery does not load by default. Otherwise this entry stands.
- **Note for users**: if the *ambient* stance is what you want, install `skillless` *instead of* `find-skill`, not alongside. They are alternatives, not complements. `find-skill`'s "Related discovery tools" section lists `skillless` so users can make this choice deliberately.



<!-- template — copy below the line, fill in, do not delete the template

## <owner>/<repo>/skills/<name>

- **Date evaluated**: YYYY-MM-DD
- **Source tier**: Tier <N> (<repo description>)
- **License**: <SPDX or "absent">
- **Maintenance**: <pass|fail — last push date>
- **Frontmatter health**: <pass|fail — note>
- **Body quality**: <pass|fail|borderline — line count, "When NOT to use" present?>
- **Footprint**: <pass|fail|borderline — body + deps>
- **Fit**: <pass|fail — what gap, what description claim>
- **Non-redundancy**: <pass|fail — which installed skill overlaps>
- **Security (G6)**: <pass|fail — flagged patterns>
- **Trust (G7)**: <TRUSTED|UNTRUSTED — why>
- **Decision**: **Reject** — primary failing axis: <axis>
- **Re-evaluate trigger**: <specific condition that would flip the decision —
  e.g. "if `<overlapping-skill>` is removed from the global stack", or
  "if upstream adds an SPDX LICENSE">. Otherwise this entry stands.

-->
