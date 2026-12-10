---
sidebar_position: 2
---

# Build from Source

This page lists the key points for building 0.3.8. For the latest and most complete steps, follow [docs/build_from_source.md](https://github.com/zidage/AlcedoStudio/blob/main/docs/build_from_source.md) in the main repository; it stays in sync with the top-level `CMakeLists.txt` and `CMakePresets.json`.

---

## Prerequisites

| Item | Requirement |
| --- | --- |
| Platform | Windows 10/11 x64 (MSVC), macOS 13.3+ on Apple Silicon, or Linux x86_64 |
| GPU backend | Vulkan only. Every platform builds the Vulkan backend |
| Vulkan tools | Slang (`slangc`), `spirv-val`, volk, VulkanMemoryAllocator. On Windows they come from vcpkg; on macOS and Linux, install them with `scripts/install_vulkan_tools_macos.sh` or `scripts/install_vulkan_tools_linux.sh`, then set `ALCEDO_VULKAN_TOOLS_DIR` |
| Build tools | CMake 3.21+, Ninja, Git |
| Qt | 6.3+, with `Core`, `LinguistTools`, `Svg`, `Widgets`, `Quick`, `Qml`, `QuickControls2`, `QuickDialogs2`, `QuickEffects`, `ShaderTools`, `GuiPrivate`, `OpenGL`; `Test` too when you build the tests |
| Windows | Visual Studio 2022 (MSVC x64) |
| macOS | Xcode Command Line Tools and the Homebrew dependencies |

---

## Submodules

```bash
git submodule update --init --recursive \
  alcedo_studio/src/third_party/lensfun \
  alcedo_studio/src/third_party/libultrahdr \
  alcedo_studio/src/third_party/metal-cpp
git submodule update --init alcedo_studio/src/third_party/QuickQanava
```

On macOS, `metal-cpp` is used to display the Vulkan frames, not for compute.

---

## Windows

First use the wrapper script to set the MSVC environment variables, then configure and build with a preset:

```powershell
.\vcpkg\bootstrap-vcpkg.bat
.\vcpkg\vcpkg.exe install "libarchive[lzma]:x64-windows"

cmd /c scripts\msvc_env.cmd --preset win_debug `
  -DCMAKE_PREFIX_PATH="D:/Qt/6.9.3/msvc2022_64/lib/cmake"
cmd /c scripts\msvc_env.cmd --build --preset win_debug --parallel 8
```

Use `win_release` for a release build (it doesn't build the tests by default) and `win_release_test` for tests. The DuckDB FTS extension is packaged from the local install: if `fts.duckdb_extension` isn't found, run `duckdb -c "INSTALL fts;"` first.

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

Before you start, check with `vulkaninfo --summary` that the driver provides Vulkan 1.3. Lensfun is built from the submodule; don't replace it with the system Lensfun. `scripts/package_linux_appimage.sh` builds an AppImage with the same preset, and `scripts/verify_linux_appimage.sh` checks it. For the AppImage to start on glibc 2.35, build on Ubuntu 22.04.

---

## macOS

For the macOS steps (Homebrew dependencies, Vulkan tools, presets), see the main repository documentation. The app bundle ships with MoltenVK, so users don't need to install Vulkan separately.
