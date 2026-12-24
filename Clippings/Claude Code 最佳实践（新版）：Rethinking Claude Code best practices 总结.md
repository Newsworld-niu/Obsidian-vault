---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Lydia Hallie
topics:
  - "[[CLI]]"
  - "[[Prompt Engineering]]"
  - "[[Git]]"
url: "https://claude.dev/blog/rethinking-claude-code-best-practices/"
tweets:
  - "https://x.com/ClaudeDevs/status/2133677663692947473"
published: 2026-12-16
status: done
created: 2026-12-25
updated: 2026-12-25
---

# Claude Code 最佳实践（新版）：《Rethinking Claude Code best practices》总结

> [!tldr] 📌 核心结论
> **Claude Code 的最佳实践已经从「把提示词写细」转向「把仓库和运行环境配好」。** 新模型可以连续自主干活几小时，人不再逐条点允许或盯过程；原来靠人把关的四件事——**引导方向、审批命令、守住底线、检查质量**——需要分别交给模型自身、自动模式、确定性拦截规则/沙盒/云端，以及测试钩子、CI 与独立审查。

> [!info] 本篇定位
> - 原文：Lydia Hallie，[Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/)（claude.dev 官方博客，2026-12-16）。
> - 用途：把长任务放心交给 Claude Code 前的仓库配置清单；模型级提示词与档位选型配合 [[Opus 5.6 怎么用：Getting the most out of Opus 5.6 总结|Opus 5.6 使用指南]] 一起看。

## 一、四层分工总览

| 以前靠人做的事 | 现在交给谁 | 关键机制 |
| :--- | :--- | :--- |
| 引导方向 | 模型自身 + 精简 `CLAUDE.md` | 只留代码里看不出的约束与测试命令 |
| 审批常规命令 | Auto mode（默认权限模式） | 独立分类器模型评估风险，连拦 3 次或累计 20 次再问人 |
| 守住不可逆底线 | Deny 规则 + 本地沙盒 / 云端会话 | 拦截读密钥、丢未提交改动、发布部署与越权联网 |
| 检查交付质量 | 先写验收测试 + Stop Hook + CI + 独立审查 | 写代码、查问题、能否合并三件事拆开 |

## 二、现在就能落地的配置（从轻量到完整）

### 1. 给 `CLAUDE.md` 瘦身，硬规则别只靠嘴说

新模型理解力强，旧版 `CLAUDE.md` 里大段全大写 `IMPORTANT`、`MUST` 反而会让它过度套用规则跑偏。先跑 `/doctor prompt-audit` 查过时指令，再跑 `/context` 看占用，按下面原则删改：

- **该删的**：目录结构说明（模型自己会读代码，写了还会过时）、「认真思考」（改用 effort 档位）、全大写强硬语气（改成普通陈述句并写明**原因**）、逐步操作教程（真正固定流程放 skill）、几个月前针对旧模型的补丁、代码格式类规则（交给 linter 或 hook）。
- **该留的**：代码里看不出的外部依赖或历史约束，以及精确的测试命令。
- **不能破的硬规则**：`CLAUDE.md` 里的 never/always 仍靠模型自觉，真正不能违背的必须变成 deny 规则、hook 或 CI 检查。

### 2. 清理旧 allow 规则，配好 Auto mode

- 以前点「Yes, and don't ask again」会留下很多本地 allow 规则，它们会**直接绕过 Auto mode 分类器**（例如 `Bash(git push *)` 会放行 `git push --force`）。用 `/permissions` 或查看 `.claude/settings.local.json` 清掉不需要的旧规则。
- 在个人 `~/.claude/settings.json` 里用 `/auto-mode-setup` 生成信任范围（`environment`、`allow`、`soft_deny`、`hard_deny`），并用 `claude auto-mode critique` 检查歧义；务必保留 `"$defaults"`，否则会覆盖官方默认规则。
- Auto mode 能明显降风险（官方 2026 年 8 月 1,053 人实验里，人为植入明显危险命令时人工仅拦下约 14%，Auto mode 拦下 89%），但仍是概率判断，不能替代确定性规则。

### 3. 给「做错就撤不回」的事加 Deny 规则

判断标准只有一条：**做错一次能不能撤回？** 写错代码能回滚，不用写死；读了密钥进对话日志、清掉未提交改动、合并 PR 或发包撤不回，写进仓库根目录 `.claude/settings.json`（注意必须从仓库根目录启动才生效）：

```json
{
  "permissions": {
    "deny": [
      "Read(/.env)",
      "Read(/.env.local)",
      "Bash(git * --hard*)",
      "Bash(git checkout -- *)",
      "Bash(git stash drop *)",
      "Bash(git clean *)",
      "Bash(git restore *)",
      "Bash(gh pr merge *)",
      "Bash(gh api *merge*)"
    ]
  }
}
```

