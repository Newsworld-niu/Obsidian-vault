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

最大边界在数据源权限：零配置立即可用的只有 Reddit、Hacker News、Polymarket、GitHub（以及公司专利和招聘页）；想解锁 X、TikTok、Instagram、YouTube 或小红书，必须自配第三方付费接口密钥（如 `SCRAPECREATORS_API_KEY`），或授权脚本读取本机 Chrome/Safari 浏览器 Cookie（涉及账号登录态与风控风险，慎用）。

需要时在 Claude Code 依次执行 `/plugin marketplace add mvanhorn/last30days-skill` 与 `/plugin install last30days`，其他助手可用 `npx skills add mvanhorn/last30days-skill -g`，先只用零配置数据源试跑。

## 资料入口

- [GitHub 仓库](https://github.com/mvanhorn/last30days-skill)：`skills/last30days/SKILL.md`、抓取脚本、中文 README 与 `CONFIGURATION.md`

MIT 许可。最新正式发布 v5.1.2（2026-12-21），核对提交 `d95277f`。

## 原推文哪里不准

- 原推文把小红书、TikTok、Instagram、X、YouTube 等十余个平台说得像装完就能全抓；实际源码与配置文档明确区分：零配置仅含 Reddit、HN、Polymarket、GitHub 等公开源，其余平台须自配付费接口或授权读取本地浏览器 Cookie。

## 我的笔记
