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

运行在本机的多协议大模型网关与配置管理器，把多家 API Key、本地模型和编程助手订阅收口到 `127.0.0.1:3425`，通过改写各助手配置实现共用模型池与额度耗尽自动切换。只用单一官方订阅或已有独立调度方案时现在用不上；想把多家付费接口和订阅集中路由或统一脱敏时再看。

它改动面大，涉及凭据读取、助手配置改写与订阅跨端转用。先核对网关机制、凭据去向和条款风险，插件市场、意图路由、生图与远程共享都可跳过。

## 功能与平台

支持 macOS、Windows、Linux（桌面端、菜单栏、TUI、网页与命令行），另有 Docker 镜像与 Termux 支持。按源码实际实现分三块：

- 本地网关与配置改写：默认监听 `127.0.0.1:3425`（开启局域网共享后改 `0.0.0.0`），在 OpenAI Chat、Responses、Anthropic Messages 与 Gemini 协议间互转，支持五种路由策略和默认关闭的本地正则/模型脱敏。连接助手时会直接改写该助手配置并在 `stash.json` 留底；其中 Paseo 依赖 Claude Code 已接入。
- 订阅桥接并非统一重放令牌：Claude 订阅不直接重放 OAuth，而是拉起本地 `claude` 进程（带 `--dangerously-skip-permissions`）通过 MCP 桥接工具，并用 `BUN_OPTIONS` 预加载脚本拦截流式输出；Codex/ChatGPT 与 Copilot 直接读本机 OAuth 令牌请求上游接口（如 `chatgpt.com/backend-api/codex`）；Antigravity 通过插件切换 `agy` 钥匙串登录态并在空闲时结束 `agy acp`。
- 凭据与流量去向：默认扫描磁盘与系统钥匙串中已有的助手登录态（如 `~/.codex/auth.json`、`Codex Auth`、`Claude Code-credentials`，可用 `MAGPIE_NO_ACCOUNTS=1` 或 `MAGPIE_NO_KEYCHAIN=1` 限制），自填密钥与保存账号以 `0600` 权限存在 `~/.config/magpie/` 的 `providers.json` 与 `logins.json`。对话内容只经本机发往所选上游或自设代理，不经过 `usemagpie.ai`；非对话外发包括正式版每日发往 PostHog 的匿名活跃与内置 ID 统计（可设 `DO_NOT_TRACK=1` 或 `MAGPIE_NO_STATS=1` 关闭），以及发往 `usemagpie.ai` 的图标代理、更新检查与合作商列表。

## 安装

官方提供 macOS（已签名公证 `.dmg`）、Windows（`.exe`）、Linux（桌面端需 GTK 3 与 WebKitGTK 4.1，另有纯终端 CLI）、Docker（`ghcr.io/yetone/magpie`）、Nix 及 Go 1.26+ 源码构建。发行包托管于官网与 `yetone/magpie-releases` 并附带 GitHub Actions 构建证明，默认自动更新。卸载须走内置卸载流程还原已改写的助手配置，不能只删程序文件。

## 替代品

只看额度与花费、不想改写助手配置或接管流量时，[[CodexBar (steipete)|CodexBar]] 更轻量。[[Claude-Cage (Lee-xeo)|Claude-Cage]] 侧重用虚拟机隔离运行 Claude，而非在本机做多订阅池化转发。README 另提到服务端中转 `New API` 与配置切换工具 `CC Switch`。

## 局限

- 跨客户端转用个人订阅、多账号轮换与定时预热可能触及服务商关于官方客户端限制或禁止自动化高频调用的条款；素材未收录各家最新条款原文，合规边界需自行核对。源码已出现风控处理，例如 `copilot_tos.go` 专门拦截 GitHub 援引 Terms of Service 的 403/429，`claude_subscription.go` 也注明 Anthropic 会按请求内容校验订阅资格，可能触发额外计费或拒绝。
- 不希望后台读凭据或拉取旧版程序，务必先核对默认开关。默认开启凭据自动发现与 Claude Code 自动下载；因 Claude Code `2.1.339+` 忽略 `BUN_OPTIONS`，自动下载开启时它会拉取旧版 `2.1.337` 到缓存目录用于桥接。
- 直接删除程序目录会留下被改写的助手配置，导致请求继续发往已关闭的本地端口而失败，弃用时务必通过内置卸载流程逐一还原。

## 第一次用

先不安装也不改动助手配置，直接读仓库的 [README.zh-CN.md](https://github.com/yetone/magpie/blob/main/README.zh-CN.md) 隐私段落、[参考手册（docs/reference.md）](https://github.com/yetone/magpie/blob/main/docs/reference.md) 的 `Counting users` 小节与 [docs/subsystems/agent-wiring.md](https://github.com/yetone/magpie/blob/main/docs/subsystems/agent-wiring.md)，确认改动范围和还原方式后再决定是否采用。

## 相关项目

- [[CodexBar (steipete)|CodexBar]]：纯查额度与本地花费，不转发请求；只想监控用 CodexBar。
- [[Claude-Cage (Lee-xeo)|Claude-Cage]]：以隔离虚拟机运行 Claude 客户端，与本机聚合网关解决不同问题。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：magpie 的 Library 也会往各助手目录写技能、MCP 与指令，避免两边同时改写同一配置。

## 资料入口

- [GitHub 仓库](https://github.com/yetone/magpie)：Go 源码、架构文档与中文说明（不接受外部 PR）
- [项目官网（usemagpie.ai）](https://usemagpie.ai)：下载入口与在线文档
- [参考手册（docs/reference.md）](https://github.com/yetone/magpie/blob/main/docs/reference.md)：端点、CLI 与隐私统计规则
- [Claude 订阅桥接（docs/subsystems/claude-subscription-bridge.md）](https://github.com/yetone/magpie/blob/main/docs/subsystems/claude-subscription-bridge.md)：子进程桥接与旧版拉取机制

MIT 许可；GitHub 最新正式发布为 `v0.1.7042`（2026-12-21），核对提交 `727327d`（2026-12-23）。

## 我的笔记
