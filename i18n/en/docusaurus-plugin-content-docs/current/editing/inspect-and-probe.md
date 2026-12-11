---
sidebar_position: 4
---

import {InspectCardsMock, ColorProbeMock} from '@site/src/components/AppMocks';

# Inspect Cards and Color Probe

## 1 Scope

This page describes the Inspect cards and the color probe in the Editor workspace. It includes the card types, the card settings, color samples, pinned samples and the readouts during a comparison. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Inspect cards

The Inspect cards are in the left panel (see [Terms](../glossary.md)). They show the navigation and the color distribution of the full photo. The cards update in real time after each adjustment.

The **Inspect** button on the tool rail opens or closes the Inspect cards. The Inspect cards and pages such as **History** and **Versions** have no effect on each other. They can be open at the same time.

A strip with photo information is always above the Inspect cards. It shows the file name, the camera, the focal length, the aperture, the shutter speed, the ISO and the lens. The file extension has a lighter color.

<InspectCardsMock />

**Figure 1 Inspect cards**

There are five types of Inspect cards (see Table 1). These rules apply to the cards:

- A maximum of three cards can show. Each type can show only one time.
- The default cards are Navigator and Histogram.
- The combination of cards is a global setting. It stays the same when you change the photo or the project.

### 2.2 Color probe

A color sample is the position of the pointer on the photo. When the pointer is on the photo in the viewport, the readout row above the filmstrip shows the color of the color sample. The readout shows a swatch and the R, G and B values, from 0 to 255. The values are display-encoded: they are the values that the screen shows for that pixel. The same point also shows on each scope card and on the tone curve. The readout updates in real time after each adjustment.

A color sample that you pin with `P` is a pinned sample. A pinned sample shows on the photo as a small numbered dot. In the readout row, the pinned samples show first, in the sequence of their numbers.

<ColorProbeMock />

**Figure 2 Readout row of the color probe**

The tone curve panel also shows the color sample, with its **In** and **Out** values in EV on the curve. These two values show which part of the curve contains the point. They also show if a new control point has an effect on the point.

## 3 Procedures

### 3.1 Open or close the Inspect cards

To open or close the Inspect cards, do this step.

1. Click **Inspect** on the tool rail.

Result: The Inspect cards show or hide in the left panel.

### 3.2 Change the card type

To change the content of a card, do these steps.

1. Click the card title.
2. Select a different card type.

Result: The card shows the selected type. You cannot select a type that is already open.

### 3.3 Add, reorder, collapse or close a card

To manage the cards, do these steps:

1. When there are fewer than three cards, click **Add** in the dashed frame at the bottom to add a card.
2. Drag the handle on the left side of a card to change the sequence of the cards.
3. Click the buttons at the right of the card title to collapse or close the card.

### 3.4 Move the view with the Navigator

When the photo is magnified, do these steps to change the area that the viewport shows.

1. In the Navigator, click the position that you want to see.
2. Drag the box in the Navigator to pan the view.
3. Turn the mouse wheel on the Navigator to zoom around the pointer.

Result: The viewport shows the area in the box of the Navigator.

### 3.5 Magnify the Vectorscope

To examine the color distribution of a photo with low saturation, do this step.

1. Click `1×` at the right of the Vectorscope title.

Result: The scale changes to `2×`.

### 3.6 Select the side that a card reads during a comparison

Prerequisites: An A/B comparison is open.

To set a scope card to read side A or side B, do this step.

1. Click **A** or **B** in the title of the scope card.

Result: The card reads the image of the selected side. By default, the scope cards read side B. The Navigator always shows side A.

EXAMPLE: One card shows the waveform of side A, and a second card shows the waveform of side B. The two cards, one above the other, show the changes in the same area of the image.

### 3.7 Read the color at the pointer

To read the color of a point on the photo, do this step.

1. Move the pointer onto the photo in the viewport.

Result: The readout row shows the swatch and the R, G and B values of the color sample. When a comparison is open, each readout shows two sets of values, A and B. A side label is in front of each set.

### 3.8 Pin a color sample

To monitor the color of a point while you change parameters, do these steps.

1. Move the pointer to the position that you want to monitor.
2. Press `P`.

Result: The position becomes a pinned sample. The readout row shows its number and its values. A maximum of four pinned samples is kept. When there are four pinned samples and you press `P` again, the oldest pinned sample is replaced. Its number stays the same.

EXAMPLE 1: Pin a point on a face. Then drag Orange in Selective Color and monitor the change in the difference between R and G.

EXAMPLE 2: Pin the brightest point of the sky. Then monitor how much the Highlights slider decreases that point from 255.

### 3.9 Remove pinned samples

Do one of these steps to remove pinned samples:

1. To remove one pinned sample, click the × after it in the readout row, or right-click it on the photo.
2. To remove all pinned samples, press `Shift+P`.

### 3.10 Turn off or turn on the color probe

To turn off or turn on the color probe, do this step.

1. Press `Alt+P`.

Result: The color probe turns off. When you press `Alt+P` again, the color probe turns on.

## 4 Parameters

**Table 1 Types of Inspect cards**

| Card | Content |
| --- | --- |
| Navigator | The full photo. When the photo is magnified, a box shows the area that the viewport shows at that time |
| Histogram | The distribution of the three RGB channels, as filled areas. One high peak does not make the other parts lower |
| Waveform | The horizontal axis is the horizontal position in the image. The vertical axis is the display-encoded RGB value, with 0 at the bottom and 1 at the top. Reference lines are at 25%, 50% and 75% |
| RGB Parade | The red, green and blue channels of the waveform, in three adjacent columns. The columns let you compare the heights of the channels |
| Vectorscope | The distribution of hue and saturation, in a square. `1×` at the right of the title changes the scale to `2×` |

**Table 2 Keys of the color probe**

| Key | Function |
| --- | --- |
| `P` | Pins the color sample at the pointer. The maximum is four pinned samples |
| `Shift+P` | Removes all pinned samples |
| `Alt+P` | Turns off or turns on the color probe |

NOTE 1: The project does not keep the pinned samples. When you close the photo, the pinned samples are removed.

NOTE 2: The right end of the readout row shows hints for the keys in Table 2. When the space is too small, the hints first become shorter, and then they hide.

See also: [LUT Library](./lut-library.md), [Terms](../glossary.md).
