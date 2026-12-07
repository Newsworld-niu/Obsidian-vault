---
categories:
  - "[[References]]"
updated: 2026-12-07
---

# Vault Style Guide

本库参照 Steph Ango（kepano）的 *bottom-up / file over app* 理念重构，将原 `Algorithm`、`CS-Obsidian`、`Math`、`Scholar` 合并为统一单库，以 **Properties + Links + 原生 Obsidian Bases** 取代深层文件夹和碎片化 Tags。

## Personal Rules

1. **单库互联**：算法、数学、论文与物理放在同一知识图谱内，随时跨学科建双链（例如论文 `[[A New Interpretation of Information Rate (Kelly 1956)]]` 直接链接到概率论与优化笔记）。
2. **扁平目录，零嵌套子文件夹**：只按内容角色分目录，绝不按科目/章节建多层文件夹。
3. **用属性链接分类，少用 Tags**：统一使用 `categories`、`areas`、`course`、`topics` 等列表型双链属性；分类名与属性名统一英文复数/简写规范，笔记正文与标题按需用中文或中英混排。
4. **日期统一 `YYYY-MM-DD`**（`created`、`updated`、`published`）。
5. **新建笔记先套模板**（`Cmd+T`），让每条笔记自动进入对应的 Base 视图。
6. **高频双链 + 定期漫游**：遇到核心概念直接打 `[[未创建链接]]` 当作面包屑；用 `Random note` 随机重温，并用 `Related.base` 发现隐藏关联。

## Folder Map

| Folder | Role | What goes here |
| :--- | :--- | :--- |
| `/`（根目录） | **我的思考与输出** | 原子概念（Concepts）、错题/刷题/Quiz 复盘（Problems）、思考碎片（Unique note） |
| `Areas/` | **学科工作台** | `[[Algorithm]]`、`[[CS]]`、`[[Math]]`、`[[Scholar]]`、`[[Physics]]`、`[[Learning]]`（学习方法） |
| `Categories/` | **分类数据库入口** | `[[Courses]]`、`[[Lectures]]`、`[[Papers]]`、`[[Problems]]`、`[[Concepts]]`、`[[Books]]`、`[[References]]`、`[[Clippings]]` |
| `Lectures/` | **成套课程讲义** | 扁平存放各门课的长讲义，靠 `course` + `order` 在 Base 中排序 |
| `References/` | **外部客观实体** | 课程主页、书籍、论文精读卡、学者、公式速查表与词典 |
| `Clippings/` | **外部文章与资料** | 网页剪藏、他人文章、可复用提示词 |
| `Daily/` | **每日自动索引** | `YYYY-MM-DD.md`（不写正文，由 `Daily.base` 自动聚合当日动态） |
| `Attachments/` | **全部附件** | PDF、SVG 矢量图、截图、Canvas |
| `Templates/` | **模板与 Bases** | 笔记模板及 `Templates/Bases/*.base` |

## Standard Properties

- `categories`：笔记类型（`"[[Papers]]"`, `"[[Lectures]]"`, `"[[Problems]]"`, `"[[Concepts]]"`, `"[[Courses]]"`, `"[[Books]]"`, `"[[References]]"`, `"[[Clippings]]"`）
- `areas`：所属学科（`"[[Algorithm]]"`, `"[[CS]]"`, `"[[Math]]"`, `"[[Scholar]]"`, `"[[Physics]]"`, `"[[Learning]]"`）
- `course`：关联课程实体（如 `"[[MIT 6.006]]"`, `"[[Harvard Stat 110]]"`）
- `topics`：关联核心概念双链（如 `"[[Dynamic Programming]]"`, `"[[Information Theory]]"`）
- `status`：进度状态（`to-read` / `reading` / `learning` / `review` / `mastered` / `done`）
- `order`：课程序号（数字，用于 `Lectures.base` 排序）
- `created` / `updated`：日期（`YYYY-MM-DD`）
- 论文/书籍扩展：`author`、`year`、`venue`、`pdf`、`url`、`rating`（1–7）
