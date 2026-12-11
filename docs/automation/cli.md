---
sidebar_position: 1
---

# alcedo-cli

## 1 范围

本页说明 `alcedo-cli` 的会话类型、命令分组和 AI 智能体技能的安装方法，适用于 Alcedo Studio 0.3.8。

## 2 概述

`alcedo-cli` 是 Alcedo Studio 的命令行工具，与 Alcedo Studio 一起安装：

- Windows：在主程序旁边，文件名为 `alcedo-cli.exe`；
- macOS：在应用包中，路径为 `AlcedoStudio.app/Contents/MacOS/alcedo-cli`。

`alcedo-cli` 能执行界面上的大部分操作。脚本、AI 智能体和终端用户都可用它批量处理照片。

`alcedo-cli` 有两种会话：

- 后台会话：没有窗口，用于批处理；
- 接管窗口：连接到正在使用的 Alcedo Studio 窗口。

## 3 操作

### 3.1 查看会话与命令

需要查看帮助、正在运行的会话或命令参数时，按下列步骤操作。

1. 运行下列命令：

   ```powershell
   alcedo-cli --help
   alcedo-cli --json session list     # 正在运行的窗口和后台会话
   alcedo-cli schema                  # 每个命令的参数和返回值
   ```

结果：终端显示帮助、会话列表或命令的参数和返回值。

### 3.2 在后台会话中批处理

需要在没有窗口的情况下批量处理照片时，按下列步骤操作。

1. 启动后台会话：

   ```powershell
   alcedo-cli session start --headless --project 'D:\Photos\Iceland 2026.alcd'
   ```

2. 在该会话中调用命令，例如：

   ```powershell
   alcedo-cli --session <会话名> call search.query '{"text": "海边的日落"}'
   ```

3. 处理完成后，停止会话：

   ```powershell
   alcedo-cli --session <会话名> session stop
   ```

结果：命令在后台会话中执行。

### 3.3 接管窗口

需要在正在使用的 Alcedo Studio 窗口中修改照片时，按下列步骤操作。修改之前应取得控制权。

1. 取得控制权：

   ```powershell
   alcedo-cli --session <会话名> call control.acquire '{"holder_name":"photo-assistant"}'
   ```

2. 调用编辑命令。
3. 编辑完成后，释放控制权：

   ```powershell
   alcedo-cli --session <会话名> call control.release '{}'
   ```

结果：控制期间，窗口中的编辑控件被锁定。平移、缩放和查看示波器仍可用。智能体的会话卡片显示在后台任务岛和 **后台任务** 对话框顶部。智能体的每一处编辑都在历史记录中标出，并带有智能体的备注。

**停止智能体** 按钮立即收回控制权。

### 3.4 为 AI 智能体安装 alcedo 技能

[alcedo-skills](https://github.com/zidage/alcedo-skills) 仓库中的 `alcedo` 技能向智能体说明这些命令。智能体按“渲染预览、查看画面、调整参数”的循环修图，不套用一组固定参数。需要安装该技能时，按下列步骤操作。

1. 对智能体输入 “Install the skill zidage/alcedo-skills”。在 Claude Code 中，也可运行下列命令：

   ```text
   /plugin marketplace add zidage/alcedo-skills
   /plugin install alcedo@alcedo-skills
   ```

结果：智能体能使用 `alcedo-cli` 修图。

注：完整的命令参考（英文）在 [同一个仓库](https://github.com/zidage/alcedo-skills/blob/main/skills/alcedo/references/README.md) 中。

## 4 参数

### 4.1 命令分组

命令用 `alcedo-cli call <命令> '<JSON 参数>'` 调用。参数的完整说明用 `alcedo-cli schema` 查看。命令分组见表 1。

**表 1　命令分组**

| 分组 | 命令 |
| --- | --- |
| 项目 | `project.create`、`project.open`、`project.save`、`project.close` |
| 项目维护 | `project.maintenance.scan`、`project.maintenance.findings`、`project.maintenance.remove_selected` |
| 图库 | `library.import`、`library.list`、`library.info`、`library.stats`、`library.rate`、`library.delete`、`library.thumbnail`、`library.thumbnails`、`library.selection.get`、`library.selection.set` |
| 颜色标签与待删除 | `library.color_label`、`library.color_labels`、`library.color_label_name.set`、`library.delete_mark` |
| 影集 | `library.folders`、`library.folder.create`、`library.folder.rename`、`library.folder.move`、`library.folder.delete`、`library.link` |
| 挂载 | `library.mounts`、`library.mount`、`library.sync`、`library.unmount`、`library.mount.locate`、`library.mount.locate_photo`、`library.mount.remove_missing`、`library.mounts.wait_idle`、`library.volumes.arrived` |
| 编辑 | `editor.open`、`editor.close`、`editor.get`、`editor.set`、`editor.batch_set`、`editor.catalog`、`editor.actions`、`editor.history`、`editor.undo`、`editor.redo` |
| 节点、曲线、LUT、胶片 | `nodes.list`、`nodes.set_visibility`、`curve.presets`、`lut.list`、`film.list` |
| AI 降噪 | `denoise.set`、`denoise.status` |
| 版本与预设 | `versions.list`、`versions.create`、`versions.branch`、`versions.checkout`、`versions.rename`、`versions.remove`、`presets.list`、`presets.save`、`presets.apply` |
| 复制与粘贴 | `adjustments.items`、`adjustments.copy`、`adjustments.paste` |
| 输出 | `render.preview`、`export.options`、`export.run`、`export.status` |
| 搜索与标签 | `search.query`、`search.prewarm`、`labels.generate`、`labels.status`、`labels.cancel`、`labels.install_model`、`labels.activate_model` |
| 任务与会话 | `tasks.list`、`tasks.wait`、`tasks.cancel`、`control.acquire`、`control.get`、`control.release`、`state.get`、`session.describe`、`session.ping`、`session.shutdown` |

### 4.2 近期版本加入的命令

近期版本加入的命令见表 2。

**表 2　近期版本加入的命令**

| 命令 | 说明 | 版本 |
| --- | --- | --- |
| `denoise.set` | 为照片打开或关闭 AI 降噪 | 0.3.7 |
| `presets.list`、`presets.save`、`presets.apply` | 对应版本面板中的预设 | 0.3.7 |
| `library.mount` 等挂载命令 | 执行与“磁盘”区菜单相同的操作 | 0.3.7、0.3.8 |
| `tasks.cancel` | 取消一次扫描 | 0.3.7、0.3.8 |
| `library.folder.*`、`library.link` | 管理影集，把照片链接到影集中 | 0.3.8 |
| `library.color_label`、`library.delete_mark` | 读写颜色标签和待删除标记 | 0.3.6 |
| `film.list` | 列出胶片印片可用的胶片 | 0.3.5 |
| `render.preview` | 按照片原始版本自身的显影设置输出原图，对比时能显示镜头校正的效果 | 0.3.6 |

参见：[AI 功能](../ai/overview.md)、[搜索](../ai/search.md)、[设置](../settings/preferences.md)、[术语](../glossary.md)。
