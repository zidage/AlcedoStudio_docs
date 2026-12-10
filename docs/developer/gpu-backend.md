---
sidebar_position: 4
---

# GPU 后端：Vulkan

## 1 范围

本页说明 Vulkan 后端的源码位置、启动检查、帧的处理路径和调试方法，适用于 Alcedo Studio 0.3.8。本页面向开发者。

## 2 概述

### 2.1 后端

从 0.3.8 起，Alcedo Studio 只有一个 GPU 后端：Vulkan 1.3。

- Windows 和 Linux 使用系统的 Vulkan 驱动。
- macOS 使用应用自带的 MoltenVK，把 Vulkan 转换到 Metal 上运行。

全部计算核心用 Slang 编写，编译为 SPIR-V，三个平台共用。

CUDA、OpenCL 和 Metal 后端的代码已移出构建，归档在主仓库的 `alcedo_studio/deprecated/` 下。0.3.8 预览版是最后一个带有这三个后端的版本。

### 2.2 源码位置

Vulkan 后端的源码位置见表 1。

**表 1　源码位置**

| 位置 | 内容 |
| --- | --- |
| `alcedo_studio/src/vulkan/` | Vulkan 上下文、设备选择、能力检查、内存分配（VulkanMemoryAllocator）、管线缓存、着色器模块注册表 |
| `alcedo_studio/src/vulkan/shader/` | 共享的 Slang 头文件 |
| `alcedo_studio/src/edit/runtime/vulkan/` | 每个处理阶段的 pass：显影、局部色调、调色、蒙版、AI 蒙版覆盖、几何、显示变换、胶片印片、颗粒、柔光、帧呈现 |
| `alcedo_studio/src/edit/runtime/vulkan/shader/` | 这些 pass 的 Slang 计算着色器 |

### 2.3 启动检查

Alcedo Studio 在打开窗口之前，在子进程中运行一个单独的检查程序。该程序在本机显卡上启动 Vulkan 并完成检查。驱动的问题因此不会导致主程序崩溃。

- 子进程崩溃、超时或没有给出通过的结果，都判定为失败。
- 通过的结果按驱动版本和应用版本记录。驱动或 Alcedo Studio 更新后，重新检查一次。
- 检查失败时，主程序显示错误对话框（含详细信息和日志路径），然后退出，不改用其他后端。对话框中的“上一版本”链接到 0.3.8 预览版。

检查通过后，**设置 > 加速** 显示后端、设备、驱动版本和检查结果，见 [设置](../settings/preferences.md)。

### 2.4 帧的处理路径

一帧按下列顺序处理：

1. RAW 解码、去马赛克和 AI 降噪的结果进入 GPU 显存。AI 降噪模型本身在 DirectML 或 Core ML 上运行。
2. 显影、调色节点、显示变换和后期处理都在显存中完成，中间结果不回到主机内存。
3. 编辑器把最终帧交给 Qt Quick 显示。macOS 上通过 Metal 显示 Vulkan 的帧。
4. 示波器和取色在 GPU 上读取同一帧的数据。

导出时，队列中的照片之间保留显存和 AI 降噪会话。因此，长队列的平均速度高于逐张导出。

## 3 操作

需要调试计算 pass 或分析耗时时，按平台选用下列工具：

- Windows 和 Linux：用 RenderDoc 抓取计算 pass；用 NVIDIA Nsight Graphics 或 AMD Radeon GPU Profiler 查看耗时；
- macOS：用 Xcode 的 Metal 帧捕获查看 MoltenVK 转换后的 Metal 命令；Metal 运行时的报错在系统日志中查找。

提交问题前，宜在调试构建中打开 Vulkan 验证层运行一遍。

参见：[架构总览与核心设计](./architecture-overview.md)、[从源码构建](./build-from-source.md)、[安装](../getting-started/installation.md)。
