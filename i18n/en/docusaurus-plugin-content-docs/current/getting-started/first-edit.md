---
sidebar_position: 3
---

# Your First Edit

This page takes one RAW photo through the whole process: create a project, import, adjust, compare, export. Pick a photo you know well, ideally one where you know how it "should" look. That way you can judge the change at every step.

---

## 1. Create a project

1. Start Alcedo Studio and click **New Project…** on the welcome screen.
2. Enter a project name, choose a folder and click **Create Project**.

Alcedo Studio creates an `.alcd` file in that folder and opens the Library. The project records only the paths of the photos and your edits. The source files stay on disk as they are.

## 2. Import a photo

Click **Import** at the bottom of the sidebar, choose **Import Images...** and pick a RAW. You can also drag files from File Explorer or Finder straight onto the Library grid.

The import runs in the background, and the task island on the toolbar shows the progress. When the thumbnail appears, double-click it to open the Editor.

If you want to add a whole folder to the project, read [Import, Mount and Organize](../library/import-and-organize.md). Import and mount are two different relationships, and it's worth a minute to learn the difference before you choose.

## 3. Check the RAW decode

Switch the stack on the right to **RAW Decode**:

- **White Balance**: "As Shot" by default. If the photo has a color cast, click the eyedropper next to the title (or press `W`), then click a spot in the photo that should be neutral grey. The mode changes to "Custom" and sets temperature and tint in one go.
- **Lens Calibration**: turn on **Enable Lens Calibration**. "Auto-detect lens" finds a profile from the lens name and focal length in the EXIF.
- **Method**: leave it on **Auto**. Bayer sensors use LMMSE, and Fujifilm X-Trans uses Neural.
- **AI Denoise**: turn it on for high-ISO photos or photos where you'll lift the shadows a lot. The first time, download the model in `Settings > AI Models`. See [RAW Decode and AI Denoise](../editing/raw-and-geometry.md).

## 4. Adjust the tone

Switch to **Tone**. RAW photos imported since 0.3.6 already carry the "Cl. Digit" tone curve, so the image looks fairly bright straight away. From there:

1. Set the overall brightness with **Exposure** first. The slider goes from −5 to +5 EV; typing a value reaches ±10 EV.
2. Pull **Highlights** negative to bring the sky back, and push **Shadows** positive to lift the dark areas. Highlights go down to −150 and Shadows up to +150, for high-contrast scenes.
3. **Whites / Blacks** act only on the neutral-grey side, up to 3 stops, and set the two ends of the image.
4. For more specific contrast, add points on the **Tone Curve**. Right-click a point to delete it.

Double-click any slider to return it to its default. You can also click the value and type a number.

## 5. Adjust the color

Switch to **Look**:

- **White Balance** (this group is in the grading node and uses CAT02) suits creative warm or cool shifts, such as making dusk bluer.
- **Saturation** and **Vibrance**. Newly imported photos start with Saturation at +15 to go with ALDRT.
- **Selective Color** has eight bands: Red, Orange, Yellow, Green, Aqua, Blue, Purple, Magenta. For skin tones, Orange is usually enough.
- **Color wheels**: Shadows (Lift), Midtones (Gamma), Highlights (Gain), Offset.

Watch the histogram card on the left as you adjust. Move the pointer over the photo and the row above the filmstrip shows the RGB values of that point. Press `P` to pin the point; after that you can see how its values change with every adjustment. See [Inspect Cards and Color Probe](../editing/inspect-and-probe.md).

## 6. Make a comparison

Click **Compare** at the top left of the viewport. A is "Unadjusted", B is "Current working state", and a divider you can drag sits between them. You can still zoom and pan while comparing; press `Ctrl+1` for actual pixels. Press `Esc` or click **Close** to return to editing.

To keep two treatments side by side, open **Versions** on the tool rail, click **Branch from current commit**, and try another style in the new version. You can compare versions too. See [History, Versions and Presets](./edit-history-and-versions.md).

## 7. Rate it

Press `1` to `5` to rate the current photo, and `0` to clear the rating. You can also click the stars on the filmstrip title bar.

## 8. Export

1. Right-click the photo in the filmstrip or the Library and choose **Add to > Export Queue**. Or click **Add to Export Queue** at the bottom of the Library inspector; it switches straight to the **Export** page.
2. Choose one under **Preset**, such as "Web" or "16-bit TIFF".
3. Choose a folder under **Destination** and click **Export N Files**.

The export runs in the background, so you can go on to the next photo. See [Export](../export/workflow.md) for details.
