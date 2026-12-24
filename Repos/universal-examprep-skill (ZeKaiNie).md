---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "技能与插件"
repo_type: skill
areas:
  - "[[Learning]]"
course: []
topics:
  - "[[Python]]"
  - "[[Retrieval Practice]]"
keywords:
  - "备考"
  - "期末复习"
  - "错题本"
  - "Agent Skills"
  - "Claude Code"
  - "Codex"
  - "公式推导"
aliases:
  - "universal-examprep-skill"
summary: "把课件、作业和真题拆成逐题推导、改条件变式与按步给分练习的离线备考 AI 技能。"
repo: "ZeKaiNie/universal-examprep-skill"
repo_id: "R_kgDOTED0FA"
url: "https://github.com/ZeKaiNie/universal-examprep-skill"
language: "Python"
stars: 715
license: "MIT"
last_push: 2026-12-04
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/YZJZJZJZJ/status/2133301740556456025"
created: 2026-12-25
updated: 2026-12-25
---

# ZeKaiNie/universal-examprep-skill

## 用途与边界

Exam Cram Coach 是给 Claude Code、Codex、Cursor、Antigravity 等助手用的考前刷题技能。它不把课件压成摘要，而是让你按课程原题逐题推进：强制从公式表出发推导、标注 `文件名 p.N` 出处、出单条件变式题、按步骤批改并记错题，还提供「考试语言桥」辅助对齐非母语答题措辞。但讲解语言只支持中文和英文，且题号和答案的识别规则不认「Exercice 1」「Corrigé」这类法语写法，拿法语数学/算法卷子刷题前先用一份样卷实测。

推荐的 Flash 版只有 14 个文件（约 160 KB），免额外密钥并对课程文本做了防提示注入隔离。需要 Python 3.8+，读 PDF 课件和自动裁图还须先运行 `pip install pypdfium2`（换成 `pypdf` 只能读文字，不能裁图）。它依赖你提供清晰的课件、作业解答和历年卷，偏应试刷题，不替代平时的概念深挖。

考前把单门课资料放进一个目录，依次执行 `npx skills add ZeKaiNie/universal-examprep-skill`（加 `DO_NOT_TRACK=1` 可禁统计）和 `pip install pypdfium2`，然后在助手里直接说「用 Exam Cram Coach 技能，我的资料在……，某月某日考试」，由助手执行 `setup` 开练。

## 资料入口

- [GitHub 仓库](https://github.com/ZeKaiNie/universal-examprep-skill)：Flash 精简版、v4.3 `full/` 完整版及中文文档 `README.zh.md`

MIT 许可（示例课程沿用各自原协议）。最新正式发布 v6.0.0-flash（2026-11-28），核对提交 `5a9e16c`。

## 我的笔记
