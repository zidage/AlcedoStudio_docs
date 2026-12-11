---
sidebar_position: 3
---

# 编辑历史与版本存储架构

## 1 范围

本页说明编辑历史的数据结构、保存检查点和选择性参数传递的实现，适用于 Alcedo Studio 0.3.8。本页面向开发者。

## 2 概述

### 2.1 存储模型

Alcedo Studio 的编辑历史采用 **有向无环图（DAG）提交与分支存储模型**，内部实现为 Mini-Git 结构。该模型支持非线性分支和非破坏性版本管理。用户界面中的历史记录、版本和预设见 [历史、版本与预设](../getting-started/edit-history-and-versions.md)。

### 2.2 核心数据结构

在底层 C++ 服务中，每张照片的编辑上下文由下列对象组成，见图 1：

1. **Root（导入基准）**：照片导入时生成的不可变根节点，记录源文件的物理路径、原始传感器色彩矩阵和默认元数据。
2. **Commit（提交节点）**：不可变的调整事务。Commit 记录单次滑块修改、色调曲线变动、节点增删或蒙版几何形变的精确参数差量。每个 Commit 持有指向父提交（Parent Commit）的哈希指针。
3. **Version（版本分支指针）**：轻量的命名引用，类似 Git 中的分支名 `refs/heads/*`，指向 DAG 中的一个 Commit 节点。活动版本（Active Version）决定当前视口加载哪一套调色状态。

```text
       [ Root 导入基准 ] (不可变基础)
              │
       [ Commit 1: 基础曝光 ]
              │
       [ Commit 2: 镜头校正与构图 ]
             / \
            /   \
           ▼     ▼
  [ Commit 3A ]  [ Commit 3B ]
  (暖调电影胶片)   (高反差黑白)
       ▲               ▲
       │               │
  Version: "Warm"  Version: "B&W" (活动分支指针)
```

**图 1　提交与版本的结构**

### 2.3 双写机制与保存检查点

为兼顾滑块交互的低延迟和意外退出时的数据持久性，系统采用分层事务管线，见图 2。

```text
[ 用户滑块松开 / 确定输入 ]
            │
            ▼
[ 1. 追加恢复日志 (Journal Recovery Log) ] ──▶ 追加记录至本地内存事务日志，推进 Head 指针
            │
            ▼ (切图 / 切版本 / 保存项目 / 正常退出)
[ 2. 检查点物化服务 (Save Checkpoint) ]    ──▶ 将待提交记录物化至 DuckDB 表中，更新 Version 索引
            │
            ▼
[ 3. 日志轮转与清理 ]                      ──▶ 清理已成功写入数据库的暂存日志条目
```

**图 2　保存检查点管线**

管线的三个阶段：

1. 追加恢复日志：滑块操作先写入轻量的恢复日志（Journal Log），并更新内存状态。
2. 物化检查点：切换工作区、检出分支或保存时，物化服务（`editor_mini_git_materializer`）把待处理的提交批量写入 DuckDB。
3. 清理日志：已写入数据库的暂存日志条目被清理。

异常退出后，重启时恢复引擎重放未物化的日志，恢复未落盘的编辑提交。

注：用户连续快速调整滑块时，如果每次操作都同步执行 DuckDB 磁盘写事务，磁盘 I/O 负担增加，交互的流畅度下降。恢复日志用于避免该问题。

### 2.4 选择性参数传递

`adjustment_transfer_service` 负责在照片之间复用调整，分为三步：

1. 参数提取：从来源照片的指定 Version 节点提取序列化参数树，并按模块（Tone、Look、LUT、Geometry 等）过滤。
2. 分支注入：对每张目标照片，以其当前的活动提交（Active Commit）为基底，创建一个**新的分支 Commit 和专属 Version**，把选中的参数合并注入。目标照片中未选中的参数（例如该照片的镜头校正或裁剪构图）保持不变。
3. 后台并发：大批量传递通过后台任务队列执行，不占用 UI 线程。

## 3 参数

相关实现位于 `alcedo_studio/src/` 源码树下，见表 1。

**表 1　核心源码文件**

| 文件 | 内容 |
| --- | --- |
| `include/app/editor_working_document.hpp` | 活动编辑工作文档的抽象 |
| `include/app/editor_mini_git_commit_writer.hpp` | DAG 提交生成器 |
| `include/app/editor_mini_git_journal_recovery.hpp` | 故障恢复日志管理 |
| `include/app/editor_mini_git_materializer.hpp` | DuckDB 数据库物化写入服务 |
| `include/app/adjustment_transfer_service.hpp` | 选择性参数复制与批量注入 |

参见：[架构总览与核心设计](./architecture-overview.md)、[历史、版本与预设](../getting-started/edit-history-and-versions.md)、[术语](../glossary.md)。
