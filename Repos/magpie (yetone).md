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

把多家 API Key、本地模型和编程助手订阅合成一个本机模型池，让 Claude Code、Codex、Paseo 等工具共用额度并在用完时自动切换。代价是它会改写助手配置、读取本机已有登录态，并把个人订阅转给其他客户端，存在条款风险。平时只用单一官方订阅或已有独立调度方案时现在不用看；想统一管多家接口、脱敏或对账时再看，插件和远程共享可先跳过。

## 功能与平台

支持 macOS、Windows、Linux（桌面、菜单栏、终端与命令行），另有 Docker 与 Termux 版，可在 OpenAI、Anthropic 和 Gemini 协议间互转。核心看三点：

- 它会改动本机什么：在本机启本地网关（默认端口 `3425`），改写已连接助手的配置指向它并留底以便还原，Paseo 依赖 Claude Code 先接入。它的素材库也会往助手目录写技能和 MCP，默认还会按需为 Claude 订阅下载独立客户端副本。
- 登录凭据放在哪、谁能读到：默认启动会扫描磁盘与系统钥匙串中已有的助手登录态（可在隐私设置关闭），手填的 API Key 和保存账号仅存在本机配置目录，限当前用户可读。这些凭据只在本机用于向上游鉴权，不传给项目官网。
- 对话流量经过哪里：提示词与回复先到本地网关，再发往所选上游或自设代理，不经过官网，可选在发出前本机脱敏。非对话流量包括正式版默认每日向 PostHog 发匿名活跃与内置 ID 统计（可关闭），以及向官网查更新、拉合作商列表和代理加载图标。

## 安装

官方提供签名公证的 macOS `.dmg`、Windows 安装包、Linux 桌面包（需 GTK 3 与 WebKitGTK 4.1）和纯终端 CLI，另支持 Docker、Nix 与 Go 1.26+ 源码编译。发行包托管在官网与 `yetone/magpie-releases` 并带构建证明，默认自动更新。

## 替代品

只想看额度和花费、不想改配置或转流量时，[[CodexBar (steipete)|CodexBar]] 更轻；[[Claude-Cage (Lee-xeo)|Claude-Cage]] 是在虚拟机里运行原版 Claude 客户端。README 另提到服务端中转 `New API` 与 `CC Switch`。

## 局限

- 条款与账号风险：跨客户端转用个人订阅、多账号轮换与定时预热，可能触及服务商关于官方客户端限制或禁止自动化高频调用的条款；素材里没有条款原文，合规性须自行核对。部分服务商会对非官方形态或高频请求触发额外计费、限流或拒绝，项目也不保证账号不受限制。
- 不想工具自动读本机凭据或后台下额外客户端，启用前先关掉隐私发现与自动下载开关，仅用 API Key 接入更稳妥。
- 弃用时不要直接删程序目录，否则被改写的助手会继续请求已关闭端口而报错，须走内置卸载还原配置。

## 第一次用

先不安装也不改动助手配置，直接读仓库的 [README.zh-CN.md](https://github.com/yetone/magpie/blob/main/README.zh-CN.md) 隐私段落、[参考手册](https://github.com/yetone/magpie/blob/main/docs/reference.md) 的 `Counting users` 小节与 [助手接入说明](https://github.com/yetone/magpie/blob/main/docs/subsystems/agent-wiring.md)，确认改动范围和还原方式后再决定是否采用。

## 相关项目

- [[CodexBar (steipete)|CodexBar]]：纯查额度与花费，不转发请求。
- [[Claude-Cage (Lee-xeo)|Claude-Cage]]：以虚拟机隔离运行 Claude 客户端。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：magpie 素材库也会写技能和 MCP，避免两边同改同一配置。

## 资料入口

- [GitHub 仓库](https://github.com/yetone/magpie)：Go 源码与中文说明（不接受外部 PR）
- [项目官网（usemagpie.ai）](https://usemagpie.ai)：下载与在线文档
- [参考手册](https://github.com/yetone/magpie/blob/main/docs/reference.md)与[Claude 桥接说明](https://github.com/yetone/magpie/blob/main/docs/subsystems/claude-subscription-bridge.md)：隐私统计与桥接机制

MIT 许可；GitHub 最新正式发布为 `v0.1.7042`（2026-12-21），核对提交 `727327d`（2026-12-23）。

## 我的笔记
