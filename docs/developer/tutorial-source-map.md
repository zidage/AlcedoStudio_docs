---
sidebar_position: 5
---

# 教程与源码对照

这份对照表记录每篇教程依据的 QML 文件，以及每个界面演示组件参照的源码。0.3.8 的教程从顶层 QML 往下核对，依据主仓库提交 `50833fd75`（0.3.8 发布之后的 `main`）。QML 源码在主仓库的 `alcedo_studio/src/ui/alcedo_main/qml/`，界面文字的中文取自 `alcedo_studio/src/ui/alcedo_main/i18n/alcedo_main_zh_CN.ts`。

---

## 组件树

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

---

## 教程对应的 QML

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

---

## 界面演示组件

演示组件位于本文档仓库的 `src/components/AppMocks/`，都是可以点击的 React 组件，标签随页面语言切换。示例照片是程序生成的一张日落图（`scene.ts`），示波器、导航器和取色读的都是这张图的真实像素，所以演示里的数值彼此一致。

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
| `AiMaskMock`、`MaskRangeMock` | `EditorAiMaskPanel.qml`、`EditorMaskRangeSection.qml`；模型换成了按区域划分的示例图 |
| `PresetsMock` | `EditorVersionsPanel.qml`、`EditorPresetsSection.qml`、`PresetBrowser.qml` |
| `LibrarySidebarMock` | `CollectionsPanel.qml`、`LibraryFolderSection.qml` |
| `ImportFolderMock` | `ImportFolderDialog.qml`、`ImportFolderChoiceCard.qml` |
| `ProjectMaintenanceMock` | `ProjectMaintenanceDialog.qml` |
| `ThumbnailMarksMock` | `JustifiedThumbnailTile.qml` 和 `Thumbnail*` 标记组件 |
| `GpuErrorDialogMock` | `BackendErrorDialog.qml` |
| `SettingsMock` | `SettingDialog.qml`、`RawImportLookSettingsSection.qml` |

`src/components/InterfaceMock/` 和 `src/components/SourceMocks/` 是 0.3.3 时期的静态示意，部分页面（导出、LUT、蒙版组、复制调整、相册检查器）仍在使用。

---

## 核对时发现的出入

- 0.3.8 的更新说明写着“错误统一显示在一个提示中，包含原因和可复制的详细信息”。按源码，底部提示（`NotificationSnackbar`）只显示错误标题；“显示详细信息”和“复制”出现在视口的渲染错误提示（`ViewportRenderAlert`）和 GPU 错误对话框（`BackendErrorDialog`）里。教程按源码描述。
- `AcceleratorPreparationOverlay.qml` 仍写着“正在准备 OpenCL”，`WelcomeDialog.qml` 仍有“CUDA unavailable”对话框。Vulkan 版本里前者不会再显示，教程没有提到它们。
