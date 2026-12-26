# HQ 4 bedroom, small edition: the lake cabin

A warm timber cabin after pond hockey, built to fit the publication pilot's limits. Also **not published**: `ooga.json`
does not name this folder and the island does not read it.

| | This file | Limit |
|---|---:|---:|
| Bytes | 98,298 | 98,304 |
| Parts | 32 | 32 |
| Meshes | 11 | 24 |
| Triangles | 3,579 | 8,000 |

**What it uses:** four seats (three on the couch and the desk chair), two turns (the TV and the portrait, which hides a
wall safe), two swaying flames, a plank floor laid as floor art, and two small additive pictures (320 pixels in all) for
the pools of lamplight.

**Checks made** with rock `70f1f737ef09be3afa883a56b9793a87542aa89c`:

- `scripts/room-format.mjs --portable` accepts it.
- `scripts/interior-preview.mjs --review` gives 0 clearance flags at HQ 4 (`0,-7,23.25`) and at HQ-13. The reports are
  in `review/`.
- `test/room-art-pilot.mjs` passes at both of its rooms.
- In a local copy of the game, with this file at HQ-13: SIT worked on all four seats, TURN worked on the TV and the
  portrait, and the console stayed clean.

**Pictures:** `editor-day` and `editor-night` come from the review at HQ 4. The rest were taken in that local copy of the
game at HQ-13, at 20:00 (`door-day` at 12:00).

**Different from the [full draft](../README.md):** a stove takes the place of the wardrobe, and the walls, floor and
lighting are new.

**Not checked:** a second player, an Ooga asleep in this bed, and phones.
