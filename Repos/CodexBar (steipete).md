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

常驻 macOS 菜单栏的用量监控软件，集中展示各家 AI 编程服务的剩余额度、重置倒计时和本地估算花费。平时用 Claude Code、Codex 跑长任务前扫一眼就能判断额度够不够，现在直接用得上。

它只看额度和算本地花费，不转发请求，也不读浏览器里保存的密码；个别服务商（如 StepFun）需要填账号密码，会存在本机配置里。Codex 常规刷新不改写登录文件，但 macOS 的 Codex 托管账号切换、Gemini 令牌自动刷新与重登，以及手动开启的 claude-swap 都会改动登录文件。上手先开 Codex、Claude 和 Antigravity 即可，花费面板、小组件和钩子可跳过。

## 功能与平台

原生应用支持 macOS 14+，不占 Dock 栏，可单图标合并或 2×2 网格显示；命令行 `codexbar` 支持 macOS 与 Linux；Linux 另有 Qt 6 桌面端，但不含托管账号切换与浏览器 Cookie 导入；无官方 Windows 版，仅社区移植。

共支持 120 家服务商，主力项的读数来源与授权需求如下：

- Codex：读本机 Codex 登录文件（常规刷新不改写）或走本地 Codex 命令行。基础额度不需额外授权，开启可选网页补充视图才读浏览器 Cookie。
- Claude：读本机 Claude 登录文件（macOS 新版通常改存钥匙串）、命令行或网页 Cookie。直读 Claude Code 的系统钥匙串项默认关闭，须在设置里手动授权。
- Antigravity：自 `v0.87.0` 起改为调用官方 `agy` 命令行（需 v1.5.22+）读取额度。只要本机已登录 `agy`，无需再给它授权 Google 账号。
- 本地花费：扫描本机 Codex 和 Claude 的会话日志估算等价费用，不上传日志。手填的 API Key 和 Cookie 存在本机配置里，不需钥匙串授权；若手动开启 iCloud 同步，默认会端到端加密一并同步这些密钥。

## 安装

macOS 终端运行 `brew install --cask codexbar` 安装应用；要装命令行可进应用内 Settings → Advanced → Install CLI 建软链，或从源码用 Swift 6.2+ 构建。Linux 命令行可用 `brew install steipete/tap/codexbar` 或 Releases 压缩包；Qt 桌面端需 glibc 2.39+ 与 Qt 6.4+（如 Ubuntu 24.04、Debian 13），按仓库的 Linux 安装指南装依赖后再装。

## 替代品

README 致谢花费统计受 `ccusage` 启发，但未做功能对比。收藏里的 `magpie` 也能查多订阅余量，但会作为本地网关接管流量；`Claude-Cage` 则是虚拟机隔离工作台。

## 局限

- 想避开反复弹权限窗，先在 Settings → Advanced 打开 Disable Keychain access，改用命令行、本地文件或手动 Cookie。Safari 需完全磁盘访问权限，Claude Code 刷新令牌也会重置钥匙串权限，点过「始终允许」仍可能重弹。
- 额度滞后或读不出时，先核对服务商当前选的数据源。Claude 走命令行时后台缓存 15 分钟，Antigravity 升到 `v0.87.0` 后也须装好新版 `agy` 才能读数。
- 跨平台能力不齐平，按系统取舍即可。Windows 无官方版，Linux 桌面端也缺托管账号和浏览器 Cookie 导入，在 Linux 上直接跑命令行更省事。

## 第一次用

装好后先不授权浏览器和钥匙串，进 Settings → Providers 只开已登录的 Codex 或 Claude（macOS 上只开 Claude 且不授权钥匙串时，首次无读数可手动点一次 Refresh），确认能读出 5 小时和周额度倒计时；再点 Install CLI，在终端跑 `codexbar cost --provider both` 看本地估算花费。

## 相关项目

- [[magpie (yetone)|magpie]]：主打本地网关聚合与自动切号，只查额度用 CodexBar，要池化转发再看它。
- [[Claude-Cage (Lee-xeo)|Claude-Cage]]：以虚拟机隔离运行 Claude 并附带额度监控，面向不同场景。

## 资料入口

- [GitHub 仓库](https://github.com/steipete/CodexBar)：源码、安装与 120 家服务商清单
- [项目官网（codexbar.app）](https://codexbar.app)：界面预览与下载
- [服务商总览](https://github.com/steipete/CodexBar/blob/main/docs/providers.md)与[钥匙串排查](https://github.com/steipete/CodexBar/blob/main/docs/keychain-prompts.md)：各家凭据来源与弹窗处理

MIT 许可；截至 2026-12-22 采集，GitHub 最新正式发布为 `v0.87.0`（2026-12-13），核对提交 `6c9236a`（2026-12-23，应用更新清单已至 `0.88.1`）。

## 我的笔记
