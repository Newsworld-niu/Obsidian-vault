---
categories:
  - "[[Repos]]"
repo_groups:
  - "音视频与图像创作"
  - "语言学习与翻译"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "字幕翻译"
  - "视频翻译"
  - "配音"
  - "语音识别"
  - "yt-dlp"
  - "Qwen3-ASR"
  - "声音克隆"
  - "Streamlit"
aliases:
  - "VideoLingo"
summary: "串联语音识别、大模型字幕翻译对齐与可选配音的视频本地化工具。"
repo: "Huanshere/VideoLingo"
repo_id: "R_kgDOMhXC4g"
url: "https://github.com/Huanshere/VideoLingo"
language: "Python"
stars: 19756
license: "Apache-2.0"
last_push: 2026-12-17
archived: false
starred: 2026-10-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Huanshere/VideoLingo

## 用途与边界

外语公开课和长视频想自己做双语字幕与配音，VideoLingo 把从听写、切轴翻译到合成的整条链路接在了一起。

默认本地跑 Qwen3-ASR 1.7B 加对齐模型，首次须另下数 GB 权重，有独显或 Apple 芯片更快。翻译默认连外部大模型接口并上传文稿。接口地址改成本机 Ollama 或 LM Studio，这一步就不外发。配音默认用 Edge TTS，会把译文发给微软在线接口。侧栏填的密钥以明文存在 `config.yaml`。配置里也未关闭 Streamlit 默认统计。文档推荐的 OpenLux、硅基流动与 302.ai 带返佣链接，实际可换兼容接口。工具集成下载外部视频和克隆原声能力，涉及版权与声音授权风险。另行下载的各类模型也各有独立许可。

## 资料入口

- [GitHub 仓库](https://github.com/Huanshere/VideoLingo)：源码、配置文件与本地 API 说明
- [官方文档站](https://docs.videolingo.io)：硬件要求、接口说明与报错排查

最近正式发布为 v3.2.0（2026-11-13），采用 `Apache-2.0` 协议。

## 我的笔记
