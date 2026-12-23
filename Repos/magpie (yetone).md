---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "AI 订阅"
  - "额度切换"
  - "本地网关"
  - "Claude Code"
  - "Codex"
  - "API 代理"
  - "magpie"
  - "协议转换"
  - "隐私脱敏"
  - "路由组"
  - "多账号"
  - "Paseo"
aliases:
  - "magpie"
summary: "本机多协议模型网关，将多家 API Key 与编程助手订阅接入同一池子并自动切换路由。"
repo: "yetone/magpie"
repo_id: "R_kgDOUns_9A"
url: "https://github.com/yetone/magpie"
language: "Go"
stars: 51146
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# yetone/magpie

## 用途与边界

把多家 API Key、本地模型和编程助手订阅合成一个本机模型池，让 Claude Code、Codex、Paseo 等共用额度并在用完时切换。代价是它会改写助手配置、读取本机登录态，并把个人订阅转给其他客户端，存在封号风险。只用单一官方订阅或已有独立调度方案时现在不用看；想统一管多家接口、脱敏或对账时再看，插件和远程共享可先跳过。

## 功能与平台

支持 macOS、Windows、Linux（桌面、菜单栏、终端与命令行），另有 Docker 与 Termux 版，可在 OpenAI、Anthropic 和 Gemini 协议间互转。核心看三点：

- 它会改动本机什么：在本机启网关（默认端口 `3425`），改写已连接助手的配置并留底以便还原；接入 Paseo 时会往其配置加 Claude 菜单模型，须先接入 Claude Code 并重启 Paseo（Paseo 的 Codex 看 Codex 自身配置），断开只删它加的项。资源库也会往助手目录写技能和 MCP，默认还会按需为 Claude 订阅下载独立客户端副本。
- 登录凭据放在哪、谁能读到：默认启动会读磁盘与系统钥匙串中已有的助手登录态（可关闭），手填 API Key 和保存账号存在本机配置目录、限当前用户可读。多账号切换时会改写 Claude Code、Codex 自己的登录项；开启可选同步后，口令加密包会存到自选云端（含 Key，账号登录另勾选），凭据不传给官网。
- 对话流量经过哪里：提示词与回复经本机网关直发上游或自设代理，不经过官网，可选本机脱敏。非对话统计每天发往两处：向 PostHog 报随机 ID、版本、系统及所用助手、服务商和模型；用同一随机 ID 向官网报所装插件、市场 MCP 和导入的分享内容（不含提示词、账号和密钥，可在「设置 → 隐私与安全」关或设 `DO_NOT_TRACK=1`），另有更新检查与图标代理。

## 安装

官方提供签名公证 macOS `.dmg`、Windows 包、Linux 桌面包（需 GTK 3 与 WebKitGTK 4.1）和纯终端 CLI，另支持 Docker、Nix 与 Go 1.26+ 源码编译；发行包带构建证明，默认自动更新。

## 替代品

只看额度和花费、不想改配置或转流量时，[[CodexBar (steipete)|CodexBar]] 更轻；[[Claude-Cage (Lee-xeo)|Claude-Cage]] 是在虚拟机里跑原版 Claude 客户端。README 另提到 `New API` 与 `CC Switch`。

## 局限

- 条款与账号风险：跨客户端转用订阅、多账号轮换与定时预热可能触及服务商条款，没有核对条款原文，合规性须自核。项目界面和文档明示：Anthropic、Google 等可能封禁官方应用外使用的账号（直连登录 Antigravity 已因此下线），风险自负，建议只用丢得起的账号；项目界面也注明 WorkBuddy 国际版和智谱 ZCode Start Plan 已有账号因此被封。
- 不想自动读本机凭据或后台下载客户端，启用前先关「订阅账号」（设置 → 隐私与安全）和「自动下载 Claude Code」，只用 API Key 更稳妥。
- 默认设置下，退出 magpie 后已接入的助手仍指向本地端口，会连不上；可在「设置 → 常规」打开「退出时还原 Agent 配置」。弃用走内置卸载，已手删可在 macOS/Linux 用安装脚本加 `--uninstall` 还原。

## 第一次用

先不安装也不改动助手配置，直接读仓库的 [README.zh-CN.md](https://github.com/yetone/magpie/blob/main/README.zh-CN.md) 隐私段落、[参考手册](https://github.com/yetone/magpie/blob/main/docs/reference.md) 的 `Counting users` 小节，以及 [助手接入说明](https://github.com/yetone/magpie/blob/main/docs/subsystems/agent-wiring.md) 里原配置留底、退出还原和卸载三行表格，确认改动范围后再决定是否采用。

## 相关项目

- [[CodexBar (steipete)|CodexBar]]：纯查额度与花费，不转发请求。
- [[Claude-Cage (Lee-xeo)|Claude-Cage]]：以虚拟机隔离运行 Claude 客户端。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：magpie 资源库也会写技能和 MCP，避免两边同改同一配置。
- [[pi (earendil-works)|pi]]：搭配，源码已适配 Pi 及其扩展，可让 Pi 经本地网关用多家 API 密钥；转用订阅有封号风险。
- [[orca (stablyai)|orca]]：搭配，已适配 Orca，会改它调用的 Claude Code 和 Codex 配置，建议只接密钥。

## 资料入口

- [GitHub 仓库](https://github.com/yetone/magpie)：Go 源码与中文说明（不接受外部 PR）
- [项目官网（usemagpie.ai）](https://usemagpie.ai)：下载与在线文档
- [参考手册](https://github.com/yetone/magpie/blob/main/docs/reference.md)与[Claude 桥接说明](https://github.com/yetone/magpie/blob/main/docs/subsystems/claude-subscription-bridge.md)：隐私统计与桥接机制

MIT 许可；截至 2026-12-22 采集，GitHub 最新正式发布为 `v0.1.7042`（2026-12-21），核对提交 `727327d`（2026-12-23）。

## 我的笔记
