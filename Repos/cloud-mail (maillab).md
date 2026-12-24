---
categories:
  - "[[Repos]]"
repo_groups:
  - "自托管与数据归档"
  - "网络与远程访问"
repo_type: service
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Cloudflare Workers"
  - "自建邮箱"
  - "自定义域名"
  - "D1"
  - "R2"
  - "Resend"
aliases:
  - "cloud-mail"
summary: "部署在 Cloudflare Workers 上的自域名多邮箱收发平台，支持附件与验证码识别。"
repo: "maillab/cloud-mail"
repo_id: "R_kgDOOe-Hbg"
url: "https://github.com/maillab/cloud-mail"
language: "JavaScript"
stars: 17230
license: "MIT"
last_push: 2026-12-10
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/feishutoday/status/2121485048679747982"
created: 2026-12-25
updated: 2026-12-25
---

# maillab/cloud-mail

## 用途与边界

Cloud Mail 是跑在 Cloudflare Workers 上的开源邮箱平台（配 D1 数据库、KV 缓存、R2 附件存储与 Vue 3 前端），绑定一个自己的域名就能按需创建多个收发邮箱，支持 Turnstile 人机校验、Telegram 转发与 Workers AI 提取验证码。想给不同网站分用途收件、隔离垃圾邮件时很实用。

部署和日常使用有几个前提与风险：一是免费域名往往容易被主流服务拒收或停用，长期收发建议买正规域名；二是虽可白嫖 Cloudflare 免费额度，但开启 R2 附件存储须先绑定支付方式，发信依赖 Cloudflare Email 或 Resend（各有免费限额）；三是不要照推文拿无限前缀去批量注册小号薅 AI 试用额度，这类做法违反服务商条款，容易连带封号或整域名拉黑。

已有托管在 Cloudflare 的正规域名后，按部署文档创建 D1/KV 资源、配置 Email Routing 并将前端与 `mail-worker` 部署到 Workers 即可使用。

## 资料入口

- [GitHub 仓库](https://github.com/maillab/cloud-mail)：`mail-worker` 后端与 `mail-vue` 前端源码
- [部署文档](https://docs.skymail.ink)：Cloudflare Workers、D1、R2 与 Resend 配置指南

MIT 许可。最新正式发布 v3.6.1（2026-12-02），核对提交 `20662c5`。

## 原推文哪里不准

- 原推文鼓吹靠免费永久域名「注册无数 AI 小号薅羊毛」且称全程永久免费；实际发信与 R2 存储存在额度与绑卡前提，滥用小号有违约封号风险，且推文附带的免费域名后缀链接中有一条已失效。

## 我的笔记
