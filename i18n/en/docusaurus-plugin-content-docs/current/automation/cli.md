---
sidebar_position: 1
---

# alcedo-cli

`alcedo-cli` is installed with Alcedo Studio: on Windows it sits next to the main program (`alcedo-cli.exe`), on macOS it's inside the app bundle (`AlcedoStudio.app/Contents/MacOS/alcedo-cli`). It can do almost everything you can do in the interface. So a script, an AI agent, or you in a terminal can all use it to batch-process photos.

---

## Two kinds of session

```powershell
alcedo-cli --help
alcedo-cli --json session list     # running windows and background sessions
alcedo-cli schema                  # parameters and return values of each command
```

A **background session** has no window and suits batch work:

```powershell
alcedo-cli session start --headless --project 'D:\Photos\Iceland 2026.alcd'
alcedo-cli --session <session-name> call search.query '{"text": "sunset by the sea"}'
alcedo-cli --session <session-name> session stop
```

**Taking over a window**: connects to the Alcedo Studio window you're using. Before making changes, take control first:

```powershell
alcedo-cli --session <session-name> call control.acquire '{"holder_name":"photo-assistant"}'
# ... edit ...
alcedo-cli --session <session-name> call control.release '{}'
```

While the agent has control, your editing controls are locked, but you can still pan, zoom and look at the scopes. The agent's session card shows at the top of the task island and of the Background Tasks dialog. Click **Stop the agent** to take control back at once. Every edit it makes is marked in the history, with its note.

---

## Commands

Call a command with `alcedo-cli call <command> '<JSON parameters>'`. Use `alcedo-cli schema` for the full description of the parameters.

| Group | Commands |
| --- | --- |
| Project | `project.create`, `project.open`, `project.save`, `project.close` |
| Project maintenance | `project.maintenance.scan`, `project.maintenance.findings`, `project.maintenance.remove_selected` |
| Library | `library.import`, `library.list`, `library.info`, `library.stats`, `library.rate`, `library.delete`, `library.thumbnail`, `library.thumbnails`, `library.selection.get`, `library.selection.set` |
| Color labels and Delete marks | `library.color_label`, `library.color_labels`, `library.color_label_name.set`, `library.delete_mark` |
| Collections | `library.folders`, `library.folder.create`, `library.folder.rename`, `library.folder.move`, `library.folder.delete`, `library.link` |
| Mounts | `library.mounts`, `library.mount`, `library.sync`, `library.unmount`, `library.mount.locate`, `library.mount.locate_photo`, `library.mount.remove_missing`, `library.mounts.wait_idle`, `library.volumes.arrived` |
| Editing | `editor.open`, `editor.close`, `editor.get`, `editor.set`, `editor.batch_set`, `editor.catalog`, `editor.actions`, `editor.history`, `editor.undo`, `editor.redo` |
| Nodes, curves, LUTs, films | `nodes.list`, `nodes.set_visibility`, `curve.presets`, `lut.list`, `film.list` |
| AI Denoise | `denoise.set`, `denoise.status` |
| Versions and presets | `versions.list`, `versions.create`, `versions.branch`, `versions.checkout`, `versions.rename`, `versions.remove`, `presets.list`, `presets.save`, `presets.apply` |
| Copy and paste | `adjustments.items`, `adjustments.copy`, `adjustments.paste` |
| Output | `render.preview`, `export.options`, `export.run`, `export.status` |
| Search and labels | `search.query`, `search.prewarm`, `labels.generate`, `labels.status`, `labels.cancel`, `labels.install_model`, `labels.activate_model` |
| Tasks and sessions | `tasks.list`, `tasks.wait`, `tasks.cancel`, `control.acquire`, `control.get`, `control.release`, `state.get`, `session.describe`, `session.ping`, `session.shutdown` |

Some recent additions:

- `denoise.set` turns AI Denoise on or off for a photo (0.3.7).
- `presets.list`, `presets.save` and `presets.apply` match the presets in the Versions panel (0.3.7).
- `library.mount` and the other mount commands do the same as the menus of the Disk section; `tasks.cancel` can cancel a scan (0.3.7, 0.3.8).
- `library.folder.*` and `library.link` manage collections and link photos into a collection (0.3.8).
- `library.color_label` and `library.delete_mark` read and write color labels and Delete marks (0.3.6).
- `film.list` lists the films available for Film Print (0.3.5).
- `render.preview` outputs the original image with the develop settings of the photo's own original version, so a comparison shows the effect of lens correction (0.3.6).

---

## For AI agents

The `alcedo` skill in the [alcedo-skills](https://github.com/zidage/alcedo-skills) repository teaches these commands to an agent. The agent then retouches in a loop of "render a preview, look at the image, adjust parameters" instead of applying a fixed set of parameters by rote. To install it, tell your agent "Install the skill zidage/alcedo-skills". In Claude Code you can also run:

```text
/plugin marketplace add zidage/alcedo-skills
/plugin install alcedo@alcedo-skills
```

The full command reference (in English) is in [the same repository](https://github.com/zidage/alcedo-skills/blob/main/skills/alcedo/references/README.md).
