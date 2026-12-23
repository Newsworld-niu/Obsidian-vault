---
categories:
  - "[[Repos]]"
repo_groups:
  - "语言学习与翻译"
repo_type: app
areas:
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "法语"
  - "背单词"
  - "DELF B2"
  - "FSRS"
  - "间隔复习"
  - "听写"
  - "PWA"
  - "Français"
  - "法语词光"
  - "LexDB"
  - "Lexique"
  - "TCF"
  - "TEF"
  - "端到端加密"
aliases:
  - "mots-b2"
summary: "自建 A1–B2 法语学习与备考网页应用，含词频词库、离线词典、FSRS 复习与模考模块。"
repo: "Newsworld-niu/mots-b2"
repo_id: "R_kgDOVqkAxQ"
url: "https://github.com/Newsworld-niu/mots-b2"
language: "TypeScript"
stars: 4
license: "NOASSERTION"
last_push: 2026-12-22
archived: false
starred: 2026-11-16
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Newsworld-niu/mots-b2

## 用途与边界

基于 `word-atlas` 改造的个人法语学习与备考网页应用，支持安装为 PWA，用于按词频背词、查离线词典、练语法变位及 DELF B2、TCF、TEF 分科备考。它不含官方真题，词库与 AI 补充内容未经逐条人工审校。

日常学习直接打开线上地址即可。回顾项目结构先看 `src/ui/nav.ts`、`src/App.tsx` 与 `CONTENT_LICENSE.md`，`docs/` 里的历史路线图和旧统计可跳过。

## 功能与平台

支持桌面与手机浏览器，分六大板块：词库收 7376 个 A1–B2 词条（8207 句例句、92 组易混词）与 41,077 词元 `LexDB` 离线词典，可粘贴课文或上传文档、照片自动抽出生词加入卡组；应试涵盖 DELF B2 与 TCF/TEF 模考、分科刷题、RFI 电台与错题中心；语法含 66 个语法点、9158 道题和 1079 个动词变位；其余为今日（含 5 部双语公版书与本地读物导入的漫游馆）、交际和我的。

背词按 FSRS 调度（默认目标记忆率 90%），不配 AI 也能背词、查词和做预设套题；填入自带 Key 后开放 AI 出题、批改、识图抽词与 Azure 朗读。代码分五块：前端在 `src/`，词库语法源在 `data/`，分片与音频在 `public/`，脚本在 `scripts/`，查词转发与同步接口在 `worker/` 和 `server/`。

## 安装

打开线上地址 `https://mots-b2.motb2.workers.dev` 即可使用或安装为 PWA。本地运行需 Node.js 22+：

```bash
git clone https://github.com/Newsworld-niu/mots-b2.git
cd mots-b2
npm install
npm run dev
```

开发服务默认监听 `http://127.0.0.1:5190`，本地转发法语助手查词与 AI 请求，不含 `/api` 云同步接口。

## 替代品

`word-atlas` 是英语雅思原型，本仓库沿用其界面、插画与音效并换成法语体系。[[obsidian-fr-learning-beta (JonHu1024)|obsidian-fr-learning-beta]] 在 Obsidian 笔记内记法语卡，本应用是带词库、音频与考场的独立站点。收藏里的 `goldendict-ng` 与 [[Easydict (tisfeng)|Easydict]] 偏向查词和划词翻译，不负责记忆曲线与刷题。

## 局限

- 数据默认留在当前浏览器，换设备可导出 JSON 备份；线上版另有可选云同步，用一次性邀请码创建个人同步码并扫码或输入配对，同步码丢失找不回云端数据。文档与代码说明云同步使用客户端端到端加密，未经独立审计。
- 多处文档与代码对不上：`README.md` 称 AI 与 Azure Key 永不进备份或云同步，实际仅手动 JSON 备份不含 Key（`src/store/backup-export.ts`），云同步默认同步非敏感 AI 配置，且 `src/sync/ai-sync.ts` 与 `src/ui/AiSyncControls.tsx` 提供可选开关，开启后会将 7 个槽位的 Key 纳入加密云存档；`README.md` 的语法数量（写 63 点 4674 题，实为 `public/atlas/grammar.json` 66 点 9158 题）、未勾待办（`public/lexdb/` 与 `src/ai/config.ts` 自定义模型已落地）以及 `CONTENT_LICENSE.md` 仍写着的 `public/dict/` 和「录音不在仓库里」（当前 `public/atlas/audio/` 含 30,920 个文件）均落后于代码。
- 文档写到但代码未配齐：`README.md` 与 `src/pages/Practice.tsx` 提到看图填词，但内置 7376 词无随库配图（`public/atlas/index.json` 的 `illustrated` 为 `0`），未手动加图时退回文字填空（`src/pages/Learn.tsx`）；`data/lexicon.json` 全部 8390 条均为 `review: "unreviewed"`，教材正文未入库（`data/SCOPE-AND-GAPS.md`）。

## 第一次用

进「词库 → 卡组」新建「法语概率课」，搜索内置词条 `loi`（`n.f.`）加入并补例句 *Quelle est la loi de X ?*（中文「X 服从什么分布？」），再到练习页做一轮带冠词拼写或 `un/une` 判断。

## 和现有笔记怎么连

[[REF-01-中法数学核心术语与符号对照词典]] §1.3 将 *loi* 译作「分布（律）」，并列出 *loi conjointe* 与 *lois marginales*；对照 [[PD-06-离散随机变量与联合边际分布及独立性]] §2.1 与 §2.2，内置词库已收 `loi`、`conjoint`、`marginal`（原释义偏日常），放进同一卡组补注数学义项后可集中练听音与冠词。

## 相关项目

- [[obsidian-fr-learning-beta (JonHu1024)|obsidian-fr-learning-beta]]：搭配使用，把课程笔记里的零散法语表达留在 Obsidian 内练填空。
- [[Easydict (tisfeng)|Easydict]]：搭配使用，在 macOS 其他软件中随时划词查法语。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/mots-b2)：前后端源码、词库语法源文件与脚本
- [在线使用（法语词光）](https://mots-b2.motb2.workers.dev)：直接访问或安装为 PWA
- [内容授权 CONTENT_LICENSE.md](https://github.com/Newsworld-niu/mots-b2/blob/main/CONTENT_LICENSE.md)：代码、教材与第三方词典的分层许可
- [词库来源 data/SOURCES.md](https://github.com/Newsworld-niu/mots-b2/blob/main/data/SOURCES.md)与[缺口 SCOPE-AND-GAPS.md](https://github.com/Newsworld-niu/mots-b2/blob/main/data/SCOPE-AND-GAPS.md)：四本教材来源、词频与缺口

API 返回许可标识 `NOASSERTION`，因根目录 `LICENSE` 在 MIT 后附加范围条款将内容另指 `CONTENT_LICENSE.md`：代码与界面为 MIT，沿用素材与原创补充为 CC BY 4.0；Lexique 3.83、Wiktionnaire、Tatoeba、CFDICT 等开放词典数据按 CC BY-SA 4.0 及上游条款使用；四本教材词条与原例句、六期 RFI 广播及 CNRTL/frdic 关系词表不在开放授权内，仅限个人学习。GitHub 上没有正式发布，核对提交 `ce3dcf2`。

## 我的笔记
