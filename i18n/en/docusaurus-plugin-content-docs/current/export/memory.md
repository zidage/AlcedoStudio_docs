---
sidebar_position: 2
title: Export memory guide
description: Check the memory needed for an export by edit, source resolution and output color.
---

import ExportMemory from '@site/src/components/ExportMemory';

Choose an edit and the **source resolution**. Select the cell where your GPU memory and system RAM meet. A smaller output size still requires a full-resolution render.

This table simulates a single export on a discrete GPU with a development build of AltRaw. Drivers, other applications and edits can change the result. The estimates do not apply to unified memory or older releases.

<ExportMemory />

## Read the result

- **Fits** means the simulation needs no transfers to system RAM. **Uses swap** means the automatic cap is sufficient. Keep the automatic setting in both cases.
- For a **swap limit**, check the tested cap below the table. Make sure enough system RAM is available. The cap does not reserve that much RAM.
- A **VRAM limit** means the data that must stay on the GPU at one step exceeds the budget. A **RAM limit** means normal system allocations exceed the budget. Raising the swap cap alone cannot resolve either limit. The shortfall applies only to the first blocked step.
- The table uses the reduced budget. The detail shows the standard result when it differs. Peaks refer to the tested cap. VRAM and RAM can peak at different times.

The table assumes a fixed budget. In a 60 MP test with nested Mixers, a mask and Film Print, the driver reduced the VRAM budget during rendering. The simulation found room for swap, but the export stopped before the first transfer. If this happens, check the stage and the shortfall in the export queue.

## How nodes affect memory

Exposure nodes in series can alternate between two grade buffers. Adding more of these nodes mostly adds computation. Masks, sharpening and Film Print need extra working space.

Parallel branches need to keep their results until the mix, even if they run in sequence. Compare eight exposure nodes in series with two parallel branches on the same machine.

## Simulation settings

- Full-resolution Bayer RAW with LMMSE and ALDRT by default. AI Denoise uses a DirectML estimate with 1536-pixel tiles unless the edit specifies another size. Memory pressure determines whether the model stays loaded after inference.
- When enough VRAM is available, the queue keeps temporary storage for reuse. Under pressure, AltRaw checks the current photo again with independent allocations. It releases completed work and keeps the images that later steps still need.
- Nested Mixers include two Mixers, exposure, a radial mask and sharpening on one branch. Film Print uses 5207 and 2383. Every nested Mixer edit with film also includes output sharpening.
- The standard budget assumes the driver offers 87.5% of VRAM and half the system RAM is available. Each budget has a 512 MiB reserve. The table sets aside another 5% of installed VRAM (at least 256 MiB) and 512 MiB of RAM.
- Automatic swap allows the smaller of 4 GiB and one eighth of system RAM. The simulation adds 25% to a feasible swap peak, rounds up to a multiple of 256 MiB and checks the resulting cap again.
- The estimate covers prepared pixels through readback. It excludes file decoding, resizing and encoding. Swap uses system RAM. It does not count the disk page file as available RAM.
