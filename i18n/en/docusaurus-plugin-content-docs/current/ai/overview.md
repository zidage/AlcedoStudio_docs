---
sidebar_position: 1
---

# AI Features

## 1 Scope

This page gives the AI features of Alcedo Studio and the pages that describe each feature. This page applies to Alcedo Studio 0.3.8.

## 2 Overview

### 2.1 Types of features

The AI features of Alcedo Studio are of two types:

- Models that run on the local computer. These models select areas, remove noise and find photos.
- External AI agents. These agents operate Alcedo Studio through `alcedo-cli`.

An AI agent is an AI program that runs outside Alcedo Studio and sends commands through `alcedo-cli`. For the definitions of the terms, refer to [Terms](../glossary.md).

### 2.2 Local models

Table 1 gives the features of the local models.

**Table 1 Features of the local models**

| Feature | Description | Page |
| --- | --- | --- |
| AI Mask | Selects the subject, the background, the sky, people, or an object that you click, draw a box around or paint over | [Nodes, Masks and AI Masks](../editing/nodes-and-masks.md) |
| AI Denoise | Removes the noise of a Bayer RAW photo and does the demosaic in one operation | [RAW Decode, AI Denoise and Geometry](../editing/raw-and-geometry.md) |
| Natural language search | Finds photos with a sentence that describes the image | [Search](./search.md) |
| AI labels | Generates content labels for photos. You use these labels to filter photos | [AI Labels](./label-generation.md) |

These models run on the local computer. The photos are not uploaded. The installer does not include the models.

The Linux version of 0.3.8 does not have these features.

### 2.3 Agents and alcedo-cli

With `alcedo-cli`, a script or an AI agent can do the operations of the interface. These operations are: open a project, import, rate, read and write all adjustments, render a preview and export.

An agent works in one of two modes:

- Batch work in a background session without a window.
- Control of the window that is in use.

While the agent has control, the edit controls are locked. Pan, zoom and the scopes are still available.

With the `alcedo` skill from [alcedo-skills](https://github.com/zidage/alcedo-skills), an agent edits photos in a loop: render a preview, examine the image, adjust the parameters. For more information, refer to [alcedo-cli](../automation/cli.md).

### 2.4 Advanced Content Analysis

Version 0.3.5 removed Advanced Content Analysis. This feature sent photos to a cloud language model for analysis. The analysis results from before this change stay in the project.

## 3 Prerequisites

Before you use a feature of the local models, download the related model in **Settings > AI Models**. Refer to [AI Models](./model-management.md).

## 4 Procedures

### 4.1 Get control back from an agent

To get control back after an agent took control of the window, do this step:

1. Click **Stop the agent**.

Control goes back to the user immediately. The edit controls are unlocked.

### 4.2 Delete the saved AI keys

If you saved an API key for Advanced Content Analysis, we recommend that you delete the key. To delete the key, do these steps:

1. Open **Settings > Saved AI Keys**.
2. Delete the saved API key.

The API key is deleted from the local computer.

See also: [AI Models](./model-management.md), [AI Labels](./label-generation.md), [Search](./search.md), [alcedo-cli](../automation/cli.md).
