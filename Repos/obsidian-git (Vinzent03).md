---
categories:
  - "[[Repos]]"
repo_groups:
  - "笔记与知识管理"
  - "命令行与版本控制"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Git]]"
keywords:
  - "Obsidian 插件"
  - "Git"
  - "自动提交"
  - "版本历史"
  - "多设备同步"
  - "Obsidian"
  - "simple-git"
  - "isomorphic-git"
  - "冲突解决"
  - "差异视图"
  - "GitSync"
aliases:
  - "obsidian-git"
summary: "在 Obsidian 内集成 Git，支持差异与历史视图、编辑器解冲突及自动同步。"
repo: "Vinzent03/obsidian-git"
repo_id: "MDEwOlJlcG9zaXRvcnkzMDc3NTYyODU="
url: "https://github.com/Vinzent03/obsidian-git"
language: "TypeScript"
stars: 12471
license: "MIT"
last_push: 2026-12-18
archived: false
starred: 2026-05-24
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Vinzent03/obsidian-git

## 用途与边界

把 Git 放进 Obsidian 侧边栏和编辑器的社区插件，用来查笔记改动历史、逐行比对差异和电脑端同步。你的笔记库已装好它，日常回查属性或正文改动直接用得上；不要指望它撑起手机同步，复杂变基或大文件清理也还是回终端更稳。

先核对现有设置实际触发的动作，再看冲突处理与历史视图；子模块、行级作者着色和自动路径过滤用不到可跳过。

## 功能与平台

桌面端（Windows、macOS、Linux）调用系统 `git`，提供侧边栏 Source Control（暂存、提交、撤回）、History View、双栏或单栏 Diff View 和编辑器内冲突高亮。

按库内现有配置对照源码，当前只会做一件事：启动 Obsidian 时自动拉取一次（`autoPullOnBoot` 开启，`merge` 合并、冲突策略 `none`）。自动提交、推送和定时拉取间隔全是 `0`，改后备份也关着，不手动执行命令就不会提交或上传。手动点 `Commit-and-sync` 时，它会按「提交全部改动 → 拉取合并 → 有未推送提交再推送」的顺序执行。

拉取遇冲突会在推送前中止并报错，冲突文件进入 Source Control 的 Conflicts 分组。打开笔记后，实时预览和源码模式都会高亮冲突块，提供 Keep ours、Keep theirs、Keep both 按钮（配置 `diff3` 时附带 Keep base）。

## 安装

你的库已装好此插件。新设备在 Obsidian 社区插件搜 `Git` 安装，或从 Releases 解压到 `.obsidian/plugins/obsidian-git` 后重启启用。桌面端需装好系统 Git 并在终端完成一次远端认证（macOS 可配 `git config --global credential.helper osxkeychain` 后手动拉推一次）。Linux 不支持 Snap 版 Obsidian，作者也不推荐 Flatpak，建议用 AppImage 或完整权限系统包。

## 替代品

收藏里的 `obsidian-easy-gitless-sync` 不依赖本地 Git，用 GitHub 令牌逐文件比对同步并自选基准，但未上架官方商店、无自动同步，回滚只留两次差量备份。手机端可看 README 提到的独立应用 GitSync（Android、iOS）。

## 局限

- 解冲突时，点完 Source Control 里的 Mark resolved 后还要再执行一次 Commit。它只负责暂存文件，不提交就不会清掉合并状态，后续自动提交与推送都会被拦；删除或二进制文件冲突需在外部 Git 客户端处理。
- 以后若开自动同步，别以为改动一定传上去了。未完成的 merge 或 rebase 会跳过自动提交；推往 GitHub 时只要含达到 100 MB 且未走 Git LFS 的文件，提交会直接中止；桌面端 Git 命令无输出超 120 秒也会超时。
- 手机端不要当主力同步。README 标明移动端「highly unstable」：它改用 JavaScript 实现的 isomorphic-git，不支持 SSH、rebase、子模块和分块暂存，差异视图强制单栏；库稍大就易内存崩溃或卡死，且工作区或暂存区有未提交改动时会拒绝拉取。

## 第一次用

在现有库从命令面板跑 `Open history view`，点开一条改过错题的提交，再对改过的笔记跑 `Open diff view` 核对改动行。只查不传时别误点 `Commit-and-sync`，它会把所有未提交改动一并推上去。

## 和现有笔记怎么连

- [[Missing Semester 2026 - L05 Version Control and Git]]：「Staging area」与「Remotes」两节讲清暂存区和 `git pull` 先抓后合，对应这里 `Commit` 与 `Commit all changes` 的区别及解完冲突仍须提交合并快照。若 [[CS61A 03 Trees 错题]] 这类 `status` 为 `review` 的笔记消失，可用历史与差异视图对照 [[Review.base]] 排查：从未复习且 `mastery` 非 5 的会显示，复习过且掌握度 3 的要满 7 天当天才重现。

## 相关项目

- [[obsidian-skills (obsidianmd)|obsidian-skills]]：搭配使用，本插件管笔记版本与同步，官方技能包管让 AI 助手按 Obsidian 规则读写笔记和视图。

## 资料入口

- [GitHub 仓库](https://github.com/Vinzent03/obsidian-git)：源码、命令列表与移动端说明
- [完整文档](https://publish.obsidian.md/git-doc)：安装、认证与[冲突处理指南](https://publish.obsidian.md/git-doc/Conflict+resolution)
- [GitHub Releases](https://github.com/Vinzent03/obsidian-git/releases)：安装包与更新日志

MIT 许可；最新正式发布为 `2.45.0`（2026-12-18）。笔记库已装 `2.44.0`，本文按上游 `2.45.0` 源码（提交 `71599f0`）核对，文中涉及的配置、同步、冲突与移动端行为在两版间一致（`2.45.0` 新增桌面端导入 Shell 环境等改动）。

## 我的笔记
