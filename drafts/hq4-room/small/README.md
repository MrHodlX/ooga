# HQ 4 bedroom, small edition

The [full draft](../README.md) rebuilt to fit the publication pilot's limits. Also **not published**: `ooga.json` does not
name this folder and the island does not read it.

| | This file | Limit |
|---|---:|---:|
| Bytes | 98,049 | 98,304 |
| Parts | 32 | 32 |
| Meshes | 19 | 24 |
| Triangles | 3,668 | 8,000 |

There are no pictures, turns, seats or motions in `room-data.json`. It is passive decor only, the bear trap included.

**Checks made** with rock `dc7c73863b5397c3c7314c82135221adea8c5a85`:

- `scripts/room-format.mjs --portable` accepts it.
- `scripts/interior-preview.mjs --review` gives 0 clearance flags at HQ 4 (`0,-7,23.25`) and at HQ-13. The reports are in
  `review/`. The day and night editor pictures were drawn at HQ 4.

**Different from the full draft:** simpler shapes throughout, a rug about 9 % shorter, planks that stop before the longest
shared entrance, a blanket that hangs over the foot and side of the bed, and a TV and portrait that stay still.

**Not checked:** walking, an Ooga asleep in this bed, and phones.
