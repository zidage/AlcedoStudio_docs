---
sidebar_position: 2
---

import {EditorShellMock, LibrarySidebarMock} from '@site/src/components/AppMocks';

# Interface Overview

Alcedo Studio has one window with two workspaces: **Library** and **Editor**. The pill button in the middle of the top toolbar switches between them. You can also double-click a photo in the Library to go straight to editing.

---

## Top toolbar

From left to right:

| Control | What it does |
| --- | --- |
| Sidebar button | Shows or hides the collections sidebar on the left |
| Library / Editor | Switches the workspace |
| File | Load Project, Create Project, Save Project |
| Settings | Opens the Settings dialog |
| Update icon | Shows when a new version is available; click it to open `Settings > Updates` |
| Background task island | Expands while a task runs and shows the progress of imports, exports, folder scans, AI Denoise and other tasks. A failed task also stays there so you can look at it |
| Inspector button | In the Library, collapses or expands the inspector on the right; in the Editor, hides or shows both side panels |

---

## Library workspace

The Library has three columns: the collections sidebar on the left, the photos in the middle, and the inspector on the right.

<LibrarySidebarMock />

**The collections sidebar on the left**, from top to bottom:

- **Search**, **Background Tasks**, **Project Maintenance**
- **All Photos**: every photo in the project, including those in mounted folders
- The **Collections** section: at the top is **Library** (the root of the project), and below it the collections you made. You can nest them, drag them and rename them in place
- The **Disk** section: mounted folders, grouped by the disk they're on. A disconnected disk is dimmed and shows "Offline"
- The **Import** button at the bottom: **Import Images...** or **Import Folder...**

When you fold the sidebar, it becomes a column of icons. Rest the pointer on All Photos or Collections and the sidebar floats out for a moment.

**The middle** is the photo grid. Above it, the path is on the left (for example `Library > Iceland 2026 > Picks`) and the zoom slider is on the right. The buttons at its two ends are "Show more photos" and "Show larger photos". The grid has two layouts; switch them in `Settings > Language / Theme > Photo layout`. See [Browse and Cull](../library/browse-and-cull.md).

**The inspector on the right** has three pages: **Album** (filter, sort and group by date, camera, lens, label, rating and more), **Image** (EXIF and AI description of the current photo) and **Export** (the export queue).

---

## Editor workspace

<EditorShellMock />

The Editor has four parts:

1. **The tool rail at the far left**. The first button, "Inspect", controls the Inspect cards on its own. The five buttons below it (History, Versions, Nodes, Mask Groups, LUTs) open one page at a time; click the same button again to close it. "Tasks" at the bottom opens the task dialog.
2. **The left panel**. From top to bottom: the photo info strip (file name, camera, focal length, aperture, shutter speed, ISO, lens), up to three [Inspect cards](../editing/inspect-and-probe.md), and then the page you opened on the tool rail. The cards and the page scroll together. When both are open and the page is far down, a round "Scroll to Page" button appears.
3. **The viewport in the middle**. The "Compare" button is at the top left, and the zoom level is at the bottom right (`FIT` or a percentage). Below the viewport are the probe readout row and then the filmstrip.
4. **The adjustment stack on the right**. At the top is the name of the current node, and below it the page tabs: RAW Decode, Geometry, Tone, Look, LUT, Display Transform, Post Processing, Mask, Compare. "Mask" is available only while you edit a mask, and "Compare" only while a comparison is open. "Tone" opens by default.

### Resize the panels

You can drag the inner edge of both side panels.

- Drag to change the width. The left panel is 320 px by default, 260 px at least; with the LUT page open it's 560 px by default. The stack on the right is 320 px by default, 260 px at least and 460 px at most.
- Drag 64 px past the minimum width and the panel folds. Drag back in the same drag and it opens again.
- Double-click the edge to go back to the default width.
- However you drag, the viewport keeps at least 360 px.

### Viewport controls

| Action | Result |
| --- | --- |
| Mouse wheel | Zooms around the pointer |
| Two-finger scroll on a trackpad | Pans; zooms while you hold Ctrl. A two-finger pinch also zooms |
| Left or middle button drag | Pans |
| Double-click | Switches between Fit and the last zoom level |
| `Home` | Fit to the window |
| `Ctrl+1` | Actual pixels (100%) |

You can zoom in up to 16 times.

### Editor shortcuts

| Key | What it does |
| --- | --- |
| `Ctrl+Z` / `Ctrl+R` | Undo / Redo |
| `Ctrl+S` | Save the current photo |
| `1`–`5`, `0` | Set the star rating; `0` clears it |
| `P`, `Shift+P`, `Alt+P` | Pin a probe point, clear the pins, turn the probe on or off |
| `W` | White balance eyedropper |
| `←` / `→` | Previous / next photo in the filmstrip |
| `Esc` | Close the comparison, or finish editing a mask |

You can change every shortcut in `Settings > Keyboard`.

---

## What to read next

- [Your First Edit](./first-edit.md): take one RAW through import, grading and export
- [Inspect Cards and Color Probe](../editing/inspect-and-probe.md): details of the cards on the left and the readout row at the bottom
