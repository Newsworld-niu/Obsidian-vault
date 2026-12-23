---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "学习通"
  - "超星"
  - "签到"
  - "代签"
  - "Android"
  - "考勤造假"
  - "隐私风险"
aliases:
  - "ChaoxingSignFaker"
summary: "面向安卓的超星学习通签到伪造与代签应用，含考勤违纪与账号隐私外传风险。"
repo: "aquamarine5/ChaoxingSignFaker"
repo_id: "R_kgDOOGwX3w"
url: "https://github.com/aquamarine5/ChaoxingSignFaker"
language: "Kotlin"
stars: 1999
license: "AGPL-3.0"
last_push: 2026-12-21
archived: false
starred: 2026-09-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# aquamarine5/ChaoxingSignFaker

## 用途与边界

ChaoxingSignFaker 仅限 Android 8.0 及以上，是用来伪造超星学习通各类课堂签到及多账号代签的第三方应用。它不支持苹果设备和纯血鸿蒙，属于考勤作假工具，不建议用于实际签到。

伪造考勤和代签直接违反校规与平台条款，被查出可能面临成绩作废、纪律处分或账号受限。源码把本人和代签账号的手机号、密码和 Cookie 存进本地未加密的 `datastore.pb`，清单还开着系统备份与明文流量。代签功能也会在设备间流转账号凭据和人脸照片。登录时会向友盟上报用户 ID、姓名和手机号。内嵌的 Sentry 开启了身份信息与崩溃截屏上传，另接百度定位并向作者的 Supabase 服务上报签到统计。

## 资料入口

- [GitHub 仓库](https://github.com/aquamarine5/ChaoxingSignFaker)：项目说明与 Android 源码

最近正式发布为 1.21.0-stable（2026-12-21），采用 `AGPL-3.0` 协议。

## 我的笔记
