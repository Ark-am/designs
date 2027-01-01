# Ark-am Press

A standalone React and Vite redesign of [Ark-am](https://ark-am.com/), inspired by [Suburbia Skateboards](https://suburbia-skateboards.vercel.app/). It uses hash routes so direct visits and refreshes work on GitHub Pages.

## Run with Node 22

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The Playwright suite runs against a temporary Vite server with the project base. It uses installed Chrome by default. Set `PW_CHANNEL` to select another channel, or `TEST_SITE` to run against an existing server, for example `http://127.0.0.1:4173/designs/ark-am-press/`.

## Content

The design covers the 43 routes in Ark-am’s January 2027 sitemap and the separate Ark-Link privacy page. Primary navigation and case studies keep their original paths after the hash. Blog posts have short URL slugs and also accept Ark-am’s original article paths, including capitalization and encoded spaces.

- `src/company.js` contains the services, profiles, approach and company background.
- `src/projects.js` contains the case studies and product links. `src/Demo.jsx` provides local simulations for Ark-Link and Ark-Image.
- `src/articles.js` contains the shorter blog editions and plain-language summaries of official policies. Follow the links to Ark-am for full articles, code samples and authoritative terms.
- The inquiry form opens a draft in the visitor’s mail application. It sends no data to a backend. The Google Maps embed loads only on request.

## Artwork and typography

Photos, project screenshots and article illustrations come from Ark-am’s published pages and are stored as local WebP files. The legacy site’s GitHub illustration was unavailable. The text credits GitHub. The paper grain, lettering, doodles and page edges are original. Bowlby One SC, DM Mono and Permanent Marker are bundled from Fontsource, with their licenses in `public/`.

The built-in ImageGen tool produced the computer cutout. Its WebP export is `public/computer.webp`. The final generation prompt follows.

```text
Use case: stylized-concept
Asset type: high resolution transparent product cutout for a skate-zine style web design.
Create one beautifully art-directed photorealistic 3D studio render of a playfully customized early 90s chunky ivory beige desktop computer floating in midair, its matching detached mechanical keyboard hovering just below it, a small retro wired mouse hovering at right. Dynamic angled three-quarter view slightly from above, looking at its front and right side, facing toward the viewer's left. The whole setup is suspended at a playful slightly tilted diagonal angle. A tight cohesive, almost square composition. The squat CRT monitor is large with a thick slightly rounded ABS frame, sitting on a low, slim matching horizontal vintage PC case with a floppy disk slot. The monitor dominates. Its dark almost black curved glossy CRT screen displays a friendly large bright acid yellow-lime chunky pixel-art smiley face with two vertical pixel eyes and a wide stair-stepped smile, made only of lime pixels on black, no outline circle. Faint fine CRT scanlines, two small lime pixel twinkles next to the face, beautiful softbox reflections. A few tactile Y2K skate stickers applied to the computer's right side: a tilted tangerine lightning bolt with a white edge and a small lavender daisy, and one small purple & white </> code sticker attached to front bezel. Vent holes, power buttons, power LED. Curly dark purple coiled keyboard cable swoops out from the left of the unit. Cream keycaps, vivid lilac purple spacebar and accent keys, one orange escape key. Strong dimensional light and dark contrast, visible fine-grained tactile aged plastic, dark seams, soft lavender reflected fill, natural highlights, high end photographic material detail. Playful but real, an authentic vintage machine.
Framing: large isolated product, show the complete objects and all cables, minimal clear margin all around. Real transparent alpha background. No ground plane, no cast shadows outside the objects, no environment, no backdrop, no added graphics around the objects, no people, no logos, no text or words, no watermark.
```
