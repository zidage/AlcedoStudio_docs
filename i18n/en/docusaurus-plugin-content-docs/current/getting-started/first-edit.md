---
sidebar_position: 3
---

# Your First Edit

## 1 Scope

This page uses one RAW photo to show the full workflow from a new project to an export. The steps are: create a project, import, check the RAW decode, adjust the tone and the color, compare, rate and export. It applies to Alcedo Studio 0.3.8.

## 2 Overview

For this workflow, use a photo that you know well, that is, a photo whose correct appearance you know. Then you can judge the change at each step.

For the names of the panels in this workflow (Collections sidebar, tool rail, viewport, adjustment stack, filmstrip, inspector), refer to [Interface Overview](./interface-overview.md) and [Terms](../glossary.md).

## 3 Prerequisites

- Alcedo Studio is installed as given in [Installation](./installation.md);
- Before you use AI Denoise, the AI Denoise model is downloaded in **Settings > AI Models**. This is necessary only if you turn on AI Denoise in 4.3.

## 4 Procedures

### 4.1 Create a project

Do these steps to create a project:

1. Start Alcedo Studio.
2. On the welcome page, click **New Project…**.
3. Type a project name.
4. Select a folder.
5. Click **Create Project**.

Result: Alcedo Studio makes a `.alcd` file in the selected folder and then opens the Library workspace. The project records only the paths of the photos and the edits. The source files stay on the disk without changes.

### 4.2 Import a photo

Do these steps to import a photo:

1. Click **Import** at the bottom of the Collections sidebar.
2. Select **Import Images...**.
3. Select a RAW photo.

You can also drag files from File Explorer or Finder into the photo grid.

Result: The import runs in the background. The background task island on the toolbar shows the progress. When the thumbnail appears, double-click the thumbnail to open the Editor workspace.

NOTE: There are two methods to add a full folder to a project: **Import** and **Mount**. The two methods have different relations to the folder on the disk. [Import, Mount and Organize](../library/import-and-organize.md) gives the differences.

### 4.3 Check the RAW decode

In the adjustment stack, select the **RAW Decode** page. Do these steps to check the settings:

1. Examine **White Balance**. The default mode is **As Shot**.
2. If the photo has a color cast, click the eyedropper next to the **White Balance** title, or press `W`.
3. Click a point in the photo that is neutral grey in the real scene. Result: The mode changes to **Custom**, and the temperature and the tint are set in one operation.
4. Turn on **Enable Lens Calibration**. Result: **Auto-detect lens** finds a profile from the lens name and the focal length in the EXIF data.
5. Examine **Method** and keep **Auto**. Result: Bayer sensors use LMMSE, and Fujifilm X-Trans sensors use the neural network (Neural).
6. If the photo has a high ISO, or if the dark areas need a large increase in brightness, you can turn on **AI Denoise**.

For AI Denoise, refer to [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md).

### 4.4 Adjust the tone

Since 0.3.6, newly imported RAW photos have the **Cl. Digit** tone curve by default. Thus the image is already quite bright before any adjustment. From this start point, select the **Tone** page and do these steps:

1. Drag **Exposure** to set the overall brightness.
2. Drag **Highlights** in the negative direction to recover the detail in the sky.
3. Drag **Shadows** in the positive direction to make the dark areas brighter.
4. Drag **Whites** and **Blacks** to set the two ends of the image. Each of these two sliders applies only to one side of neutral grey.
5. For more specific contrast, click the **Tone Curve** to add points. To remove a point, right-click it.

Table 1 gives the range of each slider. Double-click a slider to set it back to its default value. Click the value to type a number.

### 4.5 Adjust the color

Select the **Look** page and do these steps:

1. Adjust **White Balance** to set a creative warm or cool color, for example a bluer dusk. This group is in the grading node and uses CAT02.
2. Adjust **Saturation** and **Vibrance**. Table 1 gives the default value of **Saturation**.
3. Adjust single color bands in **Selective Color**. There are eight bands: red, orange, yellow, green, aqua, blue, purple and magenta. For skin tones, an adjustment of **Orange** is usually sufficient.
4. Adjust the color wheels: **Shadows (Lift)**, **Midtones (Gamma)**, **Highlights (Gain)** and **Offset**.

During the adjustments, monitor the histogram card in the left panel. When the pointer is on the photo, the row above the filmstrip shows the RGB values of that position. Press `P` to pin the color sample at that position. After that, each adjustment shows the change of the values at that position. For color samples, refer to [Inspect Cards and Color Probe](../editing/inspect-and-probe.md).

### 4.6 Compare the image before and after the adjustments

Do these steps to compare the image before and after the adjustments:

1. Click **Compare** at the top left of the viewport. Result: A is **Unadjusted**, B is **Current working state**, and a divider that you can drag is between them.
2. Drag the divider to compare the two sides. During the comparison, you can zoom and pan. Press `Ctrl+1` to see the actual pixels.
3. Press `Esc` or click **Close** to go back to the edit.

### 4.7 Keep two treatments

Do these steps to keep two treatments at the same time:

1. On the tool rail, click **Versions**.
2. Click **Branch from current commit**.
3. In the new version, try a different style.

Result: The two versions have no effect on each other. You can also compare versions. Refer to [History, Versions and Presets](./edit-history-and-versions.md).

### 4.8 Rate the photo

Press `1` to `5` to give the current photo a star rating. Press `0` to clear the star rating. You can also click the stars on the title bar of the filmstrip to set the star rating.

### 4.9 Export

Do these steps to export the photo:

1. Right-click the photo in the filmstrip or in the Library workspace, and select **Add to > Export Queue**. Alternatively, click **Add to Export Queue** at the bottom of the inspector in the Library workspace. Result: After a click on **Add to Export Queue**, the inspector shows the **Export** page.
2. In **Preset**, select a preset, for example **Web** or **16-bit TIFF**.
3. In **Destination**, select a folder.
4. Click **Export N Files**.

Result: The export runs in the background. During the export, you can continue with the edit of the next photo. For more information about export, refer to [Export](../export/workflow.md).

## 5 Parameters

**Table 1 Tone and color sliders**

| Control | Range | Description |
| --- | --- | --- |
| **Exposure** | Drag: −5 EV to +5 EV; type: −10 EV to +10 EV | Overall brightness |
| **Highlights** | Minimum value −150 | For scenes with a high contrast |
| **Shadows** | Maximum value +150 | For scenes with a high contrast |
| **Whites** / **Blacks** | Maximum 3 EV | Applies only to one side of neutral grey |
| **Saturation** | Default value for newly imported photos: +15 | The default value is set to match ALDRT |

See also: [Interface Overview](./interface-overview.md), [History, Versions and Presets](./edit-history-and-versions.md), [Export](../export/workflow.md).
