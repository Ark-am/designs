# Ark-am Studio

An independent design for Ark-am’s Atlanta software studio, built with React 19, TypeScript and Vite. The page pairs a service carousel with a portfolio, nine case studies, team information, journal links, FAQs and a project inquiry dialog.

## Development

Use Node 22 or newer. Run `npm ci` on a fresh checkout, then `npm run dev`. Studio uses [port 5220](http://127.0.0.1:5220/) by default.

| Area | Files |
| --- | --- |
| Navigation, footer, hash routing and inquiry state | `src/main.tsx`, `src/base.css` |
| Homepage, featured project order, posts and FAQs | `src/Home.tsx`, `src/Tools.tsx`, `src/home.css` |
| Service text and contact information | `src/services.ts` |
| Case studies and screenshot captions | `src/projects.ts`, `src/studies.ts`, `src/galleries.ts` |
| Project layout and image viewer | `src/Study.tsx`, `src/study.css` |
| Contact form, draft and clipboard handling | `src/Contact.tsx`, `src/contact.css` |

Each service ID matches an original, pre-rendered glass illustration at `public/<id>.webp`. Replace a file with a transparent WebP to change the artwork. The page has no WebGL dependency or continuous animation loop. Visitors can use the arrows, a keyboard or a swipe. Motion follows the system setting.

The project covers, galleries and development photograph are local copies of Ark-am material. `#/projects/ark-fom` is an example direct link. Products, app stores, articles and legal pages point to their original destinations. The contact form validates a project brief and prepares it for review in the visitor’s email client or on the clipboard. It also offers Ark-am’s hosted form. The site has no database, email API or client-side secrets.

Run `npm test` for browser tests using Chrome. Set `PW_CHANNEL` to use another installed Chromium channel. Run `npm run build` for strict TypeScript checking and a static build in `dist/`. Use `npm run preview` to serve the result.
