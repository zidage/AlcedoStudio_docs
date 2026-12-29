---
sidebar_position: 1
---

import InterfaceMock from '@site/src/components/InterfaceMock';

# Export

## 1 Scope

This page describes how to export photos. It includes the export queue, export presets, file naming, format and size, Ultra HDR, metadata and the export statuses. This page applies to AltRaw 0.3.8.

## 2 Overview

AltRaw keeps the edit parameters in the project (see [Terms](../glossary.md)). An export renders the edit result to an image file. The available formats are JPEG, PNG, TIFF, Ultra HDR JPEG and OpenEXR.

An export has this sequence:

1. Select photos in the Library workspace or in the filmstrip, and add them to the export queue.
2. On the **Export** page, set the preset, the file naming and the size.
3. Start the export.

The export queue processes the photos in the background. During the export, you can continue to browse or edit other photos.

## 3 Procedures

### 3.1 Add photos to the export queue

To add photos to the export queue, do these steps.

1. In the Library workspace or in the filmstrip of the Editor workspace, select the photos to export.
2. Right-click the selected photos. Then select **Add to > Export Queue**.

Result: **Export Queue** on the **Export** page lists the queued photos.

As an alternative, click **Add to Export Queue (N)** at the bottom of the **Album** page or the **Image** page of the inspector. The inspector then changes to the **Export** page.

NOTE: A photo that was exported before can go into the queue again. Until the next export, it shows as "Queued".

### 3.2 Clear the export queue

To remove all entries that wait for export, do this step.

1. In **Export Queue**, click **Clear export queue**.

Result: The entries that wait for export are removed from the queue. The photos in the library do not change.

### 3.3 Select an export preset

To select an export preset, do this step.

1. On the **Export** page, select a preset in the preset list. Figure 1 and Table 1 show the presets.

Result: The preset sets the format, the color space, the compression and the size.

<InterfaceMock kind="export-presets" />

**Figure 1 Export presets**

### 3.4 Save or delete a user preset

To save a set of custom export settings, do these steps.

1. Change the format, the size or the naming rule. The preset list then shows **Custom**.
2. Type a name for the preset.
3. Click the save button.

Result: The application saves the current settings as a user preset on this computer.

To delete a user preset, click the trash icon.

### 3.5 Set the file naming

To set the names of the exported files, do these steps.

1. In **File Naming**, type a naming pattern. You can use the fields in Table 2.
2. Examine the file name in **Example** to make sure that the name is correct.

EXAMPLE:

```text
{date:yyyy-MM-dd}_{source}_{sequence:0001}
```

### 3.6 Set the format, the bit depth and the size

To set the format and the size of the output file, do these steps. Figure 2 shows the controls.

1. In **Format**, select JPEG, PNG, TIFF or OpenEXR.
2. Set **Quality**, **Bit Depth** or **Compression**. Table 3 gives the options.
3. In **Size**, select a sizing mode. Then set the applicable dimensions (see Table 4).

<InterfaceMock kind="export-sizing" />

**Figure 2 Export format and size**

### 3.7 Export an Ultra HDR JPEG

An Ultra HDR JPEG contains an SDR image and a gain map. Viewers and HDR displays that support Ultra HDR use the gain map to show the HDR look. Other viewers show the SDR image.

To export an Ultra HDR JPEG, do these steps.

1. Turn on **Ultra HDR JPEG**.
2. Set **HDR Quality**, **Dithering** and **Max edge (px)** in the HDR section (see Table 5).

<InterfaceMock kind="export-hdr-queue" />

**Figure 3 Ultra HDR and export queue**

### 3.8 Set the metadata

To set the metadata of the exported files, do these steps. Figure 4 and Table 6 show the controls.

1. Turn on or turn off **EXIF metadata**.
2. Turn on or turn off **ICC profile**.
3. Turn on or turn off **GPS location in EXIF**.

<InterfaceMock kind="export-metadata" />

**Figure 4 Metadata settings**

### 3.9 Start the export

To start the export, do these steps.

1. Make sure that the **Destination** folder is correct.
2. If necessary, select **Put in Subfolder**.
3. Click **Export N Files** at the bottom.

Result: The status of each entry changes from **Queued** to **Exporting**, and then to **Done**. Table 7 gives the statuses.

NOTE: For photos with AI Denoise turned on, the model runs during the export. See [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md). With more photos, the average time for each photo is shorter. The first photo takes more time.

