---
sidebar_position: 1
---

import {GpuErrorDialogMock} from '@site/src/components/AppMocks';

# 安装

Alcedo Studio 0.3.8 只认 Vulkan 1.3。装之前先确认你的显卡驱动支持它：这是这一版最常见的启动问题，而它通常只要更新一次驱动就能解决。

---

## 系统要求

| 平台 | 系统 | 显卡 |
| --- | --- | --- |
| Windows | Windows 10 或 11，x64 | 显卡和驱动支持 Vulkan 1.3 |
| macOS | 13.3 或更高，Apple Silicon（M1 或更新） | 应用自带 MoltenVK，把 Vulkan 转到 Metal 上运行 |
| Linux（实验性） | x86_64，glibc 2.35 及以上，Wayland 或 X11 | Vulkan 1.3 驱动；需要发行版的 `libvulkan1` 和 `libopengl0` |

内存至少 8 GB；图库大的话，16 GB 用起来更从容。

Linux 版目前只在软件 Vulkan 驱动（lavapipe）上跑过，还没在真实显卡驱动上验证。如果你在 Linux 显卡上试了，不管成功还是失败，都欢迎到 [GitHub Issues](https://github.com/zidage/AlcedoStudio/issues) 告诉我。Linux 上暂时没有 AI 功能，应用内更新也不覆盖 AppImage。

---

## 下载与安装

安装包在 [GitHub Releases](https://github.com/zidage/AlcedoStudio/releases)。

**Windows**：运行安装程序，按向导完成。

**macOS**：打开 `.dmg`，把 Alcedo Studio 拖进“应用程序”。

**Linux**：

```sh
chmod +x AlcedoStudio-0.3.8-Linux-x86_64.AppImage
./AlcedoStudio-0.3.8-Linux-x86_64.AppImage
```

`alcedo-cli` 和主程序装在一起：Windows 在主程序旁边，macOS 在应用包里。用法见 [alcedo-cli](../automation/cli.md)。

---

## 第一次启动

第一次启动时，Alcedo Studio 会在你的显卡上做一次 Vulkan 启动检查，所以会比平时多等几秒。显卡驱动或 Alcedo Studio 更新后，它会再检查一次。检查通过后，`设置 > 加速` 里会列出后端（Vulkan）、设备名、驱动版本和启动检查的结果。这一页只用来查看，没有可以切换的选项。

如果检查失败，或者运行中 GPU 出了无法恢复的错误（设备丢失、显存耗尽等），你会看到下面这个对话框。可以重试的错误会多一个 **重试** 按钮；否则只能 **退出**。

<GpuErrorDialogMock />

- **显示详细信息** 展开具体的错误，比如设备不支持 Vulkan 1.3。
- **日志文件** 一行给出日志的完整路径，可以选中复制。
- **复制详细信息** 把错误复制到剪贴板。提交问题时，请把它和日志文件夹里的文件一起附上。日志文件夹也可以在 `设置 > 关于 > 打开日志文件夹` 打开。
- **上一版本** 打开 [0.3.8 预览版](https://github.com/zidage/AlcedoStudio/releases/tag/v0.3.8-preview) 的下载页。它是最后一个带 CUDA、OpenCL 和 Metal 后端的版本。显卡实在没有 Vulkan 1.3 驱动时，可以先用它。

Vulkan 启动失败，程序就停在这个对话框，不会换别的后端接着跑。需要旧后端的话，请装回 0.3.8 预览版。

---

## `.alcd` 项目文件

一个项目就是一个 `.alcd` 文件，里面是 DuckDB 数据库：照片的路径、EXIF、评分、标签、每张照片的完整编辑历史和版本。源照片不会被复制进去，也不会被改动。

所以备份时要备份两样东西：`.alcd` 文件，以及照片所在的文件夹。

照片挪了位置怎么办，取决于你是怎么把它们放进项目的：

- **导入** 的照片按绝对路径记录。源文件移走后，项目会把它显示为缺失。
- **挂载** 的文件夹跟着磁盘走。照片在挂载的文件夹里改名或移动，编辑记录都还在。

两者的区别见 [导入、挂载与整理](../library/import-and-organize.md)。

---

## 装好之后可以下载的东西

- **官方 LUT 包**：`设置 > LUT 和色彩管理`。见 [LUT 库](../editing/lut-library.md)。
- **AI 模型**（AI 蒙版、AI 降噪、CLIP 搜索）：`设置 > AI 模型`。每个模型有自己的许可证，下载前请看卡片上的说明。见 [AI 模型](../ai/model-management.md)。

下一步：[界面总览](./interface-overview.md)。
