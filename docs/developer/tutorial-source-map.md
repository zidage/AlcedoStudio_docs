---
sidebar_position: 5
---

# 教程与源码对照

## 1 范围

本页列出每篇教程依据的 QML 文件，以及每个界面演示组件参照的源码，适用于 Alcedo Studio 0.3.8。本页面向维护本文档的开发者。

## 2 概述

### 2.1 依据

0.3.8 的教程从顶层 QML 向下核对，依据主仓库提交 `50833fd75`（0.3.8 发布之后的 `main`）。

- QML 源码位于主仓库的 `alcedo_studio/src/ui/alcedo_main/qml/`。
- 界面文字的中文取自 `alcedo_studio/src/ui/alcedo_main/i18n/alcedo_main_zh_CN.ts`。

### 2.2 组件树

应用的 QML 组件树见图 1。

```text
main.cpp ─ Vulkan 启动检查 ─ Alcedo.Main / Main.qml
  ├─ TopToolbar ─ EditorWorkspaceNavigation（图库 / 编辑）、BackgroundTaskBar、InspectorToggleButton
  ├─ CollectionsRail / CollectionsPanel（影集、磁盘、项目维护入口）
  ├─ WorkspaceHost
  │    ├─ LibraryWorkspace ─ ThumbnailGridView（经典网格 / 自适应行）、LibraryFolderSection、InspectorPanel
  │    └─ EditorWorkspace
  │         ├─ EditorWorkspaceRail ─ EditorInspectPhotoStrip、EditorInspectCards、历史 / 版本 / 节点 / 图层 / LUT 页
  │         ├─ 视口 ─ EditorComparisonView、EditorColorProbeMarkers、EditorRenderProgress、ViewportRenderAlert
  │         ├─ EditorColorProbeReadout、EditorFilmstrip
  │         └─ EditorAdjustmentStack ─ RAW 解码、几何、色调、外观、LUT、显示变换、后期处理、蒙版、对比
  ├─ AppDialogs ─ SettingDialog、ImportFolderFlow、ProjectMaintenanceDialog、ApplyPresetDialog、BackendErrorDialog
  └─ NotificationSnackbar
```

**图 1　QML 组件树**

### 2.3 教程对应的 QML

各教程依据的 QML 组件见表 1。

**表 1　教程对应的 QML**

| 教程 | QML |
| --- | --- |
| [界面总览](../getting-started/interface-overview.md) | `Main`、`TopToolbar`、`WorkspaceHost`、`EditorWorkspace`、`EditorWorkspaceRail`、`EditorAdjustmentStack`、`EditorPanelResizeHandle` |
| [安装](../getting-started/installation.md) | `BackendErrorDialog`；`SettingDialog` 的加速页 |
| [历史、版本与预设](../getting-started/edit-history-and-versions.md) | `EditorHistoryTransactionsPanel`、`EditorVersionsPanel`、`EditorPresetsSection`、`PresetBrowser`、`PresetTile`、`ApplyPresetDialog`、`AdjustmentTransferDialog` |
| [导入、挂载与整理](../library/import-and-organize.md) | `CollectionsPanel`、`ImportFolderFlow`、`ImportFolderDialog`、`ImportFolderChoiceCard`、`LibraryFolderSection`、`ProjectMaintenanceDialog` |
| [浏览与选片](../library/browse-and-cull.md) | `ThumbnailGridView`、`JustifiedThumbnailTile`、`ThumbnailStarRating`、`ThumbnailColorLabelDots`、`ThumbnailDeleteMark`、`ThumbnailEditMark`、`LibraryMarksControl`、`AlbumInspectorPanel` |
| [RAW 解码、AI 降噪与几何](../editing/raw-and-geometry.md) | `EditorRawDecodePanel`、`EditorCameraProfileSection`、`EditorWhiteBalanceSection`、`EditorRenderProgress`、`EditorAiDenoiseErrorCard`、`EditorGeometryPanel` |
| [节点、蒙版与 AI 蒙版](../editing/nodes-and-masks.md) | `EditorNodesPanel`、`EditorMaskGroupsPanel`、`EditorMaskGroupDelegate`、`EditorMasksContextPanel`、`EditorAiMaskPanel`、`EditorMaskRangeSection` |
| [影调、曲线与色彩](../editing/tone-and-color.md) | `EditorTonePanel`、`EditorToneCurveSection`、`EditorLookPanel` |
| [检视卡片与取色](../editing/inspect-and-probe.md) | `EditorInspectCards`、`EditorInspectCard`、`EditorInspectNavigatorBody`、`EditorInspectScopeBody`、`EditorColorProbeReadout`、`EditorColorProbeMarkers` |
| [显示变换与后期处理](../editing/display-and-effects.md) | `EditorDisplayTransformPanel`、`EditorPostProcessPanel` |
| [A/B 对比](../editing/comparison.md) | `EditorComparisonPanel`、`EditorComparisonView` |
| [AI 模型](../ai/model-management.md) | `AiModelsSettingsPanel` |
| [搜索](../ai/search.md) | `SearchPalette` |
| [设置](../settings/preferences.md) | `SettingDialog`、`RawImportLookSettingsSection`、`KeyboardSettingsPanel`、`LutSettingsPanel`、`AboutPage` |

