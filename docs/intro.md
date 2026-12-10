---
sidebar_position: 1
---

# 欢迎使用 Alcedo Studio

Alcedo Studio 是一款 RAW 照片编辑与图库管理软件。它把每一次调整记录成一段可以回退、可以分叉的历史，存在一个 `.alcd` 项目文件里；源照片始终原样留在磁盘上。

这套教程对应 **0.3.8**。如果你从 0.3.7 或更早的版本升级，请先读 [升级指南](./releases/upgrade-guide.md)：0.3.8 打开项目时会改写项目文件，而且旧照片的观感会变。

---

## 一张照片经过哪些步骤

```text
RAW 文件（只读）
  │
  ├─ RAW 解码：LMMSE 或 Neural 去马赛克、AI 降噪、高光重建、镜头校正
  ├─ 裁剪与旋转
  ├─ Develop 节点：曝光、影调、色调曲线、色彩
  ├─ Color Grade 节点（可以有很多个，每个带自己的蒙版）
  ├─ 显示变换：ALDRT、ACES 2.0 或胶片印片
  └─ 后期处理：柔光、清晰度、锐化、颗粒、光晕
  │
编辑器视口 / 导出队列
```

除了最后两步，整条管线都在场景线性空间里计算，曝光加一挡就是光量翻倍。显示变换是最后才把画面压进你的显示器能显示的范围，所以同一套调整可以输出 SDR，也可以输出 HDR。

Windows、macOS 和 Linux 都用 Vulkan 渲染，显卡和驱动需要支持 Vulkan 1.3。

---

## 教程导航

### 快速上手
- [安装](./getting-started/installation.md)：Vulkan 1.3 显卡要求、三个平台的安装方式、`.alcd` 项目文件
- [界面总览](./getting-started/interface-overview.md)：图库和编辑器两个工作区，以及它们各自的面板
- [第一次编辑](./getting-started/first-edit.md)：从导入一张 RAW 到导出 JPEG
- [历史、版本与预设](./getting-started/edit-history-and-versions.md)：撤销、版本分支、复制调整、编辑预设

### 图库
- [导入、挂载与整理](./library/import-and-organize.md)：导入和挂载文件夹的区别、影集、项目维护
- [浏览与选片](./library/browse-and-cull.md)：自适应行布局、星级、颜色标签、待删除标记、筛选

### 编辑照片
- [RAW 解码、AI 降噪与几何](./editing/raw-and-geometry.md)
- [节点、蒙版与 AI 蒙版](./editing/nodes-and-masks.md)
- [影调、曲线与色彩](./editing/tone-and-color.md)
- [检视卡片与取色](./editing/inspect-and-probe.md)
- [LUT 库](./editing/lut-library.md)
- [胶片模拟](./editing/film-simulation.md)
- [显示变换与后期处理](./editing/display-and-effects.md)
- [A/B 对比](./editing/comparison.md)

### 导出、AI 与自动化
- [导出](./export/workflow.md)
- [AI 功能](./ai/overview.md)
- [alcedo-cli](./automation/cli.md)

### 设置与版本
- [设置](./settings/preferences.md)
- [升级指南](./releases/upgrade-guide.md)
- [开发者文档](./developer/architecture-overview.md)
