---
sidebar_position: 3
---

import {ToneCurveMock, SelectiveColorMock} from '@site/src/components/AppMocks';
import {ColorWheelsMock} from '@site/src/components/SourceMocks';

# Tone, Curves and Color

## 1 Scope

This page describes the controls of the **Tone** page and the **Look** page. These controls include the tone sliders, the tone curve, color, selective color and the color wheels. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Tone page and Look page

The **Tone** page and the **Look** page belong to the selected [node](../glossary.md). In Develop, the adjustments apply to the full image. In a grading node with a mask, the adjustments apply only to the mask area.

The adjustment result is kept until the last step, where it goes to the [display transform](../glossary.md). Thus, highlights that become too bright after an exposure increase come back when you decrease the exposure.

All sliders have these common controls:

- The handle is in the track.
- Click the value to type a number.
- Double-click the slider to reset the default value.

### 2.2 Tone

The **Tone** page has six sliders. Table 1 gives the ranges.

- **Exposure** is in stops. +1 doubles the light.
- **Shadows** keeps the black point when it makes the image brighter. With a large increase, the dark areas stay below the midtones, and the image does not become flat and grey.
- **Highlights** and **Shadows** are calculated **before** the tone curve (since 0.3.6).

### 2.3 Tone curve

Figure 1 shows the tone curve. Table 3 gives its controls.

<ToneCurveMock />

**Figure 1 Tone Curve**

- The channels are **RGB**, **R**, **G** and **B**. An edited channel has a mark. The curves of the other channels show faintly behind.
- Behind the curve is the histogram of the curve input. The **Histogram** button on the title bar hides this histogram.
- The grid lines are at every 2 stops from 18% grey. At the pointer, **In** and **Out** show the values in EV.
- **Fit to photo range** sets the horizontal axis to −7 EV to +5 EV.

The tone curve has 8 presets (Table 2). If the points of the curve do not agree with a preset, the preset button shows **Custom**.

The tone curve of a DCP profile also loads into the tone curve tool. See [RAW Decode, AI Denoise and Geometry](./raw-and-geometry.md).

### 2.4 Look

The **Look** page has three parts: **Color**, **Selective Color** and **Color Wheels**.

#### 2.4.1 Color

- **White Balance**: Contains temperature and tint. Table 4 gives the ranges. This white balance is calculated in the node with CAT02 chromatic adaptation. The camera white balance in RAW Decode calibrates the colors. This white balance changes the colors for a creative purpose, and with a mask it can apply to a part of the image only. It also applies to JPEG and TIFF files.
- **Saturation** and **Vibrance**: Table 4 gives the ranges. For newly imported photos, the default saturation is +15. This value is for use with the ALDRT display transform.

#### 2.4.2 Selective Color

Selective color has eight bands, in this order: **Red**, **Orange**, **Yellow**, **Green**, **Aqua**, **Blue**, **Purple** and **Magenta** (Figure 2). Table 5 gives the sliders of each band.

<SelectiveColorMock />

**Figure 2 Selective Color**

The track of each slider shows the real colors of its band. Thus, the track shows the color change for each direction of the drag.

The **HSL Eyedropper** is next to the heading. The **HSL Eyedropper** only selects a band and does not write an adjustment.

0.3.8 split Orange into a separate band. The HSL adjustments in older photos keep their original bands and effects.

#### 2.4.3 Color wheels

The four color wheels are in two rows and two columns: **Shadows (Lift)**, **Midtones (Gamma)**, **Highlights (Gain)** and **Offset** (Figure 3).

<ColorWheelsMock />

**Figure 3 Color Wheels**

- Lift applies mostly to the areas near black. Gain applies mostly to the areas near white. Gamma applies mostly to the midtones.
- Offset applies to all tones. It is equivalent to an exposure increase or decrease for each color channel separately.
- Below each color wheel is **Master**. It adjusts the brightness of that tonal range. Table 4 gives the range.

## 3 Procedures

### 3.1 Edit the tone curve

