---
sidebar_position: 1
---

# Upgrade Guide

Before you upgrade to 0.3.8, copy all your `.alcd` project files to another drive. 0.3.8 rewrites a project the moment it opens it, and you can't undo that. A backup is the only way back to the old look.

---

## Upgrading to 0.3.8

0.3.8 replaces three things that change how a finished photo looks: the display transform, Bayer demosaicing and highlight reconstruction. Photos edited in earlier versions look different in 0.3.8. The change comes from the algorithms; the parameters keep the values you set.

| Change | What you'll see | What to do |
| --- | --- | --- |
| ALDRT replaces OpenDRT | Photos that used OpenDRT now show with ALDRT's default parameters (Highlight Roll-off at 1.90); both tone and color change | Adjust ALDRT's seven sliders again in [Display Transform](../editing/display-and-effects.md). Results with ACES 2.0 and Film Print stay the same |
| LMMSE replaces RCD | Detail in Bayer photos changes slightly | Usually nothing |
| New highlight reconstruction | The color and transitions of overexposed areas change | Check the highlight reconstruction result in RAW Decode |
| The default saturation of new photos is now +15 | Affects only photos imported after the upgrade | Change it in `Settings > Default Behavior > RAW Import` |
| Thumbnails render again | The first time you open a project, the Library makes new thumbnails | Wait for the background task to finish |

For delivered work whose look must stay the same, export it in 0.3.7 first, then upgrade.

### GPU requirement

0.3.8 renders with Vulkan only. The CUDA, OpenCL and Metal backends are gone, and Windows, macOS (through MoltenVK) and Linux share the same code. Your GPU and driver need to support Vulkan 1.3, so update your graphics driver before you upgrade. See [Installation](../getting-started/installation.md) for details.

When Vulkan fails to start, Alcedo Studio shows the error and the log file, then quits. It doesn't fall back to another backend. The "Previous Release" button in the error dialog opens the download page of the 0.3.8 preview, the last release with CUDA, OpenCL and Metal.

### License

From 0.3.8 on, Alcedo Studio is released under the Apache License 2.0. 0.1.2 through the 0.3.8 preview used GPL-3.0. To change the license, all code derived from GPLv3 projects was rewritten: demosaicing and highlight reconstruction are implemented from published papers, ALDRT replaces OpenDRT, and our own EXIF/XMP reader replaces Exiv2. The AI models that the app downloads are still GPL-3.0.

---

## Upgrade notes for 0.3.4 to 0.3.7

| Version | Change | Effect on older projects |
| --- | --- | --- |
| 0.3.7 | AI Denoise, mounted folders, edit presets | Projects open as usual |
| 0.3.6 | Shadows, Highlights, Whites and Blacks use new algorithms; Shadows and Highlights moved before the tone curve; the tone curve now renders the same as the curve drawn in the panel | Older photos that used these adjustments may look different |
| 0.3.6 | Newly imported RAW photos use the "Cl. Digit" tone curve by default | Existing photos keep their settings |
| 0.3.5 | "Advanced Content Analysis" removed | Existing analysis results stay; delete the API keys you saved for it |
| 0.3.4 | The color wheels split into Lift, Gamma, Gain and Offset, and Master now uses EV as its unit | Old color wheel parameters convert automatically and history is kept; scripts that set these parameters need the new units |
| 0.3.4 | AI models are downloaded separately in `Settings > AI Models` | Each model is under its own license |

## Earlier versions

| Change | Version | Notes |
| --- | --- | --- |
| Project format redesign | Since 0.3.0 | 0.3.x can't open projects from 0.2.9 or earlier. For an old project, export the finished photos with the old version, or create a new project in 0.3.x and import the source photos again |
| Node pipeline and mask groups | Since 0.3.0 | The merge operation was replaced by [selective copy and paste](../getting-started/edit-history-and-versions.md) |
| LUT packages downloaded on demand | Since 0.3.1 | After upgrading, download the official packages in `Settings > LUTs and Color Management`; custom LUTs need an input and output encoding |
| Export presets | Since 0.3.3 | Export presets replaced the old presets that held only file names |

The full notes for each version are under **Complete Release Notes** in the sidebar.
