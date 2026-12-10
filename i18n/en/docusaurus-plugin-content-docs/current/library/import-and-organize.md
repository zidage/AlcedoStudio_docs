---
sidebar_position: 1
---

import {ImportFolderMock, LibrarySidebarMock, ProjectMaintenanceMock} from '@site/src/components/AppMocks';

# Import, Mount and Organize

## 1 Scope

This page gives the two ways to put a folder into a project (import and mount). It also describes the Collections sidebar, the sync rules between mounted folders and the disk, and project maintenance. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Import and mount

[Import and mount](../glossary.md) are the two ways to put a folder into a project. The two ways do not move the photo files. The photos stay at their location. The two ways differ in the source of the collection structure:

- After an import, you organize the collection structure in the application.
- After a mount, the collection structure is the same as the folders on the disk.

Use a mount if the photos on the disk are in "Year/Event" folders and you will continue to organize them in File Explorer or Finder. Use an import if you first put the photos into the project and then group and cull them in the application. Table 1 gives the differences between the two ways.

**Table 1 Differences between import and mount**

| Item | Import into Collection | Mount Folder |
| --- | --- | --- |
| Location of the photos | The collection that you select in the tree | The **Disk** section, in groups by disk |
| Arrange freely | Yes. You can move and group the photos later | No. The collections are the folders on the disk |
| Sync folder structure | Read one time, at the import | Continuous sync with the disk: new files, name changes, moves and deletions are synchronized |
| File types | Selection with type tags, for example RAW, JPEG and TIFF | All supported images in the mounted folder |

### 2.2 Collections sidebar

The [Collections sidebar](../glossary.md) is on the left side of the Library workspace. It has a **Collections** section and a **Disk** section (Figure 1).

<LibrarySidebarMock />

**Figure 1 Collections sidebar**

In the **Collections** section, **Library** is the root of the project. The collections that you make are below it. You can nest and drag collections, and you can create and rename them in place. Each row shows the number of photos in the collection. A deletion of a collection removes only that group. The photos stay in the project.

In the **Disk** section, each disk has one row. The mounted folders are below the disk, and the subfolders expand below the mount root. When you open a folder in the Library workspace, its subfolders show as cards above the photos.

### 2.3 Sync of mounted folders

Alcedo Studio scans the mounted folders at these times:

- When you open the project.
- When the window comes to the front again.
- After a file in the folder changes.
- When you click **Synchronize**.

Table 2 gives the changes on the disk and the results in the project.

**Table 2 Changes on the disk and results in the project**

| Change on the disk | Result in the project |
| --- | --- |
| New file | New photo |
| Name change or move in the mounted folder | The same photo. The edits stay |
| Name change of a folder | The name of the collection changes with it. The edits of the photos stay |
| Copy in the mounted folder | One more photo |
| File written again at the same location | The same photo. A new thumbnail is made |
| File deleted | The photo is marked as missing. The edits stay |
| File restored | The photo is normal again |

A missing photo shows in the grid as a crossed-out photo icon. You can still change the rating, the labels and the Delete mark of a missing photo.

When you disconnect an external drive, the disk and its mounts become dim and show **Offline**. The photos stay in the project. When you connect the drive again, Alcedo Studio finds the disk by its identity. This is also true when the drive letter changes.

Mounted collections have these limits:

- You cannot create, rename, delete or drag mounted collections. They are the same as the folders.
- You cannot drag files into a mounted collection. Copy the files into the related folder.
- You can use **Add to** to link mounted photos to normal collections also.

### 2.4 Duplicate files

An import skips files that are already in the collection. The summary at the end of the import gives the number of skipped files.

EXAMPLE: 120 imported, 8 duplicates skipped.

If a file for import is already in a mounted folder, Alcedo Studio does not import it. That mount manages the file. A message gives the number of these files.

### 2.5 Project maintenance

After long use, a project can contain duplicate entries, photos without a source file, and files that other software changed after the import. **Project Maintenance** at the top of the Collections sidebar finds these entries. Then you decide which entries to remove.

Project maintenance has these protection rules:

- Entries with a rating or with edits are protected. Project maintenance does not select them automatically.
- You must create and verify a backup of the project before a removal.
- Project maintenance removes entries from the project only. It does not change the photo files on the disk.

## 3 Procedures

### 3.1 Import or mount a folder

To put a folder into a project, do these steps:

1. Click **Import** at the bottom of the Collections sidebar.
2. Select **Import Folder...**.
3. Select the folder.
   The import dialog opens (Figure 2).
