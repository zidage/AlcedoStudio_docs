---
sidebar_position: 1
---

# Alcedo Studio User Documentation

## 1 Scope

This page gives the purpose of Alcedo Studio, the process sequence of a photo and the structure of this documentation. It applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Purpose

Alcedo Studio is software for RAW photo edits and photo library management. Each adjustment is recorded as a history entry. You can go back to an earlier history entry, and you can start a new version from any history entry. The history entries and the versions are kept in the `.alcd` project file. The source photos stay on the disk without changes.

:::danger[WARNING]
Read the [Upgrade Guide](./releases/upgrade-guide.md) and make a copy of all `.alcd` files before you upgrade from 0.3.7 or an earlier version. When 0.3.8 opens a project, it writes changes to the project file, and you cannot undo these changes. Photos that you edited in an earlier version also look different in 0.3.8.
:::

### 2.2 Process sequence

Alcedo Studio processes a photo in this sequence:

```text
RAW file (read-only)
  │
  ├─ RAW decode: LMMSE or Neural demosaic, AI Denoise, highlight reconstruction, lens correction
  ├─ Crop and rotation
  ├─ Develop node: exposure, tone, tone curve, color
  ├─ Color Grade nodes (more than one is possible, each with its own mask)
  ├─ Display transform: ALDRT, ACES 2.0 or Film Print
  └─ Post processing: diffusion, clarity, sharpen, grain, halation
  │
Viewport of the Editor workspace / export queue
```

RAW decode, lens correction and geometry are calculated in linear light. Then the image is converted to ACEScc (AP1 primaries, logarithmic encoding). All grading modules calculate in ACEScc. In ACEScc, an exposure increase of 1 EV adds a fixed value to the code values. The result is the same as two times the quantity of light. Before the display transform, the image is decoded back to linear AP1. Then the display transform compresses the image into the range that the display can show. Thus the same set of adjustments can give an SDR output or an HDR output.

### 2.3 Render requirements

Alcedo Studio uses Vulkan to render on Windows, macOS and Linux. The graphics card and its driver must support Vulkan 1.3.

## 3 Documentation pages

### 3.1 First steps

- [Installation](./getting-started/installation.md): the Vulkan 1.3 requirement for the graphics card, the installation on the three platforms, the `.alcd` project file;
- [Terms](./glossary.md): the names of the interface items and functions that this documentation uses;
- [Interface Overview](./getting-started/interface-overview.md): the Library workspace and the Editor workspace, and the panels of each workspace;
- [Your First Edit](./getting-started/first-edit.md): from the import of a RAW photo to the export of a JPEG;
- [History, Versions and Presets](./getting-started/edit-history-and-versions.md): undo, version branches, copy of adjustments, edit presets.

### 3.2 Library

- [Import, Mount and Organize](./library/import-and-organize.md): the difference between import and mount of a folder, collections, project maintenance;
- [Browse and Cull](./library/browse-and-cull.md): the Justified rows layout, star ratings, color labels, the deletion mark, filters.

### 3.3 Photo edits

- [RAW Decode, AI Denoise and Geometry](./editing/raw-and-geometry.md);
- [Nodes, Masks and AI Masks](./editing/nodes-and-masks.md);
- [Tone, Curves and Color](./editing/tone-and-color.md);
- [Inspect Cards and Color Probe](./editing/inspect-and-probe.md);
- [LUT Library](./editing/lut-library.md);
- [Film Simulation: Prints, Scans, and Reversal Film](./editing/film-simulation.md);
- [Display Transform and Post Processing](./editing/display-and-effects.md);
- [A/B Comparison](./editing/comparison.md).

### 3.4 Export, AI and automation

- [Export](./export/workflow.md);
- [AI Features](./ai/overview.md);
- [alcedo-cli](./automation/cli.md).

### 3.5 Settings and versions

- [Settings](./settings/preferences.md);
- [Upgrade Guide](./releases/upgrade-guide.md);
- [Architecture Overview & Core Design](./developer/architecture-overview.md) (developer documentation).
