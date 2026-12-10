---
sidebar_position: 1
---

# 架构总览与核心设计

Alcedo Studio 是一款基于 **C++20** 与 **Qt 6 QML / Qt Quick** 构建的数字暗房应用，专为非破坏性 RAW 处理与资产管理设计。

---

## 系统分层架构

应用在架构上划分为清晰的四层设计：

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

---

## 核心子系统职责

### 1. 窗口与工作区路由（UI Shell & Navigation）
- `main.cpp` 在打开窗口之前运行 Vulkan 启动检查，之后完成DuckDB 存储挂载、QML 单例与类型注册，通过 `engine.loadFromModule("Alcedo.Main", "Main")` 加载主窗口。
- `WorkspaceHost` 作为工作区路由器，在 `图库工作区（LibraryWorkspace）` 与 `编辑器工作区（EditorWorkspace）` 之间进行视图切换，并在离开编辑器前确保未持久化的调整事务完整归档。

### 2. Sleeve 数字资产管理系统（DuckDB Backend）
- 位于 `album_backend` 模块。采用集中式数据库管理，将照片文件索引、EXIF 缓存、星级评分与虚拟集合统一存放在单个 `.alcd` 项目文件内，避免在照片目录生成分散的 `.xmp` 伴侣文件。
- 利用 DuckDB 列式存储与向量化查询执行，支持对拍摄日期、相机型号、镜头规格与星级评分进行多维条件筛选与分组。

### 3. 编辑会话与 DAG 提交树（EditorSessionService）
- 位于 `editor_session` 模块。每个被编辑的照片都会映射为一个基于有向无环图（DAG）的提交图。
- 每次释放滑块都会生成一个原子提交（Commit），Version 则是指向特定提交节点的命名分支指针。
- 系统采用事务双写机制：滑块调整先追加记录至内存恢复日志以保证操作响应，随后在特定检查点异步持久化至 DuckDB 数据库，防止异常退出导致未保存的编辑丢失。

### 4. GPU 场景线性渲染管线（GPU Pipeline & RHI）
- 图像解码后，数据进入场景线性空间；调色节点在 ACEScc 中计算。
- 结合 Qt Quick RHI（Rendering Hardware Interface），计算管线将渲染完成的浮点纹理提交给场景图视口合成器，避免多余的主机内存回读。
- 显示渲染变换（ALDRT、ACES 2.0 或胶片印片）运行在管线末端，完成到目标显示色彩空间的映射。GPU 后端的细节见 [GPU 后端](./gpu-backend.md)。

---

开发者如需从源码编译构建 Alcedo Studio，请继续查阅 [从源码编译构建](./build-from-source.md)。