4. Select **Import into Collection** or **Mount Folder**.
5. If you select **Import into Collection**, select the target collection in **Import to**. You can also select the file types with the type tags, for example RAW, JPEG and TIFF.
6. To skip this dialog in the future, select **Remember my choice**.
7. Click **Import N photos** or **Mount N photos** (N is the number of photos).

<ImportFolderMock />

**Figure 2 Import Folder dialog**

When **Remember my choice** is selected, the next **Import Folder...** does not show the dialog. It uses your last selection.

### 3.2 Show the import dialog again

To select import or mount again at each folder import, do these steps:

1. Open **Settings > Default Behavior > Import**.
2. Select **Ask every time**.

### 3.3 Import single files

To import single files that you select, do these steps:

1. In the Collections sidebar, select the target collection.
2. Click **Import**.
3. Select **Import Images...**.
4. Select the files.

The selected files go into the selected collection.

### 3.4 Import with drag and drop

To import from File Explorer or Finder, do these steps:

1. In File Explorer or Finder, select the files or folders.
2. Drag the selected items onto the grid or onto a collection.

The files go into the project. When you drag a folder, the import dialog always opens (Figure 2).

### 3.5 Mount from the Disk section

To mount a folder from the **Disk** section, do these steps:

1. In the Collections sidebar, click **+** next to the **Disk** heading.
2. Select the folder.

Alcedo Studio mounts the folder. The **+** button always does a mount.

### 3.6 Import a duplicate file

To import the same file two times, do these steps:

1. Open **Settings > Default Behavior > Import**.
2. Turn off **Skip duplicate imports**.
3. Import the file again.

### 3.7 Manage a mount root

To synchronize, locate, show, clean or unmount a mounted folder, do these steps:

1. In the **Disk** section of the Collections sidebar, right-click the mount root.
2. Select the necessary menu item. Table 3 gives the menu items.

### 3.8 Locate a missing photo

To assign a new file to a missing photo, do these steps:

1. In the grid, right-click the missing photo.
2. Select **Locate Photo...**.
3. Select the new file.

### 3.9 Add mounted photos to a normal collection

To show mounted photos in a normal collection also, do these steps:

1. Select the mounted photos.
2. Use **Add to** to select the target collection.

The photos are linked to that normal collection also. The photos stay in the mount.

### 3.10 Clean the project

To remove duplicate entries or entries without a source file, do these steps:

1. Click **Project Maintenance** at the top of the Collections sidebar.
   The Project Maintenance dialog opens (Figure 3).
2. Click **Scan project**.
3. In **Finding filter**, select one type of result: **Duplicates**, **Missing sources**, **Source problems**, **Project problems**, **Changed sources** or **Unverified source history**.
4. Select the entries to remove, or click **Select removable duplicates** or **Select removable missing entries**.
5. Select a backup folder. The default backup folder is the folder of the project.
6. Click **Remove selected**.
7. Click **Confirm removal**.

<ProjectMaintenanceMock />

**Figure 3 Project Maintenance**

Alcedo Studio removes the selected entries from the project. The photo files on the disk do not change.

## 4 Parameters

Table 3 gives the right-click menu of a mount root.

**Table 3 Right-click menu of a mount root**

| Menu item | Description |
| --- | --- |
| **Synchronize** | Scans the folder one time immediately |
| **Locate Folder...** | Sets the new location when the folder moves. Available only when the mount is offline |
| **Show in File Manager** | Opens the folder |
| **Remove Missing Photos** | Removes the photos that are not on the disk from the project, together with their edit records. Before the removal, you must confirm the number of photos |
| **Unmount** | The photos become normal imported photos. The edits, ratings and labels stay |

Table 4 gives the options for import and project maintenance.

**Table 4 Options for import and project maintenance**

| Option | Location | Default | Description |
| --- | --- | --- | --- |
| **Remember my choice** | Import dialog | Cleared | When selected, **Import Folder...** uses the last selection and does not show the dialog |
| **Ask every time** | **Settings > Default Behavior > Import** | Selected | Shows the import dialog at each folder import |
| **Skip duplicate imports** | **Settings > Default Behavior > Import** | On | An import skips files that are already in the collection |
| **Save source-change icons on Library thumbnails** | **Project Maintenance** | On | After a scan, a source file that changed after the import shows a mark at the top left of its thumbnail |

See also: [Browse and Cull](./browse-and-cull.md), [Terms](../glossary.md).