- 用 `git ls-files --others --ignored --exclude-standard --directory` 查所有被 git 忽略的本地文件，把含密钥的都加进 `Read(...)`；家目录密钥（`Read(~/.ssh/**)`、`Read(~/.aws/**)`）放进个人 `~/.claude/settings.json`。
- **边界提醒**：`Bash(...)` 规则只按命令字符串匹配（`git checkout -- *` 拦不住 `git checkout .`）；`Read(...)` 也拦不住依赖包脚本在运行期自己读文件，需要靠沙盒或云端兜底。

### 4. 开本地沙盒限制命令副作用

在 Linux/WSL2 上先装 `bubblewrap` 和 `socat`，用 `/sandbox` 或在 `~/.claude/settings.json` 开启严格模式：

```json
{
  "sandbox": {
    "enabled": true,
    "autoAllowBashIfSandboxed": false,
    "allowUnsandboxedCommands": false,
    "failIfUnavailable": true,
    "credentials": {
      "envVars": [{ "name": "YOUR_TOKEN_NAME", "mode": "deny" }]
    }
  }
}
```

- 沙盒由操作系统限制子进程读写范围和出站域名（仓库里的 `Read(/.env)` 规则此时也能拦住 `npm test` 里的依赖去读 `.env`），默认还拦写项目外目录和读 SSH 密钥。
- **重要边界**：原文明确警告**沙盒只是防失误，不是安全边界，挡不住恶意代码**——默认状态下沙盒内命令仍能读取本机大部分文件，Auto mode 下还能连分类器放行的域名；且沙盒只管 shell 命令，不管模型自带文件工具、MCP 和 hooks。跑陌生或不可信仓库时，放云端会话或独立虚拟机更安全；克隆前先检查对方的 `.claude/settings.json`，也别把测试运行器放进 `excludedCommands`。

### 5. 先锁验收测试，再配检查与审查

- **先写验收测试并锁定**：动工前先让模型写出少量端到端、属性测试（property）或差分测试（differential，迁移类任务尤其好用），人先审过并提交，再临时把 `Edit(/tests/acceptance/**)` 加进 deny 列表，防止模型改测试凑通过。
- **补一个 `verify` 技能**：在 `.claude/skills/verify/SKILL.md` 写清怎么真实启动并跑通项目，平时改完直接敲 `/verify`。
- **检查脚本与 Stop Hook（分清本地和云端）**：写一个 2 分钟内跑完的快速脚本 `scripts/check.sh`（慢检查留给 CI）。**注意**：官方示例在 `.claude/settings.json` 里登记 `Stop` hook，由它调用 `.claude/hooks/on-stop.sh`；脚本开头有一行 `[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0`（因为 hooks 运行在沙盒外），所以**这个 Stop Hook 只对云端会话有效，本地会话里每次都会直接放行**。
  - **在本地干活**：改完直接手动跑 `scripts/check.sh`、`/verify` 和 `/code-review`。
  - **在云端会话**：由 Stop Hook 自动兜底——退出码 `0` 放行、`2` 打回重修（报错须写到 `stderr`），退出码 `1` 会被当成 hook 自身故障直接放过（常见测试命令失败通常退出 1，要在脚本里转成 `exit 2` 才会打回重修）；同时设最多重试 3 次上限。
- **一个人写项目也该做**：
  - 给仓库配 GitHub Actions CI 跑全套检查，日常本地用 `/code-review` 或 `/ship` 开 PR 并自动修回流问题；
  - 仓库里放一份短 `REVIEW.md`，写明什么算严重故障、指控须附文件行号、跳过 CI 已查项，且**风格建议（Nit）最多报 5 条**（作者团队曾因不限 Nit 导致 PR 夜间自动来回修了 50 多轮）；
  - 单人仓库若开分支保护（私有仓库需要 GitHub 付费套餐），**只要求 PR 和 CI 通过，不要开「必须代码所有者批准」**（GitHub 不允许自己批准自己的 PR，开了会卡死合并）。
- **多人仓库才需要**：
  - 用 `CODEOWNERS` 保护 `.github/`、`.claude/`、`scripts/check.sh` 和验收测试目录，并让分支保护对管理员同样生效（注：私有仓库使用分支保护与 `CODEOWNERS` 需要 GitHub 付费套餐）。

## 三、现阶段用不上的部分

- **云端长会话（`claude --cloud`）与多会话编排（Projects）**：适合跨小时无人值守、合上电脑继续跑的大型多人仓库（需付费套餐；接了 GitHub App 就直接连远端仓库，没接时 `claude --cloud` 会改为上传本地仓库，包括已跟踪文件的未提交改动）。个人课程和小型脚本项目在本地配合沙盒与 `/code-review` 就够用。若以后用到 Projects，切记**云端 thread 不加载仓库的 `.claude/settings.json` 里的 deny 规则和 hooks**，底线必须靠云端网络白名单、网络密钥代理和 GitHub 分支保护/CI 兜底。
- **Claude Ship / PR Steward / Claude Approvals / Claude Tag**：面向 Team/Enterprise 团队的全自动 PR 流水线与 Slack 触发工具，个人仓库暂不需要。
