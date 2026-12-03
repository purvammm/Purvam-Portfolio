# Prasiddhi · portfolio prototype

A static portfolio site for 2D animation, character design, storyboards, environment design and asset design. Each category opens with its own transition:

| Category | Transition |
| --- | --- |
| 2D Animation | Flipbook pages flip in, with a ball bouncing across them |
| Character Design | Wobbly ink blots bloom out from where you click |
| Storyboards | The screen fills with storyboard panels that sketch themselves |
| Environment Design | Painted clouds roll in like curtains, then part |
| Asset Design | A mosaic of tiles ripples out from the click |

Built with plain HTML, CSS and JavaScript. Transitions use [Motion](https://motion.dev) (formerly Framer Motion), loaded from a CDN, so there is no build step.

## Files

- `index.html`: page structure (hero, category cards, about, contact)
- `styles.css`: all styling and the ambient CSS animations
- `main.js`: content, placeholder artwork, transitions, gallery and lightbox

## Adding real artwork

1. Create an `assets/` folder next to `index.html` and put the images in it.
2. In `main.js`, find the `WORLDS` object and add an `image` to any item:

```js
{ title: "Meadow at noon", meta: "Background painting", desc: "…", image: "assets/meadow.jpg" },
```

Items with an `image` show that picture and drop the "Placeholder" tag. Items without one keep the generated illustration. Titles, captions and the intro text for each category live in the same object.

Also update the About text, the tools list, the email address and the social links in `index.html`.

## Running locally

Open it through any static server (ES modules don't load from `file://`), for example:

```bash
python3 -m http.server 8000
```
