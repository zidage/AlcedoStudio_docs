---
sidebar_position: 5
---

# Tutorials and Source Map

This map records the QML files each tutorial is based on, and the source that each interface demo component follows. The 0.3.8 tutorials were checked from the top-level QML down, against main repository commit `50833fd75` (`main` after the 0.3.8 release). The QML source is in `alcedo_studio/src/ui/alcedo_main/qml/` of the main repository, and the Chinese interface text comes from `alcedo_studio/src/ui/alcedo_main/i18n/alcedo_main_zh_CN.ts`.

---

## Component tree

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

---

## QML behind each tutorial

| Tutorial | QML |
| --- | --- |
| [Interface Overview](../getting-started/interface-overview.md) | `Main`, `TopToolbar`, `WorkspaceHost`, `EditorWorkspace`, `EditorWorkspaceRail`, `EditorAdjustmentStack`, `EditorPanelResizeHandle` |
| [Installation](../getting-started/installation.md) | `BackendErrorDialog`; the Acceleration page of `SettingDialog` |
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

---

## Interface demo components

The demo components are in `src/components/AppMocks/` of this documentation repository. They're all clickable React components, and their labels follow the page language. The example photo is a generated sunset image (`scene.ts`). The scopes, the navigator and the color probe all read the real pixels of this image, so the values in the demos agree with each other.

| Component | Follows |
| --- | --- |
| `EditorShellMock` | `EditorWorkspace.qml`, `EditorWorkspaceRail.qml`, `EditorAdjustmentStack.qml`, `EditorFilmstrip.qml` |
| `InspectCardsMock` | `EditorInspectCards.qml`, `EditorInspectCard.qml`, `editor_inspect_cards_model.hpp` (three cards at most) |
| `ColorProbeMock` | `EditorColorProbeReadout.qml`, `EditorColorProbeMarkers.qml`, `editor_color_probe_model.hpp` (four pins at most) |
| `ComparisonMock` | `EditorComparisonPanel.qml`, `EditorComparisonView.qml` |
| `RenderProgressMock` | `EditorRenderProgress.qml`, `EditorAiDenoiseErrorCard.qml`, `error_record_service.cpp` |
| `RawDecodePanelMock` | `EditorRawDecodePanel.qml`, `EditorWhiteBalanceSliders.qml`; the method options come from `editor_parameter_catalog.cpp` |
| `AldrtPanelMock` | `EditorDisplayTransformPanel.qml`; ranges and defaults come from `aldrt_params.hpp` |
| `ToneCurveMock` | `EditorToneCurveSection.qml`; the preset shapes are sketches |
| `SelectiveColorMock` | `EditorLookPanel.qml`; ranges come from `hls_math.hpp`, the default smoothness from `hls_model.hpp` |
| `AiMaskMock`, `MaskRangeMock` | `EditorAiMaskPanel.qml`, `EditorMaskRangeSection.qml`; the model is replaced by an example image split into regions |
| `PresetsMock` | `EditorVersionsPanel.qml`, `EditorPresetsSection.qml`, `PresetBrowser.qml` |
| `LibrarySidebarMock` | `CollectionsPanel.qml`, `LibraryFolderSection.qml` |
| `ImportFolderMock` | `ImportFolderDialog.qml`, `ImportFolderChoiceCard.qml` |
| `ProjectMaintenanceMock` | `ProjectMaintenanceDialog.qml` |
| `ThumbnailMarksMock` | `JustifiedThumbnailTile.qml` and the `Thumbnail*` mark components |
| `GpuErrorDialogMock` | `BackendErrorDialog.qml` |
| `SettingsMock` | `SettingDialog.qml`, `RawImportLookSettingsSection.qml` |

`src/components/InterfaceMock/` and `src/components/SourceMocks/` are static sketches from the 0.3.3 period. Some pages still use them (export, LUTs, Mask Groups, copying adjustments, the album inspector).

---

## Differences found while checking

- The 0.3.8 release notes say "Errors show in one notice with the cause and details that you can copy". In the source, the notice at the bottom (`NotificationSnackbar`) shows only the error title; "Show Details" and "Copy" appear in the render error alert of the viewport (`ViewportRenderAlert`) and in the GPU error dialog (`BackendErrorDialog`). The tutorials follow the source.
- `AcceleratorPreparationOverlay.qml` still says "Preparing OpenCL", and `WelcomeDialog.qml` still has a "CUDA unavailable" dialog. In the Vulkan version the former no longer shows; the tutorials don't mention them.
