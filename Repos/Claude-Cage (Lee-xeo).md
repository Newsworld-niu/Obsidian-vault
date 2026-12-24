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
tweets:
  - "https://x.com/realchendahuang/status/2120447854452027554"
created: 2026-12-23
updated: 2026-12-23
---

# Lee-xeo/Claude-Cage

## 用途与边界

在本机跑轻量 Debian 13 虚拟机，把官方 Claude Code、Linux 版 Claude Desktop 和浏览器关在独立环境与代理通道里，和宿主机网络、登录态分开。代价是要常驻虚拟机与磁盘、自备代理，且仍有条款风险。不需要虚拟机隔离时现在不用看；想了解隔离边界先读文档，手机接续、Tailscale 和插件市场可跳过。

## 功能与平台

支持 macOS 14+、Windows 10/11 x64 和 Debian 12 / Ubuntu 22.04–24.04 x86_64（需虚拟化或 KVM），也可部署到 Linux VPS，另有 Android 与自编 iOS 端。核心看四点：

- 它会改动本机什么：建轻量 Debian 13 虚拟机和虚拟磁盘，宿主机侧用随附代理核心接管客机出网；除显式打开的项目外，下载暂存目录也会共享，且同环境打开的项目彼此可访问。每个环境生成自己的机器标识，支持多账号分目录运行，宿主机能力经插件弹窗授权调用；不提供账号或节点。
- 登录凭据放在哪、谁能读到：不自动导入宿主机登录、浏览器资料与 SSH 密钥。代理凭据只留宿主机、不进客机；以前存进 Cage 密码保险箱的条目留在宿主机，可在设置里查看和复制；现在浏览器自带功能保存的新密码随浏览器资料和 Claude 授权一起存在虚拟磁盘里。
- 对话流量经过哪里：客机内对话、网页、DNS 和出口检测只经自备代理发出，无直连回退且默认阻断宿主机与局域网；系统镜像下载与节点域名解析走宿主机网络，GitHub 更新检查优先走宿主机网络。
- 手机配对中继：只要留着已配对手机，电脑就持续连着项目自带的默认中继（可自建），中继只转加密字节但可见连接地址、时间和流量大小，移除全部配对后断开。

## 安装

官网与 Releases 提供签名 macOS `.dmg`、Windows x64 包、Linux `.deb` 与 Android `.apk`（附 `SHA256SUMS`），内含代理核心；首次建环境需下约 320–325 MiB 镜像并建 24 GiB 动态虚拟磁盘，源码构建需 Go 1.26+、Node.js 与 `uv`。

## 替代品

只查剩余额度不换环境时，[[CodexBar (steipete)|CodexBar]] 更轻；[[magpie (yetone)|magpie]] 是宿主机多订阅本地网关，而 Cage 始终在虚拟机里跑原版 Claude 客户端。

## 局限

- 条款与账号风险：经代理出口、多账号轮换与独立环境访问，可能触及 Anthropic 支持地区、多账号或访问限制条款；没有核对条款原文，合规性须自核。项目文档明确承认无法保证免受限制或封禁，也不保证环境无法被识别。
- 多账号共用风险：同环境多账号共用虚拟文件系统和代理出口；项目文档提示，共享的指令、技能和记忆会随双方请求一起发出，供应商可能据此看出同属一人。跨账号接续只在合成账号与本地模型响应下测过，真实双订阅兼容性未核实。
- 共享目录直接读写宿主机原文件，重要代码先做 Git 备份；环境内 Claude Desktop 不支持 Cowork。

## 第一次用

先不安装也不配代理，直接读三份文档评估边界：[开始使用](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/getting-started.md)「网络与数据边界」、[机器身份](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guest-identity.md)「范围与验证」，以及 [多账号与额度](https://github.com/Lee-xeo/Claude-Cage/blob/main/docs/guide/accounts.md) 关于共用资料与未验证限制的段落。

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
