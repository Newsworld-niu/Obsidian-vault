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
  - "紫微斗数"
  - "命理"
  - "排盘"
  - "倪海厦"
  - "天纪"
  - "命盘数据集"
  - "古籍"
  - "Ouranic"
aliases:
  - "ziwei-doushu"
summary: "倪海厦《天纪》体系的紫微斗数排盘引擎，含古籍、校订课堂笔记与开源命盘数据集。"
repo: "Renhuai123/ziwei-doushu"
repo_id: "R_kgDOSRZo4g"
url: "https://github.com/Renhuai123/ziwei-doushu"
language: "TypeScript"
stars: 21606
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-10-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Renhuai123/ziwei-doushu

## 用途与边界

这是按倪海厦《天纪》体系做的紫微斗数开源排盘引擎，附带示例页面、古籍和课堂校订笔记。对传统命理或排盘算法感兴趣时才用得上，规则生成的解读不能当预测或决策依据。

仓库只公开排盘内核和最小演示页，作者推广的商业站 Ouranic 的断语库、AI 解读与支付后端都闭源。商业站会收手机号、浏览记录并售卖会员，AI 追问也会发给外部模型。示例页面嵌了 Vercel 统计组件，课堂笔记由 AI 辅助整理、尚未逐条人工核对。本地试用不用密钥也不用下数据集，装好 Node.js 22 克隆后跑 `npm ci && npm run dev`，打开 `http://localhost:3000/chart` 填出生信息即可。

## 资料入口

- [GitHub 仓库](https://github.com/Renhuai123/ziwei-doushu)：排盘引擎源码、古籍与数据集下载说明
- [《天纪》课堂笔记站](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)：17 集录像整理的 26,337 条校订笔记
- [Ouranic 官网](https://ouranic.cn)：作者运营的闭源在线排盘与付费解读站

最近发布为 `final-edition`（2026-12-14，全量数据集最终版）。代码采用 `MIT` 协议，数据集与笔记为 `CC BY 4.0`，倪师原话限非商用 `CC BY-NC-SA 4.0`。

## 我的笔记
