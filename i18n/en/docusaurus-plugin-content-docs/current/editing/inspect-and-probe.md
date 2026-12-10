---
sidebar_position: 4
---

import {InspectCardsMock, ColorProbeMock} from '@site/src/components/AppMocks';

# Inspect Cards and Color Probe

Your eyes get fooled by the monitor, the room light and the photo you looked at just before. 0.3.8 adds Inspect cards on the left of the editor and a color probe readout row above the filmstrip. The cards show the distribution across the whole image; the probe shows the values at one point. Both update live with every adjustment you make.

---

## Inspect cards

The **Inspect** button on the tool rail turns this set of cards on and off. It doesn't affect pages such as History and Versions, and you can have both open at the same time.

<InspectCardsMock />

There are five kinds of card:

| Card | What it shows |
| --- | --- |
| Navigator | The whole photo. When you zoom in, a box marks the region the viewport shows. Click to move the view there, drag the box to pan, and scroll to zoom around the pointer |
| Histogram | The distribution of the three RGB channels, filled and on a square-root scale, so one tall peak doesn't flatten everything else |
| Waveform | The horizontal axis is the horizontal position in the image; the vertical axis is the display-encoded RGB value, 0 at the bottom and 1 at the top, with guide lines at 25%, 50% and 75% |
| RGB Parade | The three channels of the waveform drawn side by side, one column each for red, green and blue, so you can compare the heights of the channels |
| Vectorscope | The distribution of hue and saturation, in a square. Click `1×` at the right of the title to switch to `2×`, which makes low-saturation images easier to read |

Card rules:

- Up to three cards, each type at most once. The default is Navigator plus Histogram.
- Click a card title to change its type. Drag the handle on the left to reorder. The right of the title has buttons to fold or close the card.
- With fewer than three cards, a dashed **Add** row shows at the bottom.
- The set of cards is a global setting. It stays the same when you change photos or projects.

A strip of photo information is fixed above the cards: the file name (with a lighter extension), camera, focal length, aperture, shutter speed, ISO and lens.

### Cards during a comparison

When a comparison is open, each scope card gets an **A / B** switch in its title, which sets the side the card reads. The default is B. The Navigator always shows A.

You can put the waveform of A on one card and the waveform of B on another, and compare how the same part of the image changed, one above the other.

---

## Color probe

Move the pointer over the photo, and the row above the filmstrip shows the color under the pointer: a swatch plus R, G and B values from 0 to 255. The values are display-encoded, which means they are the values your screen actually shows for that pixel. The same point is also marked on each scope card and on the tone curve.

<ColorProbeMock />

| Key | What it does |
| --- | --- |
| `P` | Pins the point under the pointer, up to four |
| `Shift+P` | Clears all pins |
| `Alt+P` | Turns the color probe off or on |

- A pin is a small numbered dot on the photo. In the readout row, pins come first in order of their numbers, each followed by an × that removes it. You can also right-click a pin on the photo to remove it.
- When there are already four and you press `P` again, the oldest one is replaced and keeps its number.
- Pins aren't saved in the project. They go away when you close the photo.
- The right end of the readout row shows hints for these keys. When space runs short, the hints first get shorter, then hide completely.

The probe is most useful when you watch one point while you adjust. For example, pin a point on a face, then drag Orange in Selective Color and watch how the gap between R and G changes. Or pin the brightest part of the sky and see how far the Highlights slider pulls it back from 255.

### The probe during a comparison

When a comparison is open, each readout shows both the A and the B values, each labeled with its side.

### Marks on the tone curve

The tone curve panel also draws the probe points and shows their **In** and **Out** values on the curve in EV. This tells you directly which part of the curve the point falls on, and whether a control point you add will move it.

---

Next page: [LUT Library](./lut-library.md).
