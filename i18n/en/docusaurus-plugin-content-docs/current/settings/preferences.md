---
sidebar_position: 1
---

import {SettingsMock} from '@site/src/components/AppMocks';

# Settings

**Settings** on the top toolbar opens the Settings dialog. The categories are on the left. Click **Done** when you've finished.

<SettingsMock />

| Category | Contents |
| --- | --- |
| Language / Theme | Interface language and theme; the photo layout of the Library (Classic grid or Justified rows); the names of the seven color labels |
| Default Behavior | Whether to ask when you import a folder, and skipping duplicate imports; what happens when you add a mask on a locked node; the default look of newly imported RAW photos |
| Cache | Size, quality and cleanup of the thumbnail cache |
| Local Content Recognition | Labels photos in batches with the CLIP model; see [AI Labels](../ai/label-generation.md) |
| Saved AI Keys | Clears the API keys left over from "Advanced Content Analysis" |
| Acceleration | Read-only: backend, device, driver version, start check |
| Updates | Checks for, downloads and installs new versions |
| Keyboard | All shortcuts |
| LUTs and Color Management | LUT library, DCP camera profile folder, preset folder, display profile, official LUT packages |
| AI Models | Downloads and manages the AI Mask, AI Denoise and CLIP models; see [AI Models](../ai/model-management.md) |
| About | Version number, log folder, AI model download statement, third-party licenses |

---

## Default Behavior

### Import

- **Ask every time** after **Import Folder**: when it's checked, every "Import Folder..." opens a dialog where you choose import or mount. When it's unchecked, the folder is added the way chosen in the selected card below. See [Import, Mount and Organize](../library/import-and-organize.md).
- **Skip duplicate imports**: on by default. Import skips files that are already in the project.

### Masks

**Adding a Mask on a locked node**: the default adjustment node holds Alcedo's default adjustments, so it's locked. If you draw a mask on it, those default adjustments are also limited to the mask. The options are Ask every time, Create a new layer, then draw, and Draw on the current node. Layers you added yourself aren't affected by this option.

### RAW Import

This group sets how RAW photos **imported from now on** start out. Photos already in the project don't change:

| Item | Range or options |
| --- | --- |
| Exposure | Slider ±5 EV; typing reaches ±10 EV |
| Saturation | −100 to +100, default +15 |
| Tone Curve | A tone curve preset, default "Cl. Digit", with a curve preview next to it |
| Display Transform | ALDRT by default |
| Lens Correction | On or off |

You can restore each item to its default on its own. The **Restore Defaults** button restores the whole group.

---

## Acceleration

0.3.8 has only one backend, Vulkan, so this page is for viewing only: the backend (Vulkan), the device, the driver version and the result of the start check. If the graphics driver has a known problem, a warning line shows here too.

For what happens when Vulkan fails to start, see [Installation](../getting-started/installation.md).

---

## LUTs and Color Management

- **Camera profiles**: the folder your DCP files are in. **Browse…** chooses the folder, and **Rescan** refreshes it after you add files. See [RAW Decode](../editing/raw-and-geometry.md).
- **Display profile** (Windows only): shows the ICC profile of the current display and its status, such as "Applied", "Managed by Windows" or "No profile, sRGB". The Editor, comparison, LUT previews and all thumbnails convert with it.
- **Official LUT Packages**: see [LUT Library](../editing/lut-library.md).

---

## Keyboard

Select a shortcut field and press the new key combination. `Enter` or `Esc` saves it, `Tab` cancels, and `Delete` on its own clears the binding. At the right of each row you can clear it or restore the default. If it conflicts with another command, the row shows the scope of the conflict.

Common default shortcuts:

| Scope | Command | Default |
| --- | --- | --- |
| Library | Select all, save project | `Ctrl+A`, `Ctrl+S` |
| Editor | Undo, redo, save the current photo | `Ctrl+Z`, `Ctrl+R`, `Ctrl+S` |
| Editor | Set star rating, clear rating | `1`–`5`, `0` |
| Editor | Pin a probe point, clear the pins, turn the probe on or off | `P`, `Shift+P`, `Alt+P` |
| Editor | White balance eyedropper | `W` |
| Filmstrip | Previous photo, next photo | `←`, `→` |
| LUT | Move the selection in the grid | Arrow keys |
| Mask | Finish editing, confirm, delete the selected item | `Esc`, `Enter`, `Delete` |
| Nodes | Add Color Grade, rename, connect, fit to canvas | `Ctrl` + `+`, `F2`, `C`, `Ctrl+0` |
| Compare | Close the comparison | `Esc` |

---

## About

**Open Log Folder** opens the folder the logs are in. The AI process writes its logs here too, and old log sessions are cleaned up automatically. When you report a problem, attach the files from here.

---

## Background tasks

The task island on the toolbar expands while imports, exports, folder scans, AI Denoise and other tasks run. Failed tasks also stay there. Click it to open the **Background Tasks** dialog, where you can see progress and cancel tasks.

When an agent takes over the window through `alcedo-cli`, its session card stays pinned at the top of the task island and the dialog and lists the actions it carries out. Click **Stop the agent** to take back control at once.
