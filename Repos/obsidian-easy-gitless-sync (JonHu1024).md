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

不依赖本地 Git、用 GitHub 令牌就能手动同步 Obsidian 库，支持移动端。上传和拉取会把另一侧强制改成一致，多出来的文件会被删掉，确认前须看清文件树。

令牌只做 base64 编码并未加密，存在插件目录的 `data.json`。本库会用 Git 提交插件配置，装前须先将其加入 `.gitignore`。`repo` 权限覆盖名下全部私有库，令牌要设有效期。起步在插件目录建 `easy-gitless-sync`，放入发布页文件。重启并在设置里启用，再填 `用户名/仓库名` 与令牌。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-easy-gitless-sync)：源码、发布页 `main.js`/`manifest.json` 与同步模式说明

README 没有给出单独官网。最近正式发布为 v1.3.1（`v1.3.1-beta`，2026-11-02）。在素材里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
