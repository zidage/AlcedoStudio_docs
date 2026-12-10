---
sidebar_position: 1
---

# Architecture Overview & Core Design

Alcedo Studio is a digital darkroom application engineered with **C++20** and **Qt 6 QML / Qt Quick**, designed for non-destructive RAW processing and asset management.

---

## Tiered System Architecture

The software architecture is decoupled into four distinct tiers:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        Qt 6 QML / Qt Quick Presentation Tier           │
│   (TopToolbar, WorkspaceHost, LibraryWorkspace, EditorWorkspace, RHI) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Q_PROPERTY & Signal/Slot Bindings
┌───────────────────────────────────▼────────────────────────────────────┐
│                       C++ Core Services & Ownership Tier (Services)    │
│  ├─ AlbumService: DuckDB-backed Sleeve asset management & queries      │
│  ├─ EditorSessionService: Working document, DAG commit graph & log     │
│  ├─ ExportService: Asynchronous batch render queue scheduler           │
│  └─ AutomationServer: Local RPC daemon serving alcedo-cli & AI agents  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Native Compute & Shader Invocations
┌───────────────────────────────────▼────────────────────────────────────┐
│                    GPU Pipeline (Vulkan 1.3, Slang compute shaders)    │
│  ├─ Windows / Linux: system Vulkan driver                              │
│  └─ macOS: bundled MoltenVK, Vulkan runs on Metal                      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Low-Level Engines & Infrastructure
┌───────────────────────────────────▼────────────────────────────────────┐
│                       Third-Party Engines & Infrastructure             │
│  ├─ LibRaw (RAW sensor decoding; demosaic runs on the GPU)             │
│  ├─ DuckDB (Embedded relational metadata storage)                      │
│  ├─ Lensfun (Optical database for lens and camera distortion profiles) │
│  └─ ONNX Runtime / DirectML / Core ML (AI Mask, AI Denoise, CLIP)      │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Core Subsystem Responsibilities

### 1. UI Shell & Workspace Routing
- `main.cpp` runs the Vulkan start check before it opens the window, then mounts DuckDB storage, registers QML types and singletons, and loads the main window via `engine.loadFromModule("Alcedo.Main", "Main")`.
- `WorkspaceHost` coordinates transitions between `LibraryWorkspace` and `EditorWorkspace` and serializes pending transaction commits when leaving the editor.

### 2. Sleeve Asset Management System (DuckDB Backend)
- Located in `album_backend`. Replaces scattered per-image sidecar files (`.xmp`) with a centralized database, storing image records, cached EXIF properties, star ratings, and virtual collections in an `.alcd` project file.
- Leverages DuckDB’s columnar vectorized query execution to support multi-dimensional filtering across dates, camera models, lens profiles, and ratings.

### 3. Editor Session & DAG Commit Tree (EditorSessionService)
- Located in `editor_session`. Each edited photograph maps to a Directed Acyclic Graph (DAG) of commits.
- Settling a slider writes an atomic commit; named Versions act as pointers to specific commit nodes in the DAG.
- Employs a transactional dual-write mechanism: slider adjustments append to an in-memory recovery log to maintain responsive interaction, before being asynchronously materialized into DuckDB at defined checkpoints, protecting against data loss during abnormal terminations.

### 4. GPU Scene-Referred Pipeline & RHI
- After decoding, image data enters scene-linear space; grading nodes compute in ACEScc.
- Using Qt Quick RHI (Rendering Hardware Interface), compute pipelines submit rendered floating-point textures directly to the scene graph viewport compositor, avoiding redundant host memory readbacks and maintaining responsive interaction.
- The display rendering transform (ALDRT, ACES 2.0 or Film Print) operates at the tail of the pipeline to map colors into the target display space. For details of the GPU backend, see [GPU Backend](./gpu-backend.md).

---

To build Alcedo Studio from source, proceed to [Building from Source](./build-from-source.md).
