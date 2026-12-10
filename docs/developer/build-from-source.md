---
sidebar_position: 2
---

# 从源码构建

这一页列出构建 0.3.8 的要点。最新、最完整的步骤以主仓库的 [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md) 为准，它和顶层 `CMakeLists.txt`、`CMakePresets.json` 保持同步。

---

## 前置要求

| 项 | 要求 |
| --- | --- |
| 平台 | Windows 10/11 x64（MSVC）、Apple Silicon 上的 macOS 13.3+、或 Linux x86_64 |
| GPU 后端 | 只有 Vulkan。每个平台都构建 Vulkan 后端 |
| Vulkan 工具 | Slang（`slangc`）、`spirv-val`、volk、VulkanMemoryAllocator。Windows 从 vcpkg 获取；macOS 和 Linux 用 `scripts/install_vulkan_tools_macos.sh` 或 `scripts/install_vulkan_tools_linux.sh` 安装，再设置 `ALCEDO_VULKAN_TOOLS_DIR` |
| 构建工具 | CMake 3.21+、Ninja、Git |
| Qt | 6.3+，需要 `Core`、`LinguistTools`、`Svg`、`Widgets`、`Quick`、`Qml`、`QuickControls2`、`QuickDialogs2`、`QuickEffects`、`ShaderTools`、`GuiPrivate`、`OpenGL`；构建测试时还要 `Test` |
| Windows | Visual Studio 2022（MSVC x64） |
| macOS | Xcode Command Line Tools 和 Homebrew 依赖 |

---

## 子模块

```bash
git submodule update --init --recursive \
  alcedo_studio/src/third_party/lensfun \
  alcedo_studio/src/third_party/libultrahdr \
  alcedo_studio/src/third_party/metal-cpp
git submodule update --init alcedo_studio/src/third_party/QuickQanava
```

`metal-cpp` 在 macOS 上用于显示 Vulkan 的帧，不用于计算。

---

## Windows

先用封装脚本注入 MSVC 环境变量，再按预设配置和构建：

```powershell
.\vcpkg\bootstrap-vcpkg.bat
.\vcpkg\vcpkg.exe install "libarchive[lzma]:x64-windows"

cmd /c scripts\msvc_env.cmd --preset win_debug `
  -DCMAKE_PREFIX_PATH="D:/Qt/6.9.3/msvc2022_64/lib/cmake"
cmd /c scripts\msvc_env.cmd --build --preset win_debug --parallel 8
```

发布构建用 `win_release`（默认不构建测试），测试用 `win_release_test`。DuckDB 的 FTS 扩展从本地安装打包：找不到 `fts.duckdb_extension` 时，先运行 `duckdb -c "INSTALL fts;"`。

---

## Linux

```bash
git submodule update --init alcedo_studio/src/third_party/lensfun alcedo_studio/src/third_party/QuickQanava
git submodule update --init --recursive alcedo_studio/src/third_party/libraw alcedo_studio/src/third_party/libultrahdr alcedo_studio/src/third_party/grpc alcedo_studio/src/third_party/protobuf
scripts/install_vulkan_tools_linux.sh "$HOME/vulkan_tools"
export ALCEDO_VULKAN_TOOLS_DIR="$HOME/vulkan_tools"
cmake --preset linux_release
cmake --build --preset linux_release --target alcedo_main
```

开始前用 `vulkaninfo --summary` 确认驱动提供 Vulkan 1.3。Lensfun 从子模块构建，请不要用系统的 Lensfun 代替。`scripts/package_linux_appimage.sh` 用同一个预设打 AppImage，`scripts/verify_linux_appimage.sh` 检查它；要让 AppImage 在 glibc 2.35 上启动，请在 Ubuntu 22.04 上构建。

---

## macOS

macOS 的步骤（Homebrew 依赖、Vulkan 工具、预设）见主仓库文档。应用包里自带 MoltenVK，用户不需要另装 Vulkan。
