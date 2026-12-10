---
sidebar_position: 2
---

import {EditorShellMock, LibrarySidebarMock} from '@site/src/components/AppMocks';

# Interface Overview

## 1 Scope

This page gives the parts of the Alcedo Studio window and the panels of the Library workspace and the Editor workspace. It also gives the procedures for the panel width and the viewport, and the keyboard shortcuts of the Editor workspace. It applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Parts of the window

Alcedo Studio has only one window. The window has two workspaces: the Library workspace and the Editor workspace. The pill button **Library** / **Editor** in the middle of the top toolbar changes between the two workspaces.

### 2.2 Top toolbar

Table 1 gives the controls of the top toolbar, from left to right.

**Table 1 Top toolbar**

| Control | Description |
| --- | --- |
| Sidebar button | Shows or hides the Collections sidebar on the left |
| **Library** / **Editor** | Changes the workspace |
| **File** | **Load Project**, **Create Project**, **Save Project** |
| **Settings** | Opens the Settings dialog |
| Update icon | Shows when a new version is available. A click on the icon opens **Settings > Updates** |
| Background task island | Expands while a task runs. It shows the progress of tasks such as import, export, folder scan and AI Denoise. A failed task stays on the island so that you can examine it |
| Inspector button | In the Library workspace, collapses or expands the inspector on the right. In the Editor workspace, hides or shows the two side panels |

### 2.3 Library workspace

The Library workspace has three columns. The Collections sidebar is on the left, the photo grid is in the middle and the inspector is on the right. Figure 1 shows the Collections sidebar.

<LibrarySidebarMock />

**Figure 1 Collections sidebar**

From top to bottom, the Collections sidebar contains these items:

- **Search**, **Background Tasks**, **Project Maintenance**;
- **All Photos**: all photos in the project, which include the photos in mounted folders;
- the **Collections** section: **Library** (the root of the project) is at the top, and the collections that you make are below it. You can nest, drag and rename collections in place;
- the **Disk** section: the mounted folders, in groups by disk. A disconnected disk is dimmed and shows **Offline**;
- the **Import** button at the bottom: it contains **Import Images...** and **Import Folder...**.

When the Collections sidebar is folded, it shows as a column of icons. When the pointer stays on **All Photos** or **Collections**, the sidebar opens temporarily above the other content.

Above the photo grid, the path is on the left (EXAMPLE: `Library > Iceland 2026 > Picks`), and the zoom slider is on the right. The buttons at the two ends of the zoom slider are **Show more photos** and **Show larger photos**. The photo grid has two layouts. To change the layout, use **Settings > Language / Theme > Photo layout**. Refer to [Browse and Cull](../library/browse-and-cull.md).

The inspector has three pages:

- **Album**: filters, sorts and groups the photos by date, camera, lens, label, star rating and other criteria;
- **Image**: the EXIF data and the AI description of the current photo;
- **Export**: the export queue.

### 2.4 Editor workspace

The Editor workspace has four areas. Figure 2 shows these areas.

<EditorShellMock />

**Figure 2 Editor workspace**

1. **Tool rail**: the column of buttons at the far left of the Editor workspace. The first button, **Inspect**, controls the Inspect cards independently. Below it are five buttons: **History**, **Versions**, **Nodes**, **Mask Groups** and **LUTs**. Only one of the pages of these five buttons can be open at a time. A second click on the same button closes its page. The **Tasks** button at the bottom opens the task dialog.
2. **Left panel**: from top to bottom, it shows the photo information strip (file name, camera, focal length, aperture, shutter speed, ISO, lens), a maximum of three Inspect cards, and the page that is open on the tool rail. For the Inspect cards, refer to [Inspect Cards and Color Probe](../editing/inspect-and-probe.md). The Inspect cards and the page scroll together. When both are open and the page is far down, the panel shows a round **Scroll to Page** button.
3. **Viewport**: the area that shows the photo. The **Compare** button is at the top left. The zoom level (**FIT** or a percentage) shows at the bottom right. Below the viewport are the readout row of the color sample and then the filmstrip.
4. **Adjustment stack**: the top shows the name of the current node. Below it are the page tabs **RAW Decode**, **Geometry**, **Tone**, **Look**, **LUT**, **Display Transform**, **Post Processing**, **Mask** and **Compare**. **Mask** is available only while you edit a mask. **Compare** is available only while a comparison is open. **Tone** opens by default.

## 3 Procedures

### 3.1 Change the workspace

To change between the two workspaces, use one of these methods:

- Click **Library** or **Editor** in the middle of the top toolbar;
- Double-click a photo in the Library workspace to open it in the Editor workspace.

### 3.2 Change the panel width

You can drag the inner edge of the left panel and of the adjustment stack. Table 3 gives the default widths and the ranges.

Do these steps to change the width of a panel:

1. Move the pointer to the inner edge of the panel.
2. Drag the edge.

Result: The width of the panel changes with the drag. The viewport width always stays at 360 px or more.

Do these steps to fold a panel:

1. Drag the inner edge of the panel past the minimum width.
2. Continue to drag for 64 px more.

Result: The panel folds. If you drag back in the same drag movement, the panel opens again.

To go back to the default width, double-click the inner edge of the panel.

### 3.3 Use the viewport

Table 2 gives the mouse and keyboard operations of the viewport. The maximum zoom in the viewport is 16 times.

**Table 2 Viewport operations**

| Operation | Result |
| --- | --- |
| Turn the mouse wheel | Zooms around the pointer |
| Scroll with two fingers on the trackpad | Pans the image |
| Hold `Ctrl` and scroll with two fingers on the trackpad | Zooms |
| Pinch with two fingers on the trackpad | Zooms |
| Drag with the left or the middle mouse button | Pans the image |
| Double-click | Changes between **FIT** and the last zoom level |
| `Home` | Fits the image to the window |
| `Ctrl+1` | Shows the actual pixels (100%) |

## 4 Parameters

### 4.1 Panel width

**Table 3 Panel width**

| Panel | Default value | Minimum value | Maximum value |
| --- | --- | --- | --- |
| Left panel | 320 px; 560 px when the **LUTs** page is open | 260 px | Not specified |
| Adjustment stack | 320 px | 260 px | 460 px |
| Viewport | Not applicable | 360 px | Not specified |

### 4.2 Keyboard shortcuts of the Editor workspace

Table 4 gives the default keyboard shortcuts of the Editor workspace. You can change all shortcuts in **Settings > Keyboard**.

**Table 4 Keyboard shortcuts of the Editor workspace**

| Key | Description |
| --- | --- |
| `Ctrl+Z` | Undo |
| `Ctrl+R` | Redo |
| `Ctrl+S` | Save the current photo |
| `1` to `5` | Set the star rating |
| `0` | Clear the star rating |
| `P` | Pin the color sample |
| `Shift+P` | Clear the pinned samples |
| `Alt+P` | Turn the color samples on or off |
| `W` | White balance eyedropper |
| `←` / `→` | Previous / next photo in the filmstrip |
| `Esc` | Close the comparison, or end the mask edit |

See also: [Your First Edit](./first-edit.md), [Inspect Cards and Color Probe](../editing/inspect-and-probe.md), [Terms](../glossary.md).
