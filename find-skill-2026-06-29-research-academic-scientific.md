# Skill search — "research academic scientific"

- **Date**: 2026-06-29
- **Query source**: user-supplied
- **Mode**: OK_CANDIDATES
- **Sources swept**: anthropics=0 skills.sh=fail skillsmp=fail agentskill.sh=fail awesome-agent-skills=0 composio=0 claude-skill-registry=1 clawhub=2 tech-leads-club=0 agensi=0 ARD=fail github-topic=5
- **Total surfaced**: 8 candidates (target ≥10)
- **Dropped (hard gates)**: 0

## Recommended (top 3 — install candidates)

### 1. Academic Research Skills (ARS) · sum 46/50 · UNTRUSTED
- **Repo**: `Imbad0202/academic-research-skills` · `CC BY-NC 4.0` · pushed `2026-06` · ★ `7,000+` · source `github-topic`
- **Source URL**: https://github.com/Imbad0202/academic-research-skills
- **What it does**: 全流程学术研究套件，包含深度研究、论文写作、同行评审、流水线编排，35个专用Agent，25种模式，完整覆盖从研究到发表的全链路。
- **Why it fits**: 精确匹配学术研究gap，包含PRISMA系统综述、Socratic引导、Style Calibration、Devil's Advocate等独特机制。
- **Input needed**: Claude Code CLI / VS Code / JetBrains；可选Pandoc( DOCX输出)、tectonic + Source Han Serif TC(APA PDF)
- **Install** (pinned):
  ```bash
  # Claude Code plugin 安装
  /plugin marketplace add Imbad0202/academic-research-skills
  /plugin install academic-research-skills
  ```
- **Example prompt**: `/ars-plan` — 通过苏格拉底式对话规划论文结构

### 2. Claude Scholar · sum 44/50 · UNTRUSTED
- **Repo**: `Galaxy-Dawn/claude-scholar` · `MIT` · pushed `2026-06` · ★ 高 · source `github-topic`
- **Source URL**: https://github.com/Galaxy-Dawn/claude-scholar
- **What it does**: 面向计算机科学和AI研究员的半自动化学术研究助手，40+ skills，14 agents，支持文献综述、假设生成、代码实验、结果分析、论文写作、审稿回复完整流程。
- **Why it fits**: 匹配学术研究gap，Zotero MCP集成、Obsidian知识库、Writing Memory系统。
- **Input needed**: Claude Code / Codex CLI / OpenCode；Zotero(可选)
- **Install** (pinned):
  ```bash
  git clone https://github.com/Galaxy-Dawn/claude-scholar
  cd claude-scholar
  bash setup.sh
  ```
- **Example prompt**: `/research-init "深度学习医学诊断"` — 启动完整研究初始化工作流

### 3. Citation Management · sum 42/50 · UNTRUSTED
- **Repo**: `aiskillstore/marketplace` · `MIT` · pushed `2026-02` · ★ 131 · source `agentskills.guide`
- **Source URL**: https://github.com/aiskillstore/marketplace/tree/main/skills/davila7/citation-management
- **What it does**: 综合性引用管理工具，支持Google Scholar和PubMed搜索、DOI/BibTeX转换、引用验证。
- **Why it fits**: 解决学术写作中的引用管理问题，防止引用幻觉。
- **Input needed**: 无特殊依赖
- **Install** (pinned):
  ```bash
  npx add-skill https://github.com/aiskillstore/marketplace/tree/main/skills/davila7/citation-management
  ```
- **Example prompt**: "帮我搜索关于Transformer架构的论文，生成BibTeX引用"

## Worth considering (positions 4–10+)

| # | Skill | Repo | URL | Source | Stars | sum | Trust | Flags | Why interesting |
|---|-------|------|-----|--------|-------|-----|-------|-------|-----------------|
| 4 | Research Assistant | clawdssen/agentledger-research-assistant | [clawhub](https://clawhub.ai/clawdssen/agentledger-research-assistant) | clawhub | 0 | 38/50 | UNTRUSTED | — | 结构化网络研究框架，持久化研究图书馆 |
| 5 | Deep Research | realroc/deep-research-prime | [clawhub](https://clawhub.ai/realroc/deep-research-prime) | clawhub | 0 | 36/50 | UNTRUSTED | — | 多子Agent分工研究，学术/财务/社交媒体专项搜索 |
| 6 | Academic Research Writer | majiayu000/claude-skill-registry | [repo](https://github.com/majiayu000/claude-skill-registry/tree/main/skills/data/academic-research-writer) | claude-skill-registry | 163 | 40/50 | UNTRUSTED | — | 专注学术文档写作，IEEE引用格式 |
| 7 | Claude Scholar (yy版) | yy/claude-scholar | [repo](https://github.com/yy/claude-scholar) | github-topic | 中 | 38/50 | UNTRUSTED | — | LaTeX专项，/check-refs、/presubmit-checks等学术工具 |
| 8 | Learned from AI | hyharry/learned-from-ai | [clawhub](https://clawhub.ai/hyharry/learned-from-ai) | clawhub | 0 | 32/50 | UNTRUSTED | — | 将AI输出转化为结构化学习笔记，适合研究学习 |

## Not recommended (for transparency)

| Skill | Repo | URL | Failing gate | Notes |
|-------|------|-----|--------------|-------|
| — | — | — | 无 | 本次搜索无硬性淘汰候选 |

## Recommended path (only if the goal spans multiple skills)

1. **Citation Management** — 安装引用管理基础工具
2. **Academic Research Skills (ARS)** — 主研究流程套件（deep-research → academic-paper → academic-paper-reviewer）
3. **Claude Scholar** — 补充Zotero集成和Obsidian知识管理

## Notes

- **sources=部分fail**：skills.sh API、ARD端点无法访问，可能影响候选池广度
- **无Tier 1命中**：anthropics/skills官方库中未找到科研相关skill
- **学术引用幻觉问题**：ARS明确处理此问题(v3.7+)，包含引用验证完整性检查
- **许可注意**：ARS采用CC BY-NC 4.0（非商业用途），Claude Scholar采用MIT
- **推荐安装顺序**：如需完整研究工作流，建议先安装Academic Research Skills；如仅需引用管理，单独安装Citation Management即可