## 4 Parameters

**Table 1 Built-in export presets**

| Preset | Settings | Use |
| --- | --- | --- |
| **Web** | JPEG quality 80, long edge 2048 px, sRGB. By default, the GPS location is not written | Web pages, blogs and social platforms |
| **Social Media** | JPEG quality 90, bounds 1080 px × 1350 px (portrait), sRGB. The GPS location is not written | Mobile platforms such as Instagram and Xiaohongshu |
| **Email** | JPEG quality 75, long edge 1280 px | Email attachments, first review proofs |
| **Maximum Quality JPEG** | Original size, JPEG quality 100, embedded EXIF data and ICC profile | Photo delivery, digital photo frames |
| **16-bit TIFF** | Original size, 16-bit, ZIP lossless compression | Prints, press proofs |
| **EXR Archive** | Original size, 16-bit half-float OpenEXR linear data | Film and video post-production, VFX composites, master archives |

**Table 2 File naming fields**

| Field | Description |
| --- | --- |
| `{source}` | The file name of the original photo, without the extension |
| `{date:yyyy-MM-dd}` | The capture date. Combine format codes such as `yyyy` (year), `MM` (month), `dd` (day) and `HH` (hour) |
| `{sequence:0001}` | A sequence number that increases by one. The digits after the colon set the length of the number, with zeros in front, for example `0001` or `001` |
| `{camera_model}` | Camera body |
| `{lens}` | Lens model |
| `{iso}` | ISO |
| `{aperture}` | Aperture |
| `{shutter}` | Shutter speed |
| `{focal_length}` | Focal length |
| `{rating}` | Number of stars |

**Table 3 Format and bit depth**

| Format | Bit depth | Compression or quality |
| --- | --- | --- |
| JPEG | 8-bit | Quality 1 to 100 |
| PNG | 8-bit, 16-bit | Compression level 0 to 9 |
| TIFF | 8-bit, 16-bit, 32-bit float | **None**, **LZW**, **ZIP** |
| OpenEXR | 16-bit half float, 32-bit float | — |

**Table 4 Sizing modes**

| Sizing mode | Description |
| --- | --- |
| **Original** | Exports at the full resolution after the crop |
| **Long Edge** | Scales the long edge proportionally to the specified number of pixels. For a landscape photo, this is the width. For a portrait photo, this is the height |
| **Bounds** | Sets a maximum width and a maximum height (for example 1920 px × 1080 px). The photo keeps its aspect ratio and scales to fit in the bounds |
| **Print** | Sets a physical size (mm, cm or in) and a **Resolution (DPI)** value (for example 300 DPI). The application calculates the applicable pixel dimensions |

**Table 5 Ultra HDR settings**

| Control | Range | Description |
| --- | --- | --- |
| Ultra HDR JPEG | On, off | Exports an Ultra HDR JPEG with a gain map |
| HDR Quality | — | The quality of the HDR part. It is independent of the SDR settings |
| Dithering | — | The dither of the HDR part |
| Max edge (px) (HDR section) | 256 px to 8192 px | The long edge of the HDR part |

**Table 6 Metadata settings**

| Control | Description |
| --- | --- |
| EXIF metadata | Controls if the file gets EXIF data, for example the aperture, the shutter speed, the camera body and the lens model |
| ICC profile | Controls if the file gets an embedded color profile (for example sRGB or Display P3). Software with color management reads this profile |
| GPS location in EXIF | Controls if the file gets the GPS location. This switch is independent of **EXIF metadata**. **EXIF metadata** controls the other EXIF data |

**Table 7 Export statuses**

| Status | Description |
| --- | --- |
| **Queued** | The entry waits for export |
| **Exporting** | The application renders and writes the file |
| **Done** | The export is complete |
| **Failed** | An error occurred during the export |
| **Missing** | The source file is not found |

## 5 Troubleshooting

**Table 8 Common export problems**

| Problem | Cause | Remedy |
| --- | --- | --- |
| The status of a photo is **Missing** | The source file of the photo is not found | The photo stays in the queue with the "Missing" label. The other photos export as usual |
| A photo shows the cause of an AI Denoise error | An error occurred in AI Denoise | Click **Turn Off AI Denoise**. After that, the photo goes back into the queue |

See also: [Export memory guide](./memory.md), [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md), [Terms](../glossary.md).
