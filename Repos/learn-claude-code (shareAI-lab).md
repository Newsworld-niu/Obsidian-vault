---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "编程自学与课程"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[Shell]]"
keywords:
  - "Claude Code"
  - "智能体外壳"
  - "Bash"
  - "Python"
  - "从零实现"
  - "Agent Loop"
  - "Harness"
  - "上下文压缩"
  - "子代理"
  - "MCP"
aliases:
  - "learn-claude-code"
summary: "17 课 Python 编程智能体外壳教程，从单循环逐章搭建权限、压缩、子代理与团队协作。"
repo: "shareAI-lab/learn-claude-code"
repo_id: "R_kgDOPD3GSw"
url: "https://github.com/shareAI-lab/learn-claude-code"
language: "Python"
stars: 81907
license: "MIT"
last_push: 2026-11-15
archived: false
starred: 2026-10-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# shareAI-lab/learn-claude-code

## 用途与边界

用 17 个独立 Python 脚本从零搭出一个类 Claude Code 的智能体外壳（Harness，把大模型接进终端、文件和权限边界的运行层），每章配中英日三语讲解与流程图。它只教外壳机制和设计模式，不替代生产客户端，也不讲模型训练。

你有 Python 基础、平时也在派代理干活，适合抽两三个晚上先读完 `s03`–`s08`，`s10`、`s13`、`s16`–`s17` 另安排时间。`s15` 三千多行的总装代码不必硬啃，查拼装方式时再翻。

## 先修知识

会 Python 3.10+（代码用了联合类型标注和 `glob` 的 `root_dir`，CI 按 3.11 测试）和基本 Shell 即可。运行依赖仅 `requirements.txt` 里 3 个包：`anthropic`、`python-dotenv`、`pyyaml`；跑单元测试需另装 `pytest`。

是否需要接口密钥分两种用法：

- 只读讲解、源码和图示，或跑 `s16_workflow_runtime/code.py demo` 与 `tests/` 单元测试：不需要密钥，也不花额度。
- 启动各章交互式代理（`python sXX/code.py`）：必须配好 `ANTHROPIC_API_KEY` 和 `MODEL_ID`；`.env.example` 也列出 DeepSeek、GLM、Kimi、MiniMax 等 Anthropic 兼容端点，但作者注明非官方端点在工具调用和推理块行为上未必一致。

## 章节

根目录 `s01_*` 到 `s17_*` 的 17 课可以分成四段看（README 原图拆作 7 个阶段）：

- `s01`–`s04`（核心循环与边界）：从 153 行「一个 `while` 循环加 `bash` 工具」起步，扩展到多工具派发、三道权限闸门和生命周期钩子。
- `s05`–`s09`（复杂任务与记忆）：加入待办规划、独立消息列表的子代理、按需展开 `SKILL.md` 的技能加载、四步上下文压缩（先落盘大结果、裁剪旧消息，超限才让模型摘要）和跨会话记忆。
- `s10`–`s14`（长任务与协作）：落盘任务依赖图、后台线程、定时触发、基于 `s10` 任务图的多代理团队（文件收件箱、原子认领和任务绑定 worktree）以及 `s14` 的进程内模拟 MCP（模型上下文协议）工具接入。
- `s15`–`s17`（组装与收口）：`s15` 把前 14 章拼进同一运行时，`s16` 用可续跑日志封装固定编排，`s17` 用精简工具池单独演示目标评估器控停。

## 学习路线

有 Python 基础可分三步读：先花 15 分钟快扫 `s01`–`s02` 确认工具循环；接着精读 `s03`、`s04`、`s06`–`s08` 吃透权限、钩子、子代理、技能加载和压缩；最后先读 `s10`（任务图）再接 `s13`（多代理团队），收尾看 `s16`–`s17`。`s05`、`s09`、`s11`、`s12` 按需略读即可。

上手有三处容易踩坑：

- 直接进根目录 `s01_*` 到 `s17_*` 读 `README.zh.md` 和 `code.py`，别看 `docs/` 和 `agents/`。后两者是旧版 12 课，缺了权限、钩子、记忆等 8 课，章节号还错位（旧 `s03` 是待办，新 `s03` 是权限）。
- 跑交互脚本前先 `cp .env.example .env` 填好 `ANTHROPIC_API_KEY` 与 `MODEL_ID`，别照抄 `s01` 文件头注释只传密钥。`s01`–`s15` 导入时会直接读 `os.environ["MODEL_ID"]`，缺这项会立刻报 `KeyError`。
- `s01`、`s02` 会直接执行模型发出的 Shell 命令，黑名单只拦 5 个固定字符串，`rm -rf ~` 这类拦不住。最好在容器或虚拟机里跑；只切到空目录，保护不了目录以外的文件。

本仓库映射的 Claude Code 机制均以 2026-11-15 提交 `448c75b` 为准，与最新版客户端的细节差异未核实。

## 相关课程

Python 函数与面向对象基础衔接 [[UCB CS61A]]，Shell 命令与 `git worktree` 衔接 [[MIT Missing Semester]]。

## 第一次用

不配接口密钥、也不用装第三方包就能在 macOS 或 Linux 上跑通 `s16` 演示，克隆后在仓库根目录终端依次运行：

```sh
python3 s16_workflow_runtime/code.py demo
python3 s16_workflow_runtime/code.py resume
```

它只靠 Python 标准库和内置模拟执行器，就能看到第二次运行如何复用 `.runtime/` 里的日志缓存。

## 相关项目

- [[claude-code-best-practice (shanraisshan)|claude-code-best-practice]]：搭配，那边查 Claude Code 的用法与配置项，本仓看这些机制的 Python 实现。
- [[skills (mattpocock)|skills]] 与 [[agent-skills (addyosmani)|agent-skills]]：读完 `s07` 技能目录与按需加载后再看这两套真实技能包，更容易判断触发开销。
- [[ai-agents-for-beginners (microsoft)|ai-agents-for-beginners]]：前置，那 18 课先搭智能体通用概念，本仓再用 17 个 Python 脚本拆解外壳。
- [[openclaw (openclaw)|openclaw]]：进阶，README 以它为例说明常驻心跳和多渠道网关如何扩展同一套智能体循环。

## 资料入口

- [GitHub 仓库](https://github.com/shareAI-lab/learn-claude-code)：17 课源码、三语讲义、流程图、测试与本地网页端
- [在线交互站](https://learn.shareai.run)：GitHub 主页栏填的在线站（现状与是否同步 17 课未核实）

MIT 许可；GitHub 上没有正式发布，核对提交 `448c75b`（2026-11-15）。

## 我的笔记
