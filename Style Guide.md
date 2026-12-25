---
categories:
  - "[[References]]"
updated: 2026-12-23
---

# Vault Style Guide

本库参照 Steph Ango（kepano）的 *bottom-up / file over app* 理念重构，将原 `Algorithm`、`CS-Obsidian`、`Math`、`Scholar` 合并为统一单库，以 **Properties + Links + 原生 Obsidian Bases** 取代深层文件夹和碎片化 Tags。

## Personal Rules

1. **单库互联**：算法、数学、论文与物理放在同一知识图谱内，随时跨学科建双链（例如论文 `[[A New Interpretation of Information Rate (Kelly 1956)]]` 直接链接到概率论与优化笔记）。
2. **扁平目录，零嵌套子文件夹**：只按内容角色分目录，绝不按科目/章节建多层文件夹。唯一例外是 `Reviews/`，按课程页名分一层。
3. **用属性链接分类，少用 Tags**：统一使用 `categories`、`areas`、`course`、`topics` 等列表型双链属性；分类名与属性名统一英文复数/简写规范，笔记正文与标题按需用中文或中英混排。
4. **日期统一 `YYYY-MM-DD`**（`created`、`updated`、`published`）。
5. **新建笔记先套模板**（`Cmd+T`），让每条笔记自动进入对应的 Base 视图。
6. **高频双链 + 定期漫游**：遇到核心概念直接打 `[[未创建链接]]` 当作面包屑；用 `Random note` 随机重温，并用 `Related.base` 发现隐藏关联。

## Folder Map

| Folder | Role | What goes here |
| :--- | :--- | :--- |
| `/`（根目录） | **我的思考与输出** | 原子概念（Concepts）、错题/刷题/Quiz 复盘（Problems）、思考碎片（Unique note） |
| `Areas/` | **学科工作台** | `[[Algorithm]]`、`[[CS]]`、`[[Math]]`、`[[Scholar]]`、`[[Physics]]`、`[[Learning]]`（学习方法） |
| `Categories/` | **分类数据库入口** | `[[Courses]]`、`[[Lectures]]`、`[[Papers]]`、`[[Problems]]`、`[[Concepts]]`、`[[Books]]`、`[[References]]`、`[[Clippings]]`、`[[Reviews]]`、`[[Areas]]`、`[[Repos]]` |
| `Lectures/` | **成套课程讲义** | 扁平存放各门课的长讲义，靠 `course` + `order` 在 Base 中排序 |
| `References/` | **外部客观实体** | 课程主页、书籍、论文精读卡、学者、公式速查表与词典 |
| `Clippings/` | **外部文章与资料** | 网页剪藏、他人文章、可复用提示词 |
| `Reviews/` | **对话式复习记录** | `Reviews/<课程页名>/<主题>.md`，记录复习范围和未解决误解，由 `Review.base` 汇总 |
| `Repos/` | **GitHub 收藏项目** | 每个项目一篇，文件名为 `仓库名 (作者)`，扁平存放，由 `Repos.base` 汇总 |
| `Ideas/` | **项目想法** | 每个想法一篇，扁平存放，用 QuickAdd「记想法」新建，由 `Ideas.base` 汇总 |
| `Projects/` | **项目页** | 每个项目一页，自动列出该项目的想法，记想法时直接填新项目名就会自动建好，也可用 QuickAdd「新建项目」单独建 |
| `Daily/` | **每日自动索引** | `YYYY-MM-DD.md`（不写正文，由 `Daily.base` 自动聚合当日动态） |
| `Attachments/` | **全部附件** | PDF、SVG 矢量图、截图、Canvas |
| `Templates/` | **模板与 Bases** | 笔记模板及 `Templates/Bases/*.base` |

## Standard Properties

