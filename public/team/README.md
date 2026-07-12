# Team portraits

Portraits for the "Organising team" section (`#team` in `index.html`).

The real photos live here as optimised JPGs (~1000 px long edge, ~60–100 KB
each, EXIF-normalised). They are referenced directly from `index.html`, e.g.
`<img src="/team/erik.jpg" …>`.

| Person                   | File          |
| ------------------------ | ------------- |
| Erik Sundberg            | `erik.jpg`    |
| Markéta Forejtová        | `marketa.jpg` |
| George Juan Deamer Roda  | `george.jpg`  |
| Louisa Richter           | `louisa.jpg`  |
| Mario David Tabares      | `mario.jpg`   |
| Lotta Oswald             | `lotta.jpg`   |

## Swapping / re-cropping

- To replace a photo, overwrite the file (keep the name). Keep it optimised –
  a ~1000 px long edge at ~80 % JPEG quality is plenty for these cards.
- The cards are a fixed **4:5** crop via `object-fit: cover`. Fine-tune which
  part of the photo shows with the inline `style="object-position: X% Y%"`
  on that person's `<img>` – lower `Y%` pulls the visible crop upward (useful
  for full-length shots so the face isn't cut).
