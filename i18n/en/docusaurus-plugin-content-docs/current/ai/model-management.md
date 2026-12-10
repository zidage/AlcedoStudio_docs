---
sidebar_position: 3
---

# AI Models

All the AI features of Alcedo Studio run on your computer, but the models don't ship with the installer: each model has its own license and size, and you decide which ones to install. They're all on one page, `Settings > AI Models`.

| Model | Where it's used | Runs on |
| --- | --- | --- |
| AI Mask | [AI Mask](../editing/nodes-and-masks.md): selects the subject, people, sky, and objects you click, box or paint over | ONNX Runtime |
| AI Denoise | [RAW Decode](../editing/raw-and-geometry.md): denoises and demosaics Bayer RAW | DirectML on Windows, Core ML (Neural Engine) on Apple Silicon |
| CLIP | [Search](./search.md) and [AI Labels](./label-generation.md) | ONNX Runtime |

The Linux version doesn't have these AI features yet.

---

## Model folder

The **Model folder** at the top of the page holds the AI Mask, AI Denoise and content recognition models.

- **Change folder…**: moves to a different location. Models you've already installed aren't moved there.
- **Open in File Explorer** (**Open in Finder** on macOS).
- The refresh button reads the installed models again, for example after you copy model files in by hand.

---

## Editor models

The **Editor Models** group holds AI Mask and AI Denoise. Each card shows the model description, license, size, status and one action button.

| Status | Button |
| --- | --- |
| Not installed | Download |
| Downloading… N% | You can cancel |
| Installed and current | You can remove it |
| Update available | Update |
| Repair required: installed files differ from the package | Repair |
| Not completed | Retry |

The card stays in place while it downloads. **Check again** refreshes the list of available models.

Alcedo Studio asks you to confirm before it removes a model. After you remove the AI Denoise model, photos with AI Denoise on show an error until you download it again. After you remove the AI Mask models, the AI Mask tool can't make new AI masks. AI masks you've already saved are stored in the project and aren't affected.

The license of the sky model's training data is unclear. Read the model information and the download statement before commercial use. You can also read the download statement in `Settings > About > AI model download statement`. The AI models that Alcedo Studio downloads are released under GPL-3.0.

---

## Content Recognition (CLIP)

A CLIP model maps photos and text into the same space. Alcedo Studio uses it for natural language search and for generating content labels. You can choose:

- **MobileCLIP2**: a fast image-text model from Apple
- **Jina CLIP v2**: a multilingual model from Jina AI that supports 89 languages
- **SigLIP2**: a multilingual vision-language encoder from Google

Steps:

1. Under **Source**, pick one: HF Mirror, Hugging Face, Sufy CDN, or a custom address.
2. Click **Download** on the model card.
3. Open a project and click **Activate**. Once the card shows "Active in this project", you can use it.

Each project has its own active model. So if search finds nothing after you switch projects, first check whether this project has an active model.

AI models load on demand: they load when you use them and are released after they sit idle for a while.

---

Next: [AI Labels](./label-generation.md) and [Search](./search.md).
