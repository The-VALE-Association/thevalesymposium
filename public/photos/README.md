# Field-notes photos

Drop event photos into this folder with the exact filenames below and the
"Field notes" strip on the site picks them up automatically (no code changes,
no rebuild of markup — the frames show styled placeholder posters until a file
with the right name exists).

| Filename       | Suggested photo                                                        |
| -------------- | ---------------------------------------------------------------------- |
| `notes-01.jpg` | Three participants, orange lanyards, red curtain (Leadership Symposium) |
| `notes-02.jpg` | Facilitator presenting "Tonight's Programme" on screen to a full room   |
| `notes-03.jpg` | Hands drawing the "Key Values" mind-map on paper                        |
| `notes-04.jpg` | Participant in plaid shirt writing notes at a table                     |
| `notes-05.jpg` | Table of participants laughing over a flip-chart poster                 |
| `notes-06.jpg` | "Baby Boomer / Gen X / Gen Y / Gen Z" skit on stage                     |
| `notes-07.jpg` | The VALE team in green jumpers, red lecture-hall seats                  |
| `notes-08.jpg` | Two people celebrating in heavy snowfall                                |

Guidelines

- JPG, ~1600 px on the long edge, under ~400 KB each if possible (the frames
  render at roughly 340 × 450 px, portrait crop 3:4 works best).
- Any photo works in any slot — captions live in `index.html` (`.strip`), so
  reorder or reword there if you shuffle images.
- To add a ninth frame, copy one `<figure class="frame">…</figure>` block in
  `index.html` and point it at a new filename.
