---
sidebar_position: 1
---

import {SettingsMock} from '@site/src/components/AppMocks';

# Settings

## 1 Scope

This page gives the categories, the options and the default shortcuts of the Settings dialog. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Settings dialog

**Settings** on the top toolbar opens the Settings dialog. The categories are on the left side of the dialog. The options of the selected category are on the right side. Refer to Figure 1. Table 1 gives the contents of each category.

<SettingsMock />

**Figure 1 Settings dialog**

**Table 1 Settings categories**

| Category | Contents |
| --- | --- |
| **Language / Theme** | The interface language and the theme. The photo layout of the Library (**Classic grid** or **Justified rows**). The names of the seven color labels |
| **Default Behavior** | The question at a folder import, and the skip of duplicate imports. The action when you add a mask on a locked node. The default look of newly imported RAW photos |
| **Cache** | The size, the quality and the cleanup of the thumbnail cache |
| **Local Content Recognition** | Generates labels for photos in batches with the CLIP model. Refer to [AI Labels](../ai/label-generation.md) |
| **Saved AI Keys** | Removes the API keys that remain from Advanced Content Analysis |
| **Acceleration** | Read-only: the backend, the device, the driver version and the start check |
| **Updates** | Finds, downloads and installs new versions |
| **Keyboard** | All shortcuts |
| **LUTs and Color Management** | The LUT library, the folder of the DCP camera profiles, the preset folder, the display profile and the official LUT packages |
| **AI Models** | Downloads and manages the AI Mask, AI Denoise and CLIP models. Refer to [AI Models](../ai/model-management.md) |
| **About** | The version number, the log folder, the AI model download statement and the third-party licenses |

### 2.2 Acceleration

Version 0.3.8 has only one backend, Vulkan. The **Acceleration** page is for information only. It shows the backend (Vulkan), the device, the driver version and the result of the start check. If the graphics driver has a known problem, the page also shows a warning line.

For the procedure when Vulkan does not start, refer to [Installation](../getting-started/installation.md).

### 2.3 Display profile

**Display profile** in **LUTs and Color Management** (Windows only) shows the ICC profile and the status of the current display. Examples of the status are **Applied**, **Managed by Windows** and **No profile, sRGB**. The Editor, the comparison, the LUT previews and all thumbnails use this profile for the conversion.

For the official LUT packages, refer to [LUT Library](../editing/lut-library.md).

### 2.4 Background tasks

The background task island on the toolbar expands while tasks run, for example imports, exports, folder scans and AI Denoise. Failed tasks also stay in the background task island.

When an agent takes control of the window through `alcedo-cli`, the session card of the agent stays at the top of the background task island. The card also stays at the top of the **Background Tasks** dialog. The card lists the operations of the agent.

## 3 Procedures

### 3.1 Set the question at a folder import

To set whether **Import Folder...** asks for the import method each time, do these steps:

1. Open **Settings > Default Behavior**.
2. In **Import**, select or clear **Ask every time** after **Import Folder**.

When **Ask every time** is selected, each **Import Folder...** shows a dialog. In this dialog, you select import or mount. When **Ask every time** is cleared, Alcedo Studio uses the method of the selected card below and shows no dialog.

NOTE: **Skip duplicate imports** is on by default. An import then skips the files that are already in the project. For import and mount, refer to [Import, Mount and Organize](../library/import-and-organize.md).

### 3.2 Set the action for a mask on a locked node

To set the action when you add a mask on a locked node, do these steps:

1. Open **Settings > Default Behavior**.
2. In **Adding a Mask on a locked node**, select one option: **Ask every time**, **Create a new layer, then draw** or **Draw on the current node**.

When you add a mask on a locked node after this change, Alcedo Studio uses the selected option.

NOTE 1: The default adjustment node contains the default adjustments of Alcedo. Thus this node is locked. If you draw a mask on this node, the mask also limits these default adjustments.

NOTE 2: This option has no effect on layers that you add. For the definitions of node and layer, refer to [Terms](../glossary.md).

### 3.3 Set the default look of newly imported RAW photos

To set the initial look of the RAW photos that you import later, do these steps:

1. Open **Settings > Default Behavior**.
2. In **RAW Import**, adjust the items. Refer to Table 2.

RAW photos that you import after this change start with these settings. The photos that are already in the project do not change.

You can reset each item to its default value separately. The **Restore Defaults** button resets the full group to the default values.

### 3.4 Add DCP camera profiles

To use new DCP camera profiles, do these steps:

1. Open **Settings > LUTs and Color Management**.
2. In **Camera profiles**, click **Browse…**. Select the folder that contains the DCP files.
3. After you add files to this folder, click **Rescan**.

The Editor lists the profiles of this folder by camera. Refer to [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md).

### 3.5 Change a shortcut

To change the shortcut of a command, do these steps:

1. Open **Settings > Keyboard**.
2. Select the shortcut field of the command.
3. Press the new key combination.
4. Press `Enter` or `Esc` to save. Press `Tab` to cancel.

The new shortcut is active. If the shortcut conflicts with a different command, the row shows the scope of the conflict.

To remove a key assignment, press only `Delete` in step 3. The buttons on the right side of each row remove the key assignment or restore the default. Table 3 gives the frequently used default shortcuts.

### 3.6 Open the log folder

When you report a problem, we recommend that you attach the log files. To find the log files, do these steps:

1. Open **Settings > About**.
2. Click **Open Log Folder**.

The folder of the logs opens. The AI process also writes its logs to this folder. Alcedo Studio deletes old log sessions automatically.

### 3.7 Examine or cancel background tasks

To examine the progress of a task or cancel a task, do these steps:

1. Click the background task island on the toolbar.
2. In the **Background Tasks** dialog, examine the progress or cancel the task.

The dialog shows the progress of the tasks. A cancelled task stops.

### 3.8 Get control back from an agent

To get control back after an agent took control of the window, do this step:

1. Click **Stop the agent**.

Control goes back to the user immediately.

## 4 Parameters

**Table 2 Default look of RAW imports**

| Item | Range or options |
| --- | --- |
| **Exposure** | Slider: −5 EV to +5 EV. Typed value: −10 EV to +10 EV |
| **Saturation** | −100 to +100. Default value: +15 |
| **Tone Curve** | A tone curve preset. Default value: **Cl. Digit**. A preview of the curve shows next to the preset |
| **Display Transform** | Default value: ALDRT |
| **Lens Correction** | On or off |

**Table 3 Frequently used default shortcuts**

| Scope | Command | Default shortcut |
| --- | --- | --- |
| Library | Select all, save the project | `Ctrl+A`, `Ctrl+S` |
| Editor | Undo, redo, save the current photo | `Ctrl+Z`, `Ctrl+R`, `Ctrl+S` |
| Editor | Set a star rating, clear the rating | `1` to `5`, `0` |
| Editor | Pin a color sample, clear the pinned samples, turn the color probe on or off | `P`, `Shift+P`, `Alt+P` |
| Editor | White Balance Eyedropper | `W` |
| Filmstrip | Previous photo, next photo | `←`, `→` |
| LUT | Move the selection in the grid | Arrow keys |
| Mask | Complete the edit, confirm, delete the selected item | `Esc`, `Enter`, `Delete` |
| Nodes | Add Color Grade, rename, connect, fit to the canvas | `Ctrl` + `+`, `F2`, `C`, `Ctrl+0` |
| Compare | Close the comparison | `Esc` |

See also: [AI Models](../ai/model-management.md), [AI Labels](../ai/label-generation.md), [Installation](../getting-started/installation.md), [Terms](../glossary.md).
