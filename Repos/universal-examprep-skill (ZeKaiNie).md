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

Exam Cram Coach 是给 Claude Code、Codex、Cursor、Antigravity 等助手用的考前刷题技能。它不把课件压成摘要，而是让你按课程原题逐题推进：强制从公式表出发推导、标注 `文件名 p.N` 出处、出单条件变式题、按步骤批改并记错题，还专门带「考试语言桥」帮非母语考生对齐题目措辞，很贴合用法语考数学和算法期中期末的场景。

推荐的 Flash 版只有 14 个文件（约 160 KB），仅靠 Python 3.8+ 标准库即可离线建索引和裁图，免额外密钥，并对课程文本做了防提示注入隔离。但它依赖你提供清晰的 PDF 课件、作业解答和历年卷，没有资料就无法核对出处；另外它偏应试刷题，不替代平时的概念深挖。

考前把单门课资料放进一个目录，先运行 `npx skills add ZeKaiNie/universal-examprep-skill`（若不希望 `skills` 脚手架上报统计，加 `DO_NOT_TRACK=1`），再在助手里启动 `setup` 即可按题开练。

## 资料入口

- [GitHub 仓库](https://github.com/ZeKaiNie/universal-examprep-skill)：Flash 精简版、v4.3 `full/` 完整版及中文文档 `README.zh.md`

MIT 许可（示例课程沿用各自原协议）。最新正式发布 v6.0.0-flash（2026-11-28），核对提交 `5a9e16c`。

## 我的笔记
