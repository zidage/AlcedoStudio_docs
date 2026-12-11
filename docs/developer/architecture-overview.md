---
sidebar_position: 1
---

# 架构总览与核心设计

## 1 范围

本页说明 Alcedo Studio 的分层架构和核心子系统的职责，适用于 Alcedo Studio 0.3.8。本页面向从源码构建和修改 Alcedo Studio 的开发者。

## 2 概述

### 2.1 技术基础

Alcedo Studio 是一款数字暗房应用，用于非破坏性 RAW 处理和资产管理。应用基于 **C++20** 和 **Qt 6 QML / Qt Quick** 构建。

### 2.2 分层架构

应用分为四层，见图 1。

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        Qt 6 QML / Qt Quick 表现层                      │
│   (TopToolbar, WorkspaceHost, LibraryWorkspace, EditorWorkspace, RHI) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Q_PROPERTY / 信号槽绑定
┌───────────────────────────────────▼────────────────────────────────────┐
│                       C++ 核心服务与所有者层 (Services)                 │
│  ├─ AlbumService: DuckDB 驱动的 Sleeve 元数据管理与资产查询             │
│  ├─ EditorSessionService: 工作文档、DAG 提交树投影与恢复日志            │
│  ├─ ExportService: 异步批处理渲染管线调度                              │
│  └─ AutomationServer: 为 alcedo-cli 提供的本地 RPC 协同服务            │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ 原生计算与着色器调用
┌───────────────────────────────────▼────────────────────────────────────┐
│                    GPU 管线 (Vulkan 1.3，Slang 计算着色器)              │
│  ├─ Windows / Linux: 系统 Vulkan 驱动                                 │
│  └─ macOS: 应用自带的 MoltenVK，Vulkan 运行在 Metal 上                │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ 底层库与基础设施
┌───────────────────────────────────▼────────────────────────────────────┐
│                       第三方引擎与基础设施 (Engines)                    │
│  ├─ LibRaw (RAW 传感器解码；去马赛克在 GPU 上)                         │
│  ├─ DuckDB (嵌入式非破坏性关系型元数据存储)                             │
│  ├─ Lensfun (镜头与机身光学畸变校准数据库)                             │
│  └─ ONNX Runtime / DirectML / Core ML (AI 蒙版、AI 降噪、CLIP)         │
└────────────────────────────────────────────────────────────────────────┘
```

**图 1　系统分层架构**

### 2.3 窗口与工作区路由

- `main.cpp` 在打开窗口之前运行 Vulkan 启动检查。检查之后，`main.cpp` 挂载 DuckDB 存储，注册 QML 单例和类型，再通过 `engine.loadFromModule("Alcedo.Main", "Main")` 加载主窗口。
- `WorkspaceHost` 是工作区路由器，在图库工作区（`LibraryWorkspace`）和编辑工作区（`EditorWorkspace`）之间切换视图。离开编辑工作区前，`WorkspaceHost` 确保未持久化的调整事务完整归档。

### 2.4 Sleeve 资产管理系统

- Sleeve 位于 `album_backend` 模块，采用集中式数据库。照片文件索引、EXIF 缓存、星级和虚拟集合统一存放在一个 `.alcd` 项目文件中，照片目录中不生成分散的 `.xmp` 伴侣文件。
- DuckDB 的列式存储和向量化查询执行支持按拍摄日期、相机型号、镜头规格和星级做多条件筛选和分组。

### 2.5 编辑会话与 DAG 提交树

- 编辑会话位于 `editor_session` 模块（`EditorSessionService`）。每张被编辑的照片映射为一个基于有向无环图（DAG）的提交图。
- 每次释放滑块生成一个原子提交（Commit）。版本（Version）是指向某个提交节点的命名分支指针。
- 系统采用事务双写机制：滑块调整先追加到内存中的恢复日志，以保证操作响应；之后在检查点异步持久化到 DuckDB 数据库。该机制防止异常退出时丢失未保存的编辑。详见 [编辑历史与版本存储架构](./edit-history-architecture.md)。

### 2.6 GPU 渲染管线

- RAW 解码、镜头校正和几何变换在线性空间中计算。相机色彩转换把画面转为 ACEScc（AP1 原色），调色节点在 ACEScc 中计算。显示变换前，扩散滤镜步骤把画面解码回线性 AP1。
- 计算管线结合 Qt Quick RHI（Rendering Hardware Interface），把渲染完成的浮点纹理提交给场景图视口合成器，不做多余的主机内存回读。
- 显示变换（ALDRT、ACES 2.0 或胶片印片）运行在管线末端，完成到目标显示色彩空间的映射。GPU 后端的细节见 [GPU 后端：Vulkan](./gpu-backend.md)。

术语的定义见 [术语](../glossary.md)。

参见：[从源码构建](./build-from-source.md)、[编辑历史与版本存储架构](./edit-history-architecture.md)、[GPU 后端：Vulkan](./gpu-backend.md)。
