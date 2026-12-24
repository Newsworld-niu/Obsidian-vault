---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
repo_type: skill
areas:
  - "[[Scholar]]"
course: []
topics: []
keywords:
  - "学术写作"
  - "同行评审"
  - "文献综述"
  - "Claude Code"
  - "Agent Skills"
  - "CC BY-NC"
aliases:
  - "academic-research-skills"
summary: "面向 Claude Code 的 5 项学术论文写作、反方审稿、修改核查与系统综述技能套件。"
repo: "Imbad0202/academic-research-skills"
repo_id: "R_kgDORZOZYw"
url: "https://github.com/Imbad0202/academic-research-skills"
language: "Python"
stars: 61707
license: "NOASSERTION"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/bkdgiffug/status/2126200347400036376"
created: 2026-12-25
updated: 2026-12-25
---

# Imbad0202/academic-research-skills

## 用途与边界

ARS 是给 Claude Code 写的 5 项学术论文插件技能（`deep-research`、`academic-paper`、`academic-paper-reviewer`、`academic-pipeline`、`sr-screener`），把选题、起草、反方挑刺、二轮核查修改和系统综述筛选串成带人工审批节点的流程。和库里已有的 [[Supervisor-Skills (HKUSTDial)|Supervisor-Skills]] 相比，前者侧重顶会绘图和写作手册，这套强在审稿反驳与完整性自查。

本科阶段平时不写期刊投稿论文，暂时用不上；写毕业论文、长学期报告或未来投稿时再装。留意两点：一是采用 CC BY-NC 4.0 禁止商用；二是插件会挂 `SessionStart` 和拦截 `Write/Edit/Bash` 的 `PreToolUse` 钩子以限制代理越权改文件，生成 Word/PDF 或跑文献核对还须另装 Pandoc、LaTeX 与 Python。

需要时在 Claude Code 依次执行 `/plugin marketplace add Imbad0202/academic-research-skills` 与 `/plugin install academic-research-skills`，再用 `/ars-plan` 启动。

## 资料入口

- [GitHub 仓库](https://github.com/Imbad0202/academic-research-skills)：5 项技能、钩子脚本与中文说明 `README.zh-CN.md`

采用 CC BY-NC 4.0 协议（非商业用途，GitHub 因此标为 `NOASSERTION`）。最新正式发布 v3.24.7（2026-12-22），核对提交 `66beb72`。

## 原推文哪里不准

- 原推文称「整套论文流程几乎都自动化了」；作者在 `README.md` 和 `POSITIONING.md` 里反复强调 AI 只做副驾，每阶段强制停下来由人决定选题、方法与结论，不能直接产出可投稿终稿。

## 我的笔记
