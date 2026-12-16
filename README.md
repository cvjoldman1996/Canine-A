# CanisAtlas

An interactive canine anatomy atlas for veterinary students. Explore 332 entries across 12 body systems, compare related structures, and practise identification using diagrams or written clues. The internal organs view brings 21 structures together in a single projection.

## Run the app

Download this repository as a ZIP and extract it. Open [dist/index.html](dist/index.html) in a browser. Keep the other files in the same folders so the images and scripts load.

To serve the app locally with Python 3, run this command from the repository root.

```sh
python3 -m http.server 8000 --directory dist --bind 127.0.0.1
```

Open [the atlas](http://127.0.0.1:8000/) in a browser. All app assets are included. No build step or API key is needed.

## Study the shoulder

1. Choose **Muscular**, then select **Trapezius**.
2. Open **Identify** to compare the cervical and thoracic fibres. The historical close-up faces right.
3. Choose **Compare** to examine the origin, insertion and nerve supply of either part alongside another muscle.
4. Use **Quiz** to test recognition. Bookmarks are stored in your browser.

## Source files

| Path | Contents |
| --- | --- |
| [dist/data.js](dist/data.js) | Structure names, Latin terms, notes, comparisons and map coordinates |
| [dist/atlas.js](dist/atlas.js) | Systems, labels, plate keys, references and diagram quiz sets |
| [dist/art.js](dist/art.js) | Interactive anatomical overlays |
| [dist/app.js](dist/app.js) | Navigation, search, comparison, saved structures and quizzes |
| [dist/plates](dist/plates) | 77 historical anatomy illustrations |

## Study notes and credits

The maps are simplified two-dimensional projections. Small and deep structures may share a region. Confirm precise relationships with a current veterinary anatomy reference. The app's **References** panel lists further reading.

- The skeletal illustration uses a public-domain [engraving by Hermann Dittrich](https://commons.wikimedia.org/wiki/File:Dog_anatomy_lateral_skeleton_view_(full).jpg) from Ellenberger and Baum.
- The historical plates come from Septimus Sisson's [A Text-book of Veterinary Anatomy](https://www.gutenberg.org/files/75996/75996-h/75996-h.htm). The original lettering is retained.
- The included DM Sans font is distributed under the [SIL Open Font License](dist/OFL.txt).
