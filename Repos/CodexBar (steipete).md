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

在 Mac 上同时用 Codex 和 Claude Code 时，启动长任务前常要先确认还剩多少额度、多久重置。CodexBar 把各家 AI 编程服务的限额、重置倒计时和本地花费放进 macOS 菜单栏，不占 Dock 栏，也不用反复切去网页后台。它只做只读监控和状态提醒，不代理请求、不改写助手配置，也不负责多账号自动切换。

项目采用 MIT 许可。GitHub 最新正式发布是 `v0.87.0`（2026-12-13），支持单图标 2×2 网格同时显示 4 家服务，Antigravity 改为调用 `agy usage --json` 读取额度，并为 macOS 独立命令行包加上签名与公证。

## 功能与平台

- **macOS 14+（Sonoma）应用**：Swift 原生菜单栏程序，首页图注支持 119 家服务商，涵盖 Codex（复用 OAuth 开放授权或本地 CLI 命令行工具）、Claude（OAuth、浏览器 Cookie 会话凭据或 CLI 回退）、Gemini、Antigravity（实验性）及 OpenAI、OpenRouter、DeepSeek 等。提供会话/周/月倒计时、Codex 与 Claude 消耗曲线、本地费用扫描、故障角标与图标合并。
- **命令行（`codexbar`）**：支持 macOS 和 Linux，可用 `codexbar cost --provider both` 查本地花费，或用 `codexbar config` 开关服务与存密钥，适合脚本和 CI（持续集成）。
- **Linux 桌面端**：Qt 6 应用（支持 Wayland/X11 桌面环境，需 glibc 2.39+、Qt 6.4+ 及单独安装的 CLI）与 Omarchy 面板组件。
- **隐私（作者说明）**：默认本机解析，复用现有登录态、不存密码；感知运行中助手的刷新模式需额外授权，拒绝则回退普通自适应刷新。

## 安装

- macOS 应用：`brew install --cask codexbar`，或在 Releases 下载。
- 命令行：`brew install steipete/tap/codexbar`、Arch AUR 社区仓库（`yay -S codexbar-cli`）或 Releases 压缩包。
- Linux 桌面端按 `Integrations/Linux/README.md` 安装；源码构建需 Swift 6.2+。

## 替代品

- `ccusage`：README 致谢提到的费用统计工具，启发了花费追踪功能。
- 收藏里的 `magpie`：同样能在菜单栏和终端看额度（`magpie quota`），但它本质上是本机模型网关（`127.0.0.1:3425`），会改写助手配置并做多账号路由；只想轻量看额度不接管请求时，CodexBar 更单纯。
- 收藏里的 `Claude-Cage`：也能查多账号 Claude Code 额度，但主体是面向 Claude 隔离运行的 Debian 13 工作台，定位更重。

## 局限

- **macOS 权限提示**：读 Safari Cookie 需完全磁盘访问权限（可选）；导 Chromium Cookie 或修复 Claude OAuth 可能触发钥匙串（Keychain）弹窗（可在 Settings → Advanced 禁用钥匙串改用手动 Cookie、密钥或本地文件）；本地探测也可能触发文件夹授权提示。
- **无官方 Windows 版**：只能用 README 列出的社区移植版（如 Win-CodexBar 或基于 WSL2，即 Windows 的 Linux 子系统的版本）。
- **Linux 与服务差异**：Linux 版依赖较新系统库，且与 macOS 存在功能差距（清单位于 `Integrations/Linux/MAC_COMPARISON.md`，README 未展开）；依赖 Cookie 的服务受登录态影响，Antigravity 仍标为实验性。

## 第一次用

启动应用后进 Settings → Providers，只勾 Codex 和 Claude，即可复用本机现有 CLI 或登录态看到窗口余量与倒计时；习惯终端可直接执行 `codexbar cost --provider both` 查本地花费。

## 资料入口

- [GitHub 仓库](https://github.com/steipete/CodexBar)：源码、安装说明与服务商清单
- [项目官网（codexbar.app）](https://codexbar.app)：功能与界面预览（`meta.json` 主页字段为 `https://codex.bar`）
- [GitHub Releases](https://github.com/steipete/CodexBar/releases)：安装包、CLI 压缩包与更新日志
- [服务商配置总览](https://github.com/steipete/CodexBar/blob/main/docs/providers.md)与[钥匙串权限说明](https://github.com/steipete/CodexBar/blob/main/docs/keychain-prompts.md)：排查授权方式与弹窗

## 我的笔记
