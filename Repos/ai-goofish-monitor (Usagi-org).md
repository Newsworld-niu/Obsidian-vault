---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
  - "电脑操作自动化"
repo_type: app
areas: []
course: []
topics:
  - "[[Python]]"
keywords:
  - "闲鱼"
  - "Playwright"
  - "商品监控"
  - "多模态"
  - "自动化"
  - "XianyuAutoAgent"
aliases:
  - "ai-goofish-monitor"
summary: "用 Playwright 定时抓取闲鱼商品并调用视觉大模型筛选性价比的自建监控系统。"
repo: "Usagi-org/ai-goofish-monitor"
repo_id: "R_kgDOPNY4UQ"
url: "https://github.com/Usagi-org/ai-goofish-monitor"
language: "Python"
stars: 22860
license: "MIT"
last_push: 2026-12-18
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/shayu788/status/2124037847715824111"
  - "https://x.com/777iiikk/status/2125141917889601817"
created: 2026-12-25
updated: 2026-12-25
---

# Usagi-org/ai-goofish-monitor

## 用途与边界

这是用 FastAPI、SQLite 和 Playwright 写的闲鱼商品自动监控工具，按关键词、价格区间与定时规则抓取新上架商品，再调用支持图片理解的大模型评估成色和性价比，并通过 Web 后台管理任务。平时不做闲鱼淘货或二手倒卖就完全用不上。

若真要部署，有三个硬门槛与风险：一是必须导入闲鱼账号登录态 Cookie，高频抓取容易触发平台风控或账号受限；二是开启 AI 判断任务时，每次商品评估都调用支持 Vision 的大模型接口（`.env.example` 必填 `OPENAI_API_KEY`，选关键词判断模式则不调用），长期挂机有持续接口费；三是后台默认密码为弱口令 `admin/admin123`（8000 端口），部署到服务器务必先改强密码。

同条推文还顺带提了另外两个闲鱼自动化仓库（均同样涉及账号登录态与平台风控）：`shaxiu/XianyuAutoAgent`（Python，GPL-3.0，AI 客服与自动议价）和 `GuDong2003/xianyu-auto-reply-fix`（Python，AGPL-3.0，多账号自动回复与发货后台）。

确有自用监控需求时，按 `docs/DEPLOY_DOCKER.md` 配好 `.env` 中的视觉模型密钥与强后台密码后用 Docker Compose 启动，再导入备用账号登录态试跑。

## 资料入口

- [GitHub 仓库](https://github.com/Usagi-org/ai-goofish-monitor)：源码、Windows 一键脚本、Docker 部署文档与配置模板

MIT 许可。最新正式发布 2.5（2026-10-09），核对提交 `e38aacf`。

## 原推文哪里不准

- `@shayu788` 以「月入6万的闲鱼大佬」「单店变矩阵、收益翻倍」宣传效果，并将第三项仓库名漏掉首字母写成 `ianyu-auto-reply-fix`（实际为 `GuDong2003/xianyu-auto-reply-fix`）；`@777iiikk` 称这批仓库「个个都能直接落地变现」，这类收益说法均无实证依据。

## 我的笔记
