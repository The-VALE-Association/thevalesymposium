# Event photos

Optimised event photos (≈1600 px long edge, EXIF stripped) used across the site.
They are referenced directly from `index.html` via `<img src="/photos/…">` tags –
in the full-bleed establishing shot straight after the hero (`.showcase`), the
programme beats (`#day`), the People section (`#people`), and the photo montage
before the registration section (`.room`).

| Filename       | Photo                                                                   |
| -------------- | ----------------------------------------------------------------------- |
| `notes-01.jpg` | Three participants, orange lanyards, red curtain (montage)              |
| `notes-02.jpg` | Speaker presenting the programme to the room (establishing shot, top)    |
| `notes-03.jpg` | "Key Values" mind-map on paper (Day · deep-end beat)                    |
| `notes-04.jpg` | Participant writing mid-workshop (People)                               |
| `notes-05.jpg` | Table of participants laughing (Day · midday beat)                      |
| `notes-06.jpg` | Baby Boomer → Gen Z skit on stage (People)                              |
| `notes-07.jpg` | The VALE team applauding, red lecture hall (Day · morning beat)         |
| `notes-08.jpg` | Two people celebrating in snowfall (montage)                            |
| `notes-09.jpg` | Quiet participant writing at a table (People)                           |
| `venue-snow.jpg` | School sign under snowy pine branches (Venue, left)                  |
| `venue-summer.jpg` | School building and main entrance, summer (Venue, centre)          |
| `venue-cafeteria.jpg` | The school's Cafétéria interior (Venue, right)                  |

To swap a photo, overwrite the file (keep the name) or update the `src` in
`index.html`. Fine-tune the visible crop with the inline
`style="object-position: X% Y%"` on the corresponding `<img>`.
