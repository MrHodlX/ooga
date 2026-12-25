# HQ 4 bedroom, a draft in the shared room format

A test case for the draft personal room format (`obl-interior-1`, `docs/personal-room-format.md` in
[OogaBoogaX/oogaboogaland](https://github.com/OogaBoogaX/oogaboogaland)), from draft PR
[#1822](https://github.com/OogaBoogaX/oogaboogaland/pull/1822). It is **not published**: `ooga.json` does not name this
folder and the island does not read it.

| File | What it is |
|---|---|
| `room.json` | the room as plain data |
| `review/HQ-13.json` | the format's own report at HQ-13: 0 clearance flags |
| `review/HQ-13-portrait-119.json` | the same room with the portrait opening 119° instead of 100°: 2 flags |
| `pictures/` | `editor-day`, `editor-night` and `editor-turned` come from `interior-preview.mjs`; the rest use the same detached editor with the camera inside the room |

**Cost:** 39,305 of 40,000 vertices, 24,827 of 30,000 faces, 48,328 of 60,000 triangles, 65,457 of 65,536 picture pixels,
1,777 of 2,048 KB, 32 parts.

**Checks made** with rock `2ea704fccab91c6146c5b9dad70c1b2b65d4915c`, from an `oogaboogaland` checkout:

```sh
node scripts/room-format.mjs <this folder>/room.json
node scripts/interior-preview.mjs HQ-13 <this folder>/room.json untracked/hq4
```

**The 119° case:** the portrait and its picture each need their own turn, `turn-portrait` and `turn-portrait-picture`.
Change both from `"yaw":1.75` (100°) to `"yaw":2.0734511513692637` (119°). The swing then
passes through the space kept for a seat on the couch beside it, `couch-3`.

**Not checked:** the room at HQ 4 itself (the tool does not take that key), walking, occupancy, an Ooga asleep in this
bed, and phones. The number on the flap board and the TV are still pictures; nothing here is live.
