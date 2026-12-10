---
sidebar_position: 1
---

import {RawDecodePanelMock, RenderProgressMock} from '@site/src/components/AppMocks';

# RAW Decode, AI Denoise and Geometry

## 1 Scope

This page describes the settings of the **RAW Decode** page (the **Input** page for raster images) and of the **Geometry** page. These settings include white balance, camera profile, demosaic, highlight reconstruction, AI Denoise, lens calibration, crop and rotation, and the input color of raster images. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 RAW Decode page

The **RAW Decode** page is in the [adjustment stack](../glossary.md). It sets the start point of all later adjustments: the source of the white balance, the demosaic algorithm, the denoise option and the lens correction method. The settings of this page apply to the full photo. All [grading nodes](../glossary.md) continue from its result.

For a RAW photo, the **RAW Decode** page has four parts from top to bottom: camera profile, white balance, lens calibration and RAW decode (Figure 1).

<RawDecodePanelMock />

**Figure 1 RAW Decode page**

When you open a JPEG, PNG, TIFF or EXR file, the page title changes to **Input**. The page then has only two parts: **Input Color** and **Lens Calibration** (see 2.8).

### 2.2 White balance

The white balance on the **RAW Decode** page has two modes:

- **As Shot**: Uses the white balance that the camera recorded.
- **Custom**: You set **Temperature** and **Tint**.

This white balance applies to the camera RGB image after the RAW process. The **Look** page has a second white balance. It is calculated with CAT02 in a grading node, and it is for local or creative warm and cool changes. See [Tone, Curves and Color](./tone-and-color.md).

### 2.3 Camera profiles (DCP)

Sources of DCP camera profiles include the `CameraProfiles` folder in the installation folder of Lightroom Classic. They also include files that you extract from Adobe DNG Converter. After you set the profile folder, the **Camera Profile** list shows the profiles for the current camera.

- The default item is **Built-in**. If the DNG file contains its own profile, the default item is **Embedded**.
- If a profile contains a tone curve, a **Tone Curve** switch is added. When you turn it on, the curve loads into the tone curve tool of [Tone, Curves and Color](./tone-and-color.md). You can continue to edit the curve there.
- A DNG file with an external profile keeps its own calibration data.

NOTE: Alcedo Studio processes images differently from Adobe Camera Raw and from the camera. Thus, the same profile can look different.

### 2.4 Demosaic and highlight reconstruction

**Method** has four options (Table 2).

0.3.8 removed RCD. Photos that used RCD now show with LMMSE. Fine detail can change slightly.

**Enable Highlight Reconstruction** is on by default. If one color channel is clipped and other channels are not, highlight reconstruction fills the clipped channel from the other channels. 0.3.8 has a new highlight reconstruction algorithm. Thus, the clipped areas of older photos can have different colors and transitions.

### 2.5 AI Denoise

AI Denoise uses one neural network to denoise and demosaic in one step. It applies only to Bayer RAW photos. AI Denoise is for photos with high ISO, dark scenes or shadows that need a large lift. Low-ISO photos have little noise. On these photos, AI Denoise changes the image very little, and the render time increases.

When the AI Denoise switch is on, **Method** shows a locked **AI Denoise** option. When the switch is off, the previous method comes back.

The first render takes some time. During the render, the Library preview shows first. The bottom left of the viewport shows the current step and its progress (Figure 2). The steps are **Reading RAW**, **AI Denoise** (with the number of processed tiles) and **Developing**. Each segment of the progress bar at the bottom is one step.

<RenderProgressMock />

**Figure 2 Render progress of AI Denoise**

Library thumbnails use the usual demosaic. Only the Editor workspace and the export show the denoised image. During an export, the model runs for each photo that has AI Denoise on.

### 2.6 Lens calibration

- **Enable Lens Calibration**: Corrects distortion, vignetting and lateral chromatic aberration with Lensfun profiles. Lanczos-3 resamples the image for distortion and chromatic aberration.
- **Auto-detect lens**: Finds the profile from the lens name and the focal length in the EXIF data. If no profile matches, it shows **Manual selection required**.
- A profile that you select manually also applies across lens mounts. This is useful for adapted old lenses.
- If the embedded correction of a DNG file corrects only lateral chromatic aberration, Lensfun can still correct distortion.
- For fixed-lens cameras such as the Fujifilm GFX100RF, Ricoh GR III and GR IIIx, the automatic mode finds the profile of the built-in lens.

### 2.7 Crop and rotation

The **Geometry** page sets the crop frame, the aspect ratio and the rotation. These settings apply to the full photo. During a rotation, a finer reference grid shows, and the crop frame stays in the image area.

### 2.8 Input color of raster images

JPEG, PNG, TIFF and EXR files have no RAW decode step. You must set their color space. Table 3 gives the options of **Input Profile**.

**Auto (from file)** reads the ICC profile, the PNG chromaticity data or the EXR primaries in the file.

## 3 Procedures

### 3.1 Set the white balance with the eyedropper

To set the white balance from a neutral color in the image, do these steps:

