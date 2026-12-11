---
sidebar_position: 2
---

# Terms

## 1 Scope

This page gives the terms for the interface and the functions that the Alcedo Studio user documentation uses, with their definitions. It applies to Alcedo Studio 0.3.8.

## 2 Terms and definitions

### 2.1 Project

The `.alcd` file that keeps the paths, EXIF data, ratings, labels, edit history and versions of the photos.

NOTE 1: The `.alcd` file contains a DuckDB database.

NOTE 2: The project does not contain copies of the source photos and does not change them.

### 2.2 Photo

One image item in a project.

NOTE: In the label **All Photos**, the word "Photos" refers to this term.

### 2.3 Library workspace

The workspace in which photos are examined and organized. It contains the Collections sidebar, the photo grid and the inspector.

NOTE: The label of the switch button is **Library**.

### 2.4 Editor workspace

The workspace in which photos are edited. It contains the tool rail, the left panel, the viewport and the adjustment stack.

NOTE: The label of the switch button is **Editor**. A double-click on a photo in the Library workspace opens the Editor workspace.

### 2.5 Collections sidebar

The sidebar on the left side of the Library workspace. It shows **All Photos**, the collections, the mounted folders and the **Import** button.

### 2.6 Tool rail

The column of buttons at the far left of the Editor workspace. It contains the buttons **Inspect**, **History**, **Versions**, **Nodes**, **Mask Groups**, **LUTs** and **Tasks**.

### 2.7 Left panel

The panel to the right of the tool rail. It contains the photo information strip, the Inspect cards and the page that is open on the tool rail.

### 2.8 Viewport

The area of the Editor workspace that shows the photo.

### 2.9 Adjustment stack

The panel on the right side of the Editor workspace. It contains pages such as **RAW Decode**, **Geometry**, **Tone**, **Look**, **LUT**, **Display Transform**, **Post Processing**, **Mask** and **Compare**.

NOTE: The top of the adjustment stack shows the name of the current node.

### 2.10 Filmstrip

The strip of photos below the viewport in the Editor workspace.

### 2.11 Inspector

The panel on the right side of the Library workspace. It has three pages: **Album**, **Image** and **Export**.

### 2.12 Import

The method that records photos in a project by their absolute paths. After the import, you can organize the photos freely in collections.

NOTE: If a source file moves to a different location, the project shows the photo as missing.

### 2.13 Mount

The method that adds a folder on a disk to a project. The collection structure then follows that folder.

NOTE: New files, new names, moves and deletions in a mounted folder are synchronized to the project. When a photo in a mounted folder gets a new name or moves, its edit records stay.

### 2.14 Node

The general term for the three types of process unit: Develop, Color Grade and Display Transform.

NOTE: The edit of each photo is a chain of nodes. Develop changes the RAW data into a scene image. One or more Color Grade nodes can follow. At the end, Display Transform makes the image that the display shows.

### 2.15 Grading node

A Color Grade node with its own Tone, Look, LUT and Mask settings.

NOTE: A photo can have more than one grading node.

### 2.16 Layer

A grading node as the **Mask Groups** page of the tool rail shows it. The masks of that node are listed below it.

### 2.17 Mask

An area that limits where the adjustments of a grading node apply.

NOTE 1: There are three types of mask: gradient, radial and AI. When a grading node has no mask, its adjustments apply to the full image.

NOTE 2: The term "selection" refers only to the current result in the AI mask tool.

### 2.18 Display transform

The process at the end of the process sequence that compresses the graded image into the range that the display can show.

NOTE: The options are ALDRT, ACES 2.0 and Film Print.

### 2.19 Version

A set of edit results that belongs to one photo. It has no effect on the other versions of that photo.

NOTE: A version can start from the current history entry or from the state at import.

### 2.20 Preset

A version file that you can apply to other photos. Its file extension is `.alcpreset`.

NOTE: When a preset is applied, the target photo gets a new version.

### 2.21 History entry

One edit state that is saved in the project file when an adjustment is complete.

NOTE: When you drag a slider, the history entry is recorded when you release the mouse button or complete the input.

### 2.22 Color sample

The position on the photo below the pointer. The row above the filmstrip shows the RGB values of that position.

### 2.23 Pinned sample

A color sample that is fixed with the `P` key.

NOTE: The values of a pinned sample update after each adjustment. `Shift+P` clears the pinned samples.

### 2.24 ACEScc

The working color space with AP1 primaries and logarithmic encoding. All grading modules calculate in this color space.

NOTE: In ACEScc, an exposure increase of 1 EV adds a fixed value to the code values.

See also: [Interface Overview](./getting-started/interface-overview.md), [History, Versions and Presets](./getting-started/edit-history-and-versions.md), [Import, Mount and Organize](./library/import-and-organize.md), [Nodes, Masks and AI Masks](./editing/nodes-and-masks.md).
