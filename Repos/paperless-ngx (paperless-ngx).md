---
categories:
  - "[[Repos]]"
repo_groups:
  - "自托管与数据归档"
  - "笔记与知识管理"
repo_type: service
areas: []
course: []
topics: []
keywords:
  - "文档管理"
  - "扫描"
  - "OCR"
  - "归档"
  - "Docker"
  - "无纸化"
  - "PDF/A"
  - "全文检索"
aliases:
  - "paperless-ngx"
summary: "面向扫描件与 PDF 的自托管文档归档系统，支持本地 OCR 与全文检索。"
repo: "paperless-ngx/paperless-ngx"
repo_id: "R_kgDOG1Zs1w"
url: "https://github.com/paperless-ngx/paperless-ngx"
language: "Python"
stars: 49522
license: "GPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-09-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# paperless-ngx/paperless-ngx

## 用途与边界

扫描发票、合同或讲义后想长期归档并搜正文，这套文档系统很对路。它用本地 Tesseract 做 OCR 并生成 PDF/A。原件和归档默认存在 Docker 卷 `media`，索引在 `data`。

README 警告文件全明文存放，切勿装在不可信主机。管理文档要求升级前先备份，用 PostgreSQL 时别漏了 `pgdata` 卷。文档未给最低内存要求，服务默认映射 8000 端口。试手先看演示站。自建推荐用安装脚本，它会在终端里让你设管理员账号并自动生成密钥。问到 OCR language 时填 `chi_sim+eng`，才能识别中文。装好后打开 8000 端口登录，把文件拖进网页就会识别入库。手动用 Compose 时，`PAPERLESS_SECRET_KEY` 和两个 OCR 语言变量要自己改。

## 相关项目

- [[awesome-selfhosted (awesome-selfhosted)|awesome-selfhosted]]：搭配，清单收录项，除文档归档外还要挑其他自托管服务时回总表筛选。

## 资料入口

- [GitHub 仓库](https://github.com/paperless-ngx/paperless-ngx)：源码、Docker Compose 模板与安装脚本
- [官方文档](https://docs.paperless-ngx.com/)：部署配置、OCR 语言设置、备份导出与 v3 迁移说明
- [在线演示](https://demo.paperless-ngx.com)：公开体验站（账号 `demo`，密码 `demo`，定期重置）

最近正式发布为 v3.6.3（2026-12-21），采用 `GPL-3.0` 协议。

## 我的笔记
