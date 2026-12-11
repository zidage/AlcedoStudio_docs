---
sidebar_position: 2
---

# 从源码构建

## 1 范围

本页列出从源码构建 Alcedo Studio 的要点，适用于 Alcedo Studio 0.3.8。

## 2 概述

最新、最完整的构建步骤以主仓库的 [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md) 为准。该文档与顶层 `CMakeLists.txt`、`CMakePresets.json` 保持同步。

GPU 后端只有 Vulkan。每个平台都构建 Vulkan 后端，见 [GPU 后端：Vulkan](./gpu-backend.md)。

## 3 前提条件

构建前应满足表 1 中的要求。

**表 1　构建要求**

| 项 | 要求 |
| --- | --- |
| 平台 | Windows 10/11 x64（MSVC）、Apple Silicon 上的 macOS 13.3+，或 Linux x86_64 |
| GPU 后端 | 只有 Vulkan。每个平台都构建 Vulkan 后端 |
| Vulkan 工具 | Slang（`slangc`）、`spirv-val`、volk、VulkanMemoryAllocator。Windows 从 vcpkg 获取；macOS 和 Linux 用 `scripts/install_vulkan_tools_macos.sh` 或 `scripts/install_vulkan_tools_linux.sh` 安装，再设置 `ALCEDO_VULKAN_TOOLS_DIR` |
| 构建工具 | CMake 3.21+、Ninja、Git |
| Qt | 6.3+，需要 `Core`、`LinguistTools`、`Svg`、`Widgets`、`Quick`、`Qml`、`QuickControls2`、`QuickDialogs2`、`QuickEffects`、`ShaderTools`、`GuiPrivate`、`OpenGL`；构建测试时还需要 `Test` |
| Windows | Visual Studio 2022（MSVC x64） |
| macOS | Xcode Command Line Tools 和 Homebrew 依赖 |

## 4 操作

### 4.1 初始化子模块

按下列步骤初始化子模块。

1. 运行下列命令：

   ```bash
   git submodule update --init --recursive \
     alcedo_studio/src/third_party/lensfun \
     alcedo_studio/src/third_party/libultrahdr \
     alcedo_studio/src/third_party/metal-cpp
   git submodule update --init alcedo_studio/src/third_party/QuickQanava
   ```

结果：子模块检出到源码树中。

注：`metal-cpp` 在 macOS 上用于显示 Vulkan 的帧，不用于计算。

### 4.2 在 Windows 上构建

按下列步骤在 Windows 上构建。封装脚本 `scripts\msvc_env.cmd` 先注入 MSVC 环境变量，再按预设配置和构建。

1. 初始化 vcpkg：

   ```powershell
   .\vcpkg\bootstrap-vcpkg.bat
   ```

2. 安装 libarchive：

   ```powershell
   .\vcpkg\vcpkg.exe install "libarchive[lzma]:x64-windows"
   ```

3. 配置：

   ```powershell
   cmd /c scripts\msvc_env.cmd --preset win_debug `
     -DCMAKE_PREFIX_PATH="D:/Qt/6.9.3/msvc2022_64/lib/cmake"
   ```

4. 构建：

   ```powershell
   cmd /c scripts\msvc_env.cmd --build --preset win_debug --parallel 8
   ```

结果：调试构建完成。

注：发布构建用 `win_release` 预设（默认不构建测试），测试用 `win_release_test` 预设。

DuckDB 的 FTS 扩展从本地安装打包。找不到 `fts.duckdb_extension` 时，应先运行 `duckdb -c "INSTALL fts;"`。

### 4.3 在 Linux 上构建

按下列步骤在 Linux 上构建。

前提条件：`vulkaninfo --summary` 显示驱动提供 Vulkan 1.3。

1. 初始化子模块：

   ```bash
   git submodule update --init alcedo_studio/src/third_party/lensfun alcedo_studio/src/third_party/QuickQanava
   git submodule update --init --recursive alcedo_studio/src/third_party/libraw alcedo_studio/src/third_party/libultrahdr alcedo_studio/src/third_party/grpc alcedo_studio/src/third_party/protobuf
   ```

2. 安装 Vulkan 工具，并设置 `ALCEDO_VULKAN_TOOLS_DIR`：

   ```bash
   scripts/install_vulkan_tools_linux.sh "$HOME/vulkan_tools"
   export ALCEDO_VULKAN_TOOLS_DIR="$HOME/vulkan_tools"
   ```

3. 配置并构建：

   ```bash
   cmake --preset linux_release
   cmake --build --preset linux_release --target alcedo_main
   ```

结果：`alcedo_main` 构建完成。

Lensfun 从子模块构建，不应用系统的 Lensfun 代替。

注：`scripts/package_linux_appimage.sh` 用同一个预设打包 AppImage，`scripts/verify_linux_appimage.sh` 检查该 AppImage。

需要 AppImage 在 glibc 2.35 上启动时，应在 Ubuntu 22.04 上构建。

### 4.4 在 macOS 上构建

macOS 的构建步骤（Homebrew 依赖、Vulkan 工具、预设）见主仓库的 [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md)。

注：应用包中自带 MoltenVK，用户不需要另外安装 Vulkan。

参见：[架构总览与核心设计](./architecture-overview.md)、[GPU 后端：Vulkan](./gpu-backend.md)。
