---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "模型运行与评估"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Prompt Engineering]]"
  - "[[Python]]"
keywords:
  - "提示工程"
  - "思维链"
  - "少样本"
  - "Jupyter Notebook"
  - "LangChain"
  - "OpenAI"
  - "Jinja2"
  - "自一致性"
aliases:
  - "Prompt_Engineering"
summary: "包含 22 份 Notebook 的英文提示工程实操教程，覆盖思维链到评测防护。"
repo: "NirDiamant/Prompt_Engineering"
repo_id: "R_kgDOM-Oa1w"
url: "https://github.com/NirDiamant/Prompt_Engineering"
language: "Jupyter Notebook"
stars: 7962
license: "NOASSERTION"
last_push: 2026-10-31
archived: false
starred: 2026-03-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# NirDiamant/Prompt_Engineering

## 用途与边界

这是一套用 22 份可执行 Jupyter Notebook 演示提示工程技法的英文教程，从模板变量、少样本和思维链一路讲到注入防护与效果评估。日常用 Codex 或 Claude Code 对话其实不必从头刷基础章节，只有在写 Python 脚本调模型接口、需要参考 Jinja2 模板、多路径投票（自一致性）或自动评测代码时，挑对应那一两篇看才划算。示例都调用 OpenAI 接口（多数搭配 LangChain），亲手跑要自备密钥，而且 `requirements.txt` 为评测章节引入了 `sentence-transformers` 和 PyTorch，整套安装偏重，另外 README 引言提到了思维树（Tree-of-Thought），但实际目录里并没有单独这一篇。入门不必急着装环境，先在 GitHub 上直接读对应 Notebook 的代码与输出，真要复现再按单篇装依赖。

## 资料入口

- [GitHub 仓库](https://github.com/NirDiamant/Prompt_Engineering)：22 篇提示工程 Notebook、`llms.txt` 目录与依赖清单
- [DiamantAI 官网](https://diamant-ai.com)：作者主页与系列书籍、课程入口

GitHub 许可证标识为 `NOASSERTION`；`LICENSE` 为作者自定义的非商业许可，使用和分发须署名且禁止任何商业用途。GitHub 上没有正式发布。

## 我的笔记
