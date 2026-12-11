---
sidebar_position: 1
---

# Architecture Overview & Core Design

## 1 Scope

This page gives the layered architecture of Alcedo Studio and the responsibilities of the core subsystems. This page applies to Alcedo Studio 0.3.8. It is for developers who build and change Alcedo Studio from the source code.

## 2 Overview

### 2.1 Technical base

Alcedo Studio is a digital darkroom application for non-destructive RAW development and asset management. The application uses **C++20** and **Qt 6 QML / Qt Quick**.

### 2.2 Layered architecture

The application has four layers. Refer to Figure 1.

```text
┌────────────────────────────────────────────────────────────────────────┐
│                Qt 6 QML / Qt Quick presentation layer                  │
│   (TopToolbar, WorkspaceHost, LibraryWorkspace, EditorWorkspace, RHI)  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Q_PROPERTY / signal and slot bindings
┌───────────────────────────────────▼────────────────────────────────────┐
│               C++ core services and owner layer (Services)             │
│  ├─ AlbumService: Sleeve metadata and asset queries on DuckDB          │
│  ├─ EditorSessionService: working document, DAG commit tree view,      │
│  │                        recovery log                                 │
│  ├─ ExportService: schedule of the async batch render pipeline         │
│  └─ AutomationServer: local RPC service for alcedo-cli                 │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ native compute and shader calls
┌───────────────────────────────────▼────────────────────────────────────┐
│               GPU pipeline (Vulkan 1.3, Slang compute shaders)         │
│  ├─ Windows / Linux: Vulkan driver of the system                       │
│  └─ macOS: MoltenVK in the app bundle, Vulkan runs on Metal            │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ low-level libraries and infrastructure
┌───────────────────────────────────▼────────────────────────────────────┐
│            Third-party engines and infrastructure (Engines)            │
│  ├─ LibRaw (RAW sensor decode; the demosaic runs on the GPU)           │
│  ├─ DuckDB (embedded non-destructive relational metadata store)        │
│  ├─ Lensfun (distortion calibration data of lenses and camera bodies)  │
│  └─ ONNX Runtime / DirectML / Core ML (AI Mask, AI Denoise, CLIP)      │
└────────────────────────────────────────────────────────────────────────┘
```

**Figure 1 Layered architecture of the system**

### 2.3 Window and workspace routes

- `main.cpp` runs the Vulkan start check before it opens the window. After the check, `main.cpp` mounts the DuckDB storage and registers the QML singletons and types. Then it loads the main window with `engine.loadFromModule("Alcedo.Main", "Main")`.
- `WorkspaceHost` is the workspace router. It changes the view between the Library workspace (`LibraryWorkspace`) and the Editor workspace (`EditorWorkspace`). Before the Editor workspace closes, `WorkspaceHost` makes sure that it archives all adjustment transactions that are not persisted.

### 2.4 Sleeve asset management system

- Sleeve is in the `album_backend` module and uses a central database. One `.alcd` project file contains the photo file index, the EXIF cache, the star ratings and the virtual collections. Alcedo Studio does not write separate `.xmp` sidecar files into the photo folders.
- DuckDB has column storage and vectorized query execution. With these functions, the application filters and groups photos by many conditions: capture date, camera model, lens specification and star rating.

### 2.5 Edit session and DAG commit tree

- The edit session is in the `editor_session` module (`EditorSessionService`). Each photo that you edit maps to a commit graph. This commit graph is a directed acyclic graph (DAG).
- Each release of a slider makes one atomic commit. A version is a named branch pointer to a commit node.
- The system uses a transactional dual write. First, a slider adjustment goes into the recovery log in memory, so that the operation responds quickly. Then, at a checkpoint, the adjustment is written to the DuckDB database asynchronously. This mechanism prevents the loss of unsaved edits after an abnormal exit. For more information, refer to [Edit History & Version Storage Architecture](./edit-history-architecture.md).

### 2.6 GPU render pipeline

- RAW decode, lens correction and geometry calculate in linear light. The camera color conversion changes the image to ACEScc (AP1 primaries). The grading nodes calculate in ACEScc. Before the display transform, the diffusion filter step decodes the image back to linear AP1.
- The compute pipeline uses Qt Quick RHI (Rendering Hardware Interface). It sends the rendered floating-point textures to the viewport compositor of the scene graph. It does not read data back into host memory without necessity.
- The display transform (ALDRT, ACES 2.0 or Film Print) runs at the end of the pipeline. It maps the colors to the color space of the target display. For the details of the GPU backend, refer to [GPU Backend: Vulkan](./gpu-backend.md).

For the definitions of the terms, refer to [Terms](../glossary.md).

See also: [Build from Source](./build-from-source.md), [Edit History & Version Storage Architecture](./edit-history-architecture.md), [GPU Backend: Vulkan](./gpu-backend.md).
