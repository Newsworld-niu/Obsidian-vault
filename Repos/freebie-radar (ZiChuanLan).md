---
categories:
  - "[[Repos]]"
repo_groups:
  - "资讯与资源导航"
  - "自托管与数据归档"
repo_type: service
areas: []
course: []
topics: []
keywords:
  - "资源聚合"
  - "优惠监控"
  - "RSS"
  - "SQLite"
  - "自托管"
  - "Docker"
aliases:
  - "freebie-radar"
summary: "轻量自托管的优惠、限免、VPS 好价与开源资讯聚合平台，内置 116 个信息源。"
repo: "ZiChuanLan/freebie-radar"
repo_id: "R_kgDOVrqNtQ"
url: "https://github.com/ZiChuanLan/freebie-radar"
language: "TypeScript"
stars: 6210
license: "MIT"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/knowledgefxg/status/2122317597870104835"
created: 2026-12-25
updated: 2026-12-25
---

# ZiChuanLan/freebie-radar

## 用途与边界

资源雷达是用 Node.js 22.5+ 和内置 `node:sqlite` 做的轻量自托管聚合站（Docker 常驻内存低于 100 MB），内置 116 个论坛、限免站、Reddit、Telegram 与开源社区信息源（默认启用 67 个），先按屏蔽词初筛，再用 AI 语义分级和证据校验分频道推送。它偏蹲游戏限免、黑五服务器和拼车羊毛，平时专心学概率和算法很少用得上，容易分散注意力。

自建要留意几点：启用 AI 定级须自备大模型接口密钥并承担持续 Token 费；部分站点需配代理或可选启用 FlareSolverr 过 Cloudflare；Docker 默认仅绑定 `127.0.0.1:8788`，若对外公开务必先在 `.env` 配强 `ADMIN_TOKEN`，且 `PROMPT_URL` 别照抄文档示例（否则会每 10 分钟同步作者自己的审核提示词）。外部检索页外链至第三方盘搜站点，资源合规性须自行判断。

只想看效果可直接逛官方在线演示站；要自建则复制 `.env.example` 配好 `ADMIN_TOKEN` 与模型密钥，用 Docker Compose 启动后在管理面板按需精简启用的信息源。

## 资料入口

- [在线演示站](https://radar.zichuanlan.top)：免部署直接预览效果
- [GitHub 仓库](https://github.com/ZiChuanLan/freebie-radar)：源码、Docker Compose 配置与环境变量模板
- [官方文档站](https://zichuanlan.github.io/freebie-radar/)：自部署与推送路由配置说明

MIT 许可。最新正式发布 v1.15.0（2026-12-23），核对提交 `f87fc64`。

## 我的笔记
