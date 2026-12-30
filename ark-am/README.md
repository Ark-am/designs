# Ark-am

An interactive portfolio for the Atlanta software company [Ark-am](https://www.ark-am.com/). The four services use the color switch and scroll choreography of [Mode by CalmTech](https://mode.calmtechpro.com/) as a visual reference. The software cartridges, keycaps and animated backgrounds are original to this project.

## Development

Use Node 22 or newer. From this directory, run `npm ci` followed by `npm run dev`. From the designs repository root, run `npm run dev:original` for the fixed port 5219.

- `npm test` runs the desktop, mobile and WebGL fallback tests in Chrome. Set `PW_CHANNEL` to use another installed Playwright Chromium channel.
- `npm run build` checks TypeScript and writes a static site to `dist/`. Assets use relative paths so it can be hosted under a subdirectory.
- `npm run preview` serves that build locally.
- `npm run render:previews` uses Chrome and the live Three.js model to regenerate the four WebP images after changes to the cartridge design.

## Content and interactions

- Edit the [service descriptions and technology lists](https://www.ark-am.com/services) in `src/services.ts` and the [portfolio](https://www.ark-am.com/projects) in `src/projects.ts`. The project previews use screenshots of the original applications. Ark-Board’s screenshot uses its earlier name, DragToDone.
- The workstation and laptop photographs are from [Ark-am](https://www.ark-am.com/about). Preview images, fonts and photography are served locally. The journal, product and store links, social links, policies and hosted contact form open their original destinations.
- Full case studies stay in the same tab. The path fragment `#/projects/ark-fom` works on both a standalone host and the Soft Yard subpath. Edit stories in `src/studies.ts` and gallery captions in `src/galleries.ts`. Screenshots are numbered in display order under `public/studies/<slug>/`.
- The consultation drawer prepares a message to contact@ark-am.com in the visitor’s email client. The visitor reviews and sends the email. This project has no form server or stored leads.
- Arrow keys change the selected service. In the animated tour, visitors can drag the cartridge or use the rotation buttons in the process scene.

## Animation performance

The site uses a static WebP in place of the rotating model when the browser reports two or fewer logical CPU cores, 2 GB of memory or less, or a preference for reduced motion. In those cases the page skips loading Three.js. The same lightweight view takes over if WebGL fails or the animation repeatedly falls behind. All service choices, process descriptions and case studies stay available.

After a 900 ms warm-up, `src/frameHealth.ts` checks intervals between frames over at least 1.8 seconds and eight samples. It pauses animation when at least 65% take more than 42 ms. The renderer sleeps while the tab is hidden, the tour is off screen or the contact drawer is open. Those pauses do not count as slow frames.

The **Animations paused** notice explains why effects stopped. Visitors can try again from the notice or choose **Pause animations** or **Resume animations** in the service menu. The device’s reduced-motion preference takes priority. The page keeps the choice and any notice dismissal in session storage for this tab. Frame timing is measured locally.
