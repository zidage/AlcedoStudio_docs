---
sidebar_position: 4
---

import InterfaceMock from '@site/src/components/InterfaceMock';
import {LutBakeFlow} from '@site/src/components/SourceMocks';

# LUT Library

## 1 Scope

This page describes the LUT library. It includes the download and the removal of official LUT packages, the import of custom `.cube` files, and how to browse and apply LUTs. It also includes the settings for the input encoding, the output encoding and the strength. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 LUTs and the LUT library

A 3D LUT (three-dimensional color lookup table) applies a color transform in a grading node (see [Terms](../glossary.md)). The LUT library contains the official LUT packages and the `.cube` files that you import. Each LUT has settings for the input encoding, the output encoding and the strength.

For a film look from spectral data, use **Display Transform > Film Print**. See [Film Simulation: Prints, Scans, and Reversal Film](./film-simulation.md).

### 2.2 Official LUT packages

The official LUT packages are available for download in **Official LUT Packages** in **Settings > LUTs and Color Management** (see Figure 1). Each card is one full package, for example Spectral Film LUT or Spektrafilm LUT. Film stocks such as Portra are LUT entries in a package. The card shows the upstream project, the number of LUTs, the package version, the download size and the installation status. During the installation, the application verifies the digital signature of the package.

<InterfaceMock kind="lut-packages" />

**Figure 1 Official LUT packages**

NOTE: Figure 1 shows two package states as an example. In the application, the numbers, versions and sizes come from the package manifest.

### 2.3 Input encoding and output encoding

The input encoding is the encoding that the original LUT requires at its input. The output encoding is the encoding that the original LUT produces. The application uses these two settings to convert the original LUT into a composite LUT, and keeps the composite LUT in a cache. When you change the LUT or an encoding, the application makes a new composite LUT. When the photo is rendered, the grading node reads the composite LUT and then mixes the result by the strength (see Figure 2).

<LutBakeFlow />

**Figure 2 Encoding conversion and application of a LUT**

Table 2 gives the encoding settings for common LUTs.

NOTE: Version 0.3.4 added 24 encodings. They include Canon Log, Cineon, Apple Log 2, F-Log2 C and ARRI LogC3 at more exposure indexes.

### 2.4 LUT browser

The **LUTs** button on the tool rail opens the LUT browser (see Figure 3). The left panel becomes 560 px wide to show the previews.

<InterfaceMock kind="lut-browser" />

**Figure 3 LUT browser**

Each LUT card shows a preview on the current photo, with the initial look from the import of the photo. The preview does not include later edits. The grid view and the list view (since 0.3.7) both show previews. In the grid, the arrow keys move the selection.

## 3 Procedures

### 3.1 Download and install an official LUT package

To download or update an official LUT package, do these steps.

1. Open **Settings > LUTs and Color Management**.
2. Find **Official LUT Packages**.
3. Click **Download**, **Update** or **Repair**, as applicable to the current status of the card.

Result: The application verifies the download and installs it in the LUT library.

### 3.2 Remove an official LUT package

To remove an installed official LUT package, do these steps.

1. Open **Settings > LUTs and Color Management**.
2. In **Official LUT Packages**, find the card of the installed package.
3. Click **Remove package**.

:::caution[CAUTION]
Make sure that you do not need the LUTs of the package before you remove it. After the removal, photos that use a LUT from the package cannot load that look.
:::

### 3.3 Import custom `.cube` files

To use a third-party or self-made `.cube` file, do these steps.

1. Open **Settings > LUTs and Color Management**. The page shows the path of the LUT library.
2. Click **Open in File Explorer** (on macOS, **Open in Finder**).
3. Put the `.cube` files or folders into the user folder.
4. Click **Refresh**.

Result: The custom LUTs show in the **User** category of the LUT browser.

### 3.4 Find a LUT

To find a LUT in the LUT browser, do these steps.

1. Filter the LUTs by category, source, brand and print.
2. Type a keyword in the search box, for example "Portra 400" or "5207".
3. Click the star button to add a LUT that you use frequently to the favorites.

### 3.5 Apply a LUT

To apply a LUT to a grading node, do these steps.

1. Select the grading node that gets the LUT.
2. Click **LUTs** on the tool rail.
3. Click a LUT in the grid or in the list.

Result: The selected LUT applies to the node. A second click on the selected LUT cancels the LUT.

### 3.6 Set the input encoding and the output encoding

To set the encodings of a LUT, do these steps. Figure 4 and Table 1 show the controls.

1. In the LUT panel of the adjustment stack, select the input encoding that the LUT requires in the **Input** list.
2. In the **Output** list, select the output encoding that the LUT produces.
3. To keep these encodings for this LUT, select **Remember for this LUT**.

Result: When **Remember for this LUT** is selected, the encodings apply automatically the next time that you select this LUT. When you copy the adjustments to other photos, the encodings are also copied.

<InterfaceMock kind="lut-controls" />

**Figure 4 LUT parameters**

NOTE: The **Input** list and the **Output** list have a search function.

### 3.7 Adjust the strength

To adjust the effect of the LUT, do this step.

1. In the LUT panel of the adjustment stack, drag the **Strength** slider.

Result: The application mixes the results before and after the LUT linearly, by the strength value.

## 4 Parameters

**Table 1 LUT parameters**

| Control | Range or options | Description |
| --- | --- | --- |
| LUT | LUTs in the LUT library | The LUT that applies at this time |
| Input | List of encodings, with a search function | The input encoding that the original LUT requires |
| Output | List of encodings, with a search function | The output encoding that the original LUT produces |
| Remember for this LUT | Selected, cleared | When selected, the application keeps the input encoding and the output encoding for this LUT |
| Strength | 0% to 100% | The ratio of the linear mix between the results before and after the LUT |

**Table 2 Encoding settings for common LUTs**

| LUT type | Input encoding | Output encoding |
| --- | --- | --- |
| LUTs in official packages | Use the documented or remembered encoding of that LUT in the package. When the LUT requires ACEScc input, set ACEScc | Use the documented or remembered encoding of that LUT in the package. When the LUT requires ACEScc output, set ACEScc |
| Log LUTs for cinema cameras (for example ARRI LogC3, Sony S-Log3, Canon Log 2) | The applicable camera Log curve, for example ARRI LogC3 | Use the documentation of the LUT |
| Other LUTs | Use the documentation of the LUT | Use the documentation of the LUT. It can be different from the input encoding |

## 5 Troubleshooting

**Table 3 Common LUT problems**

| Problem | Cause | Remedy |
| --- | --- | --- |
| The contrast of the image is incorrect after you load a LUT | The input encoding or the output encoding does not agree with the requirements of the LUT | First, check the input encoding and the output encoding that the LUT requires. Then adjust the strength. The strength cannot correct an incorrect encoding |

See also: [Film Simulation: Prints, Scans, and Reversal Film](./film-simulation.md), [Terms](../glossary.md).
