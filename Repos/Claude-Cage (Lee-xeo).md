---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "网络与远程访问"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Claude Code"
  - "虚拟机"
  - "网络隔离"
  - "代理"
  - "多账号"
  - "Debian"
  - "Claude-Cage"
  - "Lima"
  - "Mihomo"
  - "Claude Desktop"
  - "MCP"
  - "环境隔离"
aliases:
  - "Claude-Cage"
summary: "在 Debian 13 轻量虚拟机中隔离运行 Claude 客户端的桌面工作台。"
repo: "Lee-xeo/Claude-Cage"
repo_id: "R_kgDOVeN7AA"
url: "https://github.com/Lee-xeo/Claude-Cage"
language: "Go"
stars: 12258
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-11-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Lee-xeo/Claude-Cage

## 用途与边界

在本机跑轻量 Debian 13 虚拟机，把官方 Claude Code、Linux 版 Claude Desktop 和浏览器关在独立环境与代理通道里，和宿主机网络、登录态分开。代价是要常驻虚拟机与磁盘、自备代理，且仍有条款风险。不需要虚拟机隔离时现在不用看；想了解隔离边界先读文档，手机接续、Tailscale 和插件市场可跳过。

## 功能与平台

支持 macOS 14+、Windows 10/11 x64 和 Debian 12 / Ubuntu 22.04–24.04 x86_64（需虚拟化或 KVM），也可部署到 Linux VPS，另有 Android 与自编 iOS 端。核心看三点：

- 它会改动本机什么：在本机建一台 Debian 13 虚拟机和虚拟磁盘，宿主机侧用随附代理核心接管客机出网，只在显式打开某个项目目录时共享它。每个环境会生成自己的机器标识，并支持多账号分目录运行，宿主机能力经插件弹窗授权调用；它不提供账号或节点。
- 登录凭据放在哪、谁能读到：不自动导入宿主机登录、浏览器资料与 SSH 密钥。代理凭据、密码保险箱和设置留在宿主机配置目录，不进客机；各账号的浏览器资料和 Claude 授权保存在虚拟磁盘中。
- 对话流量经过哪里：客机里的对话、网页和 DNS 统一经宿主机代理核心发往自备代理，无直连回退，默认阻断直连宿主机与局域网。其余外发包括出口核验查第三方 IP 服务、更新查 GitHub Releases，以及配对手机时连项目自带的默认中继（只转发加密字节，可自建，未配对不连）。

## 安装

官网与 Releases 提供签名公证的 macOS `.dmg`、签名 Windows x64 包、Linux `.deb` 与 Android `.apk`（附 `SHA256SUMS`），内含代理核心。首次建环境需下载约 320–325 MiB 镜像并建 24 GiB 动态虚拟磁盘；源码构建需 Go 1.26+、Node.js 与 `uv`。

## 替代品

只查剩余额度不换环境时，[[CodexBar (steipete)|CodexBar]] 更轻；[[magpie (yetone)|magpie]] 是宿主机多订阅本地网关，而 Cage 始终在虚拟机里运行原版 Claude 客户端。

## 局限

- 条款与账号风险：经代理出口、多账号轮换与独立环境访问服务，可能触及 Anthropic 关于支持地区、多账号或访问限制的条款；素材里没有条款原文，合规性须自行核对。项目文档明确承认无法保证账号免受封禁或限制，也不保证运行环境无法被识别。
- 多账号共用风险：同环境多个账号共用虚拟文件系统和代理出口，共享的指令、技能和记忆会随双方请求发出，服务商可能据此关联同一用户。跨账号接续只在合成账号与模拟响应下测过，真实双订阅兼容性未核实。
- 共享目录直接读写宿主机原文件，重要代码须先做 Git 备份；环境内 Claude Desktop 也不支持 Cowork。

## 第一次用

先不安装应用也不配代理，直接读仓库的三份文档评估边界：[开始使用](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/getting-started.md) 的「网络与数据边界」、[新环境的机器身份](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guest-identity.md) 的「范围与验证」，以及 [多账号与额度](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guide/accounts.md) 关于共用资料与未验证限制的段落。

## 相关项目

- [[CodexBar (steipete)|CodexBar]]：宿主机轻量查额度工具。
- [[magpie (yetone)|magpie]]：宿主机多订阅本地网关，与隔离思路不同。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：可通过 SSH 把本机技能库同步到远端或虚拟机。

## 资料入口

- [GitHub 仓库](https://github.com/Lee-xeo/Claude-Cage)：Go 源码、文档与校验文件
- [项目主页（claude-cage.com）](https://claude-cage.com/)：下载与在线文档（`meta.json` 主页为 `https://lee-xeo.github.io/Claude-Cage/`）
- [网络与数据边界](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/getting-started.md)与[多账号说明](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guide/accounts.md)：隔离边界与共用规则

主仓库采用 MIT 许可，随附独立运行的 Mihomo 核心按 GPL-3.0 分发，其余组件见 `NOTICE`。GitHub 最新正式发布为 `v0.2.8`（2026-12-22），核对提交 `e03a596`（2026-12-23）。

## 我的笔记
