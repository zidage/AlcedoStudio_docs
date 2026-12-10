---
sidebar_position: 8
---

import {ComparisonMock} from '@site/src/components/AppMocks';

# A/B Comparison

Before 0.3.8, you couldn't zoom or pan during a comparison. Now A and B show directly in the editor viewport, and zoom, pan, actual pixels and fit to window all work as usual. So you can set both sides to 100% and compare the sharpness and noise of the same leaves.

---

## Open a comparison

- Click **Compare** at the top left of the viewport: A is "Unadjusted", B is "Current working state".
- Click **Compare** on the **Versions** page of the tool rail: use this to compare two versions.

Once the comparison is open, the stack on the right switches to the **Compare** page.

<ComparisonMock />

| Control | Options |
| --- | --- |
| A, B | Unadjusted, Current working state, or any version (the current version shows as "Name (working state)") |
| Display | **Divider** (default) or **Complete images** |
| Direction | **Left/right** (default) or **Top/bottom** |
| Swap A and B | Swaps the two sides |
| Close | Leaves the comparison; you can also press `Esc` |

Both sides use the demosaic, highlight reconstruction and lens settings of the current photo, and each keeps its own white balance and adjustments. "Unadjusted" is the imported image decoded with these settings and no adjustments.

### Divider

Drag the divider to compare the same spot. Once the divider has focus, you can use the keyboard:

| Key | Moves it by |
| --- | --- |
| `←` / `→` (or `↑` / `↓`) | 1% |
| `Shift` + arrow key | 10% |
| `Home` / `End` | To the far left (top) / far right (bottom) |

### Scopes and the color probe

During a comparison, each scope card has an **A / B** switch in its title, and the color probe readout shows the values of both sides. See [Inspect Cards and Color Probe](./inspect-and-probe.md).

---

## Limits

- You can't change parameters or use the white balance eyedropper during a comparison.
- You can't compare when the display transform outputs HDR (PQ or HLG).

---

Next: [Export](../export/workflow.md).
