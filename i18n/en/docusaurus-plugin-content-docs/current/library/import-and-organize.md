---
sidebar_position: 1
---

import {ImportFolderMock, LibrarySidebarMock, ProjectMaintenanceMock} from '@site/src/components/AppMocks';

# Import, Mount and Organize

There are two ways to bring a folder into a project: **import** and **mount**. In both cases the photos stay where they are. The difference is who decides the structure. After an import, you organize the collections. After a mount, the collections follow the folders on disk.

If your photos are already sorted on disk by year or event, and you'll keep sorting them in File Explorer or Finder, mount. If you like to bring photos in first and then group and cull them in the app, import.

---

## Import or mount

Click **Import > Import Folder...** at the bottom of the sidebar. After you choose a folder, this dialog opens:

<ImportFolderMock />

| | Import into Collection | Mount Folder |
| --- | --- | --- |
| Where the photos go | The collection you pick in the tree | The **Disk** section, grouped by disk |
| Arrange freely | Yes: move and group them as you like later | No: the collections are the folders on disk |
| Sync folder structure | Read once, at the time of import | Always follows the disk: new files, renames, moves and deletions sync |
| File types | You can pick by type tags such as RAW / JPEG / TIFF | Every supported image in the mounted folder |

If you check **Remember my choice**, the next **Import Folder...** skips this dialog and does what you chose last time. To get the dialog back, go to `Settings > Default Behavior > Import` and check **Ask every time**.

Other ways in:

- **Import Images...** imports the single files you select into the collection that is selected now.
- Dragging files or folders from File Explorer or Finder onto the grid or onto a collection also imports them. Dragging a folder always opens the dialog above.
- The **+** next to the **Disk** heading always mounts.
- When you insert a memory card or an external drive, a card appears at the top of the **Disk** section. It shows the disk name, the drive letter and whether there is a `DCIM` folder. Click **Import...** or **Mount...** to start from there.

### Duplicate files

An import skips files that are already in the collection. The summary at the end of the import gives the count, for example "120 imported, 8 duplicates skipped". If you really want to import the same file twice, turn off **Skip duplicate imports** in `Settings > Default Behavior > Import`.

If a file you import is already inside a mounted folder, it isn't imported a second time. That mount manages it, and a message tells you how many such files there are.

---

## Sidebar

<LibrarySidebarMock />

In the **Collections** section, **Library** is the root of the project, with your collections under it. Collections can be nested, dragged, and created and renamed in place. Each row shows how many photos it holds. Deleting a collection deletes only that group; the photos stay in the project.

In the **Disk** section, each disk has a row, the mounted folders sit under it, and subfolders expand under the mount root. When you open a folder in the library, its subfolders show as cards above the photos. Click a card to go in.

Right-click a mount root to get this menu:

| Menu item | What it does |
| --- | --- |
| Synchronize | Scans this folder now |
| Locate Folder... | Tells Alcedo Studio the new location of a folder that moved. Available only while the mount is offline |
| Show in File Manager | Opens this folder |
| Remove Missing Photos | Removes the photos that are no longer on disk from the project, together with their edits. It asks you to confirm the count first |
| Unmount | The photos become normal imported photos. Edits, ratings and labels stay |

### How a mounted folder follows the disk

Alcedo Studio scans mounted folders when you open the project, when the window comes back to the front, after files in the folder change, and when you click Synchronize.

| What happens on disk | Result in the project |
| --- | --- |
| New file | New photo |
| Renamed or moved inside the mounted folder | Still the same photo, with all its edits |
| Folder renamed | The collection is renamed with it; the photos keep their edits |
| Copied inside the mounted folder | One more photo |
| File rewritten in place | Same photo, with a new thumbnail |
| File deleted | The photo is marked missing; edits stay |
| File comes back | The photo is back to normal |

A missing photo shows in the grid as a crossed-out photo icon. You can still change its rating, labels and Delete mark. Right-click it and choose **Locate Photo...** to point it to a new file.

When you unplug an external drive, that disk and its mounts are dimmed and show "Offline". The photos are all still there. Plug it back in, even under a different drive letter, and Alcedo Studio finds it again by the identity of the disk.

Mounted collections follow a few rules. You can't create, rename, delete or drag them; they follow the folders. You can't drag files into them; copy the files into that folder instead. You can use **Add to** to link mounted photos into normal collections as well.

---

## Project maintenance

A project used for a long time collects duplicate entries, photos whose source files are gone, and files that another program changed after the import. **Project Maintenance** at the top of the sidebar finds them. You decide which to remove.

<ProjectMaintenanceMock />

1. Click **Scan project**.
2. Use **Finding filter** to see one kind only: duplicates, missing sources, source problems, project problems, changed sources, unverified source history.
3. Check the entries to remove, or click **Select removable duplicates** / **Select removable missing entries**.
4. Choose a backup folder (by default the folder of the project), click **Remove selected**, then **Confirm removal**.

A few rules protect you:

- Rated or edited entries are protected and are never selected for you.
- A project backup must be created and verified before removal.
- It removes entries from the project only. It never touches a photo file on disk.

"Save source-change icons on Library thumbnails" is on by default. After a scan, source files that changed after the import carry a mark at the top left of the thumbnail.

Project maintenance and duplicate import detection were contributed by ClearSights ([#1236](https://github.com/zidage/AlcedoStudio/pull/1236), [#798](https://github.com/zidage/AlcedoStudio/pull/798)).

---

To learn how to cull and mark photos once they're in, see [Browse and Cull](./browse-and-cull.md).
