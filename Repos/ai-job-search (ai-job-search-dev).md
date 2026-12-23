---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
  - "技能与插件"
repo_type: skill
areas: []
course: []
topics: []
keywords:
  - "求职"
  - "简历"
  - "求职信"
  - "面试准备"
  - "Claude Code"
  - "LaTeX"
  - "投递跟踪"
  - "ATS"
aliases:
  - "ai-job-search"
summary: "基于 Claude Code 的本机求职框架，管岗位评估、LaTeX 简历与面试准备。"
repo: "ai-job-search-dev/ai-job-search"
repo_id: "R_kgDORqec6w"
url: "https://github.com/ai-job-search-dev/ai-job-search"
language: "Python"
stars: 76781
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-10-21
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# ai-job-search-dev/ai-job-search

## 用途与边界

这是一套跑在 Claude Code 里的本机求职工作流，用 15 条斜杠命令串起建档、筛岗、改简历和面试演练。核心流程不限国家、语言和岗位，更新至 2026 年底，只出文档不自动投递。

别直接点公开 Fork，因为 `/setup` 会把姓名、联系方式和经历写进 Git 跟踪文件，必须按说明建私有库。它强依赖付费 Claude Code（无免费档），履历会发给 Claude，用 `/gmail-sync` 时相关邮件也会。`/notion-sync` 则把投递记录单向发到你的 Notion。想直接搜某个招聘网站，得自己另装抓取脚本并看过代码，同时遵守目标站条款。先备好 Claude Code、Python 3.10+ 和按 `SETUP.md` 配好的 LaTeX 环境。建好私有克隆后跑 `claude`，先 `/setup` 建档再 `/apply` 生成材料。

## 相关项目

- [[dossier (AienTech)|dossier]]：替代，本仓绑定 Claude Code 与 LaTeX，想用独立自托管网页端且接本地模型换那边。
- [[reactive-resume (reactive-resume)|reactive-resume]]：替代，本仓用命令行跑求职流程，只想在线或自托管可视化排简历、测 ATS 换那边。

## 资料入口

- [GitHub 仓库](https://github.com/ai-job-search-dev/ai-job-search)：15 条斜杠命令、LaTeX 模板、安全策略（`SECURITY.md`）与 `SETUP.md` 环境指南

最近正式发布为 v2.4.0（2026-12-21），采用 `MIT` 协议。

## 我的笔记
