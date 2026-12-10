---
sidebar_position: 1
---

import {GpuErrorDialogMock} from '@site/src/components/AppMocks';

# Installation

## 1 Scope

This page gives the system requirements and the installation procedures for the three platforms. It also gives the Vulkan start check at the first start, the backup of `.alcd` project files and the procedures for a failed start. It applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Render backend

Alcedo Studio 0.3.8 uses only Vulkan 1.3 to render. In 0.3.8, the most frequent start problem is a graphics driver that does not support Vulkan 1.3. Usually, one update of the graphics driver solves this problem.

### 2.2 Contents of the installation

The installation package contains the main program and `alcedo-cli`. On Windows, `alcedo-cli` is in the same folder as the main program. On macOS, it is in the application bundle. For its use, refer to [alcedo-cli](../automation/cli.md).

### 2.3 Project file

A project is one `.alcd` file (refer to [Terms](../glossary.md)). The file contains a DuckDB database. The database keeps the paths, EXIF data, ratings and labels of the photos, and the full edit history and the versions of each photo. The project does not contain copies of the source photos and does not change them.

When a photo moves, the result depends on the method that added the photo to the project:

- Photos that you add with **Import** are recorded by their absolute paths. If a source file moves, the project shows the photo as missing.
- A folder that you add with **Mount** follows the folder on the disk. When a photo in a mounted folder gets a new name or moves, its edit records stay.

For the differences between the two methods, refer to [Import, Mount and Organize](../library/import-and-organize.md).

## 3 Prerequisites

Before the installation, make sure that the computer meets the requirements in Table 1.

**Table 1 System requirements**

| Platform | System | Graphics card |
| --- | --- | --- |
| Windows | Windows 10 or 11, x64 | The graphics card and its driver support Vulkan 1.3 |
| macOS | 13.3 or later, Apple Silicon (M1 or newer) | The application contains MoltenVK, which runs Vulkan on Metal |
| Linux (experimental) | x86_64, glibc 2.35 or later, Wayland or X11 | A Vulkan 1.3 driver; the `libvulkan1` and `libopengl0` packages of the distribution are necessary |

The computer must have a minimum of 8 GB of memory. For a large library, 16 GB of memory is recommended.

Before the installation, make sure that the graphics driver supports Vulkan 1.3.

NOTE 1: The Linux build is not yet tested on real graphics drivers. Reports of your results on Linux, both success and failure, are welcome on [GitHub Issues](https://github.com/zidage/AlcedoStudio/issues).

NOTE 2: At this time, the Linux build has no AI functions. In-app updates do not apply to the AppImage.

## 4 Procedures

### 4.1 Download the installation package

Do these steps to get the installation package:

1. Open [GitHub Releases](https://github.com/zidage/AlcedoStudio/releases).
2. Download the installation package for your platform.

### 4.2 Install on Windows

Do these steps to install:

1. Run the installer.
2. Follow the instructions of the wizard to complete the installation.

### 4.3 Install on macOS

Do these steps to install:

1. Open the `.dmg` file.
2. Drag Alcedo Studio into **Applications**.

### 4.4 Run on Linux

Do these steps to run the AppImage:

1. Give the AppImage the permission to execute:

   ```sh
   chmod +x AlcedoStudio-0.3.8-Linux-x86_64.AppImage
   ```

2. Run the AppImage:

   ```sh
   ./AlcedoStudio-0.3.8-Linux-x86_64.AppImage
   ```

### 4.5 First start

At the first start, Alcedo Studio runs a Vulkan start check on the graphics card. Thus the first start takes some seconds more than usual. After an update of the graphics driver or of Alcedo Studio, the start check runs again.

Do these steps to see the result of the start check:

1. Click **Settings**.
2. Select the **Acceleration** page.

Result: The page shows the backend (Vulkan), the device name, the driver version and the result of the start check. The page gives information only and has no options to change.

If the start check fails, refer to Section 5.

### 4.6 Make a backup of the project

Make a backup of these two items together:

- the `.alcd` project file;
- the folders that contain the photos.

### 4.7 Download optional content

After the installation, you can download these items:

- **Official LUT Packages**: download them in **Settings > LUTs and Color Management**. Refer to [LUT Library](../editing/lut-library.md);
- **AI Models** (AI Mask, AI Denoise, CLIP search): download them in **Settings > AI Models**. Refer to [AI Models](../ai/model-management.md). Each model has its own license. Read the text on the model card before you download the model.

## 5 Troubleshooting

### 5.1 GPU error dialog

Alcedo Studio shows the GPU error dialog (Figure 1) when the start check fails. It also shows this dialog when the GPU has an error during operation that it cannot recover from. Examples are a lost device or no more GPU memory. For an error that you can try again, the dialog shows a **Retry** button. For other errors, the only option is **Quit**.

<GpuErrorDialogMock />

**Figure 1 GPU error dialog**

Table 2 gives the controls of the dialog.

**Table 2 Controls of the GPU error dialog**

| Control | Description |
| --- | --- |
| **Show Details** | Shows the specific error, for example that the device does not support Vulkan 1.3 |
| **Log file** | Gives the full path of the log on one line. You can select and copy the path |
| **Copy Details** | Copies the error to the clipboard |
| **Previous Release** | Opens the download page of the [0.3.8 preview](https://github.com/zidage/AlcedoStudio/releases/tag/v0.3.8-preview) |
| **Retry** | Shows only for errors that you can try again |
| **Quit** | Closes Alcedo Studio |

### 5.2 Report a problem

Do these steps to report a start error:

1. In the GPU error dialog, click **Copy Details**.
2. Open the log folder. The **Log file** row of the dialog gives the full path of the log. You can also click **Open Log Folder** in **Settings > About**.
3. When you submit the issue, attach the copied details and the files in the log folder.

### 5.3 No Vulkan 1.3 driver for the graphics card

If Vulkan does not start, Alcedo Studio shows the GPU error dialog. When you close the dialog, Alcedo Studio stops. It does not change to a different backend.

The 0.3.8 preview is the last release with the CUDA, OpenCL and Metal backends. If the graphics card has no Vulkan 1.3 driver, you can click **Previous Release** to get the 0.3.8 preview. Then install the 0.3.8 preview.

See also: [Interface Overview](./interface-overview.md), [Terms](../glossary.md).
