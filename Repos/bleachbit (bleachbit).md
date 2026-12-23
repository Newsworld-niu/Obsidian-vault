---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics:
  - "[[Linux]]"
keywords:
  - "磁盘清理"
  - "隐私清理"
  - "Windows"
  - "Linux"
  - "文件粉碎"
  - "命令行"
aliases:
  - "bleachbit"
summary: "主打 Windows 与 Linux 的免费清理工具，支持命令行和不可逆文件粉碎。"
repo: "bleachbit/bleachbit"
repo_id: "MDEwOlJlcG9zaXRvcnkxNzU3ODU5Mg=="
url: "https://github.com/bleachbit/bleachbit"
language: "Python"
stars: 7853
license: "GPL-3.0"
last_push: 2026-12-21
archived: false
starred: 2026-06-01
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# bleachbit/bleachbit

## 用途与边界

清理浏览器缓存、系统日志和包管理器残留时，BleachBit 是老牌免费开源工具，带图形界面和命令行。它主打 Windows 和 Linux，源码虽含 macOS 代码，但 README 没写 Mac 安装法。日常用 Mac 用不上，想清理 Linux 机器或服务器缓存时才派上用场。

软件免费无收费版，仅默认开启在线查更新（可关闭）。源码证实删除直接移除文件而不进回收站，开粉碎还会覆写，删完不能恢复。清用户目录免提权，清系统缓存才要 root。Linux 装好后先点预览（或命令行加 `--preview`）核对列表，确认无误再删。

## 资料入口

- [GitHub 仓库](https://github.com/bleachbit/bleachbit)：源码、清理规则定义与源码运行方式
- [官方网站](https://www.bleachbit.org)：Windows 与 Linux 各发行版安装包下载
- [官方文档](https://docs.bleachbit.org)：命令行参数、隐私清理项与源码构建说明

最近正式发布为 v6.0.6（2026-10-22），采用 `GPL-3.0` 协议（README 注明 `GPL-3.0-or-later`，内置 `markovify` 为 `MIT`）。

## 我的笔记
