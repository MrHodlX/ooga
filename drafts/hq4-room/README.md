# HQ 4 bedroom, a draft in the shared room format

A test case for the draft personal room format (`obl-interior-1`, `docs/personal-room-format.md` in
[OogaBoogaX/oogaboogaland](https://github.com/OogaBoogaX/oogaboogaland)), from draft PR
[#1822](https://github.com/OogaBoogaX/oogaboogaland/pull/1822). It is **not published**: `ooga.json` does not name this
folder and the island does not read it.

| File | What it is |
|---|---|
| `room.json` | the room as plain data |
| `review/HQ-13.json` | the format's own report at HQ-13: 0 clearance flags |
| `review/HQ-4.json` | the owner check at HQ 4 itself (`0,-7,23.25`): 0 clearance flags; the file is over the publication limits |
| `review/HQ-13-portrait-119.json` | the same room with the portrait opening 119° instead of 100°: 2 flags |
| [`small/`](small/README.md) | a small edition that fits the publication limits, now redesigned as a lake cabin |
| `pictures/` | `editor-day`, `editor-night` and `editor-turned` come from `interior-preview.mjs` at HQ 4; the rest use the same detached editor with the camera inside the room (`window`, `couch`, `tv` and `bed` were taken before the bear trap was added) |

**Cost:** 39,271 of 40,000 vertices, 24,998 of 30,000 faces, 48,640 of 60,000 triangles, 65,457 of 65,536 picture pixels,
1,782 of 2,048 KB, 33 parts.

**Checks made** with rock `dc7c73863b5397c3c7314c82135221adea8c5a85`, from an `oogaboogaland` checkout:

```sh
node scripts/room-format.mjs <this folder>/room.json
node scripts/interior-preview.mjs HQ-13 <this folder>/room.json untracked/hq13
node scripts/interior-preview.mjs --review 0,-7,23.25 <this folder>/room.json untracked/hq4
```

**The 119° case:** the portrait and its picture each need their own turn, `turn-portrait` and `turn-portrait-picture`.
Change both from `"yaw":1.75` (100°) to `"yaw":2.0734511513692637` (119°). The swing then
passes through the space kept for a seat on the couch beside it, `couch-3`.

**Too big to publish:** the publication pilot allows 96 KiB, 24 meshes and 8,000 triangles. This is a detached review
file only; [`small/`](small/README.md) is the edition that fits.

**Not checked:** the full 3.5 m window (the preview draws a smaller one), walking, occupancy, an Ooga asleep in this
bed, and phones. The number on the flap board and the TV are still pictures; nothing here is live.