Prerequisites: The comparison is closed. When a comparison is open, the eyedropper is not available.

1. Click the eyedropper button next to the **White Balance** heading, or press `W`.
2. In the photo, click a position that must be neutral grey.

EXAMPLE: A white wall, a grey concrete floor, clouds on an overcast day.

The mode changes to **Custom**. The temperature and the tint are set at the same time, as one history entry.

### 3.2 Set the white balance manually

To set the white balance manually, do these steps:

1. In **White Balance**, select **Custom**.
2. Drag the **Temperature** and **Tint** sliders. Table 1 gives the ranges.

To go back to the as-shot values of the camera, double-click the **Temperature** or **Tint** slider.

### 3.3 Use a DCP camera profile

To use an external DCP camera profile, do these steps:

1. Open **Settings > LUTs and Color Management > Camera profiles**.
2. Set the folder that contains the DCP files.
3. On the **RAW Decode** page, select the profile in the **Camera Profile** list.
4. To use the tone curve of the profile, turn on the **Tone Curve** switch.

### 3.4 Turn on AI Denoise

To use AI Denoise on a Bayer RAW photo, do these steps:

Prerequisites:

- The AI Denoise model is downloaded in **Settings > AI Models > Editor Models**.
- On Windows, the computer has a graphics card with Direct3D 12 support. On a Mac, the computer has Apple silicon.

1. In the **RAW Decode** part, turn on **AI Denoise**.
2. Wait until the render is complete. Figure 2 shows the render progress.

The viewport shows the denoised image.

If the model is not downloaded, a click on the switch opens the AI Models page.

NOTE: Linux does not support AI Denoise at this time.

### 3.5 Apply AI Denoise to more than one photo

To apply the AI Denoise settings to more than one photo, do these steps:

1. Turn on **AI Denoise** on one photo.
2. Right-click the photo. Select **Copy Adjustments**.
3. Select **RAW Decode**.
4. Select the other photos.
5. Select **Paste Adjustments**.

The denoise switch, the demosaic method and the highlight reconstruction of the **RAW Decode** item apply to the selected photos.

### 3.6 Select the lens manually

To set the lens profile manually, do these steps:

1. In **Lens Calibration**, select the brand.
2. Select the model.

**Auto-detect lens** is cleared automatically.

### 3.7 Crop and rotate

To crop or rotate a photo, do these steps:

1. Open the **Geometry** page.
2. In **Aspect Ratio**, select a preset or type a custom width and height.
3. To keep the ratio, lock the aspect ratio. When the ratio is locked, it does not change when you drag a corner of the crop frame.
4. On the canvas, drag near the edges of the crop frame to change its size.
5. Drag **outside** the four corners of the crop frame to rotate the image.

To go back to the full image, click **Reset crop and rotation**.

### 3.8 Set the input profile of a raster image

To set the color space of a raster image without color information, do these steps:

1. Open the **Input** page.
2. In **Input Profile**, select the color space of the file.

## 4 Parameters

**Table 1 Parameters of white balance and geometry**

| Control | Range | Description |
| --- | --- | --- |
| **Temperature** | 2000 K to 15000 K | The center of the track is 6000 K |
| **Tint** | −150 to +150 | |
| Rotation | −180° to +180° | Step of 0.1° |

**Table 2 Demosaic methods**

| Option | Description |
| --- | --- |
| Auto | Default. LMMSE for Bayer sensors, Neural for Fujifilm X-Trans |
| LMMSE | Default algorithm for Bayer photos since 0.3.8. Faster than the former RCD |
| Neural | A neural network that runs on the GPU. Applies to Bayer and X-Trans |
| Legacy | The traditional interpolation for X-Trans. Shows only for X-Trans photos |

**Table 3 Options of Input Profile**

| Option | Description |
| --- | --- |
| Auto (from file) | Reads the color information in the file |
| sRGB | |
| Display P3 | |
| Adobe RGB | |
| Rec.2020 | |
| ProPhoto | |
| Linear Rec.709 | |

## 5 Troubleshooting

If AI Denoise has an error, a card shows on the viewport. The card gives the cause and has a **Turn Off AI Denoise** button. A click on **Turn Off AI Denoise** makes one history entry. Then the image renders again. Table 4 gives the types of cards.

**Table 4 AI Denoise error cards**

| Card | Cause | Action |
| --- | --- | --- |
| **AI Denoise model not installed** | The model is not in the model folder | Click **Manage** to download the model, or turn off AI Denoise |
| **This GPU is too slow for AI Denoise** | The estimated time is more than the limit | Turn off AI Denoise. Until a restart, the GPU stays marked as too slow |
| **AI Denoise does not support this sensor** | Pasted settings went to an X-Trans photo, a monochrome RAW photo or a raster image | Turn off AI Denoise |
| **AI Denoise failed** | An error occurred when Alcedo Studio processed this photo | Read the description on the card. After you turn off AI Denoise, the photo renders with the usual demosaic |

See also: [Nodes, Masks and AI Masks](./nodes-and-masks.md), [Tone, Curves and Color](./tone-and-color.md), [Terms](../glossary.md).
