---
sidebar_position: 3
---

import {ToneCurveMock, SelectiveColorMock} from '@site/src/components/AppMocks';
import {ColorWheelsMock} from '@site/src/components/SourceMocks';

# Tone, Curves and Color

The **Tone** and **Look** pages are where you spend most of your time. They belong to the selected node: adjust them in Develop and they apply to the whole image; adjust them in a Color Grade with a mask and they apply only to the masked area.

Grading is computed in ACEScc, and scene values are kept until the last step, where they go to the display transform. So highlights you pushed too far with exposure are still there when you pull them back.

---

## Tone

| Slider | Drag range | Typed range | Notes |
| --- | --- | --- | --- |
| Exposure | −5 to +5 EV | −10 to +10 EV | In stops: +1 doubles the light |
| Contrast | −100 to +100 | Same | Changes contrast around middle grey |
| Highlights | −100 to +100 | −150 to +100 | Local tone mapping that pulls down the bright areas |
| Shadows | −100 to +100 | −100 to +150 | Local tone mapping that lifts the dark areas |
| Whites | −100 to +100 | Same | Acts only above neutral grey, up to 3 stops; negative values can darken the highlights |
| Blacks | −100 to +100 | Same | Acts only below neutral grey, up to 3 stops |

Worth knowing:

- Lifting the shadows keeps the black point. Even with a large lift, the dark areas stay below the midtones, so the image doesn't turn flat and grey.
- Highlights and Shadows are computed **before** the tone curve (since 0.3.6).
- All sliders: the handle sits inside the track, you can click the value to type a number, and double-clicking resets to the default.

---

## Tone Curve

<ToneCurveMock />

- Channels: **RGB**, **R**, **G**, **B**. Edited channels are marked, and the curves of the other channels are drawn faintly behind.
- Behind the curve is the histogram of the curve input. Turn it off with the **Histogram** button in the title bar.
- The grid lines sit every 2 stops from 18% grey, and the pointer shows **In** and **Out** values in EV. **Fit to photo range** narrows the horizontal axis to −7 to +5 EV.
- Editing: click the curve to add a point; drag a point; double-click or right-click to delete an interior point (the end points can't be deleted); or select a point and press `Delete`. You can type values for the selected point in the **In** / **Out** boxes.

There are 8 presets:

| Preset | Description |
| --- | --- |
| Linear | Leaves the tones unchanged |
| Soft Contrast, Medium Contrast, Strong Contrast | Three S-curves of increasing strength |
| Cl. Digit | Designed after the default curve of RawTherapee, for a brighter, clearer straight-out-of-camera look. Since 0.3.6 the default curve for newly imported RAW photos |
| Kodak 2383, Velvia 50, Ektachrome E100 | Sampled from the characteristic curves of these three films |

When the points don't match any preset, the button shows "Custom". To change which preset newly imported RAW photos use, go to `Settings > Default Behavior > RAW Import`.

The tone curve of a DCP profile also loads here. See [RAW Decode](./raw-and-geometry.md).

---

## Look

The **Look** page has three parts: Color, Selective Color and Color Wheels.

### Color

- **White Balance**: temperature 2000 to 15000 K, tint −150 to +150. This set is computed in the node with CAT02 chromatic adaptation, and it is separate from the camera white balance in RAW Decode. The camera white balance gets the colors right; this one makes the colors look the way you want, and with a mask it can act on part of the image only. It also works on JPEG and TIFF.
- **Saturation** and **Vibrance**: −100 to +100. Newly imported photos start with Saturation at +15, to go with ALDRT.

### Selective Color

<SelectiveColorMock />

The eight bands, in order, are Red, Orange, Yellow, Green, Aqua, Blue, Purple and Magenta. Each band has:

| Slider | Range | Default |
| --- | --- | --- |
| Hue Shift | ±30° | 0 |
| Lightness | ±100 | 0 |
| Chroma | ±100 | 0 |
| Hue Smoothness | 1° to 180° | Differs by band: Red 30, Orange 21, Yellow 21, Green 34, Aqua 45, Blue 22, Purple 22, Magenta 22 |

The track of each slider shows the real colors of that band, so you can see at a glance what color you get in each direction.

The **HSL Eyedropper** is next to the heading. Click it, then click a color in the photo, and the panel selects the band that color falls in. It only selects the band and writes no adjustment.

0.3.8 split Orange into a band of its own. HSL adjustments in older photos keep their original bands and look.

### Color Wheels

<ColorWheelsMock />

Four color wheels in two rows of two: **Shadows (Lift)**, **Midtones (Gamma)**, **Highlights (Gain)** and **Offset**.

- Lift mostly moves the parts near black, Gain mostly moves the parts near white, and Gamma mostly moves the midtones.
- Offset acts on all tones, like adding or subtracting exposure for each color channel separately.
- Below each wheel is **Master**, ±2 EV, which sets the brightness of that range.
- Double-click a disc to reset that wheel. **Reset wheels** resets all four.

---

Next: [Inspect Cards and Color Probe](./inspect-and-probe.md), to see how to read the changes in values that these adjustments make.
