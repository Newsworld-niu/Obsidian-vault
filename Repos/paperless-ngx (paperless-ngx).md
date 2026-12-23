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

扫描发票、合同或讲义后想长期归档并搜正文，这套文档系统很对路。它用本地 Tesseract 做 OCR 并输出 PDF/A。原件和归档文件默认存在 Docker 卷 `media` 与 `data` 里。

识别和分类默认留在本地，远程 OCR、AI 和更新检查默认关闭，文档未给最低内存要求。README 警告文件全明文存放，切勿装在不可信主机，也须先备份再升级。服务默认映射 8000 端口，启动前须修改 `PAPERLESS_SECRET_KEY`。试手先看演示站，自建跑安装脚本或 Compose 启动后在网页建管理员。

## 资料入口

- [GitHub 仓库](https://github.com/paperless-ngx/paperless-ngx)：源码、Docker Compose 模板与安装脚本
- [官方文档](https://docs.paperless-ngx.com/)：部署配置、OCR 语言设置、备份导出与 v3 迁移说明
- [在线演示](https://demo.paperless-ngx.com)：公开体验站（账号 `demo`，密码 `demo`，定期重置）

最近正式发布为 v3.6.3（2026-12-21），采用 `GPL-3.0` 协议。

## 我的笔记
