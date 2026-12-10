---
sidebar_position: 4
---

import InterfaceMock from '@site/src/components/InterfaceMock';
import {LutBakeFlow} from '@site/src/components/SourceMocks';

# LUT Library

3D LUTs apply color transforms in a grading node. Alcedo Studio supports official LUT packages and imported `.cube` files, with controls for input encoding, output encoding, and strength

For a film look based on spectral data rather than a single lookup table, use **Display Transform > Film Print**. See [Film Simulation](./film-simulation.md).

---

## Official Film Packages & Custom Library Management

Official film simulation LUT packages can be downloaded in Settings. Their signatures are checked during installation:

<InterfaceMock kind="lut-packages" />

### 1. Downloading Official LUT Packages
1. Open `Settings > LUTs and Color Management` and find **Official LUT Packages**.
2. Each card represents an entire package, such as Spectral Film LUT or Spektrafilm LUT. A film stock such as Portra is an entry inside a package.
3. The card shows its upstream project, LUT count, revision, archive size, and installation status. Click Download, Update, or Repair as offered by that card.
4. Downloads are verified and installed in the library. Installed cards also provide Remove package; removing a package makes its LUTs unavailable to photos that use them.

The schematic shows two example package states. Counts, revisions, and sizes come from the package feed in the application.

### 2. Importing Custom `.cube` LUTs
To use your own commercial or custom grading `.cube` files:
1. Under `Settings > LUTs and Color Management`, find the path of the LUT library.
2. Click `Open in File Explorer` (or `Open in Finder` on macOS) to reveal the custom LUT directory.
3. Drop your `.cube` files or folders into the directory and click `Refresh`. Your custom LUTs will immediately appear under the `User` category in the browser.

---

## LUT Input & Output Color Space Encodings

Input and Output describe the encoding expected by the original LUT and the encoding it produces. These settings transform and resample the LUT itself.

<LutBakeFlow />

When preparation is needed, the application converts ACEScc/AP1 grid points into the selected input encoding, samples the original LUT, and converts the samples from the selected output encoding back to ACEScc/AP1. It bakes these operations into a composite LUT and caches it. A LUT already using the working encoding and a unit domain can use its original table directly.

During rendering, the grading pipeline samples this prepared LUT and mixes the result using Strength.

<InterfaceMock kind="lut-controls" />

### Recommended Encodings Guide
- **Official packages**: Check the individual LUT's documented or remembered encodings. Choose ACEScc for both only when that LUT expects it.
- **Cinema Camera Log LUTs (ARRI LogC3, Sony S-Log3, Canon Log 2)**:
  - **Input Encoding**: Set to the corresponding camera Log curve (e.g. `ARRI LogC3`).
  - **Output Encoding**: Choose the encoding specified by the LUT's documentation.
- **Other LUTs**: Choose the input and output encodings specified by the LUT's documentation. The two encodings may differ.
- **Remember for this LUT**: when you check it, the input and output encodings of this LUT are remembered and applied the next time you pick it. When you copy adjustments to other photos, the encodings go along too.

The input and output encoding dropdowns are searchable. 0.3.4 added 24 encodings, including Canon Log, Cineon, Apple Log 2, F-Log2 C, and ARRI LogC3 at more exposure indexes.

:::caution Strength Cannot Mask Encoding Mismatches
If applying a LUT produces unexpected contrast, check the required input and output encodings before adjusting Strength.
:::

---

## Browsing, Applying & Blending Strength

Open **LUTs** on the left tool rail of the editor. The left panel widens to 560 px so that the previews are easier to see:

<InterfaceMock kind="lut-browser" />

Each LUT card previews the LUT on the current photo as it looked **at import**, without your later edits. Both the grid view and the list view (since 0.3.7) show previews. The arrow keys move the selection in the grid.

1. **Search**:
   - Filter by Category, Source, Brand and Print.
   - Enter keywords (such as "Portra 400" or "5207") in the search bar.
   - Click the star icon to pin frequently used LUTs to your favorites.
2. **Apply**:
   - First select the node that should use the LUT, then click a LUT in the grid or list. Click the selected LUT again to remove it.
3. **Strength Blending**:
   - Adjust the **Strength** slider (0%–100%) in the right panel to linearly blend the results before and after the LUT.

---

Next: [Film Simulation](./film-simulation.md).
