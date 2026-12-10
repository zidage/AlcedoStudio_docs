---
sidebar_position: 1
---

import {RawDecodePanelMock, RenderProgressMock} from '@site/src/components/AppMocks';

# RAW Decode, AI Denoise and Geometry

The **RAW Decode** page sets the starting point of every later adjustment: where the white balance comes from, which demosaic algorithm runs, whether to denoise, and how the lens is corrected. The settings on this page apply to the whole photo, and every grading node works on top of its result.

---

## Panel layout

For a RAW photo, the **RAW Decode** page has four parts from top to bottom: Camera Profile, White Balance, Lens Calibration and RAW Decode.

<RawDecodePanelMock />

When you open a JPEG, PNG, TIFF or EXR, the page title changes to **Input**, and only two parts remain: **Input Color** and **Lens Calibration**. See the last section of this page.

---

## White balance

- **As Shot**: uses the white balance the camera recorded.
- **Custom**: set **Temperature** (2000 to 15000 K, with 6000 K at the middle of the track) and **Tint** (−150 to +150) yourself.

The fastest way is the eyedropper. Click the eyedropper button next to the **White Balance** heading (or press `W`), then click a spot in the photo that should be neutral grey, such as a white wall, grey concrete or clouds on an overcast day. The mode switches to Custom, and temperature and tint are set in one step, as one history entry. The eyedropper isn't available while a comparison is open.

Double-click the temperature or tint slider to go back to the camera's as-shot value.

This white balance applies to the camera RGB image after RAW processing. The **Look** page has another set of white balance controls. It is computed with CAT02 inside a grading node and suits local or creative warming and cooling. See [Tone, Curves and Color](./tone-and-color.md).

---

## Camera profiles (DCP)

If you have DCP camera profiles (for example, `CameraProfiles` in the Lightroom Classic install folder, or profiles extracted from Adobe DNG Converter), set that folder in `Settings > LUTs and Color Management > Camera profiles`. The **Camera Profile** drop-down then lists the profiles that match the current camera.

- The default is **Built-in**. When a DNG file carries its own profile, the default is **Embedded**.
- When a profile includes a tone curve, an extra **Tone Curve** switch appears. Turn it on to load that curve into the [Tone Curve](./tone-and-color.md) tool, where you can keep editing it.
- A DNG file used with an external profile keeps its own calibration data.

The processing of Alcedo Studio differs from Adobe Camera Raw and from the camera's own processing, so the same profile can look different.

---

## Demosaic

**Method** has four options:

| Option | Description |
| --- | --- |
| Auto | The default. LMMSE for Bayer sensors, Neural for Fujifilm X-Trans |
| LMMSE | Implemented from the paper by Zhang and Wu (2005). On a 6064 × 4040 frame it takes 12.0 ms, where the former RCD took 36.9 ms, and it uses about one ninth of the GPU memory of RCD |
| Neural | A small network that runs on the GPU, distilled from DemosaicNet. It works for both Bayer and X-Trans |
| Legacy | The traditional X-Trans interpolation. It shows only for X-Trans photos |

0.3.8 removed RCD. Older photos that used RCD now show with LMMSE, and fine detail may change slightly.

**Enable Highlight Reconstruction** is on by default. When one color channel clips and the others don't, it fills in the missing values with a local truncated Gaussian estimate (after Zhang and Brainard, 2004). 0.3.8 changed to this algorithm, so the color and transitions in clipped areas of older photos may differ from before.

---

## AI Denoise

AI Denoise uses a neural network to denoise and demosaic in one step. It works on Bayer RAW only. It suits high ISO, dark scenes and photos whose shadows need a large lift. On a clean low-ISO photo you'll barely see a difference, but rendering gets slower.

**Before you start**: download the AI Denoise model in `Settings > AI Models > Editor Models`. On Windows it runs through DirectML on graphics cards that support Direct3D 12. On Apple Silicon Macs it uses the Neural Engine. Linux isn't supported yet.

**Turn it on**: turn on **AI Denoise** in the **RAW Decode** part. With the switch on, Method changes to a locked "AI Denoise" option. Turn the switch off to go back to your previous method. If you haven't downloaded the model yet, the switch takes you to the AI Models page.

The first render takes a moment. The bottom left of the viewport shows the current step and its progress:

<RenderProgressMock />

During the render you first see the library preview. The steps are "Reading RAW", "AI Denoise" (with the number of tiles done) and "Developing". Each segment of the progress bar at the bottom is one step.

**When something goes wrong**, a card appears on the viewport. It gives the reason and offers **Turn Off AI Denoise** (one history entry, followed by a new render):

| Card | Reason | What to do |
| --- | --- | --- |
| AI Denoise model not installed | The model isn't in the model folder | Click **Manage** to download it, or turn off AI Denoise |
| This GPU is too slow for AI Denoise | The estimated time is over the limit | Turn off AI Denoise. Until you restart, this GPU stays marked as too slow |
| AI Denoise does not support this sensor | Pasted settings landed on an X-Trans photo, a monochrome RAW or a raster image | Turn off AI Denoise |
| AI Denoise failed | An error at run time, for example out of GPU memory | Read the details on the card. After you turn it off, the photo renders with the normal demosaic |

**In batches**: turn on AI Denoise on one photo, right-click and choose **Copy Adjustments**, check **RAW Decode**, then use **Paste Adjustments** on the other photos. The RAW Decode item includes the denoise switch, the demosaic method and highlight reconstruction. On export, the model runs for each photo that has denoise turned on. Within one export queue, the model session and GPU memory are kept between photos, which is faster when there are many photos.

Library thumbnails are made with the normal demosaic. Only the editor and export show the denoised image.

---

## Lens calibration

- **Enable Lens Calibration**: corrects distortion, vignetting and lateral chromatic aberration with Lensfun profiles. Resampling for distortion and chromatic aberration uses Lanczos-3.
- **Auto-detect lens**: matches by the lens name and focal length in the EXIF data. When nothing matches, it shows "Manual selection required".
- When you pick a make and model by hand, "Auto-detect lens" is unchecked for you. A profile you pick by hand works across mounts, which helps with adapted vintage lenses.
- When the embedded correction of a DNG covers lateral chromatic aberration only, Lensfun can still correct distortion.
- For fixed-lens cameras such as the Fujifilm GFX100RF, Ricoh GR III and GR IIIx, auto mode finds their built-in lens profile.

---

## Crop and rotation

The **Geometry** page sets the crop frame, aspect ratio and rotation for the whole photo.

- **Aspect Ratio** offers presets, or you can enter a custom width and height. When it's locked, dragging a corner of the crop frame keeps the ratio.
- On the canvas, drag near the edges of the crop frame to resize it. Drag **outside** the four corners to rotate the image. A finer guide grid shows while you rotate.
- Rotation goes from −180° to +180° in steps of 0.1°. While you rotate, the crop frame stays inside the image.
- **Reset crop and rotation** returns to the full frame.

---

## Input color for raster images

JPEG, PNG, TIFF and EXR files have no RAW decode step, so they need to know their color space. **Input Profile** has these options: Auto (from file), sRGB, Display P3, Adobe RGB, Rec.2020, ProPhoto, Linear Rec.709.

Auto reads the ICC profile in the file, the PNG chromaticity data or the EXR primaries. If the file carries none of these and you know its color space, pick it by hand.

---

Next page: [Nodes, Masks and AI Masks](./nodes-and-masks.md).
