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
summary: "主打 Windows 与 Linux 的免费清理工具，支持命令行与不可逆删除。"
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

清理浏览器缓存、系统日志和包管理器残留时，BleachBit 是老牌免费开源工具，带图形界面和命令行。它主打 Windows 和 Linux，Mac 版还在实验阶段。官网没有 Mac 安装包，要自己从源码运行。Mac 清理优先看 Mole，清理 Linux 机器时再用它。

软件免费无收费版，默认开启在线查更新（可关闭）。删除直接移除文件而不进回收站，勾上浏览器 Cookie 或密码会退登录并丢已存密码。清用户目录免提权，清系统缓存才要 root。Linux 装好后先点预览核对再删。命令行先用 `bleachbit --list-cleaners` 查清理项。再跑 `bleachbit --preview system.cache` 预览，确认后删。

## 相关项目

- [[Mole (tw93)|Mole]]：替代，同为开源清理工具，本工具主打 Windows 和 Linux，Mac 清理优先看那边。

## 资料入口

- [GitHub 仓库](https://github.com/bleachbit/bleachbit)：源码、清理规则定义与源码运行方式
- [官方网站](https://www.bleachbit.org)：Windows、Linux 安装包，以及 Mac 实验版的源码运行说明
- [官方文档](https://docs.bleachbit.org)：命令行参数、隐私清理项与源码构建说明

最近正式发布为 v6.0.6（2026-10-22），采用 `GPL-3.0` 协议（README 注明 `GPL-3.0-or-later`，内置 `markovify` 为 `MIT`）。

## 我的笔记
