---
sidebar_label: Film Simulation
---

# Film Simulation: Prints, Scans, and Reversal Film

## 1 Scope

This page describes the **Film Print** method of the display transform. It includes the outputs, the style, the print settings, the negative scan and how the application keeps the settings. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Film Print

**Film Print** is an option of **Method** on the **Display Transform** page. Film Print uses film data, for example the spectral data and the characteristic curves, to simulate the exposure of the scene on film. It then makes a print, a negative scan or a reversal film look. The installer includes the necessary film data.

The available film stocks include Kodak Portra, Vision3, Fujifilm Pro, Eterna, Velvia and Provia. The print materials include photographic paper, cinema print film, display materials and the negative scan.

For film LUTs and custom LUTs, see [LUT Library](./lut-library.md).

### 2.2 Outputs

Film Print has four outputs (see Table 1).

**Table 1 Outputs**

| Selection | Look | Output |
| --- | --- | --- |
| **Negative** → paper or display material | Simulates a photo printed from the negative | Rec.709 SDR |
| **Negative** → cinema print film | Simulates the projection of a cinema print | Rec.709 SDR |
| **Negative** → **Negative Scan** | Simulates a scan and an inversion of the negative, then shows the result through ALDRT | SDR or HDR, as set by the encoding settings |
| **Reversal** | Simulates a slide on a light table | Rec.709 SDR |

When you select the negative scan, the panel shows the **Negative Scan**, **Scanner**, **ALDRT** and **Color & Encoding** settings. Each of the other outputs uses its fixed SDR output.

### 2.3 Saved settings

The application remembers the Film Print settings that you select in the interface, for example the film, the print material and the scene light. When you select Film Print for another photo later, these settings can apply again.

When you change to Film Print, the application changes other settings by these rules:

- When the film grain strength is 0, it changes to 100%. A grain strength that is not zero stays the same.
- When the saturation of the default grading node is still the default value of the application, it changes to 0. Other saturation values stay the same.

When you change to a different display transform method, the film grain strength changes to 0.

You can review and reuse the adjustments of a photo through [History, Versions and Presets](../getting-started/edit-history-and-versions.md).

## 3 Procedures

### 3.1 Apply Film Print

To apply Film Print to a photo, do these steps.

1. In the Library workspace, open a photo. The Editor workspace opens.
2. In the adjustment stack, click **Display Transform**.
3. Set **Method** to **Film Print**.
4. Select **Negative** or **Reversal**.
5. In **Film**, select a film stock.
6. For a negative, select a paper, a cinema print film or **Negative Scan** in **Print**.
7. Expand **Style** and **Print Setting**. Adjust the format, the grain, the halation and the scene light for the photo.

Result: The viewport shows the photo with the selected film and print material. For a reversal film, the image shows as a slide on a light table.

### 3.2 Find a film or a print material

To find a film stock or a print material in a list, do these steps.

1. Click the film card or the print card to expand the list.
2. Type a name in the search box, or filter the list by brand.
3. Select a film stock or a print material.
4. Click the card again to collapse the list.

NOTE: The lists of negatives and print materials have a name search and a brand filter.

### 3.3 Adjust the negative scan

Prerequisites: **Negative** is selected, and **Negative Scan** is selected in **Print**.

To adjust the result of the negative scan, do these steps.

1. Expand **Negative Scan**. Adjust the inversion with the controls in Table 4.
2. To change the characteristics of the scanner, expand **Scanner**. Set the center wavelengths of the red, green and blue channels, the channel bandwidth and the scanner light.
3. Expand **ALDRT** and adjust the seven sliders. For their functions, see [Display Transform and Post Processing](./display-and-effects.md).
4. In **Color & Encoding**, set the encoding space, the EOTF and the peak luminance for the SDR or HDR output.

NOTE: The default values of **Scanner** are the values of an ideal scanner. When you change these parameters, the application calculates the scan data again.

## 4 Parameters

**Table 2 Style**

| Control | Range or options | Default | Description |
| --- | --- | --- | --- |
| Format | 16 mm, 35 mm, 70 mm | — | The simulated film format. With a smaller format for the same image, the grain, the light spread and the halation look larger in the image |
| Film Grain | 0% to 200% | See 2.3 | The grain strength. 100% is the granularity in the data of the selected film |
| Halation | — | — | The red glow around bright lights. 1 is the standard strength |

NOTE: **Style** is expanded by default.

**Table 3 Print Setting**

| Control | Description |
| --- | --- |
| Scene Light | The light at the exposure of the film: Reference, Daylight, Tungsten, Fluorescent, LED, Sodium, and street or interior light. A different scene light changes the response of the film to the colors of the image |
| As Shot | An option of Scene Light, available when the RAW white balance is available. It uses the color temperature of the RAW white balance. When there is no RAW white balance, the interface uses **Reference**, the light for which the film is balanced |
| Light Spread | The spread of light in the film emulsion. 1 is the sharpness in the film data. A higher value makes the image softer |
| Enlarger Flare | The stray light of the enlarger lens when the print is made. A higher value makes the print highlights grayer. This control is hidden for the negative scan |
| Loupe Flare | This control shows when **Reversal** is selected. It is the stray light of the loupe on the light table. A higher value makes the shadows brighter |

**Table 4 Negative Scan**

| Control | Description |
| --- | --- |
| Auto Color | The options are **Off**, **Neutral**, **Warm** and **Cool**. **Off** keeps the color cast from the scene light and the film. The other options adjust the color cast from a prescan |
| Auto Color Strength | The amount of the automatic color correction |
| Auto Density | How much the average brightness of the prescan moves toward the gray reference |
| Scan Contrast, Scan Exposure | The contrast and the brightness after the inversion |
| Cyan, Magenta, Yellow | Fine adjustment of the color of the positive image |
| Black at Film Base | How much the film base maps to black. 1 sets the film base to black |

NOTE: When **Auto Color** is **Off**, **Auto Color Strength** and **Auto Density** have no effect.

See also: [LUT Library](./lut-library.md), [Display Transform and Post Processing](./display-and-effects.md), [History, Versions and Presets](../getting-started/edit-history-and-versions.md).
