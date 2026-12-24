---
categories:
  - "[[Likes]]"
like_group: AI 用法
summary: "用 Slidev + AI 技能把研究大纲转成可版本管理的学术幻灯片（附原技能仓库查找说明）。"
author:
  - HaruhI凉宫
topics: []
tweets:
  - "https://x.com/CommunismHaruh1/status/2133534507118862652"
posted: 2026-12-17
created: 2026-12-25
updated: 2026-12-25
---

# 用 Slidev 做学术汇报

做课程展示、组会或学术报告时，如果不想在 PowerPoint 里手动调排版，可以用开发者向的开源幻灯片框架 **[Slidev](https://sli.dev/)**（基于 Markdown + Vue）：**把整套幻灯片当代码用 Git 管理**，原生支持公式、代码高亮、分步动画与演讲者备注，还能导出 PDF/PPTX/网页。

原推文介绍了一个名为 `create-presentation` 的 AI Skill（据推文称由斯坦福大学研究组公开），配图里的技能说明明确了它的用途：

- **输入**：已有大纲、org-mode 笔记、Markdown 文档或零散草稿。
- **输出**：结构完整、带布局选择、分步动画与演讲者备注的 Slidev 演示文稿（Markdown + Vue 组件）。
- **边界**：专门生成 Slidev，**不用于 PowerPoint / Keynote 文件**。

**仓库出处说明**：原推文把该 `create-presentation` 技能的 GitHub 仓库与导入步骤发在评论区，公开网页上没查到这个斯坦福研究组的原始仓库，这里不拿其他第三方 Slidev 技能顶替；要找原仓库可直接点下方原推文看评论区。学术图表与论文汇报准备另可看 [[Supervisor-Skills (HKUSTDial)|Supervisor-Skills]]。

## 原推文

> [!quote]- HaruhI凉宫 · 2026-12-17
> 論文は書き終わった。
>
> でも、明日の研究発表のスライドがまだ1枚もできていない。
>
> そんな大学院生に知ってほしい、スタンフォード大学の研究グループが公開しているAI Skill。
>
> 「create-presentation」
>
> 研究メモやMarkdown、発表のアウトラインを渡すと、Slidevを使ったプレゼン資料の作成を支援してくれる。
>
> ・発表全体の構成
> ・スライドごとのレイアウト
> ・段階的なアニメーション
> ・発表者用のノート
> ・MarkdownとVueによる編集可能な資料
>
> まで作成できる。
>
> 個人的に面白いのは、スライドをコードとして管理できること。
>
> 研究室のゼミ、国際学会、博士論文の審査発表などにも応用できそう。
>
> GitHubと導入方法はリプ欄に👇
>
> 推文链接：https://x.com/CommunismHaruh1/status/2133534507118862652

## 我的笔记