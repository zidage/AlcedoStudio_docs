---
sidebar_position: 2
---

import {AiMaskMock, MaskRangeMock} from '@site/src/components/AppMocks';
import {MaskGroupsDemo} from '@site/src/components/SourceMocks';

# Nodes, Masks and AI Masks

The edit of each photo is a chain of nodes. **Develop** turns the RAW into a scene image, any number of **Color Grade** nodes can follow, and **Display Transform** at the end makes the image you see. Each Color Grade has its own Tone, Look, LUT and masks. So "darken the sky" and "brighten the face" can each go in their own node without getting in each other's way, and later you can turn one of them off to see what it does.

---

## Nodes

```text
Develop ─▶ Color Grade: Sky (gradient mask) ─▶ Color Grade: Subject (AI mask) ─▶ Display Transform
```

Open **Nodes** on the tool rail:

| Action | Key |
| --- | --- |
| Add Color Grade | `Ctrl` + `+` |
| Rename | `F2` |
| Delete the selected node | `Delete` |
| Connect | `C`, then `Enter` to finish |
| Previous / next node | `↑` / `↓` |
| Select Develop / Display Transform | `Home` / `End` |
| Fit to canvas | `Ctrl+0` |

The name of the selected node shows at the top of the stack on the right. Adjustments on the Tone, Look and LUT pages go into that node.

---

## Mask Groups (layers)

**Mask Groups** on the tool rail is another view of the same chain of nodes. Each Color Grade is one layer, with its masks listed under it. Much of the time it's more direct than the node graph.

<MaskGroupsDemo />

- Each layer heading has an eye button. A hidden layer takes no part in the render, so you can quickly compare the image with and without it.
- The lock only prevents deletion. It doesn't stop you from changing parameters.
- Drag a layer heading, or press `Ctrl+↑` / `Ctrl+↓`, to change the order.
- How masks combine: a layer with no masks applies to the whole image. A layer whose masks are all turned off applies nowhere. Several enabled masks combine by the per-pixel maximum, after invert and opacity. You can try this in the example above.

The default adjustment node holds Alcedo's default adjustments, so it is locked. Drawing a mask on it also limits those default adjustments to the masked area, which is usually not what you want. `Settings > Default Behavior > Masks > Adding a Mask on a locked node` decides what happens then: "Ask every time", "Create a new layer, then draw" or "Draw on the current node".

---

## Three kinds of mask

- **Gradient**: drag out a gradient line, then adjust the transition width and angle. Suits skies and the ground.
- **Radial**: an elliptical area, with inner and outer feather rings and a rotation handle. Suits faces, subjects and vignettes.
- **AI**: a model selects the subject, the background, the sky, people, or the object you click, box or draw over.

While you edit a gradient or radial mask, clicking add for the same kind again starts drawing the next one. You don't need to leave the first one.

Each mask has **Enabled**, **Invert** and **Opacity**. **Show selection** in the mask panel is on by default and shows the area the mask really covers as a red overlay.

---

## AI masks

AI masks need the AI Mask model group, which you download in `Settings > AI Models`.

<AiMaskMock />

1. Add an AI mask on a layer. The panel title is **New AI Mask**.
2. Click **Select Subject**, **Select Background**, **Select Sky** or **Select People**. Selecting people lists "Person 1", "Person 2" and so on, and you can add or remove each person on their own.
3. Use **Point**, **Box** or **Path** to add to the selection or correct it, together with **Add to the Mask** / **Subtract from the Mask**. With Point you can also choose a small, medium or large region.
4. Set **Feather** (0 to 50 pixels) and **Expand** (−50 to +50 pixels).
5. Click **Confirm**.

Until you click Confirm, Undo and Redo in the panel cover only the steps of the AI mask. After you confirm, the whole mask is saved as one history entry. The mask is stored in the project file. Later renders and exports use the stored result directly and don't run the model again.

**Copy Adjustments** skips AI masks and lists the skipped ones in the dialog. To use the same AI mask on another photo, make the selection again on that photo.

The license of the training data of the sky model is unclear. Read the notes on the model card before commercial use.

---

## Luminance and hue ranges

You can narrow any mask further by luminance or hue. For example, a gradient mask covers the whole sky, but you only want to adjust the bright clouds in it: add a luminance range.

<MaskRangeMock />

Expand **Luminance/Hue Range** in the mask panel:

| Control | Range | Default |
| --- | --- | --- |
| Luminance Range | 0 to 100, two handles | |
| Luminance softness | 0.5 to 50 | 5 |
| Hue Range | 0° to 360°, can wrap past 0° | |
| Hue softness | 0.5° to 90° | 12° |
| Saturation Threshold | 1.5 to 20 | 3 |

The saturation threshold is measured as OkLCh chroma. Pixels paler than the threshold aren't selected by the hue range. That way grey walls and white clouds don't get pulled in because of a slight color cast.

You can drag the handles of the range bar, hold `Shift` while you drag for fine control, or move them with the arrow keys and the mouse wheel. You can add a range while you create a new AI mask. You can also change the range of a saved AI mask by selecting it, without loading the model.

---

For what you can adjust inside a mask, see [Tone, Curves and Color](./tone-and-color.md).
