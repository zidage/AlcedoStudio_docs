---
sidebar_position: 1
---

# alcedo-cli

## 1 Scope

This page gives the session types and the command groups of `alcedo-cli`. It also gives the procedure to install the skill for AI agents. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

`alcedo-cli` is the command-line tool of Alcedo Studio. It is installed together with Alcedo Studio:

- Windows: next to the main program, with the file name `alcedo-cli.exe`.
- macOS: in the app bundle, at `AlcedoStudio.app/Contents/MacOS/alcedo-cli`.

`alcedo-cli` can do most operations of the interface. Scripts, AI agents and users in a terminal can use it to process photos in batches.

`alcedo-cli` has two session types:

- Background session: has no window. It is for batch work.
- Window control: connects to the Alcedo Studio window that is in use.

## 3 Procedures

### 3.1 Show the sessions and the commands

To show the help, the sessions that run or the parameters of the commands, do this step:

1. Run these commands:

   ```powershell
   alcedo-cli --help
   alcedo-cli --json session list     # windows and background sessions that run now
   alcedo-cli schema                  # parameters and return values of each command
   ```

The terminal shows the help, the session list, or the parameters and return values of the commands.

### 3.2 Process photos in a background session

To process photos in batches without a window, do these steps:

1. Start a background session:

   ```powershell
   alcedo-cli session start --headless --project 'D:\Photos\Iceland 2026.alcd'
   ```

2. Call commands in this session. For example:

   ```powershell
   alcedo-cli --session <session-name> call search.query '{"text": "sunset by the sea"}'
   ```

3. When the work is complete, stop the session:

   ```powershell
   alcedo-cli --session <session-name> session stop
   ```

The commands run in the background session.

### 3.3 Take control of a window

To change photos in the Alcedo Studio window that is in use, do these steps. Get control before you make changes.

1. Get control:

   ```powershell
   alcedo-cli --session <session-name> call control.acquire '{"holder_name":"photo-assistant"}'
   ```

2. Call the edit commands.
3. When the edits are complete, release control:

   ```powershell
   alcedo-cli --session <session-name> call control.release '{}'
   ```

While the agent has control, the edit controls in the window are locked. Pan, zoom and the scopes are still available. The session card of the agent shows at the top of the background task island and of the **Background Tasks** dialog. The history marks each edit of the agent, with the note of the agent.

The **Stop the agent** button gets control back immediately.

### 3.4 Install the alcedo skill for an AI agent

The `alcedo` skill in the [alcedo-skills](https://github.com/zidage/alcedo-skills) repository describes these commands to an agent. The agent edits photos in a loop: render a preview, examine the image, adjust the parameters. The agent does not apply a fixed set of parameters. To install this skill, do this step:

1. Send "Install the skill zidage/alcedo-skills" to the agent. In Claude Code, you can also run these commands:

   ```text
   /plugin marketplace add zidage/alcedo-skills
   /plugin install alcedo@alcedo-skills
   ```

The agent can then use `alcedo-cli` to edit photos.

NOTE: The full command reference (in English) is in [the same repository](https://github.com/zidage/alcedo-skills/blob/main/skills/alcedo/references/README.md).

## 4 Parameters

### 4.1 Command groups

You call a command with `alcedo-cli call <command> '<JSON parameters>'`. For the full description of the parameters, use `alcedo-cli schema`. Table 1 gives the command groups.

**Table 1 Command groups**

| Group | Commands |
| --- | --- |
| Project | `project.create`, `project.open`, `project.save`, `project.close` |
| Project maintenance | `project.maintenance.scan`, `project.maintenance.findings`, `project.maintenance.remove_selected` |
| Library | `library.import`, `library.list`, `library.info`, `library.stats`, `library.rate`, `library.delete`, `library.thumbnail`, `library.thumbnails`, `library.selection.get`, `library.selection.set` |
| Color labels and Delete marks | `library.color_label`, `library.color_labels`, `library.color_label_name.set`, `library.delete_mark` |
| Collections | `library.folders`, `library.folder.create`, `library.folder.rename`, `library.folder.move`, `library.folder.delete`, `library.link` |
| Mounts | `library.mounts`, `library.mount`, `library.sync`, `library.unmount`, `library.mount.locate`, `library.mount.locate_photo`, `library.mount.remove_missing`, `library.mounts.wait_idle`, `library.volumes.arrived` |
| Edit | `editor.open`, `editor.close`, `editor.get`, `editor.set`, `editor.batch_set`, `editor.catalog`, `editor.actions`, `editor.history`, `editor.undo`, `editor.redo` |
| Nodes, curves, LUTs, films | `nodes.list`, `nodes.set_visibility`, `curve.presets`, `lut.list`, `film.list` |
| AI Denoise | `denoise.set`, `denoise.status` |
| Versions and presets | `versions.list`, `versions.create`, `versions.branch`, `versions.checkout`, `versions.rename`, `versions.remove`, `presets.list`, `presets.save`, `presets.apply` |
| Copy and paste | `adjustments.items`, `adjustments.copy`, `adjustments.paste` |
| Output | `render.preview`, `export.options`, `export.run`, `export.status` |
| Search and labels | `search.query`, `search.prewarm`, `labels.generate`, `labels.status`, `labels.cancel`, `labels.install_model`, `labels.activate_model` |
| Tasks and sessions | `tasks.list`, `tasks.wait`, `tasks.cancel`, `control.acquire`, `control.get`, `control.release`, `state.get`, `session.describe`, `session.ping`, `session.shutdown` |

### 4.2 Commands added in recent versions

Table 2 gives the commands that recent versions added.

**Table 2 Commands added in recent versions**

| Command | Description | Version |
| --- | --- | --- |
| `denoise.set` | Turns AI Denoise on or off for a photo | 0.3.7 |
| `presets.list`, `presets.save`, `presets.apply` | Agree with the presets in the Versions panel | 0.3.7 |
| `library.mount` and the other mount commands | Do the same operations as the menus of the **Disk** section | 0.3.7, 0.3.8 |
| `tasks.cancel` | Cancels a scan | 0.3.7, 0.3.8 |
| `library.folder.*`, `library.link` | Manage collections and link photos into a collection | 0.3.8 |
| `library.color_label`, `library.delete_mark` | Read and write color labels and Delete marks | 0.3.6 |
| `film.list` | Lists the films that Film Print can use | 0.3.5 |
| `render.preview` | Gives the original image with the develop settings of the original version of the photo. A comparison can then show the effect of the lens correction | 0.3.6 |

See also: [AI Features](../ai/overview.md), [Search](../ai/search.md), [Settings](../settings/preferences.md), [Terms](../glossary.md).
