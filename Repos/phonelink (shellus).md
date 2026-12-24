---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
  - "自托管与数据归档"
repo_type: service
areas: []
course: []
topics: []
keywords:
  - "Android"
  - "WebRTC"
  - "远程通话"
  - "短信转发"
  - "eSIM"
  - "自托管"
  - "Docker"
aliases:
  - "phonelink"
summary: "全自建的备用安卓机远程通话、收发短信与远程切换 eSIM 服务端和客户端方案。"
repo: "shellus/phonelink"
repo_id: "R_kgDOWZEZ3w"
url: "https://github.com/shellus/phonelink"
language: "Java"
stars: 790
license: "MIT"
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/zhuxufng154415/status/2134843411496853912"
created: 2026-12-25
updated: 2026-12-25
---

# shellus/phonelink

## 用途与边界

PhoneLink 把插着国内或海外 SIM/eSIM 卡的备用 Android 手机通过自建服务端和 WebRTC 接到主力机，不仅收发验证码短信，还能双向接打真实语音电话和经 STK 菜单远程切换 eSIM，不依赖第三方推送。需要长期保留另一张手机卡收验证码、接打电话又不想随身带两部手机时，这套方案非常对口。

部署和维护门槛不低：需要自备公网服务器、域名、受信任 HTTPS 证书以及宿主机运行的 `coturn` 中继；备用机须为 `arm64-v8a` Android 12+，要靠 USB 运行 ADB 脚本激活特权进程，且**每次重启备用机都得重新连线激活**，远程切 eSIM 还建议关闭锁屏密码（目前远程切 eSIM 仅在 Redmi K40 + BeeSIM 实测过，通话也依赖机型与系统）；锁屏来电保活客户端仅支持 Android 主力机（iOS 只能用网页 PWA 并保持连接）。服务端经手全部短信与通话音频，务必只部署在自己掌控的可信主机上。

先备好服务器与备用机，按 README 的 Docker Compose 模板起服务端、配好 Nginx HTTPS 反代和 `coturn`，给备用机装 `phonelink-host` APK 并用 `activate-host.sh` 激活，最后在主力机装 `phonelink-client` APK（或打开网页版）并按引导做好后台保活即可。

## 资料入口

- [GitHub 仓库](https://github.com/shellus/phonelink)：服务端、Android 托管/客户端源码、部署模板与预编译 APK

原创代码 MIT 许可（附带 Gradle Wrapper 为 Apache-2.0）。最新正式发布 v1.0.0（2026-12-21），核对提交 `722d402`。

## 我的笔记
