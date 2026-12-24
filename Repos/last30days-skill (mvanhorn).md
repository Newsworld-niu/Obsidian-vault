---
categories:
  - "[[Repos]]"
repo_groups:
  - "资讯与资源导航"
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "社交搜索"
  - "舆情调研"
  - "Reddit"
  - "Polymarket"
  - "Hacker News"
  - "Agent Skills"
aliases:
  - "last30days-skill"
summary: "并行抓取近 30 天社区与社媒讨论并按互动热度加权汇总成报告的调研 AI 技能。"
repo: "mvanhorn/last30days-skill"
repo_id: "R_kgDOQ__jdA"
url: "https://github.com/mvanhorn/last30days-skill"
language: "Python"
stars: 87288
license: "MIT"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/777iiikk/status/2125413659820335561"
created: 2026-12-25
updated: 2026-12-25
---

# mvanhorn/last30days-skill

## 用途与边界

`/last30days` 是给 Claude Code、Codex、Cursor、Gemini CLI 等助手用的跨平台近 30 天讨论汇总技能，按点赞、评论和预测市场热度排序后输出带出处的调研简报，报告默认存到 `~/Documents/Last30Days/`。学数学和基础算法时几乎用不上，等以后做产品调研或追踪某个开源工具的真实社区口碑时再来装。

最大边界在数据源权限：零配置立即可用的有 Reddit、Hacker News、Polymarket、GitHub，以及查公司时的专利和招聘页（arXiv、Techmeme、Yahoo Finance 由首次设置自动装免费命令行工具）。其余热门平台要各自另配一步：YouTube 装免费的 `yt-dlp` 即可，不用密钥也不用 Cookie；TikTok 和 Instagram 不配密钥靠 `yt-dlp` 也能抓少量结果，要抓全须用 ScrapeCreators 密钥（先送 1 万次，之后按量付费）；X 须配官方 API、第三方密钥或读取本机浏览器登录态（涉及账号风控，慎用）；小红书需另跑一个已登录的本地 `x-mcp` 或 `xiaohongshu-mcp` 服务并显式指定。

需要时在 Claude Code 依次执行 `/plugin marketplace add mvanhorn/last30days-skill` 与 `/plugin install last30days`，其他助手可用 `npx skills add mvanhorn/last30days-skill -g`，先只用零配置数据源试跑。

## 资料入口

- [GitHub 仓库](https://github.com/mvanhorn/last30days-skill)：`skills/last30days/SKILL.md`、抓取脚本、中文 README 与 `CONFIGURATION.md`

MIT 许可。最新正式发布 v5.1.2（2026-12-21），核对提交 `d95277f`。

## 原推文哪里不准

- 原推文把十余个平台写得像装完就能同时全抓；实际装完立即可用的只有 Reddit、HN、Polymarket、GitHub 等（arXiv、Techmeme 等由首次设置自动装免费 CLI），YouTube、TikTok/Instagram 全量、X 和小红书仍须各自再配一步。

## 我的笔记
