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
summary: "自建跨平台桌面应用，通过软链接、配置改写与 Git/SSH 管理多助手扩展。"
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

自建的跨平台桌面应用，集中管理多个 AI 编程助手的 Skill、斜杠命令、MCP 服务器和插件，按全局或项目分发，并支持 Git 备份与 SSH 远端同步。日常同时维护多套配置时用得上；它只管扩展文件和配置，不运行助手本体，不管额度或代理。

## 功能与平台

基于 Tauri 2（Rust）与 React、TypeScript、Vite 构建，目标平台为 macOS、Windows 和 Linux。代码已内置 7 个目标助手：Claude Code、Codex、Cursor、Antigravity、Gemini CLI、Windsurf 和 T3 Code（其中 T3 Code 不支持独立 MCP 配置），也可在设置里新增自定义本地目录或 SSH 远端目标。

当前代码已实现的能力如下：

- 资源管理与分发：Skill、斜杠命令和插件在本机按目录软链接分发（Windows 缺权限回退目录联接，原路径实目录先移至系统数据目录 `com.skill-switch.app/replaced/<时间戳>/` 保留）。MCP 直接改写各助手配置文件、改前留一份 `.skill-switch.bak`（只保留最近一次），密钥不进 Git 备份库，但本机全局启用时默认明文写入（SSH 目标默认写占位符，手动开注入才写远端）。
- 多源发现：内置本地市场清单，支持搜 `skills.sh`，并默认接入 `anthropics/skills`、`ComposioHQ/awesome-claude-skills` 和 `openai/skills`。
- 备份与远端同步：绑定私有 Git 仓库后变更自动提交并后台推送；也支持读本机 SSH 配置发现主机，把已启用资源同步到远端。
- 代码组织：前端在 `src/`、后端在 `src-tauri/src/`，翻结构先看前端路由 `src/App.tsx` 和 Rust 命令入口 `src-tauri/src/lib.rs`。

## 安装

本地运行需 Node.js、pnpm、Rust 工具链及 Tauri 2 系统依赖，在仓库根目录执行：

```bash
pnpm install
pnpm tauri dev
```

打包安装包运行 `pnpm tauri build`，前端静态检查用 `pnpm check`。打 `v*.*.*` 标签会自动构建三端安装包，全部成功后直接转为正式发布；README 注明未签名的 macOS 应用首次打开若被拦截，可在终端运行 `xattr -d com.apple.quarantine /Applications/skill-switch.app`。

## 替代品

收藏里没有同类桌面技能管理软件。不用它时的做法是直接调用各助手自带命令行，或手动维护各自配置目录下的技能与 MCP 文件。

## 局限

- 同步到 SSH 远端前，先确认远端没有自己写的同名内容。Skill 和插件会先删掉远端同名目录再写入，斜杠命令直接覆盖同名 `.md` 文件，MCP 直接改写远端配置，都不留备份。更新资源后会自动重推，远端卸载会删掉对应的目录或文件。只有本机才是软链接和移走保留。
- 手动快照、随时回滚和卸载回收站后端尚未实现：本机卸载只移除目标目录里的软链接（源文件留在库里），删除资源则会直接删掉库里的源文件。
- README 里的助手数量和界面字段已过时，且仓库尚无正式发布：文档只写了 5 个助手和基础 Skill，已安装列表无文档写的 Stars 和下载量，新建页无 `agents/` 子目录；README 下载链接仍是占位地址。

## 第一次用

本地运行 `pnpm tauri dev` 启动后，先在引导弹窗点「暂不连接，仅本地使用」，再到侧栏 Skills 下点「外部」，展开后逐个助手核对本机已装的技能和入口文件，确认识别路径无误后再决定是否绑定 Git 备份源。

## 相关项目

- [[obsidian-skills (obsidianmd)|obsidian-skills]]：官方 Obsidian 技能集，可导入本工具分发。
- [[agent_skills (janestreet)|agent_skills]]：苏格拉底教学技能，可纳入本机库按需开关。
- [[skills (mattpocock)|skills]]：工程工作流技能集，可按项目级别挂载。
- [[agent-skills (addyosmani)|agent-skills]]：工程规范与审查技能集，可作仓库源接入。
- [[magpie (yetone)|magpie]]：搭配，magpie 资源库同样会改写各助手的技能和 MCP，混用时避免两边改同一配置。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/Skill-Switch)：前后端源码、Tauri 构建配置与发布工作流
- [未实施提案（TODO.md）](https://github.com/Newsworld-niu/Skill-Switch/blob/main/TODO.md)：Bundle 分组与扩展资源类型设计稿

README 没有给出官网或在线文档。GitHub API 未返回许可标识，根目录也没有 LICENSE 文件，README 第 105 行声明采用 MIT License；GitHub 上没有正式发布，核对提交 `cb9e43b`（2026-12-15）。

## 我的笔记
