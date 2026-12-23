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
topics: []
keywords:
  - "Obsidian 插件"
  - "GitHub 同步"
  - "冲突处理"
  - "多设备"
  - "Obsidian"
  - "GitHub"
  - "无本地 Git"
aliases:
  - "obsidian-easy-gitless-sync"
summary: "无需本地 Git、用 GitHub 令牌与预览树手动同步 Obsidian 库的插件。"
repo: "JonHu1024/obsidian-easy-gitless-sync"
repo_id: "R_kgDOSmbNEw"
url: "https://github.com/JonHu1024/obsidian-easy-gitless-sync"
language: "TypeScript"
stars: 2
license:
last_push: 2026-11-02
archived: false
starred: 2026-09-07
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# JonHu1024/obsidian-easy-gitless-sync

## 用途与边界

不依赖本地 Git、只填 GitHub 令牌就能同步 Obsidian 笔记库，插件清单也标明支持移动端。同步前会展开文件树核对差异，可在上传、拉取、按时间和试行智能合并四种模式间自选。

它还没上架社区商店，需手动拷入发布页文件，且作者明确不做后台自动同步。本地回滚只留 2 个差量快照，按时间模式会把上传时刻当作修改时间，源码默认保留单边文件。装好后新建私有仓库，填入 `repo` 权限令牌即可开始。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-easy-gitless-sync)：源码、手动安装步骤与同步模式说明

README 没有给出单独官网。最近正式发布为 v1.3.1（`v1.3.1-beta`，2026-11-02）。在素材里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
