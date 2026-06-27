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