### 2.4 界面演示组件

界面演示组件位于本文档仓库的 `src/components/AppMocks/`。这些组件是可点击的 React 组件，标签随页面语言切换。示例照片是程序生成的一张日落图（`scene.ts`）。示波器、导航器和取色读取的都是该图的真实像素，因此演示中的数值彼此一致。各组件参照的源码见表 2。

**表 2　界面演示组件参照的源码**

| 组件 | 参照 |
| --- | --- |
| `EditorShellMock` | `EditorWorkspace.qml`、`EditorWorkspaceRail.qml`、`EditorAdjustmentStack.qml`、`EditorFilmstrip.qml` |
| `InspectCardsMock` | `EditorInspectCards.qml`、`EditorInspectCard.qml`、`editor_inspect_cards_model.hpp`（最多三张） |
| `ColorProbeMock` | `EditorColorProbeReadout.qml`、`EditorColorProbeMarkers.qml`、`editor_color_probe_model.hpp`（最多四个固定点） |
| `ComparisonMock` | `EditorComparisonPanel.qml`、`EditorComparisonView.qml` |
| `RenderProgressMock` | `EditorRenderProgress.qml`、`EditorAiDenoiseErrorCard.qml`、`error_record_service.cpp` |
| `RawDecodePanelMock` | `EditorRawDecodePanel.qml`、`EditorWhiteBalanceSliders.qml`；方法选项来自 `editor_parameter_catalog.cpp` |
| `AldrtPanelMock` | `EditorDisplayTransformPanel.qml`；范围和默认值来自 `aldrt_params.hpp` |
| `ToneCurveMock` | `EditorToneCurveSection.qml`；预设的形状是示意 |
| `SelectiveColorMock` | `EditorLookPanel.qml`；范围来自 `hls_math.hpp`，默认平滑度来自 `hls_model.hpp` |
| `AiMaskMock`、`MaskRangeMock` | `EditorAiMaskPanel.qml`、`EditorMaskRangeSection.qml`；模型换成按区域划分的示例图 |
| `PresetsMock` | `EditorVersionsPanel.qml`、`EditorPresetsSection.qml`、`PresetBrowser.qml` |
| `LibrarySidebarMock` | `CollectionsPanel.qml`、`LibraryFolderSection.qml` |
| `ImportFolderMock` | `ImportFolderDialog.qml`、`ImportFolderChoiceCard.qml` |
| `ProjectMaintenanceMock` | `ProjectMaintenanceDialog.qml` |
| `ThumbnailMarksMock` | `JustifiedThumbnailTile.qml` 和 `Thumbnail*` 标记组件 |
| `GpuErrorDialogMock` | `BackendErrorDialog.qml` |
| `SettingsMock` | `SettingDialog.qml`、`RawImportLookSettingsSection.qml` |

注：`src/components/InterfaceMock/` 和 `src/components/SourceMocks/` 是 0.3.3 时期的静态示意，部分页面（导出、LUT、蒙版组、复制调整、相册检查器）仍在使用。

参见：[架构总览与核心设计](./architecture-overview.md)、[术语](../glossary.md)。
