---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "macOS"
  - "菜单栏"
  - "AI 用量"
  - "额度重置"
  - "Codex"
  - "Claude Code"
  - "CodexBar"
  - "Swift"
  - "Homebrew"
  - "CLI"
  - "Linux"
  - "Antigravity"
aliases:
  - "CodexBar"
summary: "在菜单栏和命令行查看 Codex、Claude 等 AI 编程服务的剩余额度与重置倒计时。"
repo: "steipete/CodexBar"
repo_id: "R_kgDOQW2AGg"
url: "https://github.com/steipete/CodexBar"
language: "Swift"
stars: 23866
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-06-01
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# steipete/CodexBar

## 用途与边界

在 Mac 上同时用 Codex 和 Claude Code 时，开长任务前常要看一眼还剩多少额度、多久重置。CodexBar 把限额、重置倒计时和本地花费放到 macOS 菜单栏，不占 Dock 栏，也不用切去网页后台。它主要用来看用量、花费和服务状态，README 没提到代理请求；官方文档 `docs/codex.md` 写到它也不完全是只读工具，在 macOS 上可以手动切换 Codex 账号，会替换登录文件 `auth.json`。

## 功能与平台

- **Codex 与 Claude**：在 macOS 14+ 菜单栏显示各窗口余量、重置倒计时、额度消耗曲线和本地花费。Codex 复用 OAuth 或本地 CLI，Claude 支持 OAuth、浏览器 Cookie 或 CLI 回退。
- **其余服务**：README 列了 119 家服务商，常用的 Gemini、OpenAI 等都在里面，也支持故障提醒和合并图标。
- **命令行**：附带 `codexbar` 命令，支持 macOS 和 Linux，可以在终端跑 `codexbar cost --provider both` 看本地花费，或开关服务、写入密钥。
- **Linux 桌面端**：提供 Qt 6 桌面应用，支持 Wayland 和 X11，需 glibc 2.39+、Qt 6.4+ 和命令行版。
- **隐私方式**：作者说明默认在本机解析数据、不存密码，浏览器 Cookie 要用户主动启用才会读取。有一种刷新模式会查运行中的进程，启用前会先询问，拒绝则照常刷新。

## 安装

- **macOS 应用**：按 Homebrew 定义，运行 `brew install --cask codexbar` 会一并装好 `codexbar` 命令；也可以去 Releases 下载，按官方文档 `docs/cli.md` 到 Settings → Advanced → Install CLI 安装命令。从源码构建 macOS 应用需 macOS 14+ 和 Swift 6.2+。
- **命令行与 Linux**：README 给 Linux 写的是 `brew install steipete/tap/codexbar`，如今也支持 macOS，也可走 AUR 或 Releases 压缩包。Linux 桌面端按 `Integrations/Linux/README.md` 安装。

## 替代品

- `ccusage`：README 致谢提到花费统计受它启发，没有对比差异。
- 收藏里的 `magpie`：同样能在菜单栏和终端看额度，但它主要是本机模型网关，会改写助手配置并做多账号路由。只想看额度、不想让请求走代理时，用 CodexBar 更省事。
- 收藏里的 `Claude-Cage`：也能查多账号 Claude Code 额度，但它是把 Claude 放进 Debian 13 隔离环境里跑的工作台，面向另一类需求。

## 局限

- **macOS 权限提示**：读 Safari Cookie 需完全磁盘访问权限；导入 Chromium Cookie 或修复 Claude OAuth 可能弹钥匙串授权，可在设置里关闭钥匙串访问，改用手动 Cookie、密钥或本地文件。本地探测也可能弹文件夹提示。
- **无官方 Windows 版**：只能用 README 列出的社区移植版。
- **Linux 差异**：依赖较新的系统库，和 macOS 版存在功能差距，具体清单在 `Integrations/Linux/MAC_COMPARISON.md`，README 未展开。

## 第一次用

装好应用后进 Settings → Providers，只勾 Codex 和 Claude，即可复用本机登录态看到窗口余量和重置倒计时。

## 资料入口

- [GitHub 仓库](https://github.com/steipete/CodexBar)：源码、安装与服务商清单
- [项目官网（codexbar.app）](https://codexbar.app)：功能预览，`meta.json` 主页字段为 `https://codex.bar`
- [GitHub Releases](https://github.com/steipete/CodexBar/releases)：安装包与更新日志
- [服务商总览](https://github.com/steipete/CodexBar/blob/main/docs/providers.md)与[钥匙串说明](https://github.com/steipete/CodexBar/blob/main/docs/keychain-prompts.md)：授权和弹窗排查

项目采用 MIT 许可。截至 2026-12-22 抓取的素材，GitHub 最新正式发布是 2026-12-13 的 `v0.87.0`。

## 我的笔记