To edit the tone curve, do these steps:

1. On the **Tone** page, select a channel: **RGB**, **R**, **G** or **B**.
2. Click the curve to add a point.
3. Drag a point to change the curve.
4. To type an exact value, select the point. Then type the values in the **In** and **Out** boxes.

To delete an interior point, do one of these steps:

- Double-click the point.
- Right-click the point.
- Select the point. Then press `Delete`.

NOTE: The end points of the curve cannot be deleted.

### 3.2 Apply a tone curve preset

To use a tone curve preset, do these steps:

1. Click the preset button.
2. Select a preset. Table 2 gives the presets.

### 3.3 Change the default curve for newly imported RAW photos

To change the tone curve preset for newly imported RAW photos, do these steps:

1. Open **Settings > Default Behavior > RAW Import**.
2. Select a preset.

### 3.4 Select a band with the HSL Eyedropper

To select a band from a color in the image, do these steps:

1. Click **HSL Eyedropper** next to the **Selective Color** heading.
2. In the photo, click a color.

The panel selects the band of that color.

### 3.5 Reset the color wheels

To reset the color wheels, do one of these steps:

- Double-click the disc of a color wheel to reset that color wheel.
- Click **Reset wheels** to reset all four color wheels.

## 4 Parameters

**Table 1 Tone sliders**

| Control | Drag range | Typed range | Description |
| --- | --- | --- | --- |
| **Exposure** | −5 EV to +5 EV | −10 EV to +10 EV | In stops. +1 doubles the light |
| **Contrast** | −100 to +100 | Same as the drag range | Changes the contrast around middle grey |
| **Highlights** | −100 to +100 | −150 to +100 | Local tone mapping. Makes the bright areas darker |
| **Shadows** | −100 to +100 | −100 to +150 | Local tone mapping. Makes the dark areas brighter |
| **Whites** | −100 to +100 | Same as the drag range | Applies only above neutral grey, with a maximum of 3 stops. Negative values can make the highlights darker |
| **Blacks** | −100 to +100 | Same as the drag range | Applies only below neutral grey, with a maximum of 3 stops |

**Table 2 Tone curve presets**

| Preset | Description |
| --- | --- |
| Linear | Does not change the tones |
| Soft Contrast, Medium Contrast, Strong Contrast | S-curves at three levels |
| Cl. Digit | Designed with reference to the default curve of RawTherapee. The image without edits is brighter and clearer. Since 0.3.6, the default curve for newly imported RAW photos |
| Kodak 2383, Velvia 50, Ektachrome E100 | Sampled from the characteristic curves of these three films |

**Table 3 Tone curve controls**

| Control | Description |
| --- | --- |
| Channels **RGB**, **R**, **G**, **B** | Selects the channel to edit |
| **Histogram** | Shows or hides the input histogram behind the curve |
| **Fit to photo range** | Sets the horizontal axis to −7 EV to +5 EV |
| **In**, **Out** | Show the EV values of the selected point. You can also type the values |

**Table 4 Parameters of color and color wheels**

| Control | Range | Default |
| --- | --- | --- |
| White balance temperature | 2000 K to 15000 K | |
| White balance tint | −150 to +150 | |
| **Saturation** | −100 to +100 | +15 for newly imported photos |
| **Vibrance** | −100 to +100 | |
| **Master** | −2 EV to +2 EV | |

**Table 5 Selective color sliders**

| Control | Range | Default |
| --- | --- | --- |
| **Hue Shift** | −30° to +30° | 0 |
| **Lightness** | −100 to +100 | 0 |
| **Chroma** | −100 to +100 | 0 |
| **Hue Smoothness** | 1° to 180° | Different for each band: Red 30°, Orange 21°, Yellow 21°, Green 34°, Aqua 45°, Blue 22°, Purple 22°, Magenta 22° |

See also: [Nodes, Masks and AI Masks](./nodes-and-masks.md), [Inspect Cards and Color Probe](./inspect-and-probe.md), [Terms](../glossary.md).
