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

基于 `agent-vm` 与 Lima 开发的桌面工作台，在本机跑轻量 Debian 13 虚拟机，在客机内运行官方 Claude Code、Linux 版 Claude Desktop、Firefox ESR 153 和 `code-server`。日常直接跑代理、不需要虚拟机隔离时用不上；想评估把 Claude 外壳和宿主网络、文件拆开的方案时再看。

它只做外层隔离与代理封装，不提供账号或节点，也不提取令牌代理请求。先看网络边界、机器身份范围与多账号共享风险，手机接续、Tailscale 和插件市场可跳过。

## 功能与平台

支持 macOS 14+（Apple Silicon 用系统虚拟化，Intel 用随附 QEMU）、Windows 10/11 x64（需虚拟机监控程序平台，无 ARM64）和 Debian 12 / Ubuntu 22.04–24.04 x86_64（需 KVM），也可 SSH 部署到 Linux VPS，另有 Android APK 与自编 iOS 端。按源码实现分三块：

- 网络与文件隔离：宿主机侧由 `netguard` 和随附 `mihomo` 接管出口，客机公网 IPv4 TCP 与 DoH DNS 仅走用户自备代理、无直连回退，默认阻断直连宿主机、局域网及公网 UDP/IPv6/ICMP；`exitpolicy` 在核验失败时暂停出网。本机目录显式打开才共享，主机能力经 `cage-plugins` 按 MCP 弹窗授权调用。
- 客机身份与多账号：建机时用 `crypto/rand` 生成随机主机名（取自 1593 条硬件型号简称库）、MAC、UUID、`/etc/machine-id`、音频标签及（QEMU）SMBIOS 序列号，同步时区语言。多账号卡片各配独立 Firefox、Desktop 和 Code 目录，支持查额度与同组会话接续。
- 凭据与流量去向：不自动导入宿主机登录、浏览器资料与 SSH 密钥；代理凭据、密码保险箱与设置留在宿主机 `~/.claude-cage/`，客机登录态存在该目录的虚拟磁盘里。对话与网页流量经 `mihomo` 发往自选代理；出口核验会请求 `ipwho.is`、`api.ip.sb` 等 IP 接口，更新查 GitHub Releases，仅在配对手机时连默认中继 `https://43.142.88.90`（可自建，仅转不透明字节）。

## 安装

官网与 Releases 提供签名公证的 macOS `.dmg`、签名 Windows x64 安装包、Linux `.deb` 与 Android `.apk`（附 `SHA256SUMS`），随包内含工作台与代理核心。首次建环境需下载约 320–325 MiB Debian 13 镜像并创建 24 GiB 动态虚拟磁盘；源码构建依赖 Go 1.26+、Node.js 与 `uv`。

## 替代品

只查剩余额度而不换运行环境时，[[CodexBar (steipete)|CodexBar]] 更轻。[[magpie (yetone)|magpie]] 是宿主机多订阅本地网关，面向跨助手池化转发，而 Cage 始终在虚拟机内跑官方 Claude 客户端。

## 局限

- 通过代理出口、多账号轮换与随机化机器字段访问服务，可能触及 Anthropic 关于支持地区、多账号或访问限制的条款；素材未收录条款原文，合规性须自行核对。项目文档自身也声明不保证免受平台限制，且内核、虚拟硬件、CPU 特征和浏览器指纹仍可能暴露虚拟环境。
- 同环境多账号共用同一 Debian 文件系统与同一代理出口。`docs/guide/accounts.md` 明确提示，跨账号共享的 `CLAUDE.md`、技能和记忆会随双方请求外发，服务商可能据此关联同一用户；此外跨账号自动接续仅以合成账号与模拟响应测过，真实双订阅兼容性未核实。
- 共享目录直接读写宿主机原文件，客机删改会立刻生效，重要代码须先做 Git 备份；环境内 Claude Desktop 也不支持依赖嵌套虚拟机的 Cowork。

## 第一次用

先不安装应用也不配代理，直接读仓库的三份文档评估边界：[开始使用（docs/getting-started.md）](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/getting-started.md) 的「网络与数据边界」、[新环境的机器身份（docs/guest-identity.md）](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guest-identity.md) 的「范围与验证」，以及 [多账号与额度（docs/guide/accounts.md）](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guide/accounts.md) 关于共用资料与未验证限制的段落。

## 相关项目

- [[CodexBar (steipete)|CodexBar]]：宿主机轻量菜单栏查额度工具，不需要虚拟机隔离时选它。
- [[magpie (yetone)|magpie]]：宿主机多订阅本地网关，与虚拟机隔离思路不同。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：可通过 SSH 把本机技能库同步到远端或虚拟机环境。

## 资料入口

- [GitHub 仓库](https://github.com/Lee-xeo/Claude-Cage)：Go 源码、文档、校验文件与发行说明
- [项目主页（claude-cage.com）](https://claude-cage.com/)：下载入口与在线文档（`meta.json` 主页为 `https://lee-xeo.github.io/Claude-Cage/`）
- [网络与数据边界（docs/getting-started.md）](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/getting-started.md)：隔离机制、数据目录与安全边界
- [多账号与额度（docs/guide/accounts.md）](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guide/accounts.md)：共用配置规则与跨账号接续限制

主仓库采用 MIT 许可，随附独立运行的 Mihomo 核心按 GPL-3.0 分发，`noVNC` 为 MPL-2.0，Lima 与 `gvisor-tap-vsock` 为 Apache-2.0（详见 `NOTICE`）。GitHub 最新正式发布为 `v0.2.8`（2026-12-22），核对提交 `e03a596`（2026-12-23）。

## 我的笔记
