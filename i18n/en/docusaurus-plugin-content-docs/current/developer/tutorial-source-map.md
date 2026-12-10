---
sidebar_position: 5
---

# Tutorials and Source Map

## 1 Scope

This page lists the QML files that each tutorial is based on. It also lists the source code that each interface demo component follows. This page applies to Alcedo Studio 0.3.8. It is for developers who maintain this documentation.

## 2 Overview

### 2.1 Basis

The 0.3.8 tutorials were checked from the top-level QML down. The basis is the main repository commit `50833fd75` (`main` after the 0.3.8 release).

- The QML source code is in `alcedo_studio/src/ui/alcedo_main/qml/` of the main repository.
- The Chinese interface text comes from `alcedo_studio/src/ui/alcedo_main/i18n/alcedo_main_zh_CN.ts`.

### 2.2 Component tree

Figure 1 shows the QML component tree of the application.

```text
main.cpp ─ Vulkan start check ─ Alcedo.Main / Main.qml
  ├─ TopToolbar ─ EditorWorkspaceNavigation (Library / Editor), BackgroundTaskBar, InspectorToggleButton
  ├─ CollectionsRail / CollectionsPanel (Collections, Disk, Project Maintenance entry)
  ├─ WorkspaceHost
  │    ├─ LibraryWorkspace ─ ThumbnailGridView (Classic grid / Justified rows), LibraryFolderSection, InspectorPanel
  │    └─ EditorWorkspace
  │         ├─ EditorWorkspaceRail ─ EditorInspectPhotoStrip, EditorInspectCards, History / Versions / Nodes / Mask Groups / LUTs pages
  │         ├─ Viewport ─ EditorComparisonView, EditorColorProbeMarkers, EditorRenderProgress, ViewportRenderAlert
  │         ├─ EditorColorProbeReadout, EditorFilmstrip
  │         └─ EditorAdjustmentStack ─ RAW Decode, Geometry, Tone, Look, LUT, Display Transform, Post Processing, Mask, Compare
  ├─ AppDialogs ─ SettingDialog, ImportFolderFlow, ProjectMaintenanceDialog, ApplyPresetDialog, BackendErrorDialog
  └─ NotificationSnackbar
```

**Figure 1 QML component tree**

### 2.3 QML for each tutorial

Table 1 gives the QML components that each tutorial is based on.

**Table 1 QML for each tutorial**

| Tutorial | QML |
| --- | --- |
| [Interface Overview](../getting-started/interface-overview.md) | `Main`, `TopToolbar`, `WorkspaceHost`, `EditorWorkspace`, `EditorWorkspaceRail`, `EditorAdjustmentStack`, `EditorPanelResizeHandle` |
| [Installation](../getting-started/installation.md) | `BackendErrorDialog`; the **Acceleration** page of `SettingDialog` |
| [History, Versions and Presets](../getting-started/edit-history-and-versions.md) | `EditorHistoryTransactionsPanel`, `EditorVersionsPanel`, `EditorPresetsSection`, `PresetBrowser`, `PresetTile`, `ApplyPresetDialog`, `AdjustmentTransferDialog` |
| [Import, Mount and Organize](../library/import-and-organize.md) | `CollectionsPanel`, `ImportFolderFlow`, `ImportFolderDialog`, `ImportFolderChoiceCard`, `LibraryFolderSection`, `ProjectMaintenanceDialog` |
| [Browse and Cull](../library/browse-and-cull.md) | `ThumbnailGridView`, `JustifiedThumbnailTile`, `ThumbnailStarRating`, `ThumbnailColorLabelDots`, `ThumbnailDeleteMark`, `ThumbnailEditMark`, `LibraryMarksControl`, `AlbumInspectorPanel` |
| [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md) | `EditorRawDecodePanel`, `EditorCameraProfileSection`, `EditorWhiteBalanceSection`, `EditorRenderProgress`, `EditorAiDenoiseErrorCard`, `EditorGeometryPanel` |
| [Nodes, Masks and AI Masks](../editing/nodes-and-masks.md) | `EditorNodesPanel`, `EditorMaskGroupsPanel`, `EditorMaskGroupDelegate`, `EditorMasksContextPanel`, `EditorAiMaskPanel`, `EditorMaskRangeSection` |
| [Tone, Curves and Color](../editing/tone-and-color.md) | `EditorTonePanel`, `EditorToneCurveSection`, `EditorLookPanel` |
| [Inspect Cards and Color Probe](../editing/inspect-and-probe.md) | `EditorInspectCards`, `EditorInspectCard`, `EditorInspectNavigatorBody`, `EditorInspectScopeBody`, `EditorColorProbeReadout`, `EditorColorProbeMarkers` |
| [Display Transform and Post Processing](../editing/display-and-effects.md) | `EditorDisplayTransformPanel`, `EditorPostProcessPanel` |
| [A/B Comparison](../editing/comparison.md) | `EditorComparisonPanel`, `EditorComparisonView` |
| [AI Models](../ai/model-management.md) | `AiModelsSettingsPanel` |
| [Search](../ai/search.md) | `SearchPalette` |
| [Settings](../settings/preferences.md) | `SettingDialog`, `RawImportLookSettingsSection`, `KeyboardSettingsPanel`, `LutSettingsPanel`, `AboutPage` |

