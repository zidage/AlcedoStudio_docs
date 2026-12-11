---
sidebar_position: 4
---

# AI Labels

## 1 Scope

This page gives the procedures to generate, examine and filter the content labels of photos with a local CLIP model. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

Alcedo Studio uses a CLIP model on the local computer to generate content labels for photos. After the labels are generated, you can filter the photos by label in the Library workspace.

You can start label generation from two locations:

- The **Use AI to analyze image content?** dialog. This dialog shows after an import of photos.
- The batch label operations at the top of the **Settings > Local Content Recognition** page.

NOTE: Since 0.3.6, label generation reads the preview that the camera embedded in the file. It is approximately 16 times faster than before.

## 3 Prerequisites

Before you generate labels, download a CLIP model in **Settings > AI Models**. Then activate the model for the current project. Refer to [AI Models](./model-management.md).

## 4 Procedures

### 4.1 Generate labels during an import

To generate labels for the photos of an import, do these steps:

Prerequisite: The current project has an active CLIP model.

1. Import the photos. When the scan of the photos is complete, the **Use AI to analyze image content?** dialog shows.
2. Click **Generate**.

Alcedo Studio generates labels for the photos of this import. The dialog shows a ring progress indicator, the number of photos done, the speed and the estimated time that remains. Label generation runs in the background. While it runs, you can continue to browse, rate and edit photos.

If you do not want labels, click **Skip** in step 2. The photos go into the Library without labels. You can generate the labels later with the procedure in 4.2.

If you select **Remember my choice**, later imports use the same choice and do not show the dialog. This choice is also saved in the preferences.

### 4.2 Generate labels for photos without labels

To generate labels for the photos in the Library that have no labels, do these steps:

1. Open **Settings > Local Content Recognition**.
2. Click **Generate**.

Alcedo Studio generates labels only for the photos without AI content labels. Table 1 gives the statistics.

### 4.3 Generate all labels again

To generate the labels of the photos in the Library again (for example, after you change the local model), do these steps:

1. Open **Settings > Local Content Recognition**.
2. Click **Regenerate**.

Alcedo Studio generates the labels of the photos in the Library again.

### 4.4 Examine the labels

After label generation, the labels show at these locations:

- Thumbnails: in the Library grid, the bottom of each thumbnail shows typical keywords, for example `Portrait`, `Sunset`, `Architecture` and `Mountains`.
- Inspector: when you select a photo, the information bar at the top of the **Image** page of the inspector shows all content labels.

### 4.5 Filter photos by label

To filter photos by content label, do these steps:

1. On the **Album** page of the inspector, find the **By Labels** area. The labels are in sequence of the number of occurrences.
2. Click a label, for example `Nightscape`.

The Library grid shows only the photos with this label.

## 5 Parameters

The top of the **Settings > Local Content Recognition** page shows the label statistics of the current Library. Refer to Table 1.

**Table 1 Label statistics**

| Item | Description |
| --- | --- |
| **Images** | The total number of photos in the Library |
| **With labels** | The number of photos with content labels |
| **Need labels** | The number of photos without content labels |

See also: [AI Models](./model-management.md), [Search](./search.md), [Terms](../glossary.md).
