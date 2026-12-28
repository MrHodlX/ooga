# HQ 4 bedroom, small edition: the lake cabin

A warm timber cabin after pond hockey, built to fit the publication pilot's limits. Also **not published**: `ooga.json`
does not name this folder and the island does not read it.

| | This file | Limit |
|---|---:|---:|
| Bytes | 98,266 | 98,304 |
| Parts | 32 | 32 |
| Meshes | 12 | 24 |
| Triangles | 3,403 | 8,000 |

**What it uses:** four seats (three on the couch and the desk chair), two turns (the TV and the portrait, which hides a
wall safe), two swaying flames, a plank floor laid as floor art, and two small additive pictures (320 pixels in all) for
the pools of lamplight.

**Changed on 27 December 2026:** the couch has sloped backs, rounded arms and seams; the wall lamps have shades, with a
green one at the desk; the floor has mixed boards and grain; low panelling and a sill close the room round the window; and
a paddle and a hatchet hang on the walls. The seats, turns and layout are as they were in the
[first version](https://github.com/MrHodlX/ooga/tree/74aac6fc69a36ab5b8fa614aee25d1d5802ff0a0/drafts/hq4-room/small).

**Checks made** with rock `3e295d929269bdf47f6d21dd819f85b25809f89c`:

- `scripts/room-format.mjs --portable` accepts it.
- `scripts/interior-preview.mjs --review` gives 0 clearance flags at HQ 4 (`0,-7,23.25`) and at HQ-13. The reports are
  in `review/`.

**Checks made** with rock `70f1f737ef09be3afa883a56b9793a87542aa89c`:

- `scripts/interior-preview.mjs --review` draws every view at both doors, with 0 clearance flags there too. That copy
  gives the preview 100 seconds to draw instead of 30, for a slow computer.
- `test/room-art-pilot.mjs` passes at both of its rooms.
- In a local copy of the game, with this file at HQ-13: SIT worked on all four seats, TURN worked on the TV and the
  portrait, and the console stayed clean.

**Pictures:** `editor-day` and `editor-night` come from the review at HQ 4. The rest were taken in that local copy of the
game at HQ-13, at 20:00 (`door-day` at 12:00).

**Different from the [full draft](../README.md):** a stove takes the place of the wardrobe, and the walls, floor and
lighting are new.

**Not checked:** a second player, an Ooga asleep in this bed, and phones.
