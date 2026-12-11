---
sidebar_position: 1
---

# Upgrade Guide

## 1 Scope

This page applies to an upgrade from an earlier version to Alcedo Studio 0.3.8. It gives the changes, the upgrade procedure and the procedure for a failed start. It also lists the upgrade notes for 0.3.7 and earlier versions.

## 2 Overview

### 2.1 Changes to the appearance in 0.3.8

0.3.8 replaces three processes that change the appearance of the finished photo: the display transform, Bayer demosaic and highlight reconstruction. Photos that you edited in an earlier version look different in 0.3.8. The changes come from the algorithms. The parameters keep the values that you set. Table 1 gives each change.

**Table 1 Changes in 0.3.8**

| Change | Result | Action |
| --- | --- | --- |
| ALDRT replaces OpenDRT | Photos that used OpenDRT now show with the default parameters of ALDRT (**Highlight Roll-off** at 1.90). Both the tone and the color change | Adjust the seven ALDRT sliders again, as given in [Display Transform and Post Processing](../editing/display-and-effects.md). Photos with ACES 2.0 or Film Print show the same result as before |
| LMMSE replaces RCD | The detail in Bayer photos changes slightly | Usually, no action is necessary |
| New highlight reconstruction | The color and the transitions of overexposed areas change | Examine the result of the highlight reconstruction in **RAW Decode** |
| The default saturation of new photos is now +15 | Applies only to photos that you import after the upgrade | Change it in **Settings > Default Behavior > RAW Import** |
| Thumbnails render again | When a project opens for the first time, the Library workspace makes new thumbnails | Wait until the background task is complete |

### 2.2 Render backend

On Windows, macOS and Linux, 0.3.8 uses only Vulkan to render. The CUDA, OpenCL and Metal backends are removed. The graphics card and its driver must support Vulkan 1.3. For the system requirements, refer to [Installation](../getting-started/installation.md).

### 2.3 License

Since 0.3.8, Alcedo Studio is released under the Apache License 2.0. The versions from 0.1.2 to the 0.3.8 preview used GPL-3.0. The AI models that the application downloads still use GPL-3.0.

### 2.4 Upgrade notes for 0.3.4 to 0.3.7

Table 2 gives the changes in 0.3.4 to 0.3.7 that have an effect on older projects.

**Table 2 Upgrade notes for 0.3.4 to 0.3.7**

| Version | Change | Effect on older projects |
| --- | --- | --- |
| 0.3.7 | AI Denoise, mounted folders, edit presets | Projects open as usual |
| 0.3.6 | Shadows, Highlights, Whites and Blacks use new algorithms. Shadows and Highlights moved before the tone curve. The render of the tone curve agrees with the curve that the panel draws | Older photos that used these adjustments can look different |
| 0.3.6 | Newly imported RAW photos use the **Cl. Digit** tone curve by default | Photos that are already in a project keep their settings |
| 0.3.5 | "Advanced Content Analysis" is removed | The analysis results that are already available stay. Delete the API keys that you saved for this function |
| 0.3.4 | The color wheels are divided into Lift, Gamma, Gain and Offset. Master now uses EV as its unit | The parameters of the old color wheels are converted automatically, and the history entries stay. Scripts that set these parameters must use the new units |
| 0.3.4 | AI models are downloaded separately in **Settings > AI Models** | Each model has its own license |

### 2.5 Upgrade notes for earlier versions

Table 3 gives the changes from 0.3.0 to 0.3.3.

**Table 3 Upgrade notes for 0.3.0 to 0.3.3**

| Change | Version | Description |
| --- | --- | --- |
| New project format | Since 0.3.0 | 0.3.x cannot open projects from 0.2.9 or earlier versions. For an old project, export the finished photos in the old version. Alternatively, create a new project in 0.3.x and import the source photos again |
| Node pipeline and mask groups | Since 0.3.0 | Selective copy and paste replaces the merge operation. Refer to [History, Versions and Presets](../getting-started/edit-history-and-versions.md) |
| LUT packages are downloaded on demand | Since 0.3.1 | After the upgrade, download the official LUT packages in **Settings > LUTs and Color Management**. Specify the input encoding and the output encoding of each custom LUT |
| Export presets | Since 0.3.3 | Export presets replace the old presets that contained only file names |

For the full notes of each version, refer to **Complete Release Notes** in the sidebar.

## 3 Procedures

### 3.1 Upgrade to 0.3.8

Do these steps to upgrade to 0.3.8.

:::danger[WARNING]
Copy all `.alcd` project files to a different disk before you upgrade. When 0.3.8 opens a project, it writes changes to the project file, and you cannot undo these changes. A backup is the only method to get the old appearance back.
:::

1. Copy all `.alcd` project files to a different disk.
2. In 0.3.7, export the finished work that you delivered and that must keep its appearance.
3. Update the graphics driver. Make sure that the driver supports Vulkan 1.3.
4. Install 0.3.8 as given in [Installation](../getting-started/installation.md).
5. Open the project in 0.3.8.
6. Wait until the background task that makes new thumbnails is complete.

Result: The project file is changed, and the photos show with the changes in Table 1.

### 3.2 Examine the photos after the upgrade

Do these steps to examine the photos that you edited in an earlier version:

1. For photos that used OpenDRT, adjust the seven ALDRT sliders again in **Display Transform**.
2. For photos with overexposed areas, examine the result of the highlight reconstruction in **RAW Decode**.

To change the default saturation of newly imported photos, use **Settings > Default Behavior > RAW Import**.

## 4 Troubleshooting

If Vulkan does not start, Alcedo Studio shows the error and the log file and then closes. It does not change to a different backend. The **Previous Release** button in the error dialog opens the download page of the 0.3.8 preview. The 0.3.8 preview is the last release with the CUDA, OpenCL and Metal backends. For the error dialog, refer to [Installation](../getting-started/installation.md).

See also: [Installation](../getting-started/installation.md), [Display Transform and Post Processing](../editing/display-and-effects.md), [Terms](../glossary.md).
