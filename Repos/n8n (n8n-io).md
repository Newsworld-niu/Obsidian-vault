---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
  - "自托管与数据归档"
repo_type: service
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "工作流自动化"
  - "自托管"
  - "Docker"
  - "AI Agent"
  - "低代码"
  - "n8n"
aliases:
  - "n8n"
summary: "支持 1,500+ 集成与 AI 节点的可视化自托管工作流编排平台，采用公平代码授权。"
repo: "n8n-io/n8n"
repo_id: "MDEwOlJlcG9zaXRvcnkxOTMyMTU1NTQ="
url: "https://github.com/n8n-io/n8n"
language: "TypeScript"
stars: 215360
license: "NOASSERTION"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/777iiikk/status/2125141917889601817"
created: 2026-12-25
updated: 2026-12-25
---

# n8n-io/n8n

## 用途与边界

n8n 是成熟的可视化工作流与 AI 代理编排平台，内置 1,500 多种服务集成，也能在节点里嵌入 JavaScript 和 Python，适合把定时抓取、大模型汇总和消息推送串成长期运行的后台流水线。平时学数学和算法写单机脚本用不上它，以后有固定跨平台定时自动化需求再部署。

要看清两处坑：一是它**不是** OSI 标准开源软件，主体采用 Sustainable Use License（GitHub 标为 `NOASSERTION`），允许个人、企业内部自用，也明确允许替客户搭建工作流和提供咨询收费，但禁止把 n8n 本身托管成服务卖给客户（让客户连自己的账号建流程），且文件名带 `.ee.` 的企业特性须另买商业授权；二是源码 `diagnostics.config.ts` 默认开启匿名遥测（发往 `telemetry.n8n.io` 与 `ph.n8n.io`），自建须设 `N8N_DIAGNOSTICS_ENABLED=false` 关闭。

本地试跑装好 Docker 后建数据卷 `n8n_data`，带关闭遥测环境变量启动 `docker.n8n.io/n8nio/n8n` 映射 5678 端口，浏览器打开 `http://localhost:5678` 即可。

## 资料入口

- [GitHub 仓库](https://github.com/n8n-io/n8n)：源码与 `LICENSE.md` 授权细则
- [官方文档](https://docs.n8n.io)：Docker 自托管、环境变量与 AI 工作流教程

采用 Sustainable Use License 与 n8n Enterprise License（GitHub 标 `NOASSERTION`）。最新正式发布 `n8n@3.7.6`（2026-12-24），核对提交 `62e63f5`。

## 原推文哪里不准

- 原推文所称 400+ 集成已过时（截至 2026 年 12 月官方已标称 1,500+）；推文说「帮人搭自动化流程直接靠它收钱」在许可内允许，但统称「全免费」易误解——不能把 n8n 托管成服务卖给客户，且企业版特性需另买商业授权。

## 我的笔记
