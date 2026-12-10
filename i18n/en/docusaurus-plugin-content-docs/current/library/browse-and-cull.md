---
sidebar_position: 2
---

import {ThumbnailMarksMock} from '@site/src/components/AppMocks';
import {LibraryInspectorDemo} from '@site/src/components/SourceMocks';

# Browse and Cull

## 1 Scope

This page gives the procedures to browse, mark, select, filter and search photos in the Library workspace. It includes star ratings, color labels, the Delete mark and the filters in the inspector. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Photo layouts

The Library workspace has two photo layouts:

- **Justified rows**: All rows have the same height. The photos keep their original aspect ratio and fill the width. When the pointer is on a photo, the camera, ISO, aperture, date, labels and rating show. Portrait and landscape photos show in their original aspect ratio. Thus, the photos are not cropped to one shape when you examine the composition.
- **Classic grid**: Each photo is a card of the same size. The information is below the photo.

Grouped views (for example, groups by capture date) always use the classic grid.

The zoom slider at the top right of the grid has 8 steps. When you zoom, the photo that you look at stays at its position.

### 2.2 Marks on a photo tile

Figure 1 and Table 1 give the marks on a photo tile.

<ThumbnailMarksMock />

**Figure 1 Marks on a photo tile**

**Table 1 Marks on a photo tile**

| Mark | Position | Description |
| --- | --- | --- |
| Edit mark | Top right | The photo has edits. When the pointer is on the mark, the edit time and the name of the current version show |
| Rating | In the hover information or below the tile | At 6 columns or fewer in each row, click a star to set the rating. Click the current rating to clear it |
| Color label dots | After the file name | Seven colors. One photo can have more than one |
| Marked for deletion | The full tile becomes dim and grey, with a trash can in the center | A mark only. The photo stays in the project |
| Source changed | Top left | A Project Maintenance scan found that the source file changed after the import |

At more than 8 columns in each row, the text on the tiles is hidden. At 14 columns in each row, all text is hidden.

### 2.3 Ratings, color labels and the Delete mark

There are seven color labels: Red, Orange, Yellow, Green, Blue, Purple and Gray. You give each color a name for its purpose.

EXAMPLE: Client picks, To retouch, For social media.

The Delete mark is for a "mark first, delete later" workflow. During the cull, you mark the photos. After the cull, you filter the marked photos in the inspector and process them together. You cannot delete mounted photos from the Library root. Use the Delete mark to examine them again.

### 2.4 Filter, sort and group

The **Album** page of the [inspector](../glossary.md) has sections for capture date, import time, edit time, camera, labels, custom labels, rating and lens. Figure 2 shows four of these sections. You can click the controls in it.

<LibraryInspectorDemo />

**Figure 2 Album page of the inspector**

- **Filter**: Click a value in a section, for example a date, a camera or three stars. Filters from different sections combine.
- **Sort**: The up arrow next to a section heading sorts in ascending order. The down arrow sorts in descending order.
- **Group**: The group icon on the heading bar groups the grid by that field. Groups and sort order are independent.

You can collapse the overview part. The camera, labels and lens sections have a search box.

When the filter or the search changes, the hidden photos are removed from the selection automatically. Thus, deletion, ratings, labels and **Paste Adjustments** apply only to the photos that show in the list.

### 2.5 Search

**Search** in the Collections sidebar opens the search panel. In the search panel, you can search by camera, lens, ISO, aperture and date. After you download the CLIP model, you can also search with a sentence.

EXAMPLE: A wooden cabin in the snow.

## 3 Procedures

### 3.1 Change the photo layout

To change the photo layout, do these steps:

1. Open **Settings > Language / Theme > Photo layout**.
2. Select **Justified rows** or **Classic grid**.

### 3.2 Zoom the grid

To change the size of the photos in the grid, do one of these steps:

- Drag the zoom slider at the top right of the grid.
- Hold `Ctrl` and turn the mouse wheel. Turn the wheel forward to show fewer and larger photos.

### 3.3 Set ratings, color labels and the Delete mark in the Library workspace

To set the rating, color labels or Delete mark of one or more photos at the same time, do these steps:

1. Select one or more photos.
2. In the inspector, open the **Album** page or the **Image** page.
3. At the bottom of the page, set the value in the **Rating**, **Label** or **Delete** row.

The value applies to the full selection. If the values in the selection are different, the row shows **Mixed**.

NOTE: The **Rating** submenu of the right-click menu also sets the rating.

### 3.4 Set the rating in the Editor workspace

To set the rating in the Editor workspace, do one of these steps:

- Press `1` to `5` to set the rating. Press `0` to clear it.
- Click the stars on the title bar of the filmstrip.

### 3.5 Name the color labels

To give names to the color labels, do these steps:

1. Open **Settings > Language / Theme > Library > Color Labels**.
2. Type a name for each color. A name has a maximum of 40 characters.

### 3.6 Filter, sort and group

To filter, sort or group the photos in the grid, do these steps:

1. In the inspector, open the **Album** page.
2. Do the necessary actions:
   - To filter by a value, click the value in a section. To cancel the filter, click the value again.
   - To sort, click the up arrow or the down arrow next to a section heading. To cancel the sort order, click the current arrow again.
   - To group by a field, click the group icon on the heading bar.

### 3.7 Select photos

To select photos, use the actions in Table 2.

**Table 2 Select photos**

| Action | Result |
| --- | --- |
| Click | Selects one photo |
| `Shift` + click | Selects a continuous range |
| `Ctrl` + click | Adds a photo to the selection or removes it |
| `Ctrl+A` | Selects all photos in the current view. This also applies to more than 1,000 photos |

The right-click menu of the filmstrip applies to all selected photos. When you right-click a photo that is not selected, the menu applies only to that photo.

### 3.8 Search photos

To search photos, do these steps:

Prerequisites: To search with a sentence, download the CLIP model first.

1. Click **Search** in the Collections sidebar.
2. Type the search conditions.
3. Press `Enter`.

The search results apply to the Library workspace.

See also: [Import, Mount and Organize](./import-and-organize.md), [Search](../ai/search.md), [Terms](../glossary.md).
