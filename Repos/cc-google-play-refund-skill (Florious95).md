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
  - "Google Play"
  - "退款"
  - "Claude 订阅"
  - "申诉"
  - "Agent Skills"
  - "Gmail"
  - "Claude Code"
  - "Codex"
aliases:
  - "cc-google-play-refund-skill"
summary: "帮助手整理证据并向 Google Play 申诉封号 Claude 退款的技能。"
repo: "Florious95/cc-google-play-refund-skill"
repo_id: "R_kgDOVSVwOQ"
url: "https://github.com/Florious95/cc-google-play-refund-skill"
language: "Python"
stars: 8
license: "MIT"
last_push: 2026-10-21
archived: false
starred: 2026-12-02
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Florious95/cc-google-play-refund-skill

## 用途与边界

在 Google Play 订阅 Claude 后若账号被封，这份技能能帮助手整理时间线、处理截图并起草英文申诉信。最好在 Anthropic 已经书面拒绝退款之后用，网页端或 iOS 购买不适用。

它要求给助手开通付款账号的 Gmail 权限和截屏能力，邮件与截图会发给当前使用的模型。流程规定草稿和脱敏附件等你确认才发，但退款由 Google 个案审核，不保证成功。动手前先给助手接好 Gmail 与截屏工具，装好 Python 的 `Pillow`，并备妥较新的 Node.js（README 写需 22.20 以上）。再跑 `npx skills add Florious95/cc-google-play-refund-skill`（Claude Code 加 `-a claude-code`），重载后直接说明退款需求。

## 资料入口

- [GitHub 仓库](https://github.com/Florious95/cc-google-play-refund-skill)：安装方式、英文 `SKILL.md` 流程与截图脱敏标注脚本

README 没有给出独立官网或文档。GitHub 上没有正式发布，采用 `MIT` 协议。

## 我的笔记
