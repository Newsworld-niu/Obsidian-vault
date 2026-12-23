---
categories:
  - "[[Repos]]"
repo_groups:
  - "电脑操作自动化"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "手机自动化"
  - "Android"
  - "屏幕操作"
  - "个人智能体"
  - "Mac"
  - "无障碍服务"
aliases:
  - "andee"
summary: "装在 Android 手机或 Mac 上、通过无障碍与读屏跨应用操作设备的个人智能体。"
repo: "kuafuai/andee"
repo_id: "R_kgDOUezJ4Q"
url: "https://github.com/kuafuai/andee"
language: "Kotlin"
stars: 4320
license: "NOASSERTION"
last_push: 2026-11-28
archived: false
starred: 2026-11-13
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# kuafuai/andee

## 用途与边界

Andee 装在 Android 手机或 macOS 14 以上电脑里，不用 Root 就能看屏幕点应用，还能后台主动干活。项目仍处实验阶段，主力机慎装，只适合拿备用设备折腾。

权限和默认配置风险都很高。Android 端要无障碍、悬浮窗、短信和通话等权限，点击转账没有技术拦截，也易被屏幕文字诱导。只要开了无障碍，调试服务默认监听 `0.0.0.0:9008` 且不验身份，公共 Wi-Fi 下同网段机器可直接接管设备。发布包不含密钥，需自填模型与语音密钥。语音默认发往火山引擎，对话和工具结果发往所配模型端点，自检会上报机型与随机 ID。试前先读 `SECURITY.md`，再去 Releases 下包。

## 资料入口

- [GitHub 仓库](https://github.com/kuafuai/andee)：源码、中文入门与权限说明、安全限制及发布包

README 未给出独立官网文档。最近正式发布为 v0.17.0（2026-11-28）；GitHub 许可返回 `NOASSERTION`，`LICENSE.txt` 为带附加限制的 `Apache-2.0`（禁白标、多租户托管及未授权嵌入他品）。

## 我的笔记
