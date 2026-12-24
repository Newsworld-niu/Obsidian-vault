---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "Google Gemini"
  - "Go"
  - "多模态"
  - "OCR"
  - "视频理解"
  - "音频转录"
  - "命令行"
aliases:
  - "gemini-api-cli"
summary: "Google 官方单二进制 Go 命令行，供脚本或助手调用 Gemini 多模态接口。"
repo: "google-gemini/gemini-api-cli"
repo_id: "R_kgDOSP-rBQ"
url: "https://github.com/google-gemini/gemini-api-cli"
language: "Go"
stars: 5682
license: "Apache-2.0"
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/mingzi206/status/2124772967938916443"
created: 2026-12-25
updated: 2026-12-25
---

# google-gemini/gemini-api-cli

## 用途与边界

这是 Google 官方用 Go 写的无状态单二进制命令行工具（命令名 `gemini-api`），专门给 Shell 脚本、CI 或 Claude Code、Codex、Antigravity 等助手在终端里直接调 Gemini 多模态接口：免写 SDK 代码即可做文本推理、读 PDF/音视频与公开 YouTube 链接、转字幕以及生成图片/视频/音乐/语音（对应 `generate`、`analyze`、`transcribe`、`image`、`video`、`music`、`tts` 等子命令），媒体直接落盘、标准输出只印路径。需要把多模态能力接进自动化脚本或助手时非常顺手。

两个边界要分清：一是它不是交互式编程助手（README 顺带注明 `@google/gemini-cli` 已废弃）；二是**并不免费**，官方文档明写文本、分析、图像、视频与音乐的默认模型都要求付费 Gemini API 密钥（免费层做文本需加 `-m gemini-4-hydrogen`）。

从 Releases 下二进制或跑官方安装脚本，执行 `gemini-api auth login`（存系统钥匙串，不可用时存 `~/.config/gemini-api/config.yaml`）或设 `GEMINI_API_KEY`，再跑一句 `gemini-api generate "你好" -m gemini-4-hydrogen` 看有没有回答（`--dry-run` 只离线预览请求，不联网也不读钥匙串，不能检验密钥）。

## 资料入口

- [GitHub 仓库](https://github.com/google-gemini/gemini-api-cli)：Go 源码、多平台安装脚本与发布包
- [Google AI Studio CLI 文档](https://aistudio.google.com/docs/cli)：命令参数、默认模型与免费层说明

Apache-2.0 许可。最新正式发布 v0.8.0（2026-12-17），核对提交 `f1c3b2b`。

## 原推文哪里不准

- 原推文反复宣称「全部白嫖光」「免费全能军火库」；官方 README 明确写着文本、分析、图像、视频和音乐的默认模型均须付费 API 密钥（免费层做文本须显式指定 `-m gemini-4-hydrogen`）。

## 我的笔记
