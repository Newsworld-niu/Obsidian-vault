---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
  - "自托管与数据归档"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "简历制作"
  - "求职信"
  - "PDF"
  - "隐私"
  - "可自托管"
  - "ATS"
  - "投递跟踪"
  - "Docker"
aliases:
  - "reactive-resume"
summary: "免费开源的简历与求职信编辑器，有网页版和手机端，带 ATS 检查和投递跟踪，可自托管。"
repo: "reactive-resume/reactive-resume"
repo_id: "MDEwOlJlcG9zaXRvcnkyNDk5OTU3NTA="
url: "https://github.com/reactive-resume/reactive-resume"
language: "TypeScript"
stars: 46783
license: "MIT"
last_push: 2026-12-19
archived: false
starred: 2026-06-15
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# reactive-resume/reactive-resume

## 用途与边界

不想在简历网站遇到导出收费墙，可以试试这款免费开源的简历和求职信编辑器。它自带 18 套模板、实时 PDF 预览、ATS 检查和投递看板，支持网页、手机端和自托管，不限国家与岗位。

README 带有 Hostinger 和 Vultr 的主机商返佣链接。用官方托管版须注册账号，简历和附件存在对方服务器。AI 改写、Word 导入和搜岗都要自备模型或检索密钥，密钥经 `ENCRYPTION_SECRET` 加密存库。用 AI 时会把简历发给所选模型服务商，搜岗只把搜索词和岗位网址发给检索服务商。它不自动投递。轻度使用直接去官网注册，不登录也能先用公开 ATS 检查器。自托管需克隆仓库并把 `.env.example` 复制为 `.env`，填好 `AUTH_SECRET` 和 `ENCRYPTION_SECRET`。接着跑 `docker compose up -d --build`，再访问 `http://localhost:3000`。

## 相关项目

- [[dossier (AienTech)|dossier]]：替代，两边都能按岗位改简历、跟踪投递；想用单份档案管经历、每天自动搜岗换 dossier。
- [[ai-job-search (ai-job-search-dev)|ai-job-search]]：替代，习惯在 Claude Code 用斜杠命令完成筛岗、LaTeX 改简历和面试演练换那边。

## 资料入口

- [GitHub 仓库](https://github.com/reactive-resume/reactive-resume)：网页、服务端与移动端源码及 Docker 部署配置
- [Reactive Resume 官网](https://rxresu.me)：免费托管版与免登录 ATS 检查器
- [官方文档](https://docs.rxresu.me)：自托管指南、AI 助手接入与 MCP 接口说明

最近正式发布为 v6.1.3（2026-12-17），采用 `MIT` 协议。

## 我的笔记
