---
sidebar_position: 7
---

import {AldrtPanelMock} from '@site/src/components/AppMocks';

# Display Transform and Post Processing

## 1 Scope

This page describes the settings on the **Display Transform** page and the **Post Processing** page. It includes the three display transform methods, the ALDRT sliders, the color and encoding settings, and diffusion, detail and texture. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Display transform

All adjustments before the display transform (see [Terms](../glossary.md)) operate on scene values. The brightness of these values can be much higher than 1. The display transform maps the scene values to the range of the display. It sets how highlights change gradually to white and how saturated colors move into the gamut. With a different display transform, the same adjustments look clearly different.

**Method** on the **Display Transform** page has three options (see Table 1). In 0.3.8, the default method is **ALDRT**, which replaces OpenDRT. Photos that used OpenDRT show with the default ALDRT parameters, and their tones and colors change. See [Upgrade Guide](../releases/upgrade-guide.md).

### 2.2 ALDRT

The highlights of ALDRT (the Alcedo display transform) follow the look of Kodak 5207 negative printed on 2383 print film. Bright colors change smoothly to white, and their hue stays the same.

EXAMPLE: The brightest parts of a sunset sky or of stage lights change to white in an even gradient.

ALDRT has seven sliders (see Figure 1 and Table 2).

<AldrtPanelMock />

**Figure 1 ALDRT sliders on the Display Transform page**

For photos edited before 0.3.8 (including photos that used OpenDRT), **Highlight Roll-off** shows at 1.90. For new photos, the default value is 1.28.

### 2.3 Color and encoding

ALDRT and ACES 2.0 both have a **Color & Encoding** group to match the display or the delivery target (see Table 3). In ALDRT, each encoding space can work with each EOTF.

On a Mac with an HDR screen, the Editor workspace can preview HDR when you select PQ or HLG. A/B comparison is not available with HDR output.

On Windows, the Editor workspace, the comparison view, the LUT previews and all thumbnails are converted with the ICC profile of the display.

### 2.4 Post processing

The **Post Processing** page applies after the display transform. It has three parts: diffusion, detail and texture (see Table 4).

When you select Film Print, film grain, format and halation move to **Style** on the **Display Transform** page. The application calculates them from the granularity data of the selected film. See [Film Simulation: Prints, Scans, and Reversal Film](./film-simulation.md).

### 2.5 Scopes

Since 0.3.8, the histogram, the waveform, the RGB parade and the vectorscope are in the Inspect cards on the left side of the Editor workspace. See [Inspect Cards and Color Probe](./inspect-and-probe.md). The scopes read the image after the display transform.

## 3 Procedures

### 3.1 Select a display transform method

To select a display transform method, do these steps.

1. In the adjustment stack, click **Display Transform**.
2. In **Method**, select **ALDRT**, **ACES 2.0** or **Film Print**.

Result: The viewport shows the photo with the selected method.

### 3.2 Adjust ALDRT

Prerequisites: **Method** is set to **ALDRT**.

To adjust the highlight roll-off and the color direction, do these steps.

1. Drag the sliders in Table 2.
2. To set a slider to its default value, double-click the slider.

### 3.3 Make the highlights of old photos agree with new photos

To make the highlight roll-off of a photo edited before 0.3.8 agree with new photos, do these steps.

1. Open a photo that was edited before 0.3.8.
2. On the **Display Transform** page, drag **Highlight Roll-off** to 1.28.

### 3.4 Set the color and encoding

To make the output agree with the display or the delivery target, do these steps.

1. On the **Display Transform** page, expand **Color & Encoding**.
2. In **Encoding Space**, select a color space.
3. In **Encoding EOTF**, select a transfer function.
4. When the encoding EOTF is ST 2084 (PQ), HLG or Linear, set **Peak Luminance**.

### 3.5 Preview HDR on a Mac

Prerequisites: The Mac has an HDR screen.

To preview HDR, do this step.

1. In **Color & Encoding**, set **Encoding EOTF** to **ST 2084 (PQ)** or **HLG**.

Result: The Editor workspace shows an HDR preview of the photo.

### 3.6 See the current display profile

On Windows, do this step to see the ICC profile of the display that is in use.

1. Open **Settings > LUTs and Color Management > Display profile**.

### 3.7 Adjust post processing

To adjust diffusion, detail and texture, do these steps.

1. In the adjustment stack, click **Post Processing**.
2. Adjust the controls in Table 4.

## 4 Parameters

**Table 1 Display transform methods**

| Method | Use |
| --- | --- |
| ALDRT | The default method. Seven sliders adjust the highlight roll-off and the color direction |
| ACES 2.0 | For alignment with an ACES workflow. The optional limiting spaces are Rec.709, Rec.2020 and P3-D65 |
| Film Print | Spectral film simulation. See [Film Simulation: Prints, Scans, and Reversal Film](./film-simulation.md) |

**Table 2 ALDRT sliders**

| Slider | Range | Default | Description |
| --- | --- | --- | --- |
| Contrast | 0.80 to 1.80 | 1.20 | The contrast of the midtones |
| Mid Grey | 0.060 to 0.180 | 0.100 | The brightness of 18% gray on the screen. A higher value makes the image brighter |
| Purity | 0.50 to 2.00 | 1.28 | The purity that vivid colors keep |
| Highlight Roll-off | 0.50 to 3.00 | 1.28 | A higher value makes bright colors fade to white sooner |
| Dye Coupling | 0.80 to 1.00 | 1.00 | How much bright colors fade. A lower value gives less fade |
| Hue Flow | 0.00 to 2.00 | 0.80 | The speed of the hue shift when the highlights are compressed. For example, red shifts to orange-yellow in the highlights |
| Gamut Hue Flow | 0.00 to 2.00 | 0.70 | The speed of the hue shift when colors outside the display gamut move back into the gamut |

NOTE: The sliders have no units.

**Table 3 Color & Encoding**

| Control | Options or range | Default |
| --- | --- | --- |
| Encoding Space | Rec.709, P3-D65, Rec.2020 | Rec.709 |
| Encoding EOTF | sRGB, Gamma 2.2, BT.1886, Gamma 2.6, Gamma 1.8, ST 2084 (PQ), HLG, Linear | Gamma 2.2 |
| Peak Luminance | 100 nits to 1000 nits. Available only with PQ, HLG and Linear | — |

**Table 4 Post Processing**

| Part | Controls | Description |
| --- | --- | --- |
| Diffusion | Strength | — |
| Detail | Clarity, Sharpen | — |
| Texture | Film Grain, Format, Halation | The range of **Film Grain** is 0% to 200%. The grain scale stays the same when you zoom the view. The options of **Format** are 16 mm, 35 mm and 70 mm. **Format** sets the grain size relative to the image: a smaller format makes the grain look larger in the image |

See also: [Inspect Cards and Color Probe](./inspect-and-probe.md), [Film Simulation: Prints, Scans, and Reversal Film](./film-simulation.md), [Upgrade Guide](../releases/upgrade-guide.md).
