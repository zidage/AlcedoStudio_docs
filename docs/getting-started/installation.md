---
sidebar_position: 1
---

import {GpuErrorDialogMock} from '@site/src/components/AppMocks';

# 安装

## 1 范围

本页说明系统要求、三个平台的安装步骤、首次启动时的 Vulkan 启动检查、`.alcd` 项目文件的备份，以及启动失败时的处理，适用于 Alcedo Studio 0.3.8。

## 2 概述

### 2.1 渲染后端

Alcedo Studio 0.3.8 只使用 Vulkan 1.3 渲染。显卡驱动不支持 Vulkan 1.3 是 0.3.8 最常见的启动问题，通常更新一次显卡驱动即可解决。

### 2.2 安装内容

安装包包含主程序和 `alcedo-cli`。Windows 上 `alcedo-cli` 位于主程序旁边，macOS 上位于应用包中。用法见 [alcedo-cli](../automation/cli.md)。

### 2.3 项目文件

一个 [项目](../glossary.md) 是一个 `.alcd` 文件，文件内是 DuckDB 数据库，保存照片的路径、EXIF、评分、标签，以及每张照片的完整编辑历史和版本。源照片不复制进项目，也不被修改。

照片移动位置后的结果取决于照片放入项目的方式：

- **导入** 的照片按绝对路径记录。源文件移走后，项目把该照片显示为缺失。
- **挂载** 的文件夹跟随磁盘上的文件夹。照片在挂载的文件夹中改名或移动后，编辑记录保留。

两种方式的区别见 [导入、挂载与整理](../library/import-and-organize.md)。

## 3 前提条件

安装前，计算机应满足表 1 的要求。

**表 1　系统要求**

| 平台 | 系统 | 显卡 |
| --- | --- | --- |
| Windows | Windows 10 或 11，x64 | 显卡和驱动支持 Vulkan 1.3 |
| macOS | 13.3 或更高，Apple Silicon（M1 或更新） | 应用自带 MoltenVK，在 Metal 上运行 Vulkan |
| Linux（实验性） | x86_64，glibc 2.35 及以上，Wayland 或 X11 | Vulkan 1.3 驱动；需要发行版的 `libvulkan1` 和 `libopengl0` |

内存应不少于 8 GB；图库较大时，宜使用 16 GB。

安装前宜确认显卡驱动支持 Vulkan 1.3。

注 1：Linux 版尚未在实际的显卡驱动上验证。在 Linux 上试用后，无论成功或失败，宜到 [GitHub Issues](https://github.com/zidage/AlcedoStudio/issues) 反馈。

注 2：Linux 版暂时没有 AI 功能，应用内更新不覆盖 AppImage。

## 4 操作

### 4.1 下载安装包

按下列步骤取得安装包：

1. 打开 [GitHub Releases](https://github.com/zidage/AlcedoStudio/releases)。
2. 下载对应平台的安装包。

### 4.2 在 Windows 上安装

按下列步骤安装：

1. 运行安装程序。
2. 按向导完成安装。

### 4.3 在 macOS 上安装

按下列步骤安装：

1. 打开 `.dmg` 文件。
2. 把 Alcedo Studio 拖进“应用程序”。

### 4.4 在 Linux 上运行

按下列步骤运行 AppImage：

1. 给 AppImage 添加执行权限：

   ```sh
   chmod +x AlcedoStudio-0.3.8-Linux-x86_64.AppImage
   ```

2. 运行 AppImage：

   ```sh
   ./AlcedoStudio-0.3.8-Linux-x86_64.AppImage
   ```

### 4.5 首次启动

首次启动时，Alcedo Studio 在显卡上运行一次 Vulkan 启动检查，因此启动时间比平时多几秒。显卡驱动或 Alcedo Studio 更新后，启动检查再运行一次。

需要查看启动检查的结果时，按下列步骤操作：

1. 点击 **设置**。
2. 选择 **加速** 页。

结果：页面列出后端（Vulkan）、设备名、驱动版本和启动检查的结果。该页只用于查看，没有可切换的选项。

启动检查失败时，见第 5 章。

### 4.6 备份项目

备份时应同时备份下列两项：

- `.alcd` 项目文件；
- 照片所在的文件夹。

### 4.7 下载可选内容

安装完成后，可下载下列内容：

- **官方 LUT 包**：在 **设置 > LUT 和色彩管理** 中下载，见 [LUT 库](../editing/lut-library.md)；
- **AI 模型**（AI 蒙版、AI 降噪、CLIP 搜索）：在 **设置 > AI 模型** 中下载，见 [AI 模型](../ai/model-management.md)。每个模型有各自的许可证，下载前应阅读卡片上的说明。

## 5 故障处理

### 5.1 GPU 错误对话框

启动检查失败，或运行中 GPU 发生无法恢复的错误（设备丢失、显存耗尽等）时，Alcedo Studio 显示 GPU 错误对话框，见图 1。可以重试的错误显示 **重试** 按钮；其他错误只能点击 **退出**。

<GpuErrorDialogMock />

**图 1　GPU 错误对话框**

对话框中的控件见表 2。

**表 2　GPU 错误对话框的控件**

| 控件 | 说明 |
| --- | --- |
| **显示详细信息** | 展开具体的错误，例如设备不支持 Vulkan 1.3 |
| **日志文件** | 一行给出日志的完整路径，可选中复制 |
| **复制详细信息** | 把错误复制到剪贴板 |
| **上一版本** | 打开 [0.3.8 预览版](https://github.com/zidage/AlcedoStudio/releases/tag/v0.3.8-preview) 的下载页 |
| **重试** | 只在可以重试的错误中显示 |
| **退出** | 退出 Alcedo Studio |

### 5.2 报告问题

需要报告启动错误时，按下列步骤操作：

1. 在 GPU 错误对话框中点击 **复制详细信息**。
2. 打开日志文件夹。日志的完整路径见对话框的 **日志文件** 一行；也可在 **设置 > 关于** 中点击 **打开日志文件夹**。
3. 提交问题时附上复制的详细信息和日志文件夹中的文件。

### 5.3 显卡没有 Vulkan 1.3 驱动

Vulkan 启动失败后，Alcedo Studio 显示 GPU 错误对话框，关闭对话框后退出，不改用其他后端。

0.3.8 预览版是最后一个带 CUDA、OpenCL 和 Metal 后端的版本。显卡没有 Vulkan 1.3 驱动时，可点击 **上一版本**，下载并安装 0.3.8 预览版。

参见：[界面总览](./interface-overview.md)、[术语](../glossary.md)。
