---
sidebar_position: 4
---

import InterfaceMock from '@site/src/components/InterfaceMock';
import {PresetsMock} from '@site/src/components/AppMocks';

# History, Versions and Presets

Alcedo Studio remembers every step you take, and keeps that record in the project file, so it doesn't disappear when you close the app. Open a photo six months later and you can still go back to any step and branch another version from there.

---

## History

<InterfaceMock kind="history" />

- While you drag a slider, the viewport previews the change live. The moment you release the mouse (or finish typing), one history entry is recorded.
- `Ctrl+Z` undoes and `Ctrl+R` redoes.
- Click any step on the **History** page and the image goes back to that step.
- Changes made through `alcedo-cli` or an AI agent carry a mark in the history, along with the note they left, so you can check or undo them one by one.

---

## Versions

A photo can have several versions, for example a warm one and a black-and-white one. Versions don't affect each other. When you switch, Alcedo Studio saves the current version first.

The buttons on the title bar of the **Versions** page:

| Button | What it does |
| --- | --- |
| Compare | Opens [A/B Comparison](../editing/comparison.md); each side can be any version |
| Branch from current commit | Branches a new version from the current step |
| Fork new version from root | Starts a new version from the state at import |
| Paste adjustments as a new Version | Pastes the copied adjustments as a new version and leaves the original version alone |

Right-click a version card for **Rename Version**, **Export Version...** (saves it as an `.alcpreset` file) and **Remove Version**. You can't remove the version you're using.

---

## Edit presets

Presets sit in the top half of the **Versions** page, with a draggable divider between them and the versions. Think of a preset as a version you can take to other photos. So you save and use presets by dragging between the two parts.

<PresetsMock />

- **Save a preset**: drag a version card onto the preset part and release. The new preset opens for renaming.
- **Use a preset**: drag a preset onto the version part and release; this makes a new version from it. You can also double-click the preset, or select it and press `Enter`.
- **Search**: every word you type must appear in the preset name or the name of its group. Case doesn't matter.
- **Grid view / List view**: both views show previews made from the current photo. Subfolders become group headings.
- **Right-click a preset**: Apply, Rename, Show in Folder, Delete.
- The **+** on the title bar (Add Preset...) imports an `.alcpreset` file. The **⋯** menu has Apply Preset File..., Refresh and Show Folder.
- Drag an `.alcpreset` from File Explorer or Finder onto the preset part and it's added to the preset folder. Drag one onto the version part and it's applied once without being added.

**Apply to many photos at once**: select the photos in the Library, right-click **Apply Preset...**, choose a preset in the dialog and click **Apply**. Each photo gets a new version.

**Share**: right-click a version and choose **Export Version...**. You get an `.alcpreset` file that you can send to someone.

---

## Copy and paste adjustments

Presets suit a style you use again and again. If you only want to move a few settings from this photo to a few others, copy and paste is more direct.

<InterfaceMock kind="transfer" />

1. Right-click the source photo and choose **Copy Adjustments**.
2. Choose the source version in the left column. The middle column lists RAW Decode, Geometry, each grading node and Display Transform. Click a node name and the right column shows its items.
3. Check the items to copy. The checkbox next to a node controls the whole node. Select All / Clear in the middle column acts on all nodes; in the right column it acts only on the current node. Masks are selected per node as a whole. AI masks aren't copied, and the dialog lists what it skipped.
4. Click **Copy Adjustments**. Select the target photos in the Library or the filmstrip and right-click **Paste Adjustments**.
5. The paste view has two read-only columns. Check them, then click **Paste Adjustments**.

Paste changes only the items you checked. The other settings of the target photo stay as they are. Since 0.3.7, pasting is fast even on photos with many versions.

You can use copy and paste to turn on AI Denoise for many photos: check **RAW Decode** when you copy.

---

Next: [Import, Mount and Organize](../library/import-and-organize.md).
