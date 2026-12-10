---
sidebar_position: 4
---

import InterfaceMock from '@site/src/components/InterfaceMock';
import {PresetsMock} from '@site/src/components/AppMocks';

# History, Versions and Presets

## 1 Scope

This page gives the use of history entries, versions and edit presets, and the copy and paste of adjustments. It applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 History entries

Alcedo Studio records each adjustment as a history entry and saves it in the project file. The history entries stay after you close the application. When you open the photo again, you can go back to any history entry and start a different version from it.

### 2.2 Versions

A photo can have more than one version, for example a warm version and a black-and-white version. The versions have no effect on each other. When you change to a different version, Alcedo Studio first saves the current version.

### 2.3 Presets

A preset is a version file that you can apply to other photos. Its file extension is `.alcpreset`. The preset area is in the upper half of the **Versions** page. A divider that you can drag separates the preset area from the version area below it. To save and to apply presets, drag items between the two areas.

### 2.4 Copy and paste of adjustments

Presets are for styles that you use many times. To use only some settings of one photo on other photos, copy and paste the adjustments.

## 3 Procedures

### 3.1 Undo, redo and go back to a history entry

Figure 1 shows the **History** page.

<InterfaceMock kind="history" />

**Figure 1 History page**

While you drag a slider, the viewport shows a live preview of the result. When you release the mouse button or complete the input, Alcedo Studio records a history entry.

Use the history entries as follows:

- Press `Ctrl+Z` to undo;
- Press `Ctrl+R` to redo;
- On the **History** page, click a history entry. Result: The image goes back to the state of that history entry.

Changes from `alcedo-cli` or from an AI agent have a mark in the history. They also have the note that the source of the change wrote. With this information, you can examine or undo the changes one at a time.

### 3.2 Create a version

To create a version, click **Versions** on the tool rail. Then click the applicable button on the title bar of the **Versions** page. Table 1 gives the buttons.

**Table 1 Buttons on the title bar of the Versions page**

| Button | Description |
| --- | --- |
| **Compare** | Opens [A/B Comparison](../editing/comparison.md). Each side can show any version |
| **Branch from current commit** | Makes a new version from the current history entry |
| **Fork new version from root** | Starts a new version from the state at import |
| **Paste adjustments as a new Version** | Pastes the copied adjustments as a new version. The original version does not change |

### 3.3 Manage versions

Do these steps to rename, export or remove a version:

1. Right-click the version card.
2. Select **Rename Version**, **Export Version...** or **Remove Version**.

Result: **Export Version...** saves the version as a `.alcpreset` file. You cannot remove the version that is in use.

### 3.4 Save a preset

Figure 2 shows the preset area and the version area of the **Versions** page.

<PresetsMock />

**Figure 2 Preset area and version area of the Versions page**

Do these steps to save a version as a preset:

1. Drag the version card to the preset area.
2. Release the mouse button.

Result: The name of the new preset becomes editable.

### 3.5 Apply a preset

Do these steps to apply a preset to the current photo:

1. Drag the preset to the version area.
2. Release the mouse button.

Result: Alcedo Studio makes a new version from the preset.

To apply a preset, you can also double-click it. Alternatively, select the preset and press `Enter`.

### 3.6 Find a preset

Use these controls to find a preset:

- **Search**: type one or more words. A preset shows in the results when each word that you type is in the preset name or in the name of its group. The match ignores the difference between uppercase and lowercase letters.
- **Grid view** / **List view**: change the view. The two views show the previews with the current photo. The subfolders of the preset folder show as group headings.

### 3.7 Manage presets

Use these methods to manage presets:

- Right-click a preset and select **Apply**, **Rename**, **Show in Folder** or **Delete**;
- Click **+** (**Add Preset...**) on the title bar to import a `.alcpreset` file;
- Click **⋯** on the title bar and select **Apply Preset File...**, **Refresh** or **Show Folder**;
- Drag a `.alcpreset` file from File Explorer or Finder to the preset area. Result: The file is added to the preset folder;
- Drag a `.alcpreset` file from File Explorer or Finder to the version area. Result: The preset is applied one time and is not added to the preset folder.

### 3.8 Apply a preset to more than one photo

Do these steps to apply a preset to more than one photo:

1. In the Library workspace, select the photos.
2. Right-click the selected photos and select **Apply Preset...**.
3. In the dialog, select a preset.
4. Click **Apply**.

Result: Each photo gets a new version.

### 3.9 Share a version

Do these steps to share a version with other users:

1. Right-click the version card and select **Export Version...**.
2. Send the `.alcpreset` file to the other users.

### 3.10 Copy and paste adjustments

Figure 3 shows the **Copy Adjustments** dialog.

<InterfaceMock kind="transfer" />

**Figure 3 Copy Adjustments dialog**

Do these steps to copy and paste adjustments:

1. Right-click the source photo and select **Copy Adjustments**.
2. In the left column, select the source version. The middle column shows **RAW Decode**, **Geometry**, each grading node and **Display Transform**.
3. In the middle column, click a node name. Result: The right column shows the parameter items of that node.
4. Select the items to copy. The checkbox next to a node controls the full node. In the middle column, **Select All** / **Clear** apply to all nodes. In the right column, **Select All** / **Clear** apply only to the current node.
5. Click **Copy Adjustments**.
6. Select the target photos in the Library workspace or in the filmstrip.
7. Right-click the target photos and select **Paste Adjustments**. Result: The paste view shows two read-only columns.
8. Examine the contents, then click **Paste Adjustments**.

Result: The paste changes only the selected items. The other settings of the target photos do not change.

NOTE 1: Masks are selected as a full set for each node. AI masks are not copied. The dialog lists the items that it skips.

NOTE 2: Since 0.3.7, the paste is fast also on photos with many versions.

### 3.11 Turn on AI Denoise for more than one photo

Do these steps to turn on AI Denoise for more than one photo:

1. On a photo with AI Denoise turned on, do the copy procedure of 3.10, and select **RAW Decode**.
2. Paste the adjustments to the target photos.

See also: [Your First Edit](./first-edit.md), [Import, Mount and Organize](../library/import-and-organize.md), [Terms](../glossary.md).
