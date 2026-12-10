---
sidebar_position: 5
---

import InterfaceMock from '@site/src/components/InterfaceMock';

# Search

## 1 Scope

This page gives the procedures to find photos with the search panel, by capture data and by image content. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

The search panel shows recent searches, commands, filters and photo previews in one window. There are two search methods:

- Search by capture data, for example the camera, lens, ISO, aperture and date.
- Search with a sentence that describes the image, for example "a small red cabin at the foot of a snowy mountain". The CLIP model on the local computer finds the photos by image content. This method is natural language search.

You open the search panel with **Search** at the top of the Collections sidebar. The hint text in the input field is "Search photos, cameras, lenses, dates".

The search panel has these groups:

- **Recent searches**: shows when the input field is empty. When you click an item, the same search starts again.
- **Commands**: operations that agree with the input.
- **Filters**: conditions that you can apply, for example the camera, lens and date.
- **Photos**: the photos that match, with previews. **View all** lists all results.

## 3 Prerequisites

Before you use natural language search, complete these tasks:

- Download a CLIP model in **Settings > AI Models > Content Recognition (CLIP)**. Activate the model for the current project. Refer to [AI Models](./model-management.md).
- In **Search settings** of the search panel, turn on **Natural language search**.

## 4 Procedures

### 4.1 Open the search panel

To open the search panel, do this step:

1. Click **Search** at the top of the Collections sidebar. If the Collections sidebar is collapsed, click the search icon in the icon column.

The search panel opens.

### 4.2 Search by capture data

To find photos by date, file format, ISO, aperture or focal length, do these steps:

1. Open the search panel.
2. Type the search conditions. Table 1 gives the syntax.

While you type, the panel shows the results that match the file names and the capture data.

EXAMPLE: Type `iso800 f/2.8 35mm` to find the photos that meet all three conditions. Refer to Figure 1.

<InterfaceMock kind="search-results" />

**Figure 1 Search results**

If you type words such as "Nikon" or "Iceland", the search does a fuzzy match in the fields that are turned on in **Search settings**.

### 4.3 Search by image content

To find photos with a sentence that describes the image, do these steps:

Prerequisite: The tasks in Section 3 are complete.

1. Open the search panel.
2. Type a sentence that describes the image.
3. Press `Enter`.

The panel shows the photos in the current folder that match. The photos are in sequence of relevance.

NOTE: Natural language search runs only after you press `Enter`. While you type, the results come only from the file names and the capture data.

The CLIP model runs on the local computer. The photos and the queries stay on the local computer. An internet connection is necessary to download the model.

Figure 2 shows the switches in **Search settings**.

<InterfaceMock kind="search-conditions" />

**Figure 2 Search settings**

### 4.4 Apply a search to the Library grid

To show only the search results in the Library grid, do these steps:

1. In the search panel, type the search text.
2. Press `Enter`.

The search stays in the Library as a filter condition. When you clear this condition in the inspector, the Library shows all photos again.

## 5 Parameters

**Table 1 Syntax of a search by capture data**

| Input | Photos found |
| --- | --- |
| `2026-06-07` or `June 7` | Photos taken on that day |
| `raw`, `dng`, `jpg` | Photos of the specified file format |
| `iso800` | Photos with the specified ISO |
| `f/2.8` | Photos with the specified aperture |
| `35mm` | Photos with the specified focal length |
| `iso800 f/2.8 35mm` | Photos that meet all three conditions |

Table 2 gives the switches in **Search settings** (refer also to Figure 2).

**Table 2 Search settings**

| Switch | Description |
| --- | --- |
| **Natural language search** | When this switch is on, `Enter` starts a search by image content with the CLIP model |
| **File name** | A normal search compares the input with the file names |
| **EXIF info** | A normal search compares the input with the EXIF information |
| **AI description** | A normal search compares the input with the AI description text |
| **AI tags** | A normal search compares the input with the AI labels |

## 6 Troubleshooting

If no photo in the current folder matches the description, the panel shows "No matching photos in this folder". Change the description, or change to a different folder and search again.

See also: [AI Models](./model-management.md), [AI Labels](./label-generation.md), [alcedo-cli](../automation/cli.md) (a search from a script uses the `search.query` command).
