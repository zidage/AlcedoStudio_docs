---
sidebar_position: 4
---

# GPU 后端：Vulkan

从 0.3.8 起，Alcedo Studio 只有一个 GPU 后端：Vulkan 1.3。Windows 和 Linux 直接用系统的 Vulkan 驱动，macOS 用应用自带的 MoltenVK 把 Vulkan 转到 Metal 上。所有计算核心用 Slang 编写，编译成 SPIR-V，三个平台共用。

CUDA、OpenCL 和 Metal 后端的代码已经移出构建，归档在主仓库的 `alcedo_studio/deprecated/` 下。0.3.8 预览版是最后一个带这三个后端的版本。

---

## 源码位置

| 位置 | 内容 |
| --- | --- |
| `alcedo_studio/src/vulkan/` | Vulkan 上下文、设备选择、能力检查、内存分配（VulkanMemoryAllocator）、管线缓存、着色器模块注册表 |
| `alcedo_studio/src/vulkan/shader/` | 共享的 Slang 头文件 |
| `alcedo_studio/src/edit/runtime/vulkan/` | 每个处理阶段的 pass：显影、局部色调、调色、蒙版、AI 蒙版覆盖、几何、显示变换、胶片印片、颗粒、柔光、帧呈现 |
| `alcedo_studio/src/edit/runtime/vulkan/shader/` | 这些 pass 的 Slang 计算着色器 |

---

## 启动

Alcedo Studio 在打开窗口之前，在子进程里运行一个单独的检查程序，让它在你的显卡上启动 Vulkan 并跑完检查。子进程崩溃、超时或没有给出通过的结果，都算失败；这样驱动的问题不会直接拖垮主程序。通过的结果按驱动和应用版本记下来，驱动或 Alcedo Studio 更新之后会再检查一次。检查失败时，主程序显示错误对话框（含详细信息和日志路径）后退出，不会改用别的后端。对话框里的“上一版本”链接到 0.3.8 预览版。

检查通过后，`设置 > 加速` 显示后端、设备、驱动版本和检查结果。

---

## 帧的去向

1. RAW 解码、去马赛克、AI 降噪（模型本身在 DirectML 或 Core ML 上运行）的结果进入 GPU 显存。
2. 显影、调色节点、显示变换、后期处理都在显存里完成，中间结果不回到主机内存。
3. 编辑器把最终帧直接交给 Qt Quick 显示；macOS 上通过 Metal 显示 Vulkan 的帧。
4. 示波器和取色在 GPU 上读同一帧的数据。

导出时，队列里的照片之间保留显存和 AI 降噪会话，所以一个长队列的平均速度比逐张导出快。

---

## 调试与性能分析

- Windows / Linux：RenderDoc 抓取计算 pass；NVIDIA Nsight Graphics 或 AMD Radeon GPU Profiler 看耗时。
- macOS：Xcode 的 Metal 帧捕获可以看到 MoltenVK 转换后的 Metal 命令；Metal 运行时的报错可以在系统日志里找到。
- Vulkan 验证层在调试构建里很有用，提交问题前建议开着跑一遍。
