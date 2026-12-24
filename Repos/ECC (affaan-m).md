---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "AI 编程实践"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "ECC"
  - "AgentShield"
  - "Claude Code"
  - "Codex"
  - "Cursor"
  - "安全审计"
  - "Agent Skills"
aliases:
  - "ECC"
summary: "面向七种 AI 编程助手的技能、规则、钩子与配置安全扫描合集。"
repo: "affaan-m/ECC"
repo_id: "R_kgDOQ77-1A"
url: "https://github.com/affaan-m/ECC"
language: "JavaScript"
stars: 327717
license: "MIT"
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/maarcoofdezz/status/2083874888352252097"
created: 2026-12-25
updated: 2026-12-25
---

# affaan-m/ECC

## 用途与边界

ECC（原名 `everything-claude-code`）是面向 Claude Code、Codex、Cursor、OpenCode、Gemini 等七种助手的超大型配置仓库，包含 329 项技能（另有译文和各平台副本）、72 个代理定义、99 条命令、各类钩子，以及配套 npm 包 `ecc-agentshield`（扫描助手配置里的注入与密钥泄露风险）。整套全装会大幅膨胀上下文并改动全局钩子，日常学习不建议照单全收。

注意两点风险与商业背景：一是维护者在 README 显著推销面向私有仓库的付费托管应用 ECC Pro（19 美元/席位/月起）及多家赞助商，开源仓库本身维持 MIT；二是官方特别提醒不要把插件 `ecc@ecc` 和手动全量安装叠在一起，也勿从第三方镜像安装以防恶意篡改。

更稳妥的用法是把它当配置参考库按需摘抄单条规则，或仅在想审计本机助手配置安全性时单独了解 `ecc-agentshield`。

## 资料入口

- [GitHub 仓库](https://github.com/affaan-m/ECC)：全部技能、钩子、代理配置与中文说明 `README.zh-CN.md`
- [项目官网 ecc.tools](https://ecc.tools)：官方渠道核验与配套工具入口

MIT 许可。最新正式发布 v2.2.3（2026-10-01），核对提交 `88e768f`。

## 原推文哪里不准

- 推文（2026 年 8 月 2 日）写的 262 项技能偏旧：6 月 v2.0.0 发布时 README 写 261 项，发推当天已是 281 项，截至 12 月是 329 项；1,282 项测试、98% 覆盖率与三代理红蓝对抗是作者对 AgentShield 这一个工具的自述，并非整个 ECC。

## 我的笔记
