---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "技能与插件"
repo_type: skill
areas:
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "苏格拉底式提问"
  - "学习辅导"
  - "自学"
  - "间隔复习"
  - "Agent Skills"
  - "Socratic Method"
  - "Jane Street"
  - "socratic-tutor"
  - "SKILL.md"
  - "主动回忆"
aliases:
  - "agent_skills"
summary: "Jane Street 公开的苏格拉底式导师技能包，目前含 socratic-tutor。"
repo: "janestreet/agent_skills"
repo_id: "R_kgDOVhpvjg"
url: "https://github.com/janestreet/agent_skills"
language:
stars: 21170
license: "MIT"
last_push: 2026-11-30
archived: false
starred: 2026-11-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# janestreet/agent_skills

## 用途与边界

Jane Street 从内部导出的轻量纯提示词技能包，目前只有 `socratic-tutor` 一项技能（不含脚本代码），用逐问推导、技能分级和穿插复测把大模型变成严格导师。

适合拿来做概率建模、算法证明或 C++ 易混概念的闭卷拆解；查单个定义或临时改代码时别开它。

## 支持的助手

支持任何兼容 `SKILL.md` 的编程智能体（如 Claude Code、Codex）和普通聊天机器人。编程助手在终端把 `socratic-tutor/` 目录复制到技能文件夹即可；当前笔记库 `.agents/skills/socratic-tutor/SKILL.md` 已有一份与上游 `45a7e47` 一致的副本，库内直接可用。普通聊天窗口则把 `SKILL.md` 正文贴进对话或系统提示，再写要学的主题。

## 触发方式

在助手会话里用 `teach me`、`tutor me`、`quiz me`、`drill me`、`help me master` 等明确请求触发；因库内 `.agents/skills/` 还有 `socratic-learning`、`qiaomu-learning` 等同类技能，需要它时直接点名 `socratic-tutor` 更稳。技能自带防误触发护栏：单次问「explain X」或「what is X」会照常作答，意图模糊时先问一句确认。

会话中随时可用五条内置指令：`show progress`（查看进度图）、`harder`/`easier`（调难度）、`just tell me`（仅跳过当前一题）、`save state`（导出进度块）和 `resume from:`（在新会话贴回进度块续学）。

## 能力

流程按固定顺序推进：先把主题拆成 4–10 个子技能（宽主题拆两级树），再用 3–5 道由易到难的摸底题评初始 0–5 级（摸底时不讲解），随后画出 ASCII 能力图并允许调整起点。

进入教学后每次只问 1 题、问完不附提示。答错时不给答案，改问更窄问题暴露矛盾，连错 2–3 次才简短讲解并换角度重测；答对也会偶尔唱反调考边界，且禁止客套夸奖。升级很严：单个子技能至少经 2 次独立检验（含无提示回忆）才加级，期间穿插无预告复习、答错降级，全项达标（默认 4/5，彻底掌握 5/5）后再过综合测评才结课。

两处局限要先知道：跨会话不自动保存，多天续学必须在结束前手动发 `save state` 存下文本块，下次用 `resume from:` 贴回；上游明确不收新技能或文案 PR，改中文规则需维护本地副本。

## 使用案例

在会话里点名 `socratic-tutor` 练一个容易跳步的主题（例如 `drill me on indicator variables and covariance`），按它拆出的子技能逐题作答，答错先顺着追问定位矛盾；结束前发 `save state`，把进度块贴进笔记留待下次续练。

## 第一次用

在助手会话里指定 `socratic-tutor`，只贴出 [[Stat 110 指示变量、协方差与概率方法错题反思]] 中「110 人的不同生日数」题面，要求它按「选计数对象 → 单日概率 → 协方差 → 推广到 $n$ 人」逐问检验。

## 和现有笔记怎么连

- [[Stat 110 指示变量、协方差与概率方法错题反思]]：「图 5 · 第 1 题：110 人的不同生日数」记录了把 $E(N_j)=\frac{110}{365}$ 误作概率、忽略天与天负协方差两处错因，正好配本技能「追问暴露矛盾 + 极端值反例」的闭卷复测方式。
- [[Style Guide]]：「Review Properties」规定错题 `mastery` 按整篇评 1–5 分，本技能按子技能评 0–5 级（0 为未听说、4 为独立完成）；别把技能分数直接抄进 `mastery`，仍按闭卷重做结果更新。

## 资料入口

- [GitHub 仓库](https://github.com/janestreet/agent_skills)：技能目录、安装与贡献说明
- [socratic-tutor/SKILL.md](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md)：完整流程、评分标准与 5 条会话指令
- [Socratic method (Wikipedia)](https://en.wikipedia.org/wiki/Socratic_method)：README 引用的苏格拉底提问法背景说明

采用 MIT 许可；GitHub 上没有正式发布，核对提交 `45a7e47`。

## 我的笔记
