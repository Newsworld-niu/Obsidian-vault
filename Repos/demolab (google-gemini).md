---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Google Gemini"
  - "Deep Research"
  - "科研配图"
  - "前端设计"
  - "Nano Banana"
  - "Agent Skills"
aliases:
  - "demolab"
summary: "Google Gemini 团队的 4 项实验技能，含深度调研、配图与网页视觉设计。"
repo: "google-gemini/demolab"
repo_id: "R_kgDOVQvlIg"
url: "https://github.com/google-gemini/demolab"
language: "JavaScript"
stars: 9103
license: "Apache-2.0"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/JackWoth98/status/2135776512167338278"
  - "https://x.com/chasen_liao/status/2126574298899107930"
created: 2026-12-25
updated: 2026-12-25
---

# google-gemini/demolab

## 用途与边界

这是 Google Gemini 团队维护的 4 项实验性技能（README 声明并非谷歌正式支持的产品）：`deep-research`（多子代理并行查一手资料写带引用报告）、`research-visuals`（把已核实数据转成图表、示意图或地图）、`gemini-frontend-design`（网页界面设计）和 `nano-banana-parallax`（4K 视差滚动微站）。写课程调研报告或做展示图时，`deep-research` 和 `research-visuals` 可以直接拿来用。

要注意实际能力边界：`deep-research` 是一份约 2 KB 的 Markdown 编排指令，靠你当前助手自带的搜索与子代理能力干活；`research-visuals` 的代码图表路径靠本地无头 Chrome 截 HTML/SVG，要出科学插画或地图则需配 `GEMINI_API_KEY` 调付费 Nano Banana 3 接口（或用内置生图工具）。

按需单装某一项即可，例如运行 `npx skills add google-gemini/demolab --skill research-visuals`（不需全局装整包）。

## 资料入口

- [GitHub 仓库](https://github.com/google-gemini/demolab)：4 项 `SKILL.md`、配图辅助脚本 `nb3.py` 与多客户端插件清单

Apache-2.0 许可。GitHub 上没有正式发布，核对提交 `19edd06`。

## 原推文哪里不准

- `@chasen_liao` 称「谷歌的 Deep Research 居然开源了」；实际开源的并非谷歌 Deep Research 模型或产品，而是一份教通用编程助手并行派子代理查资料的技能指令文件。

## 我的笔记
