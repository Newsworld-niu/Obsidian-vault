---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "OpenAI"
  - "Codex"
  - "插件市场"
  - "MCP"
  - "Agent Skills"
aliases:
  - "plugins"
summary: "OpenAI 官方 65 个 Codex 插件库，openai/skills 已停用。"
repo: "openai/plugins"
repo_id: "R_kgDOReoB_w"
url: "https://github.com/openai/plugins"
language: "JavaScript"
stars: 13035
license:
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/HeLi8866/status/2124743313156952570"
created: 2026-12-25
updated: 2026-12-25
---

# openai/plugins

## 用途与边界

这是 OpenAI 官方的 Codex 插件示例库（推文里的 `openai/skills` 已停用，官方引导改看本仓），在 `plugins/` 下收录 65 个打包插件，涵盖 Figma、Notion、Cloudflare、GitHub、CodeRabbit、iOS/macOS/Web 开发及数据分析等，每个插件把 `.codex-plugin/plugin.json`、技能、MCP 配置、命令或钩子打包在一起，并区分普通登录与 API Key 两套市场清单。

平时用 Codex 开发小项目或接第三方服务时，可以按需挑单个插件装，也可以拿来参考官方插件目录规范。但它不是零成本替代整支团队：多数插件只是外部 SaaS 的入口，接 Figma、Notion、Datadog、Stripe 或云部署要有对应账号，部分服务收费；且仓库根部没有统一许可证，复用单个插件前要看其内部说明。

直接在 Codex 内通过默认插件市场按名称安装所需插件即可，不必整仓下载。

## 资料入口

- [GitHub 仓库](https://github.com/openai/plugins)：65 个 Codex 插件源码与 `.agents/plugins/` 市场清单

仓库根目录未见项目级许可声明，复用前须查看各插件目录或询问作者。GitHub 上没有正式发布，核对提交 `e9ae26d`。

## 原推文哪里不准

- 原推文把 `openai/plugins`（65 个插件）和 `openai/skills`（44 个旧技能）合算成约「110 个官方插件和技能」，并称「这套方案只要 $0」；实际 `openai/skills` 早在 2026 年 6 月 22 日已标为停用（官方引导改看本仓），且外部服务插件需要对应平台账号，部分服务本身收费。

## 我的笔记
