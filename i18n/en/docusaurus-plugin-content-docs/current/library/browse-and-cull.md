---
sidebar_position: 2
---

import {ThumbnailMarksMock} from '@site/src/components/AppMocks';
import {LibraryInspectorDemo} from '@site/src/components/SourceMocks';

# Browse and Cull

A shoot can bring back a few hundred photos, of which only a dozen or so may be worth editing. This page covers how to view, mark and filter quickly in the library: star ratings, color labels, the Delete mark, and the filters in the inspector.

---

## Two layouts

Choose one in `Settings > Language / Theme > Photo layout`:

- **Justified rows**: every row has the same height, and the photos keep their original shape and fill the width. Hover over a photo to see the camera, ISO, aperture, date, labels and rating. Portrait and landscape photos both show in their own proportions, so they aren't cut to one shape while you judge the composition.
- **Classic grid**: every photo is a card of the same size, with its details below the photo.

Grouped views (for example, grouped by capture date) always use the classic grid.

The zoom slider at the top right of the grid has 8 steps. When you zoom, the photo you're looking at stays in place. `Ctrl` + scroll wheel zooms too: scroll forward to show fewer, larger photos.

0.3.6 was measured on a test library of 2,943 photos: one scroll step in the justified rows layout went from 72 ms to 4.6 ms, and restoring cached thumbnails after a zoom went from 263 ms to 3 ms.

---

## Marks on a photo tile

<ThumbnailMarksMock />

| Mark | Where | Meaning |
| --- | --- | --- |
| Edit mark | Top right | This photo has been edited. Hover to see when it was edited and the name of the current Version |
| Rating | In the hover details or below the tile | At 6 columns per row or fewer, click a star to rate. Click the current rating again to clear it |
| Color label dots | After the file name | Seven colors; one photo can have several |
| Marked for deletion | The whole tile is dimmed and grayed, with a trash can in the middle | Only a mark; the photo is still there |
| Source changed | Top left | A Project Maintenance scan found that the source file changed after the import |

Above 8 columns per row, the text on the tiles is hidden. At 14 columns all of the text is hidden.

---

## Ratings, color labels and Delete marks

**In the library**: select one or more photos, then use the **Rating**, **Label** and **Delete** rows at the bottom of the **Album** or **Image** page of the inspector to set them for the whole selection at once. When the values in the selection differ, the row shows "Mixed". The **Rating** submenu of the right-click menu works too.

**In the editor**: press `1` to `5` to rate and `0` to clear, or click the stars in the title bar of the filmstrip.

There are seven **color labels**: Red, Orange, Yellow, Green, Blue, Purple and Gray. You decide what they mean. Give each color a name in `Settings > Language / Theme > Library > Color Labels`, such as "Client picks", "To retouch" or "For social media". A name can be up to 40 characters long.

The **Delete mark** suits a "mark first, delete later" workflow. While you cull, you only mark. When you're done, filter the marked photos in the inspector and deal with them together. Mounted photos can't be deleted directly from the Library root, so this mark is a good way to review them.

---

## Filter, sort and group

The **Album** page of the inspector on the right has sections for capture date, import time, edit time, camera, labels, custom labels, rating and lens. The example below shows four of them, and you can click it:

<LibraryInspectorDemo />

- **Filter**: click a value in a section, such as a date, a camera or three stars. Click it again to clear it. Filters from different sections add up.
- **Sort**: the up and down arrows next to a section heading sort in ascending and descending order. Click the active arrow again to clear sorting.
- **Group**: the group icon in the heading groups the grid by that field. Grouping and sorting are independent.

The overview part can be folded. The camera, labels and lens sections have a search box, which helps when you have many cameras.

When the filter or search changes, photos that become hidden leave the selection. So deleting, rating, labeling and pasting adjustments act only on the photos in the list in front of you.

---

## Selection

| Action | Result |
| --- | --- |
| Click | Selects one photo |
| `Shift` + click | Selects a range |
| `Ctrl` + click | Adds to or removes from the selection |
| `Ctrl+A` | Selects all photos in the current view, even more than 1,000 |

The right-click menu of the filmstrip acts on all selected photos. If you right-click a photo that isn't selected, it acts on that photo only.

---

## Search

**Search** in the sidebar opens the search panel. You can search by camera, lens, ISO, aperture and date. After you download the CLIP model, you can also search with a sentence, such as "a wooden cabin in the snow". Press Enter to apply the results to the library. See [Search](../ai/search.md).