### 2.4 Interface demo components

The interface demo components are in `src/components/AppMocks/` of this documentation repository. These components are clickable React components. Their labels change with the language of the page. The example photo is a generated sunset image (`scene.ts`). The scopes, the navigator and the color probe all read the real pixels of this image. Thus the values in the demos agree with each other.

Table 2 gives the source code that each component follows.

**Table 2 Source code that the interface demo components follow**

| Component | Follows |
| --- | --- |
| `EditorShellMock` | `EditorWorkspace.qml`, `EditorWorkspaceRail.qml`, `EditorAdjustmentStack.qml`, `EditorFilmstrip.qml` |
| `InspectCardsMock` | `EditorInspectCards.qml`, `EditorInspectCard.qml`, `editor_inspect_cards_model.hpp` (three cards at most) |
| `ColorProbeMock` | `EditorColorProbeReadout.qml`, `EditorColorProbeMarkers.qml`, `editor_color_probe_model.hpp` (four pinned samples at most) |
| `ComparisonMock` | `EditorComparisonPanel.qml`, `EditorComparisonView.qml` |
| `RenderProgressMock` | `EditorRenderProgress.qml`, `EditorAiDenoiseErrorCard.qml`, `error_record_service.cpp` |
| `RawDecodePanelMock` | `EditorRawDecodePanel.qml`, `EditorWhiteBalanceSliders.qml`. The method options come from `editor_parameter_catalog.cpp` |
| `AldrtPanelMock` | `EditorDisplayTransformPanel.qml`. The ranges and the default values come from `aldrt_params.hpp` |
| `ToneCurveMock` | `EditorToneCurveSection.qml`. The preset shapes are sketches |
| `SelectiveColorMock` | `EditorLookPanel.qml`. The ranges come from `hls_math.hpp`. The default smoothness comes from `hls_model.hpp` |
| `AiMaskMock`, `MaskRangeMock` | `EditorAiMaskPanel.qml`, `EditorMaskRangeSection.qml`. An example image with regions replaces the model |
| `PresetsMock` | `EditorVersionsPanel.qml`, `EditorPresetsSection.qml`, `PresetBrowser.qml` |
| `LibrarySidebarMock` | `CollectionsPanel.qml`, `LibraryFolderSection.qml` |
| `ImportFolderMock` | `ImportFolderDialog.qml`, `ImportFolderChoiceCard.qml` |
| `ProjectMaintenanceMock` | `ProjectMaintenanceDialog.qml` |
| `ThumbnailMarksMock` | `JustifiedThumbnailTile.qml` and the `Thumbnail*` mark components |
| `GpuErrorDialogMock` | `BackendErrorDialog.qml` |
| `SettingsMock` | `SettingDialog.qml`, `RawImportLookSettingsSection.qml` |

NOTE: `src/components/InterfaceMock/` and `src/components/SourceMocks/` are static sketches from the 0.3.3 period. Some pages still use them: export, LUTs, Mask Groups, the copy of adjustments and the Album inspector.

See also: [Architecture Overview & Core Design](./architecture-overview.md), [Terms](../glossary.md).
