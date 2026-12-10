---
sidebar_position: 1
---

import {GpuErrorDialogMock} from '@site/src/components/AppMocks';

# Installation

Alcedo Studio 0.3.8 runs on Vulkan 1.3 only. Before you install, check that your graphics driver supports it. This is the most common start problem in this release, and one driver update usually fixes it.

---

## System requirements

| Platform | System | GPU |
| --- | --- | --- |
| Windows | Windows 10 or 11, x64 | A GPU and driver that support Vulkan 1.3 |
| macOS | 13.3 or later, Apple Silicon (M1 or newer) | The app ships MoltenVK, which runs Vulkan on Metal |
| Linux (experimental) | x86_64, glibc 2.35 or later, Wayland or X11 | A Vulkan 1.3 driver; needs the distribution's `libvulkan1` and `libopengl0` |

You need at least 8 GB of memory. With a large library, 16 GB gives you more room.

So far the Linux build has only run on a software Vulkan driver (lavapipe). It hasn't been tested on a real GPU driver yet. If you try it on a Linux GPU, please tell me in [GitHub Issues](https://github.com/zidage/AlcedoStudio/issues), whether it works or not. Linux has no AI features for now, and in-app updates don't cover the AppImage.

---

## Download and install

The installers are on [GitHub Releases](https://github.com/zidage/AlcedoStudio/releases).

**Windows**: run the installer and follow the wizard.

**macOS**: open the `.dmg` and drag Alcedo Studio into Applications.

**Linux**:

```sh
chmod +x AlcedoStudio-0.3.8-Linux-x86_64.AppImage
./AlcedoStudio-0.3.8-Linux-x86_64.AppImage
```

`alcedo-cli` installs with the main program: on Windows it sits next to the main program, on macOS it's inside the app bundle. See [alcedo-cli](../automation/cli.md) for how to use it.

---

## First start

On the first start, Alcedo Studio runs a Vulkan start check on your GPU, so you wait a few seconds longer than usual. It runs the check again after you update the graphics driver or Alcedo Studio. When the check passes, `Settings > Acceleration` lists the backend (Vulkan), the device name, the driver version and the result of the start check. This page is for viewing only; it has no options to switch.

If the check fails, or the GPU hits an error it can't recover from while running (device lost, out of GPU memory and so on), you see the dialog below. Errors that can be retried get an extra **Retry** button. Otherwise you can only **Quit**.

<GpuErrorDialogMock />

- **Show Details** expands the exact error, for example that the device doesn't support Vulkan 1.3.
- The **Log file** row gives the full path of the log. You can select and copy it.
- **Copy Details** copies the error to the clipboard. When you report a problem, attach it together with the files in the log folder. You can also open the log folder from `Settings > About > Open Log Folder`.
- **Previous Release** opens the download page of the [0.3.8 preview](https://github.com/zidage/AlcedoStudio/releases/tag/v0.3.8-preview). It's the last release with the CUDA, OpenCL and Metal backends. If your GPU has no Vulkan 1.3 driver at all, you can use it for now.

When Vulkan fails to start, the program stops at this dialog. It doesn't switch to another backend and carry on. If you need the old backends, install the 0.3.8 preview again.

---

## The `.alcd` project file

A project is one `.alcd` file. It holds a DuckDB database: the paths of the photos, EXIF, ratings, labels, and the full edit history and versions of every photo. Source photos aren't copied into it, and they aren't changed.

So a backup needs two things: the `.alcd` file and the folders your photos are in.

What happens when photos move depends on how you added them to the project:

- Photos you add with **Import** are recorded by absolute path. If you move the source file, the project shows it as missing.
- Folders you add with **Mount** follow the disk. If you rename or move a photo inside a mounted folder, its edits stay.

For how the two differ, see [Import, Mount and Organize](../library/import-and-organize.md).

---

## Downloads after installing

- **Official LUT Packages**: `Settings > LUTs and Color Management`. See [LUT Library](../editing/lut-library.md).
- **AI models** (AI Mask, AI Denoise, CLIP search): `Settings > AI Models`. Each model has its own license; read the note on its card before you download. See [AI Models](../ai/model-management.md).

Next: [Interface Overview](./interface-overview.md).
