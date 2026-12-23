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
  - "Antigravity"
  - "OAuth"
  - "CLI"
  - "Linux"
  - "费用统计"
aliases:
  - "CodexBar"
summary: "在菜单栏和命令行查看 Codex、Claude 等 120 家 AI 服务的剩余额度与重置倒计时。"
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

常驻 macOS 菜单栏的用量监控软件（附带命令行与 Linux 桌面端），集中展示各家 AI 编程服务的窗口余量、重置倒计时和本地估算花费。平时用 Claude Code、Codex 跑长任务时，开工前扫一眼就能判断额度够不够，现在直接用得上。

它只负责看额度和算本地花费，不转发请求，也不存账号密码。唯一会改动本机登录文件的入口是 macOS 上的 Codex 托管账号切换，手动提升账号时会原子替换活跃的 `auth.json`。先只开 Codex、Claude 和 Antigravity 这几个常用项，花费仪表盘、桌面小组件和钩子都可以先跳过。

## 功能与平台

原生菜单栏应用需 macOS 14（Sonoma）及以上，无 Dock 图标，支持单图标合并或 2×2 网格。命令行 `codexbar` 支持 macOS 与 Linux，可输出文本、JSON 或省 token 的 TOON 格式。Linux 另有 Qt 6 桌面端（Wayland/X11），但不含 macOS 的托管账号切换和浏览器 Cookie 导入。无官方 Windows 版，仓库只列了两个社区移植项目。

源码共注册 120 家服务商，常用的有 Codex、Claude、Antigravity 和 Gemini，其余涵盖 OpenAI、Copilot、OpenRouter、LiteLLM 等。主力服务的取数和凭据路径如下：

- Codex：优先读 `~/.codex/auth.json`（或 `$CODEX_HOME/auth.json`）中的 OAuth 令牌请求 ChatGPT 后端用量，失败再回退本地 `codex app-server`。常规刷新不写回 `auth.json`，过期交回 Codex CLI 续期；只有手动开启网页补充视图才会读浏览器 Cookie。
- Claude：App 自动模式按 OAuth、CLI 伪终端、网页 Cookie 依次回退，而命令行自动模式先走网页 Cookie，仅 Linux 命令行会在中间尝试 OAuth。凭据优先读 `~/.claude/.credentials.json` 与自有缓存，直读 Claude Code 的 macOS 钥匙串项默认关闭，须在设置里单独同意。
- Antigravity：自 `v0.87.0` 起已停用旧版 OAuth 登录与本地进程探测，改走官方 `agy usage --json`（需 `agy` v1.5.22+）或被动读 `statusLine` 快照。
- 本地花费：扫描 `~/.codex/sessions` 与 `~/.claude/projects` 的 JSONL 日志估算 API 等价费用，不外发日志。手填的 API Key 和手动 Cookie 存在 `~/.config/codexbar/config.json`（旧装沿用 `~/.codexbar/config.json`），以 `0600` 权限原子写入。

## 安装

macOS 在终端运行：

```bash
brew install --cask codexbar
```

需要命令行时，打开应用进 Settings → Advanced → Install CLI 建软链；也可从 Releases 下独立 CLI 包，或用 macOS 14+ 和 Swift 6.2+ 源码构建。Linux 命令行可用 `brew install steipete/tap/codexbar` 或 Releases 的 glibc / 静态 musl 压缩包；Qt 桌面端需 glibc 2.39+ 与 Qt 6.4+（如 Ubuntu 24.04、Debian 13），按 `Integrations/Linux/README.md` 先装系统 Qt 依赖再装包。

## 替代品

README 致谢花费统计受 `ccusage` 启发，但 `ccusage` 仅做命令行成本汇总，无菜单栏实时限额。收藏里的 `magpie` 也能查多订阅余量，但它会作为本地网关接管流量，只查额度用 CodexBar 更轻；`Claude-Cage` 虽带多账号 Claude 额度监控，但核心是虚拟机隔离工作台。

## 局限

- 想避开反复弹权限窗，在 Settings → Advanced 打开 Disable Keychain access，改用 CLI、本地凭据文件或手动 Cookie。例如 Safari 读 Cookie 需完全磁盘访问权限；Claude Code 每次刷新令牌都会重写 `Claude Code-credentials` 的钥匙串分区权限，点过「始终允许」后续仍可能重弹。
- 额度滞后或读不出时，先核对服务商当前走的数据源。例如 Claude 自动模式落到 CLI 伪终端后，后台刷新会缓存 15 分钟；Antigravity 升级 `v0.87.0` 后旧 OAuth 配置失效，须装好 `agy` v1.5.22+ 并登录。
- 各平台功能并不齐平：无官方 Windows 版，Linux Qt 桌面端对系统库要求较新且缺托管账号和浏览器 Cookie 导入，在 Linux 主机上直接跑无头 CLI 更省事。

## 第一次用

装好应用后先不授权浏览器和钥匙串，进 Settings → Providers 只启用已登录的 Codex 或 Claude，确认能读出 5 小时和周额度倒计时；再点 Install CLI，在终端跑 `codexbar cost --provider both` 看一眼本地估算花费。

## 相关项目

- [[magpie (yetone)|magpie]]：同样看多订阅余量，但主打本地网关聚合与自动切号，只监控用 CodexBar，要池化转发再看它。
- [[Claude-Cage (Lee-xeo)|Claude-Cage]]：以隔离虚拟机运行 Claude 客户端并附带额度监控，面向需要环境隔离的场景。

## 资料入口

- [GitHub 仓库](https://github.com/steipete/CodexBar)：源码、安装与 120 家服务商列表
- [项目官网（codexbar.app）](https://codexbar.app)：界面预览与下载
- [服务商总览（docs/providers.md）](https://github.com/steipete/CodexBar/blob/main/docs/providers.md)：各家取数顺序、凭据与本地花费规则
- [钥匙串排查（docs/keychain-prompts.md）](https://github.com/steipete/CodexBar/blob/main/docs/keychain-prompts.md)：授权弹窗成因、禁用开关与排查步骤

MIT 许可；GitHub 最新正式发布为 `v0.87.0`（2026-12-13），核对提交 `6c9236a`（2026-12-23）。

## 我的笔记
