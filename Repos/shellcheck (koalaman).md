---
categories:
  - "[[Repos]]"
repo_groups:
  - "命令行与版本控制"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Shell]]"
  - "[[Debugging]]"
keywords:
  - "Bash"
  - "静态检查"
  - "脚本调试"
  - "linter"
  - "POSIX"
aliases:
  - "shellcheck"
summary: "静态检查 sh 与 bash 脚本引号、语法、逻辑陷阱和移植问题的分析工具。"
repo: "koalaman/shellcheck"
repo_id: "MDEwOlJlcG9zaXRvcnk2NzMxNDMy"
url: "https://github.com/koalaman/shellcheck"
language: "Haskell"
stars: 40523
license: "GPL-3.0"
last_push: 2026-12-09
archived: false
starred: 2026-05-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# koalaman/shellcheck

## 用途与边界

写 Shell 脚本最怕引号漏写或空格拆参，ShellCheck 能在运行前静态扫出隐患并给出规则编号。平时练脚本或给项目写自动化时很值得常备，还能接进编辑器和持续集成流程。

它只支持 `sh`、`bash`、`dash`、`ksh` 和 `busybox`，遇到 `zsh` 会报 `SC1071`。它只做静态分析，不管代码格式，也替代不了实跑验证。试手直接把脚本贴到官网，本地装完跑 `shellcheck 脚本名` 就行。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：搭配，课程 2026 L01 直接推荐本工具，边做 Shell 练习边拿它扫脚本隐患。
- [[the-art-of-command-line (jlevy)|the-art-of-command-line]]：搭配，那份单页笔记直接推荐本工具，先学好 Bash 写法再用它静态把关。

## 资料入口

- [GitHub 仓库](https://github.com/koalaman/shellcheck)：源码、坏代码案例与各平台安装命令
- [ShellCheck 在线版](https://www.shellcheck.net)：同步最新提交的网页检查器
- [规则 Wiki](https://github.com/koalaman/shellcheck/wiki/Checks)：各条 `SC` 警告编号的详细解释

最近正式发布为 v0.12.0（2026-12-03），采用 `GPL-3.0` 协议。

## 我的笔记
