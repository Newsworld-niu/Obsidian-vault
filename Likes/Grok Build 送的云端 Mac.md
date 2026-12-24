---
categories:
  - "[[Likes]]"
like_group: 工具与资源
summary: "Grok Build Cloud Agents 新增预装 Xcode 的云端 macOS 虚拟机。"
author:
  - AI少年
  - 雨哥向前冲
topics: []
tweets:
  - "https://x.com/aehyok/status/2134308136001675603"
posted: 2026-12-19
created: 2026-12-25
updated: 2026-12-25
---

# Grok Build 送的云端 Mac

xAI 于 2026 年 12 月为 **Grok Build Cloud Agents** 推出了 **macOS 云端虚拟机（beta）**（截至 2026-12-25 核对官方文档）：beta 期间不另行计费，但**前提是先拥有包含 Cloud Agents 的付费套餐**（不是面向免费用户白送；官方页只写「包含 Cloud Agents 的套餐」，媒体报道称 Free 和 Plus 不可用，需每月 30 美元起的 Premium 或旧版 Cursor Pro）：

- **能做什么**：给云端代理动态分配隔离的 macOS 环境，预装 **Xcode** 与 **iOS Simulator**（无需实体苹果电脑，也不用本地折腾证书签名即可跑模拟器测试），同时内置 Homebrew、Python、Node.js、Rust、Go 等常见开发工具；代理可直接跑 `xcodebuild` 编译 Swift 应用、在模拟器走交互流程并把截图/录屏附进 PR。
- **用户实测配置（非官方固定承诺）**：原推文与被引用帖作者均自测分到 **12 核 M4 Pro + 20 GB 内存**，被引用作者称 5 分 28 秒从零跑通一个 iOS App（属个人实测，具体领取步骤与注意事项见下方原推附带的 X 长文）。

**对现阶段的用处**：写数学、算法或量化脚本在 Linux/常规环境就能搞定，不用专门为此开订阅；以后如果在 Windows/Linux 机器上临时要编译测试 iOS / macOS 原生应用，再回头查这项功能。

## 原推文

> [!quote]- AI少年 · 2026-12-19
> 马斯克就是大气，又送了一台 Mac 的云端服务器
> 配置相当给力 12 核 M4 Pro + 20 GB 内存
>
> 前有 Grok Bot 的云端 Linux 服务器。现又有一台 Mac。
>
> 手把手一个视频教你轻松上手使用这台 mac 云端服务器。
>
> 从下载到使用入口，然后从零上周实测一个 IOS APP 并进行云端 Mac 的预览。
>
> 更多实测内容，欢迎看详细的文章测评。
>
> 推文链接：https://x.com/aehyok/status/2134308136001675603

> [!quote]- 雨哥向前冲（被引用推文）
> 老马给每个 Grok Build 付费用户塞了台云端 Mac，你领了吗？  不用花一两万买苹果电脑，点 4 下就能直接用。我刚实测分到 12 核 M4 Pro + 20 GB 内存，5 分 28 秒从零跑通一个 iOS App。  怎么领、怎么用、怎么切额度池省钱、哪 5 个坑别踩，这篇保姆级教程一次讲透 👇  https://x.com/i/article/2134255399184510977
>
> 推文链接：https://x.com/xiangxiang103/status/2134271710639829447

## 我的笔记