---
sidebar_position: 8
---

import {ComparisonMock} from '@site/src/components/AppMocks';

# A/B Comparison

## 1 Scope

This page describes how to compare two states of the same photo in the Editor workspace. It includes how to open a comparison, the controls of the comparison page, the divider and the limits. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Comparison view

An A/B comparison shows two states of the same photo, A and B, side by side in the viewport of the Editor workspace (see [Terms](../glossary.md)). During a comparison, zoom, pan, actual pixels and fit to window operate as usual.

EXAMPLE: Zoom both sides to 100%, and compare the sharpness and the noise on the same leaf.

NOTE: In versions before 0.3.8, zoom and pan were not available during a comparison.

When the comparison opens, the adjustment stack changes to the **Compare** page (see Figure 1).

<ComparisonMock />

**Figure 1 A/B comparison**

### 2.2 Images on the two sides

For A and for B, you can select **Unadjusted**, **Current working state** or any version. In the list, the current version shows as "Name (working state)".

Both sides use the demosaic, highlight reconstruction and lens settings of the current photo. Each side keeps its own white balance and adjustments. "Unadjusted" is the imported image, decoded with these settings and without adjustments.

### 2.3 Limits

These limits apply to a comparison:

- During a comparison, you cannot change parameters or use the white balance eyedropper.
- When the display transform has an HDR output (PQ or HLG), a comparison is not available.

### 2.4 Scopes and color probe

During a comparison, the title of each scope card has an **A / B** switch. The readout of the color probe shows the values of the two sides. See [Inspect Cards and Color Probe](./inspect-and-probe.md).

## 3 Procedures

### 3.1 Compare the photo before and after the adjustments

To compare the unadjusted image with the current result of the adjustments, do this step.

1. Click **Compare** at the top left of the viewport.

Result: A is **Unadjusted**, and B is **Current working state**. The adjustment stack changes to the **Compare** page.

### 3.2 Compare two versions

To compare two versions of the same photo, do these steps.

1. Click **Versions** on the tool rail.
2. On the **Versions** page, click **Compare**.
3. On the **Compare** page, select the versions to compare in **A** and **B**.

Result: The viewport shows A and B with the selected versions.

### 3.3 Change the display mode and the direction

To change the display mode of the comparison, do these steps.

1. On the **Compare** page, select a display mode: **Divider** or **Complete images**.
2. Select a direction: **Left/right** or **Top/bottom**.
3. To interchange the two sides, click **Swap A and B**.

### 3.4 Move the divider

To compare the two sides at the same position, do this step.

1. Drag the divider to the position that you want to compare.

Result: A and B show on the two sides of the divider. When the divider has the focus, the keyboard can also move it. Table 2 gives the keys.

### 3.5 Close the comparison

To close the comparison, do this step.

1. On the **Compare** page, click **Close**, or press `Esc`.

Result: The viewport shows one photo again.

## 4 Parameters

**Table 1 Controls of the Compare page**

| Control | Options | Default |
| --- | --- | --- |
| A, B | Unadjusted, Current working state, or any version | When you open the comparison with the viewport button, A is Unadjusted and B is Current working state |
| Display mode | **Divider**, **Complete images** | **Divider** |
| Direction | **Left/right**, **Top/bottom** | **Left/right** |
| Swap A and B | Interchanges the two sides | — |
| Close | Closes the comparison. You can also press `Esc` | — |

**Table 2 Keys of the divider**

| Key | Distance |
| --- | --- |
| `←` / `→` (or `↑` / `↓`) | 1% |
| `Shift` + arrow key | 10% |
| `Home` / `End` | To the far left (top) / to the far right (bottom) |

See also: [Inspect Cards and Color Probe](./inspect-and-probe.md), [Export](../export/workflow.md).
