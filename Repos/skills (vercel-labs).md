---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "Vercel"
  - "skills.sh"
  - "包管理器"
  - "find-skills"
  - "Claude Code"
  - "Codex"
  - "遥测"
aliases:
  - "skills"
summary: "支持 78 种 AI 助手的开放技能包管理器，自带 find-skills 搜索技能。"
repo: "vercel-labs/skills"
repo_id: "R_kgDOQ5_BBQ"
url: "https://github.com/vercel-labs/skills"
language: "TypeScript"
stars: 44933
license: "MIT"
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/RachidSettas/status/2127787304614084966"
created: 2026-12-25
updated: 2026-12-25
---

# vercel-labs/skills

## 用途与边界

这是 Vercel Labs 做的开放技能命令行管理工具（`npx skills`），支持 Claude Code、Codex、Cursor、OpenCode 等 78 种助手，可从 GitHub 或 `skills.sh` 搜索、安装、锁版本哈希（`skills-lock.json`）与更新技能，仓内自带的 `find-skills` 技能则用来让助手按需帮你搜技能。平时常在多个助手间复用技能时很顺手。

用前留意两点：一是 `src/utils/telemetry.ts` 默认把安装、卸载、搜索词和检测到的助手名称发往 `skills.sh/tele/t`，不想上报须设环境变量 `DISABLE_TELEMETRY=1` 或 `DO_NOT_TRACK=1`；二是运行要求 Node.js 22.20 及以上，且 `npx skills update` 会覆盖你本地改过的技能文件（更新项目级技能前可先跑 `npx skills check` 查看本地改动），第三方技能在安装前仍须自己审读内容。

满足 Node 版本后，先设好关闭遥测的环境变量，再跑 `npx skills add vercel-labs/skills --skill find-skills -g` 即可全局装好搜索技能。

## 资料入口

- [GitHub 仓库](https://github.com/vercel-labs/skills)：CLI 源码、支持助手列表 `docs/agents.md` 与 `find-skills` 技能
- [skills.sh 技能索引站](https://skills.sh)：在线检索开放生态技能

MIT 许可。最新正式发布 v1.12.2（2026-12-22），核对提交 `cf40f6e`。

## 我的笔记