- `categories`：笔记类型（`"[[Papers]]"`, `"[[Lectures]]"`, `"[[Problems]]"`, `"[[Concepts]]"`, `"[[Courses]]"`, `"[[Books]]"`, `"[[References]]"`, `"[[Clippings]]"`, `"[[Reviews]]"`, `"[[Repos]]"`, `"[[Ideas]]"`）
- `areas`：所属学科（`"[[Algorithm]]"`, `"[[CS]]"`, `"[[Math]]"`, `"[[Scholar]]"`, `"[[Physics]]"`, `"[[Learning]]"`）
- `course`：关联课程实体（如 `"[[MIT 6.006]]"`, `"[[Harvard Stat 110]]"`）
- `topics`：关联核心概念双链（如 `"[[Dynamic Programming]]"`, `"[[Information Theory]]"`）
- `status`：进度状态（`to-read` / `reading` / `learning` / `review` / `mastered` / `done`）
- `order`：课程序号（数字，用于 `Lectures.base` 排序）
- `chapter`：讲义对应的章节（文本）
- `source`：题目或错题的来源（文本，如 `"LeetCode 213 House Robber II"`）
- `created` / `updated`：日期（`YYYY-MM-DD`）
- 论文/书籍扩展：`author`、`year`、`venue`、`pdf`、`url`、`rating`（1–7）

## Repo Properties

GitHub 收藏笔记（`Repos/`）除通用属性外，还用下面这些。完整词表和填写说明见 `[[Repos]]`。

- `repo_groups`：用途分类，列表，1–3 个，第一项是主分类；只用 `[[Repos]]` 里的 22 个名称，定不下来填 `待分类`
- `repo_type`：项目类型，只填一种：`app` / `library` / `skill` / `course` / `collection` / `research` / `service`
- `keywords`：检索用的普通文本，列表，不加双链；首次出现的技术名词放这里，不放 `topics`
- `summary`：一句话用途
- `trial`：试用记录（`unrecorded` / `planned` / `tried` / `using` / `passed`）
- 来自 GitHub 的属性：`repo`、`repo_id`、`url`、`language`、`stars`、`license`、`last_push`、`archived`、`starred`、`is_starred`

## Idea Properties

想法笔记（`Ideas/`）除通用属性外，还用下面这些。

- `project`：所属项目页，列表型双链（如 `"[[bots]]"`），项目页靠它列出想法
- 文件名取想法的第一行，由 `Templates/Scripts/idea-title.js` 去掉不能用的字符；新项目页也由它创建
- `status`：`idea`（待细想，默认）/ `ready`（可以做）/ `done`（做完）/ `dropped`（不做了）；后两种不再出现在默认列表

## Review Properties

复习面板 `Review.base` 靠下面这些属性工作。跟 Notes 对话复习后，由 Notes 列出建议值，你同意后代填；自己闭卷重做的，仍要手动更新。

### 错题（Problems）

- `status`：保持 `review`，否则不会出现在「待复习错题」视图
- `error_types`：错误类型，列表，只用这 9 个词：`建模不会`、`概念理解偏差`、`想不到 story`、`做复杂了`、`判断证明出错`、`代码骨架写不出`、`状态管理出错`、`语言语义不清`、`边界与细节`
- `mastery`：掌握度，1–5 的数字，越高越熟；做错调低，做对且轻松可以调高
- `last_reviewed`：上次闭卷重做的日期（`YYYY-MM-DD`）；只读没做不算

「待复习错题」的判断规则：

| `mastery` | 距 `last_reviewed` 多久后再次出现 |
| :-: | :--- |
| 1–2 | 3 天 |
| 3 | 7 天 |
| 4 | 14 天 |
| 5 | 不再出现 |
| 未填 | 14 天 |

`last_reviewed` 留空算从未复习，会一直列在里面（`mastery` 为 5 的除外）。

### 讲义（Lectures）

- `last_reviewed`：上次闭卷复习的日期；讲义不填 `mastery`

### 复习记录（Reviews）

- `course`、`topic`、`scope`：课程、主题、复习范围
- `last_session`：最近一次复习的日期
- `open_misconceptions`：未解决的误解，列表；解决后删掉对应条目
- `open_misconception_links`：误解对应的讲义小节双链，列表；讲义末尾的「本篇未解决误解」靠它显示
