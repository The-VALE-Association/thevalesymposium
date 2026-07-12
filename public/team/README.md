# Team portraits

Portraits for the "Organising team" section (`#team` in `index.html`).

The files currently in this folder are **placeholder monograms** (`.svg`). To
show the real photos, drop each person's image in here and update the matching
`src` in `index.html` (the section is near the bottom, just before the footer).

| Person                   | File          | `src` in index.html      |
| ------------------------ | ------------- | ------------------------ |
| Erik Sundberg            | `erik.jpg`    | `/team/erik.jpg`         |
| Markéta Forejtová        | `marketa.jpg` | `/team/marketa.jpg`      |
| George Juan Deamer Roda  | `george.jpg`  | `/team/george.jpg`       |
| Louisa Richter           | `louisa.jpg`  | `/team/louisa.jpg`       |
| Mario David Tabares      | `mario.jpg`   | `/team/mario.jpg`        |
| Lotta Oswald             | `lotta.jpg`   | `/team/lotta.jpg`        |

## Specs

- Portrait crop, roughly **4:5** (e.g. 800×1000 px). The cards use
  `object-fit: cover`, so any portrait works – it just crops to fit.
- Optimise to ~1200 px long edge and strip EXIF, like `public/photos/`.
- Fine-tune the visible crop with an inline `style="object-position: X% Y%"`
  on that person's `<img>` if a face sits too high or low.

Once every `.jpg` is in and the six `src` attributes point at them, the
placeholder `.svg` files can be deleted.
