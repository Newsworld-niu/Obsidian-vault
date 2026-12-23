---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "Android"
  - "虚拟定位"
  - "免 root"
  - "VirtualApp"
aliases:
  - "VirtualLocation"
summary: "基于 VirtualApp 容器伪造应用定位的旧版安卓工具源码，自 2018 年未更新。"
repo: "pengliangAndroid/VirtualLocation"
repo_id: "MDEwOlJlcG9zaXRvcnkxMTczMjQ1MDA="
url: "https://github.com/pengliangAndroid/VirtualLocation"
language: "Java"
stars: 1420
license:
last_push: 2018-06-20
archived: false
starred: 2026-07-14
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# pengliangAndroid/VirtualLocation

## 用途与边界

这是一个公开源码的安卓免 Root 虚拟定位项目，通过 VirtualApp 容器拦截并伪造位置。它只面向安卓，不支持 macOS 或 Linux，最后推送停在 2018-06-20，现在基本用不上。源码构建目标仍是 Android 7.1 与 32 位架构，GPS 转 Wi-Fi 接口也已失效。

拿它伪造打卡或社交定位有违规和封号风险。把常用账号放进多年未维护的 Hook 容器也有安全隐患。源码清单申请了定位、改系统设置、写联系人与外部存储等敏感权限，并内嵌百度定位 SDK。仓库本身免费公开，不涉及电脑端文件删除。

## 资料入口

- [GitHub 仓库](https://github.com/pengliangAndroid/VirtualLocation)：源码与项目说明

GitHub 上没有正式发布。素材里没有看到项目级许可声明，复用代码前需问作者；README 第 13 行另写明，所用 VirtualApp 框架受授权限制，框架代码仅供个人研究。

## 我的笔记
