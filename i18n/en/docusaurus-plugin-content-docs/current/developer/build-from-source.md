---
sidebar_position: 2
---

# Build from Source

## 1 Scope

This page gives the main points to build Alcedo Studio from the source code. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

The reference for the latest and most complete build steps is [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md) in the main repository. That document stays in agreement with the top-level `CMakeLists.txt` and `CMakePresets.json`.

The only GPU backend is Vulkan. Each platform builds the Vulkan backend. Refer to [GPU Backend: Vulkan](./gpu-backend.md).

## 3 Prerequisites

Before you build, make sure that the requirements in Table 1 are met.

**Table 1 Build requirements**

| Item | Requirement |
| --- | --- |
| Platform | Windows 10/11 x64 (MSVC), macOS 13.3+ on Apple Silicon, or Linux x86_64 |
| GPU backend | Vulkan only. Each platform builds the Vulkan backend |
| Vulkan tools | Slang (`slangc`), `spirv-val`, volk, VulkanMemoryAllocator. On Windows, the tools come from vcpkg. On macOS and Linux, install the tools with `scripts/install_vulkan_tools_macos.sh` or `scripts/install_vulkan_tools_linux.sh`. Then set `ALCEDO_VULKAN_TOOLS_DIR` |
| Build tools | CMake 3.21+, Ninja, Git |
| Qt | 6.3+, with `Core`, `LinguistTools`, `Svg`, `Widgets`, `Quick`, `Qml`, `QuickControls2`, `QuickDialogs2`, `QuickEffects`, `ShaderTools`, `GuiPrivate`, `OpenGL`. To build the tests, `Test` is also necessary |
| Windows | Visual Studio 2022 (MSVC x64) |
| macOS | Xcode Command Line Tools and the Homebrew dependencies |

## 4 Procedures

### 4.1 Initialize the submodules

To initialize the submodules, do this step:

1. Run these commands:

   ```bash
   git submodule update --init --recursive \
     alcedo_studio/src/third_party/lensfun \
     alcedo_studio/src/third_party/libultrahdr \
     alcedo_studio/src/third_party/metal-cpp
   git submodule update --init alcedo_studio/src/third_party/QuickQanava
   ```

The submodules are checked out into the source tree.

NOTE: On macOS, `metal-cpp` shows the Vulkan frames. It is not used for compute.

### 4.2 Build on Windows

To build on Windows, do these steps. The wrapper script `scripts\msvc_env.cmd` first sets the MSVC environment variables. Then the script configures and builds with the preset.

1. Initialize vcpkg:

   ```powershell
   .\vcpkg\bootstrap-vcpkg.bat
   ```

2. Install libarchive:

   ```powershell
   .\vcpkg\vcpkg.exe install "libarchive[lzma]:x64-windows"
   ```

3. Configure:

   ```powershell
   cmd /c scripts\msvc_env.cmd --preset win_debug `
     -DCMAKE_PREFIX_PATH="D:/Qt/6.9.3/msvc2022_64/lib/cmake"
   ```

4. Build:

   ```powershell
   cmd /c scripts\msvc_env.cmd --build --preset win_debug --parallel 8
   ```

The debug build is complete.

NOTE: For a release build, use the `win_release` preset. This preset does not build the tests by default. For tests, use the `win_release_test` preset.

The DuckDB FTS extension is packaged from the local installation. If `fts.duckdb_extension` is not found, run `duckdb -c "INSTALL fts;"` first.

### 4.3 Build on Linux

To build on Linux, do these steps.

Prerequisite: `vulkaninfo --summary` shows that the driver supports Vulkan 1.3.

1. Initialize the submodules:

   ```bash
   git submodule update --init alcedo_studio/src/third_party/lensfun alcedo_studio/src/third_party/QuickQanava
   git submodule update --init --recursive alcedo_studio/src/third_party/libraw alcedo_studio/src/third_party/libultrahdr alcedo_studio/src/third_party/grpc alcedo_studio/src/third_party/protobuf
   ```

2. Install the Vulkan tools and set `ALCEDO_VULKAN_TOOLS_DIR`:

   ```bash
   scripts/install_vulkan_tools_linux.sh "$HOME/vulkan_tools"
   export ALCEDO_VULKAN_TOOLS_DIR="$HOME/vulkan_tools"
   ```

3. Configure and build:

   ```bash
   cmake --preset linux_release
   cmake --build --preset linux_release --target alcedo_main
   ```

The build of `alcedo_main` is complete.

Lensfun is built from the submodule. Do not use the Lensfun of the system as a replacement.

NOTE: `scripts/package_linux_appimage.sh` packages an AppImage with the same preset. `scripts/verify_linux_appimage.sh` checks this AppImage.

If the AppImage must start on glibc 2.35, build on Ubuntu 22.04.

### 4.4 Build on macOS

For the macOS build steps (Homebrew dependencies, Vulkan tools, presets), refer to [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md) in the main repository.

NOTE: The app bundle contains MoltenVK. Users do not need to install Vulkan separately.

See also: [Architecture Overview & Core Design](./architecture-overview.md), [GPU Backend: Vulkan](./gpu-backend.md).
