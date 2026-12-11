---
sidebar_position: 3
---

# AI Models

## 1 Scope

This page gives the procedures to download, update, remove and activate AI models in **Settings > AI Models**. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

The AI features of Alcedo Studio run on the local computer. The installer does not include the models. Each model has its own license and size, and you decide which models to install. You manage all models on one page, **Settings > AI Models**. Table 1 gives the purpose of each model.

**Table 1 AI models and their purposes**

| Model | Purpose |
| --- | --- |
| AI Mask | [Nodes, Masks and AI Masks](../editing/nodes-and-masks.md): selects the subject, people and the sky. It also selects objects that you click, draw a box around or paint over |
| AI Denoise | [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md): removes the noise of Bayer RAW photos and does the demosaic. On Windows, it needs a graphics card with Direct3D 12 support. On a Mac, it needs Apple Silicon |
| CLIP | [Search](./search.md) and [AI Labels](./label-generation.md) |

The **Settings > AI Models** page has three parts:

- **Model folder**: at the top of the page. This is the folder for the AI Mask, AI Denoise and content recognition models.
- **Editor Models**: the cards of the AI Mask and AI Denoise models.
- **Content Recognition (CLIP)**: the cards of the CLIP models.

The AI models load on demand. A model loads when you use it. The model is released after a period without use.

The Linux version of 0.3.8 does not have these AI features.

## 3 Prerequisites

- An internet connection is necessary to download a model.
- Open a project before you activate a CLIP model.

## 4 Procedures

### 4.1 Change the model folder

To keep the models at a different location, do these steps:

1. In **Model folder**, click **Change folder…**.
2. Select the new folder.

Models that you download after this change go into the new folder. The installed models do not move to the new folder.

The **Open in File Explorer** button (**Open in Finder** on macOS) opens the model folder.

### 4.2 Read the installed models again

After you copy model files into the model folder manually, do this step:

1. In **Model folder**, click the refresh button.

The page reads the installed models again.

### 4.3 Download or update an editor model

To install, update or repair the AI Mask or AI Denoise model, do these steps:

1. In **Editor Models**, find the model card. The card shows the model description, the license, the size, the status and one action button.
2. Click the action button that agrees with the status of the card. Refer to Table 2.

During the download, the card stays at its position and shows the progress.

The **Check again** button refreshes the list of available models.

:::caution[CAUTION]
Read the model information and the download statement before commercial use. The license of the training data of the sky model is not clear. The download statement is also in **Settings > About > AI model download statement**.
:::

The AI models that Alcedo Studio downloads are released under GPL-3.0.

### 4.4 Remove an editor model

To remove the AI Mask or AI Denoise model, do these steps:

:::caution[CAUTION]
Remove an editor model only when you do not need it. After you remove the AI Denoise model, photos with AI Denoise show an error until you download the model again. After you remove the AI Mask model, the AI Mask tool cannot make new AI masks. The saved AI masks are in the project and do not change.
:::

1. On the card of a model that is installed and current, click the remove button.
2. In the confirmation dialog, confirm the removal.

The model files are removed from the model folder.

### 4.5 Download and activate a CLIP model

To use natural language search or AI labels, do these steps:

Prerequisite: A project is open.

1. In **Content Recognition (CLIP)**, select a download source in **Source**: **HF Mirror**, **Hugging Face**, **Sufy CDN** or **Custom**. For **Custom**, type the custom address.
2. On the model card, click **Download**.
3. When the download is complete, click **Activate**.

The card shows **Active in this project**. The model is available in the current project.

NOTE: Each project has its own active model. Table 3 gives the available CLIP models.

## 5 Parameters

**Table 2 Status and action button of an editor model card**

| Status | Action button |
| --- | --- |
| **Not installed** | **Download** |
| **Downloading… N%** | You can cancel the download |
| **Installed and current** | You can remove the model |
| **Update available** | **Update** |
| **Repair required: installed files differ from the package** | **Repair** |
| **Not completed** | **Retry** |

A CLIP model maps photos and text into the same space. Alcedo Studio uses this space for natural language search and to generate content labels.

**Table 3 Available CLIP models**

| Model | Description |
| --- | --- |
| **MobileCLIP2** | A fast image-text model from Apple |
| **Jina CLIP v2** | A multilingual model from Jina AI. It supports 89 languages |
| **SigLIP2** | A multilingual vision-language encoder from Google |

## 6 Troubleshooting

If a search gives no results after you change to a different project, make sure that the current project has an active CLIP model. If the project has no active model, do step 3 of 4.5 to activate a model.

See also: [AI Labels](./label-generation.md), [Search](./search.md), [AI Features](./overview.md), [Terms](../glossary.md).
