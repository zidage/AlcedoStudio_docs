---
sidebar_position: 1
---

# alcedo-cli

`alcedo-cli` 和 Alcedo Studio 装在一起：Windows 在主程序旁边（`alcedo-cli.exe`），macOS 在应用包里（`AlcedoStudio.app/Contents/MacOS/alcedo-cli`）。界面上能做的事，它基本都能做，所以无论是脚本、AI 智能体，还是在终端里的你，都可以用它批量处理照片。

---

## 两种会话

```powershell
alcedo-cli --help
alcedo-cli --json session list     # 正在运行的窗口和后台会话
alcedo-cli schema                  # 每个命令的参数和返回值
```

**后台会话** 没有窗口，适合批处理：

```powershell
alcedo-cli session start --headless --project 'D:\Photos\Iceland 2026.alcd'
alcedo-cli --session <会话名> call search.query '{"text": "海边的日落"}'
alcedo-cli --session <会话名> session stop
```

**接管窗口**：连到你正在用的 Alcedo Studio。修改之前，先取得控制权：

```powershell
alcedo-cli --session <会话名> call control.acquire '{"holder_name":"photo-assistant"}'
# ... 编辑 ...
alcedo-cli --session <会话名> call control.release '{}'
```

控制期间，你的编辑控件被锁定，但仍能平移、缩放、看示波器。智能体的会话卡片出现在任务岛和后台任务对话框顶部，点 **停止智能体** 按钮立即收回控制权。它做的每一处编辑都会在历史里标出来，带着它的备注。

---

## 命令一览

用 `alcedo-cli call <命令> '<JSON 参数>'` 调用。参数的完整说明用 `alcedo-cli schema` 查看。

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

几个最近加入的：

- `denoise.set` 为照片开关 AI 降噪（0.3.7）。
- `presets.list`、`presets.save`、`presets.apply` 对应版本面板里的预设（0.3.7）。
- `library.mount` 等挂载命令和“磁盘”区的菜单做同样的事；`tasks.cancel` 可以取消一次扫描（0.3.7、0.3.8）。
- `library.folder.*` 和 `library.link` 管理影集，把照片链接进影集（0.3.8）。
- `library.color_label`、`library.delete_mark` 读写颜色标签和待删除标记（0.3.6）。
- `film.list` 列出胶片印片可用的胶片（0.3.5）。
- `render.preview` 按照片原始版本自身的显影设置输出原图，所以对比时能看到镜头校正的效果（0.3.6）。

---

## 给 AI 智能体用

[alcedo-skills](https://github.com/zidage/alcedo-skills) 仓库里的 `alcedo` 技能把这些命令教给智能体，让它按“渲染预览、看画面、调参数”的循环修图，而不是机械地套一组固定参数。安装时直接对智能体说 “Install the skill zidage/alcedo-skills”；在 Claude Code 里也可以运行：

```text
/plugin marketplace add zidage/alcedo-skills
/plugin install alcedo@alcedo-skills
```

完整的命令参考（英文）在 [同一个仓库](https://github.com/zidage/alcedo-skills/blob/main/skills/alcedo/references/README.md) 里。
