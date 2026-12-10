---
sidebar_position: 2
---

import {AiMaskMock, MaskRangeMock} from '@site/src/components/AppMocks';
import {MaskGroupsDemo} from '@site/src/components/SourceMocks';

# Nodes, Masks and AI Masks

## 1 Scope

This page describes the nodes, layers and masks in the Editor workspace. It includes gradient masks, radial masks, AI masks, and luminance and hue ranges. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Nodes

The edit of each photo is a chain of [nodes](../glossary.md):

- **Develop** converts the RAW file into a scene image.
- Any number of **Color Grade** nodes ([grading nodes](../glossary.md)) can follow.
- At the end, **Display Transform** makes the image that shows on the screen.

Each grading node has its own tone, look, LUT and masks. Thus, "darken the sky" and "brighten the face" can be in two different grading nodes, with no effect on each other. You can also turn off one of them to compare.

EXAMPLE:

```text
Develop ─▶ Color Grade: Sky (gradient mask) ─▶ Color Grade: Subject (AI mask) ─▶ Display Transform
```

When you select a node, the top of the [adjustment stack](../glossary.md) shows the name of the node. The adjustments on the **Tone**, **Look** and **LUT** pages go into that node.

### 2.2 Layers

**Mask Groups** on the tool rail shows the same chain of nodes in a different form. Each grading node is a layer, and the masks of the layer are below it (Figure 1).

<MaskGroupsDemo />

**Figure 1 Layers and masks**

- Each layer heading has an eye button. A hidden layer is not included in the calculation. Use it to compare the image with and without the layer.
- The lock prevents only deletion. It does not prevent changes to the parameters.

The masks combine by these rules:

- If a layer has no mask, the adjustments apply to the full image.
- If a layer has masks but all of them are off, the adjustments apply to no area.
- For more than one enabled mask, invert and opacity apply first. Then the maximum value at each pixel is used.

You can use the controls of the example in Figure 1.

The default adjustment node contains the default adjustments of Alcedo. Thus, it is locked. If you draw a mask on this node, the default adjustments also apply only in the mask area. **Settings > Default Behavior > Masks > Adding a Mask on a locked node** sets the action for this case. Table 2 gives the options.

### 2.3 Mask types

There are three types of [mask](../glossary.md):

- **Gradient**: Drag a gradient line. You can adjust the width and the angle of the transition. Use it for the sky and the ground.
- **Radial**: An elliptical area with an inner feather ring, an outer feather ring and a rotation handle. Use it for faces, subjects and vignettes.
- **AI**: A model selects the subject, the background, the sky or people. It can also select an object that you click, enclose in a box or draw over.

Each mask has **Enabled**, **Invert** and **Opacity**. **Show selection** in the mask panel is on by default. It shows the area that the mask covers as a red overlay.

### 2.4 AI masks

Figure 2 shows the AI mask panel.

<AiMaskMock />

**Figure 2 New AI Mask**

Before you click **Confirm**, **Undo** and **Redo** in the panel apply only to the steps of the AI mask. After you confirm, the full mask becomes one history entry. The mask is saved in the project file. Later renders and exports use the saved result and do not run the model again.

**Copy Adjustments** skips AI masks and gives the skipped items in the dialog. To use the same AI mask on a different photo, make the selection again on that photo.

:::caution[CAUTION]
Read the notes on the model card before commercial use. The license of the training data of the sky model is not clear.
:::

### 2.5 Luminance and hue ranges

You can make any mask narrower with a luminance range or a hue range (Figure 3).

EXAMPLE: A gradient mask covers the full sky, and you want to adjust only the brighter clouds in it. Add a luminance range.

<MaskRangeMock />

**Figure 3 Luminance/Hue Range**

The hue range does not select pixels with a saturation below **Saturation Threshold**. Thus, grey walls and white clouds with a slight color cast are not selected.

You can add a range when you create a new AI mask. You can also change the range of a saved AI mask when you select it. The model does not load for this change.

## 3 Prerequisites

Before you use AI masks, download the AI mask model group in **Settings > AI Models**.

## 4 Procedures

### 4.1 Manage nodes

To add, select, rename, connect or delete nodes, do these steps:

1. On the tool rail, open **Nodes**.
2. Use the keys in Table 1.

**Table 1 Keys for nodes**

| Action | Key |
| --- | --- |
| Add a Color Grade | `Ctrl` + `+` |
| Rename | `F2` |
| Delete the selected node | `Delete` |
| Connect | `C`, then `Enter` to complete |
| Previous node, next node | `↑`, `↓` |
| Select Develop, Display Transform | `Home`, `End` |
| Fit to canvas | `Ctrl+0` |

### 4.2 Change the layer order

To change the order of the layers, do one of these steps:

- In **Mask Groups**, drag the layer heading.
- Press `Ctrl+↑` or `Ctrl+↓`.

### 4.3 Add a gradient or radial mask

To add a gradient mask or a radial mask, do these steps:

1. In **Mask Groups**, select a layer.
2. Add a **Gradient** or **Radial** mask.
3. Drag in the viewport to draw the mask.

If you add one more mask of the same type while you edit a gradient or radial mask, you start to draw the next mask. You do not have to exit first.

### 4.4 Create an AI mask

To select an area with the model, do these steps:

Prerequisites: The AI mask model group is downloaded (see Section 3).

1. Add an AI mask to the layer.
   The panel title is **New AI Mask**.
2. Click **Select Subject**, **Select Background**, **Select Sky** or **Select People**.
   If you select people, items such as "Person 1" and "Person 2" show. You can add or remove each person separately.
3. To add to the selection or correct it, select **Point**, **Box** or **Path**. Then select **Add to the Mask** or **Subtract from the Mask**. For **Point**, you can select a small, medium or large area.
4. Adjust **Feather** and **Expand**. Table 3 gives the ranges.
5. Click **Confirm**.

The mask becomes one history entry and is saved in the project file.

### 4.5 Add a luminance or hue range

To make a mask narrower by luminance or hue, do these steps:

1. In the mask panel, expand **Luminance/Hue Range**.
2. Drag the handles of the range bar to set **Luminance Range** or **Hue Range**.
3. Adjust the softness and **Saturation Threshold**. Table 3 gives the ranges.

You can move the handles of the range bar in these ways:

- Drag the handles.
- Hold `Shift` and drag the handles for fine adjustment.
- Use the arrow keys or the mouse wheel.

## 5 Parameters

**Table 2 Adding a Mask on a locked node**

| Option | Description |
| --- | --- |
| **Ask every time** | Asks each time that you add a mask on a locked node |
| **Create a new layer, then draw** | Creates a new layer and draws the mask on the new layer |
| **Draw on the current node** | Draws the mask on the current locked node |

**Table 3 Parameters of AI masks and ranges**

| Control | Range | Default |
| --- | --- | --- |
| **Feather** | 0 px to 50 px | |
| **Expand** | −50 px to +50 px | |
| **Luminance Range** | 0 to 100, two handles | |
| Luminance softness | 0.5 to 50 | 5 |
| **Hue Range** | 0° to 360°, can cross 0° | |
| Hue softness | 0.5° to 90° | 12° |
| **Saturation Threshold** | 1.5 to 20 | 3 |

See also: [RAW Decode, AI Denoise and Geometry](./raw-and-geometry.md), [Tone, Curves and Color](./tone-and-color.md), [Terms](../glossary.md).
