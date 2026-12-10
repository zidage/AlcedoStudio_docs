---
sidebar_position: 1
---

# AI Features

AI in Alcedo Studio comes in two kinds. One kind is the models that run on your computer and help you select areas, denoise and find photos. The other kind is external AI agents that operate Alcedo Studio through `alcedo-cli`.

---

## Local models

| Feature | What it does | Page |
| --- | --- | --- |
| AI Mask | Selects the subject, background, sky, people, or an object you click, box or paint over | [Nodes, Masks and AI Masks](../editing/nodes-and-masks.md) |
| AI Denoise | Denoises and demosaics a Bayer RAW in one step | [RAW Decode and AI Denoise](../editing/raw-and-geometry.md) |
| Natural language search | Finds photos from a sentence that describes the picture | [Search](./search.md) |
| AI labels | Generates content labels for photos, for filtering | [AI Labels](./label-generation.md) |

All of these models run on your computer, and your photos aren't uploaded anywhere. You first download the models in `Settings > AI Models`; see [AI Models](./model-management.md). The Linux version doesn't have these features yet.

---

## Agents and alcedo-cli

`alcedo-cli` lets a script or an AI agent do what you can do in the interface: open a project, import, rate, read and write any adjustment, render a preview, export. An agent can batch-process in a background session with no window, or take over the window you're using. While it has control, your editing controls are locked, but you can still pan, zoom and look at the scopes. Click **Stop the agent** to take control back at once.

With the `alcedo` skill from [alcedo-skills](https://github.com/zidage/alcedo-skills), an agent can retouch in a loop: render a preview, look at the image, adjust parameters. See [alcedo-cli](../automation/cli.md).

0.3.5 removed Advanced Content Analysis (which sent photos to a cloud language model for analysis). Existing analysis results stay in the project. If you saved API keys for it, delete them in `Settings > Saved AI Keys`.
