---
sidebar_position: 3
---

# Edit History & Version Storage Architecture

## 1 Scope

This page gives the data structures of the edit history, the save checkpoints and the implementation of the selective parameter transfer. This page applies to Alcedo Studio 0.3.8. It is for developers.

## 2 Overview

### 2.1 Storage model

The edit history of Alcedo Studio uses a **directed acyclic graph (DAG) commit and branch storage model**. The internal implementation is a Mini-Git structure. This model supports non-linear branches and non-destructive version management. For the history, the versions and the presets in the user interface, refer to [History, Versions and Presets](../getting-started/edit-history-and-versions.md).

### 2.2 Core data structures

In the low-level C++ services, these objects make the edit context of each photo. Refer to Figure 1.

1. **Root (import base)**: The immutable root node that Alcedo Studio makes when it imports a photo. The root records the physical path of the source file, the original sensor color matrix and the default metadata.
2. **Commit (commit node)**: An immutable adjustment transaction. A commit records the exact parameter difference of one change: a slider change, a tone curve change, the addition or removal of a node, or a change of mask geometry. Each commit has a hash pointer to its parent commit.
3. **Version (version branch pointer)**: A light named reference to one commit node in the DAG. It is similar to a branch name `refs/heads/*` in Git. The active version sets which grading state the viewport loads.

```text
       [ Root: import base ] (immutable base)
              │
       [ Commit 1: base exposure ]
              │
       [ Commit 2: lens correction and framing ]
             / \
            /   \
           ▼     ▼
  [ Commit 3A ]  [ Commit 3B ]
  (warm film)    (high-contrast B&W)
       ▲               ▲
       │               │
  Version: "Warm"  Version: "B&W" (active branch pointer)
```

**Figure 1 Structure of commits and versions**

### 2.3 Dual write and save checkpoints

The system uses a layered transaction pipeline. This pipeline keeps the latency of slider interaction low. It also keeps the data after an unexpected exit. Refer to Figure 2.

```text
[ Slider release by the user / confirmed input ]
            │
            ▼
[ 1. Append to the recovery log (Journal Recovery Log) ] ──▶ Appends a record to the local in-memory transaction log, moves the Head pointer
            │
            ▼ (change of photo / change of version / project save / normal exit)
[ 2. Checkpoint materializer (Save Checkpoint) ]          ──▶ Writes the pending records into DuckDB tables, updates the Version index
            │
            ▼
[ 3. Log rotation and cleanup ]                           ──▶ Removes the staged log entries that are in the database
```

**Figure 2 Save checkpoint pipeline**

The pipeline has three stages:

1. Append to the recovery log: a slider operation first goes into the light recovery log (Journal Log). The in-memory state is updated.
2. Materialize at a checkpoint: the materializer (`editor_mini_git_materializer`) writes the pending commits into DuckDB in a batch. This occurs at a workspace change, a branch checkout or a save.
3. Clean the log: the staged log entries that are in the database are removed.

After an abnormal exit, the recovery engine replays the log entries that are not materialized at the next start. It restores the edit commits that were not written to disk.

NOTE: A user can adjust a slider quickly and continuously. If each operation starts a synchronous DuckDB transaction that writes to disk, the disk I/O load increases. The interaction then becomes less smooth. The recovery log prevents this problem.

### 2.4 Selective parameter transfer

`adjustment_transfer_service` reuses adjustments between photos in three steps:

1. Parameter extraction: the service extracts the serialized parameter tree from the specified Version node of the source photo. It filters the tree by module (Tone, Look, LUT, Geometry and others).
2. Branch injection: for each target photo, the service uses the current active commit as the base. It creates a **new branch commit and a dedicated version**, and merges the selected parameters into them. Parameters of the target photo that are not selected (for example, its lens correction or crop) do not change.
3. Background concurrency: large transfers run through the background task queue. They do not occupy the UI thread.

## 3 Parameters

The related implementation is in the `alcedo_studio/src/` source tree. Refer to Table 1.

**Table 1 Core source files**

| File | Contents |
| --- | --- |
| `include/app/editor_working_document.hpp` | Abstraction of the active working document of the edit |
| `include/app/editor_mini_git_commit_writer.hpp` | Generator of DAG commits |
| `include/app/editor_mini_git_journal_recovery.hpp` | Management of the crash recovery log |
| `include/app/editor_mini_git_materializer.hpp` | Service that materializes the data into the DuckDB database |
| `include/app/adjustment_transfer_service.hpp` | Selective copy of parameters and batch injection |

See also: [Architecture Overview & Core Design](./architecture-overview.md), [History, Versions and Presets](../getting-started/edit-history-and-versions.md), [Terms](../glossary.md).
