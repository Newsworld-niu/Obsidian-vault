---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
repo_type: collection
areas: []
course: []
topics: []
keywords:
  - "韩国"
  - "网站封锁"
  - "域名清单"
  - "检查脚本"
  - "网络可达性"
  - "Python"
aliases:
  - "blocked-sites-in-south-korea"
summary: "收录韩国被屏蔽域名清单与 HTTP 批量检测脚本的精简仓库。"
repo: "wpzzz/blocked-sites-in-south-korea"
repo_id: "R_kgDOGobWOw"
url: "https://github.com/wpzzz/blocked-sites-in-south-korea"
language: "Python"
stars: 8062
license:
last_push: 2024-06-29
archived: false
starred: 2026-11-15
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# wpzzz/blocked-sites-in-south-korea

## 用途与边界

仓库 README 只有标题，内容只能依据根目录的三个文件判断。两份清单 `kr.list` 和 `list.txt` 分别有 2056 和 1119 行域名，主要为成人及少量博彩站点。仓库最近推送停在 2024-06-29，平时学习工作基本用不上。

`check.py` 依赖 `aiohttp`，会直连目标域名发 HTTP 请求，匹配韩国屏蔽页 `warning.or.kr`。代码写死读取 `domains.txt`，但仓库里没有这个文件，不改路径跑不通。脚本不监听端口、不改系统代理，只想看收录情况的话直接打开清单文件就行。

## 资料入口

- [GitHub 仓库](https://github.com/wpzzz/blocked-sites-in-south-korea)：两份域名清单与检测脚本源码

README 没有给出官网或文档。GitHub 上没有正式发布，在素材里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
