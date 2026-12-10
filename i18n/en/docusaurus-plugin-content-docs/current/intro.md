---
sidebar_position: 1
---

# Welcome to Alcedo Studio

Alcedo Studio is a RAW photo editor and library manager. It records every adjustment as a history that you can step back through and branch, and keeps it in one `.alcd` project file. Your source photos stay on disk as they are.

These tutorials cover **0.3.8**. If you upgrade from 0.3.7 or earlier, read the [Upgrade Guide](./releases/upgrade-guide.md) first: 0.3.8 rewrites the project file when it opens a project, and older photos will look different.

---

## The steps a photo goes through

```text
RAW file (read-only)
  │
  ├─ RAW decode: LMMSE or Neural demosaic, AI Denoise, highlight reconstruction, lens correction
  ├─ Crop and rotation
  ├─ Develop node: exposure, tone, tone curve, color
  ├─ Color Grade nodes (there can be many, each with its own mask)
  ├─ Display transform: ALDRT, ACES 2.0 or Film Print
  └─ Post processing: diffusion, clarity, sharpening, grain, halation
  │
Editor viewport / export queue
```

Apart from the last two steps, the whole pipeline works in scene-linear space, so +1 EV of exposure doubles the light. The display transform comes last and fits the image into the range your display can show. That's why the same adjustments can output SDR or HDR.

Windows, macOS and Linux all render with Vulkan, so your GPU and driver need Vulkan 1.3.

---

## Tutorial guide

### Getting started
- [Installation](./getting-started/installation.md): the Vulkan 1.3 GPU requirement, installing on the three platforms, the `.alcd` project file
- [Interface Overview](./getting-started/interface-overview.md): the Library and Editor workspaces and their panels
- [Your First Edit](./getting-started/first-edit.md): from importing a RAW to exporting a JPEG
- [History, Versions and Presets](./getting-started/edit-history-and-versions.md): undo, version branches, copying adjustments, edit presets

### Library
- [Import, Mount and Organize](./library/import-and-organize.md): how importing and mounting a folder differ, collections, project maintenance
- [Browse and Cull](./library/browse-and-cull.md): the Justified rows layout, star ratings, color labels, the deletion mark, filters

### Editing photos
- [RAW Decode, AI Denoise and Geometry](./editing/raw-and-geometry.md)
- [Nodes, Masks and AI Masks](./editing/nodes-and-masks.md)
- [Tone, Curves and Color](./editing/tone-and-color.md)
- [Inspect Cards and Color Probe](./editing/inspect-and-probe.md)
- [LUT Library](./editing/lut-library.md)
- [Film Simulation](./editing/film-simulation.md)
- [Display Transform and Post Processing](./editing/display-and-effects.md)
- [A/B Comparison](./editing/comparison.md)

### Export, AI and automation
- [Export](./export/workflow.md)
- [AI Features](./ai/overview.md)
- [alcedo-cli](./automation/cli.md)

### Settings and versions
- [Settings](./settings/preferences.md)
- [Upgrade Guide](./releases/upgrade-guide.md)
- [Developer Documentation](./developer/architecture-overview.md)
