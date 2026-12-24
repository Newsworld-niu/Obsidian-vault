---
categories:
  - "[[Likes]]"
like_group: AI 用法
summary: "用 Slidev 与斯坦福 SNAP 组 create-presentation 技能做学术幻灯片。"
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

做课程展示、组会或学术报告时，如果不想在 PowerPoint 里手动调排版，可以用开发者向的开源幻灯片框架 **[Slidev](https://sli.dev/)**（基于 Markdown + Vue，运行需 **Node.js 22.22 或更新版本**）：**把整套幻灯片当代码用 Git 管理**，原生支持公式、代码高亮、分步动画与演讲者备注，还能导出 PDF/PPTX/网页。

原推文介绍的 `create-presentation` 技能来自斯坦福大学 Leskovec 的 SNAP 研究组公开仓库 **[snap-stanford/snap-skills](https://github.com/snap-stanford/snap-skills)**（技能路径 `skills/create-presentation/SKILL.md`，截至 2026-12-25 核对有效）：

- **输入**：已有大纲、org-mode 笔记、Markdown 文档或零散草稿。
- **输出**：结构完整、带布局选择、分步动画与演讲者备注的 Slidev 演示文稿（Markdown + Vue 组件）。
- **边界**：专门生成 Slidev，**不用于 PowerPoint / Keynote 文件**。

## 安装方式与使用前提

按组织仓库安装插件包（建议优先用 `snap-stanford/snap-skills`；README 里写的 `moritzschaefer/snap-skills` 是作者个人旧库，2026-05-16 后已停更，组织库更新至 2026-07-30；注：下面命令对照仓库 marketplace 配置整理，未实际运行安装）：

```bash
claude plugin marketplace add snap-stanford/snap-skills
claude plugin install snap-skills@snap-skills
```

- **整包安装**：装完会顺带拉进斯坦福集群、邮件、Overleaf 等组内专用技能，只用 `create-presentation` 也可直接复制 `skills/create-presentation/SKILL.md`。
- **许可证与环境**：仓库未标明开源许可证；本地预览 Slidev 需要 **Node.js 22.22 或更新版本**（技能文件里写的「>= 18」已过时，以 Slidev 官网为准）。

学术图表与论文汇报准备另可看 [[Supervisor-Skills (HKUSTDial)|Supervisor-Skills]]。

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
