---
sidebar_position: 7
---

import {AldrtPanelMock} from '@site/src/components/AppMocks';

# Display Transform and Post Processing

All the adjustments before this point work on scene values, and brightness can go far above 1. The **Display Transform** is the step that squeezes these values into the range of the display: it decides how highlights roll off to white and how saturated colors are pulled into the gamut. So with a different display transform, the same set of adjustments looks clearly different.

In 0.3.8 the default display transform is **ALDRT**, which replaces OpenDRT. Older photos that used OpenDRT show with the default ALDRT parameters, and both their tones and their colors change. See the [Upgrade Guide](../releases/upgrade-guide.md).

---

## Three methods

The **Method** on the **Display Transform** page has three options:

| Method | Use it for |
| --- | --- |
| ALDRT | The default. Seven sliders adjust how highlights roll off and where colors go |
| ACES 2.0 | When you need to match an ACES workflow; the optional limiting space is Rec.709, Rec.2020 or P3-D65 |
| Film Print | Spectral film simulation; see [Film Simulation](./film-simulation.md) |

---

## ALDRT

The highlights of ALDRT (the Alcedo display transform) follow Kodak 5207 negative printed on 2383 print film: bright colors move smoothly to white, and their hue stays the same. The brightest parts of a sunset sky or of stage lights blend into white as an even gradient.

<AldrtPanelMock />

| Slider | Range | Default | What it does |
| --- | --- | --- | --- |
| Contrast | 0.80 to 1.80 | 1.20 | Contrast of the midtones |
| Mid Grey | 0.060 to 0.180 | 0.100 | How bright 18% grey is on screen; a higher value gives a brighter image |
| Purity | 0.50 to 2.00 | 1.28 | How much purity vivid colors keep |
| Highlight Roll-off | 0.50 to 3.00 | 1.28 | A higher value makes bright colors fade toward white sooner |
| Dye Coupling | 0.80 to 1.00 | 1.00 | How much bright colors fade; lower it for less fading |
| Hue Flow | 0.00 to 2.00 | 0.80 | How fast hues shift as highlights are compressed, for example red turning orange-yellow in the highlights |
| Gamut Hue Flow | 0.00 to 2.00 | 0.70 | How fast hues shift when colors outside the display gamut are brought back in |

Photos edited before 0.3.8 (including photos that used OpenDRT) show with Highlight Roll-off at 1.90; new photos start at 1.28. To make an older photo match the newer ones, drag it to 1.28.

The sliders have no units. Double-click a slider to reset it.

---

## Color and encoding

ALDRT and ACES 2.0 both have a **Color & Encoding** group to match your display or delivery target:

- **Encoding Space**: Rec.709 (default), P3-D65, Rec.2020
- **Encoding EOTF**: sRGB, Gamma 2.2 (default), BT.1886, Gamma 2.6, Gamma 1.8, ST 2084 (PQ), HLG, Linear
- **Peak Luminance**: 100 to 1000 nits, available only with PQ, HLG and Linear

In ALDRT, any encoding space works with any EOTF.

On a Mac with an HDR screen, the editor can preview HDR directly once you pick PQ or HLG. A/B comparison isn't available with HDR output.

On Windows, the editor, the comparison view, the LUT previews and all thumbnails are converted with the ICC profile of the display. To see which profile is in use, open `Settings > LUTs and Color Management > Display profile`.

---

## Post Processing

The **Post Processing** page works after the display transform:

| Section | Controls |
| --- | --- |
| Diffusion | Strength |
| Detail | Clarity, Sharpen |
| Texture | Film Grain, Format, Halation |

- **Film Grain** goes from 0% to 200%, and the grain keeps the same scale when you zoom. **Format** (16mm, 35mm, 70mm) sets the size of the grain relative to the image: the smaller the format, the larger the grain looks in the image.
- When you pick Film Print, grain, format and halation move to **Style** in the display transform and are computed from the granularity data of the selected film.

---

## Scopes

Since 0.3.8, the histogram, waveform, RGB parade and vectorscope are in the Inspect cards on the left of the editor. See [Inspect Cards and Color Probe](./inspect-and-probe.md). The scopes read the image after the display transform.
