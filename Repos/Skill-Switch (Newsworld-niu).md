---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "技能管理"
  - "Claude Code"
  - "Codex"
  - "Gemini CLI"
  - "Cursor"
  - "桌面应用"
  - "Agent Skills"
  - "SkillSwitch"
  - "Tauri"
  - "MCP"
  - "斜杠命令"
  - "SSH 同步"
  - "Antigravity"
  - "Windsurf"
  - "T3 Code"
aliases:
  - "Skill-Switch"
summary: "自建跨平台桌面应用，用软链接和 Git/SSH 统一管理多助手的技能、命令、MCP 与插件。"
repo: "Newsworld-niu/Skill-Switch"
repo_id: "R_kgDOV5mEOg"
url: "https://github.com/Newsworld-niu/Skill-Switch"
language: "Rust"
stars: 1
license:
last_push: 2026-12-15
archived: false
starred: 2026-11-24
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Newsworld-niu/Skill-Switch

## 用途与边界

自建的跨平台桌面应用，用来集中管理多个 AI 编程助手的 Skill、斜杠命令、MCP 服务器和插件，按全局或项目范围以软链接分发，并支持 Git 备份与 SSH 远端同步。日常同时维护多套助手配置时用得上；它只管配置文件和目录分发，不运行助手本体，不管额度或代理。

翻看代码先看前端入口 `src/App.tsx` 和 Rust 命令表 `src-tauri/src/lib.rs`，历史设计稿 `TODO.md` 与 `public/data/marketplace.json` 可先跳过。

## 功能与平台

基于 Tauri 2（Rust）和 React 18 + TypeScript 5 + Vite 6，目标平台为 macOS、Windows 和 Linux。README 目前只列了 5 个助手与基础 Skill 管理，实际代码已内置 7 个目标助手：Claude Code、Codex、Cursor、Antigravity、Gemini CLI、Windsurf 和 T3 Code（其中 T3 Code 不支持独立 MCP 配置），并允许在设置中追加自定义本地路径或 SSH 远端目标。

当前代码已落地的能力分四块：

- 资源管理与分发：支持 Skill、斜杠命令、MCP 服务器和插件四类资源，含可视化创建、外部目录扫描导入、ZIP 整库导入导出与文件夹分组。本机启用走目录软链接（Windows 缺权限时回退 NTFS 目录联接，原路径有实目录会先移走保留），MCP 敏感变量和请求头分离存入本机 `local-secrets.json`，不进 Git 备份库。
- 多源发现：内置本地市场清单 `public/data/marketplace.json`，支持在线搜索 `skills.sh`，并预置 `anthropics/skills`、`ComposioHQ/awesome-claude-skills`、`openai/skills` 三个 Git 仓库源。
- 备份与远端同步：绑定私有 Git 仓库后，变更自动提交并在后台推送；`ssh_sync.rs` 递归解析 `~/.ssh/config`（含 `Include`）发现主机，同步已启用资源。
- 代码组织：前端在 `src/`，分 `pages/`（7 个视图）、`context/` 和 `services/`；后端在 `src-tauri/src/`，拆成 `store/`、`mcp.rs`、`plugins.rs`、`ssh_sync.rs`、`marketplace.rs`、`registry.rs` 和 `repo_sources.rs`。

## 安装

GitHub 上没有正式发布，README 的下载入口仍是占位链接 `github.com/YOUR_USERNAME/skill-switch/releases`（仓库内 `.github/workflows/release.yml` 已写好推送 `v*.*.*` 标签后构建三端草稿发布的流程）。本地运行需 Node.js、pnpm、Rust 工具链及 Tauri 2 系统依赖，在仓库根目录运行：

```bash
pnpm install
pnpm tauri dev
```

构建安装包运行 `pnpm tauri build`，前端静态检查运行 `pnpm check`。README 注明未经 Apple 签名的 macOS 应用首次打开若被拦截，可在终端运行 `xattr -d com.apple.quarantine /Applications/skill-switch.app`。

## 替代品

收藏里没有同类桌面技能管理软件。不用它时的做法是直接调用各助手自带命令行，或手动维护 `~/.claude/`、`~/.codex/`、`.agents/` 下的技能与配置文件。

## 局限

- 区分已实现与未实现的备份能力：卸载只删除目标目录里的软链接（源目录保留在库内），删除资源则会直接删掉源目录；README 写的手动创建快照、随时回滚与卸载回收站后端尚未实现，设置项 `maxBackups` 和 `autoStart` 目前只写入 `settings.json`。
- 核对 README 与当前界面的差异：已安装 Skill 卡片不含 Stars 和下载量统计（下载量只出现在 `src/data/mockData.ts`，Stars 仅用于市场浏览页）；新建 Skill 页可选子目录只有 `scripts/`、`references/`、`assets/`，不含 README 所写的 `agents/`。
- 发布与规划仍在推进：`TODO.md` 中把多资源仓库识别为 Bundle 分组及新增 Hook、Rule 类型的设计仍标为未实施提案；应用内置的自动更新器指向本仓库 GitHub Releases，当前尚无发布产物可供检查。

## 第一次用

在本地运行 `pnpm tauri dev` 启动后，先在首次引导里跳过备份源配置，进「我的库」切到外部扫描标签，核对本机 Claude Code、Codex 等目录里现有的技能和 `SKILL.md` 路径，确认识别无误后再决定是否绑定私有 Git 备份仓库。

## 相关项目

- [[obsidian-skills (obsidianmd)|obsidian-skills]]：搭配使用，官方 Obsidian 技能集可导入本工具分发给不同助手。
- [[agent_skills (janestreet)|agent_skills]]：搭配使用，苏格拉底教学技能可纳入本机库按需开关。
- [[skills (mattpocock)|skills]]：搭配使用，工程工作流技能集可按项目级别挂载。
- [[agent-skills (addyosmani)|agent-skills]]：搭配使用，工程规范与审查技能集可作为仓库源接入。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/Skill-Switch)：前后端源码、Tauri 配置与发布工作流
- [未实施提案（TODO.md）](https://github.com/Newsworld-niu/Skill-Switch/blob/main/TODO.md)：Bundle 分组与扩展资源类型方案

README 没有给出官网或在线文档。GitHub API 未返回许可标识，根目录也没有 LICENSE 文件，README 第 105 行声明采用 MIT License；GitHub 上没有正式发布，核对提交 `cb9e43b`（2026-12-15）。

## 我的笔记
