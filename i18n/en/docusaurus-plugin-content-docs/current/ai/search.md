---
sidebar_position: 5
---

import InterfaceMock from '@site/src/components/InterfaceMock';

# Search

The search panel puts recent searches, commands, filters and photo previews in one window. You can search by shooting data such as camera, lens, ISO, aperture and date. You can also describe the picture in a sentence, such as "a small red cabin at the foot of a snowy mountain", and let the local CLIP model find photos by their content.

---

## Open search

Click **Search** at the top of the Collections sidebar, or the search icon in the icon column when the sidebar is folded. The input field shows the hint "Search photos, cameras, lenses, dates".

<InterfaceMock kind="search-results" />

The groups in the panel:

- **Recent searches**: shown while the input field is empty. Click one to search again.
- **Commands**: actions that match what you typed.
- **Filters**: camera, lens, date and other conditions you can apply directly.
- **Photos**: matching photos with previews. **View all** lists all results.

Press `Enter` to apply the search to the library grid. The search stays in the library as a filter; clear it in the inspector to go back to all photos.

---

## Search by shooting data

| Input | Finds |
| --- | --- |
| `2026-06-07` or `June 7` | Photos taken on that day |
| `raw`, `dng`, `jpg` | Photos by file format |
| `iso800` | A given ISO |
| `f/2.8` | A given aperture |
| `35mm` | A given focal length |
| `iso800 f/2.8 35mm` | Photos that meet all three conditions |

Words such as "Nikon" or "Iceland" are fuzzy-matched in the fields you turned on.

---

## Natural language search

<InterfaceMock kind="search-conditions" />

1. Download a CLIP model in `Settings > AI Models > Content Recognition (CLIP)` and activate it for the current project.
2. Turn on **Natural language search** in **Search settings** in the search panel.
3. Type a description and press `Enter`.

Natural language search runs only after you press `Enter`: the results that appear while you type match only file names and shooting data. The results are sorted by relevance within the current folder. When nothing in the current folder matches, the panel shows "No matching photos in this folder".

The other switches in **Search settings** decide which fields a normal search matches: File name, EXIF info, AI description, AI tags.

The CLIP model runs on your computer, and neither your photos nor your queries leave it. Downloading a model needs an internet connection.

---

To search from a script, see `search.query` in [alcedo-cli](../automation/cli.md).
