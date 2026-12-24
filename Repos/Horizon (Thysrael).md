---
categories:
  - "[[Repos]]"
repo_groups:
  - "资讯与资源导航"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[CLI]]"
keywords:
  - "AI 简报"
  - "新闻聚合"
  - "RSS"
  - "GitHub Actions"
  - "OpenBB"
  - "信息源"
aliases:
  - "Horizon"
summary: "聚合多平台信源、由大模型去重评分并生成中英每日简报的 Python 工具与智能体技能。"
repo: "Thysrael/Horizon"
repo_id: "R_kgDORUj52g"
url: "https://github.com/Thysrael/Horizon"
language: "Python"
stars: 16655
license: "MIT"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/Huahuazo/status/2124881155442741749"
created: 2026-12-25
updated: 2026-12-25
---

# Thysrael/Horizon

## 用途与边界

Horizon 是一个用 Python 3.11.5+（`uv`）写的 AI 新闻聚合与简报生成器，可拉取 RSS、Hacker News、GitHub、Reddit、Telegram、X 及可选的 OpenBB 金融新闻，由大模型筛选打分后输出中英文每日简报，也能挂到 GitHub Actions 定时跑。如果想用每日简报替代刷 X 追 AI 与量化资讯，它比手动刷时间线省心。

上手前要备好模型和信源前提：筛选与总结须配置你自己的大模型密钥（支持 OpenAI、Claude、Gemini、DeepSeek、Ollama，或通过 `openai-chatgpt` 授权调用 ChatGPT 订阅额度），定时跑会持续消耗额度；抓 X 默认需要 Apify 账号和 `.env` 里的 `APIFY_TOKEN`（免费档每月 5 美元额度），不想用 Apify 须把配置里的 `mode` 改成 `playwright`、另装 `twitter` 扩展和浏览器（`uv sync --extra twitter`，再 `uv run playwright install chromium`）并导入自己的 X Cookie，且 Playwright 模式不支持按关键词搜索；抓 OpenBB 金融源须装 `openbb` 扩展。

需要时克隆仓库执行 `uv sync` 与 `uv run horizon-wizard` 生成 `data/config.json`，再跑 `uv run horizon` 在 `data/summaries/` 查看输出；也可用 `npx skills add Thysrael/Horizon --skill horizon -g` 让助手代配。

## 资料入口

- [GitHub 仓库](https://github.com/Thysrael/Horizon)：Python 源码、中文说明 `README_zh.md` 与 Actions 模板
- [在线演示站](https://thysrael.github.io/Horizon/)：按日期排列的每日简报样例

MIT 许可。最新正式发布 v2.0.0（2026-12-24），核对提交 `4791f6b`。

## 我的笔记
