---
sidebar_position: 1
---

# Alcedo Studio 用户文档

## 1 范围

本页说明 Alcedo Studio 的用途、照片的处理顺序和本文档的页面组成，适用于 Alcedo Studio 0.3.8。

## 2 概述

### 2.1 用途

Alcedo Studio 是 RAW 照片编辑与图库管理软件。每一次调整记录为一条历史记录，历史记录可以回退，也可以从任意一条分出新的版本。历史记录和版本保存在 `.alcd` 项目文件中。源照片保持原样，留在磁盘上。

:::danger[警告]
0.3.8 打开项目时会改写项目文件，改写不能撤销；旧版本编辑过的照片在 0.3.8 中的观感也会变化。从 0.3.7 或更早的版本升级前，应阅读 [升级指南](./releases/upgrade-guide.md) 并备份全部 `.alcd` 文件。
:::

### 2.2 处理顺序

一张照片按下列顺序处理：

```text
RAW 文件（只读）
  │
  ├─ RAW 解码：LMMSE 或 Neural 去马赛克、AI 降噪、高光重建、镜头校正
  ├─ 裁剪与旋转
  ├─ Develop 节点：曝光、影调、色调曲线、色彩
  ├─ Color Grade 节点（可以有多个，每个带自己的蒙版）
  ├─ 显示变换：ALDRT、ACES 2.0 或胶片印片
  └─ 后期处理：柔光、清晰度、锐化、颗粒、光晕
  │
编辑工作区的视口 / 导出队列
```

RAW 解码、镜头校正和几何变换在线性空间中计算。之后画面转换为 ACEScc（AP1 原色，对数编码），各调色模块都在 ACEScc 中计算。在 ACEScc 中，曝光增加 1 EV 即编码值增加一个固定量，效果等同于光量加倍。显示变换前，画面解码回线性 AP1；显示变换再把画面压缩到显示器能显示的范围，因此同一组调整能输出 SDR，也能输出 HDR。

### 2.3 渲染要求

Windows、macOS 和 Linux 都使用 Vulkan 渲染。显卡和驱动应支持 Vulkan 1.3。

## 3 页面组成

### 3.1 快速上手

- [安装](./getting-started/installation.md)：Vulkan 1.3 显卡要求、三个平台的安装方式、`.alcd` 项目文件；
- [术语](./glossary.md)：本文档统一使用的界面和功能名称；
- [界面总览](./getting-started/interface-overview.md)：图库工作区和编辑工作区，以及各自的面板；
- [第一次编辑](./getting-started/first-edit.md)：从导入一张 RAW 照片到导出 JPEG；
- [历史、版本与预设](./getting-started/edit-history-and-versions.md)：撤销、版本分支、复制调整、编辑预设。

### 3.2 图库

- [导入、挂载与整理](./library/import-and-organize.md)：导入和挂载文件夹的区别、影集、项目维护；
- [浏览与选片](./library/browse-and-cull.md)：自适应行布局、星级、颜色标签、待删除标记、筛选。

### 3.3 编辑照片

- [RAW 解码、AI 降噪与几何](./editing/raw-and-geometry.md)；
- [节点、蒙版与 AI 蒙版](./editing/nodes-and-masks.md)；
- [影调、曲线与色彩](./editing/tone-and-color.md)；
- [检视卡片与取色](./editing/inspect-and-probe.md)；
- [LUT 库](./editing/lut-library.md)；
- [胶片模拟：胶片印片、扫描与反转片](./editing/film-simulation.md)；
- [显示变换与后期处理](./editing/display-and-effects.md)；
- [A/B 对比](./editing/comparison.md)。

### 3.4 导出、AI 与自动化

- [导出](./export/workflow.md)；
- [AI 功能](./ai/overview.md)；
- [alcedo-cli](./automation/cli.md)。

### 3.5 设置与版本

- [设置](./settings/preferences.md)；
- [升级指南](./releases/upgrade-guide.md)；
- [架构总览与核心设计](./developer/architecture-overview.md)（开发者文档）。
