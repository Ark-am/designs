# Ark-am Designs

One gallery and multiple independent static websites, published together by GitHub Pages. Each folder keeps its own source, assets, dependencies, tests and production build.

| Destination | Expected public URL |
| --- | --- |
| Gallery | [ark-am.github.io/designs/](https://ark-am.github.io/designs/) |
| [Original 3D tour](ark-am/README.md) | [ark-am.github.io/designs/ark-am/](https://ark-am.github.io/designs/ark-am/) |
| [Studio](ark-am-studio/README.md) | [ark-am.github.io/designs/ark-am-studio/](https://ark-am.github.io/designs/ark-am-studio/) |
| [Ark-am Press](ark-am-press/README.md) | [ark-am.github.io/designs/ark-am-press/](https://ark-am.github.io/designs/ark-am-press/) |

Ark-am Press takes its visual style from skate zines. Try the interactive [Ark-Link case study](https://ark-am.github.io/designs/ark-am-press/#/projects/ark-link) or browse the [engineering blog](https://ark-am.github.io/designs/ark-am-press/#/blog).

All three sites use React 19 and Vite. The 3D tour and Studio use TypeScript, and Press uses JavaScript with JSX. Each site serves its case studies at `#/projects/<slug>`. Inquiries open a draft in the visitor’s email app. The 3D tour and Studio also link to Ark-am’s hosted contact form.

## Run locally

Use Node 22 and npm. On Windows, use a checkout in WSL for the combined build and its tests, which rely on Unix paths and symlinks. On a fresh clone, run `npm ci` at the root for the gallery tools, then `npm run dev`. The first build installs each app's dependencies from its own folder.

| Root command | Result |
| --- | --- |
| `npm run list` | List discovered folders, frameworks, package managers and expected URLs without building. |
| `npm run dev` | Build everything and open a local server at [127.0.0.1:5173/designs/](http://127.0.0.1:5173/designs/). Refresh after editing files in `gallery/`. Restart after adding designs or changing app code or metadata. |
| `npm run build` | Generate the complete Pages artifact in `dist/`, including the gallery and thumbnails. |
| `npm run preview` | Serve the last successful build at [127.0.0.1:4173/designs/](http://127.0.0.1:4173/designs/), including subpaths and the Pages 404 document. |
| `npm run setup` | Install root and project dependencies without building. |
| `npm run test:build` | Test discovery, file filtering, path handling and failed builds. |
| `npm run test:gallery` | After a build, use Chrome or Playwright Chromium to check links, controls, responsive layouts and history routing. |
| `npm test` | Run the build tests and each package site's test script. Use `npm run setup` or build first. The Playwright suites use Chrome by default. |

Set `PORT` to change a gallery server's port. The gallery opens demos on the current host. Its copy buttons always copy the public GitHub Pages URLs.

For offline development after setup, `npm run build -- --skip-install` and `npm run dev -- --skip-install` reuse the installed project packages. Run the normal build again after changing dependencies or lockfiles. The installed packages and individual `dist/` folders stay on your machine and are excluded from the Pages upload.

### Work on a single design

After setup, run these commands from the repository root in separate terminals to compare designs side by side.

| Design | Command | Local URL |
| --- | --- | --- |
| Original 3D tour | `npm run dev:original` | [127.0.0.1:5219](http://127.0.0.1:5219/) |
| Studio | `npm run dev:studio` | [127.0.0.1:5220](http://127.0.0.1:5220/) |
| Ark-am Press | `npm run dev --prefix ark-am-press -- --port 5221 --strictPort` | [localhost:5221](http://localhost:5221/) |

You can also work inside any design folder. For example, to run Press on its own, use the commands below. Stop the development server before reinstalling dependencies or starting a combined build.

```sh
cd ark-am-press
npm ci
npm run dev
# Stop the dev server before continuing.
npm test
npm run build
npm run preview
```

Each Vite build writes that project's own `dist/`. The 3D tour and Studio also run TypeScript checks. For a plain site, serve the folder with a static HTTP server or use the root development command. No compilation is required.

## How the repository works

- `build.mjs` orchestrates discovery, installation, builds and local preview. `scripts/projects.mjs` identifies project types and package managers. No workspace or shared app lockfile is required.
- Only immediate child directories qualify. Hidden folders, symlinks, dependencies, common tooling, gallery sources, tests and output directories are excluded. A website normally provides `index.html`, a recognized app build, or an explicit `design.json`. Keep unrelated files in a non-site directory such as `docs/` or `tools/`.
- `scripts/files.mjs` copies browser files from the static site or its build output and checks local HTML and CSS asset references. It excludes development files, source trees, dotfiles, maps, credentials by common filename, tests and links. Browser JavaScript, CSS and public data are readable by anyone. Never embed secrets in them.
- `gallery/` contains a static HTML template, style sheet, logo and controls. The build renders one card per site and derives the filters and total from the same data. `scripts/previews.mjs` captures local pages with Playwright. `scripts/pages.mjs` supplies the local Pages server and routing fallback.
- The root `dist/` contains `index.html`, `404.html`, gallery files in `assets/` and one folder per design. A fresh staging directory prevents deleted or failed designs from leaking stale files into a new release. Any project failure stops publication and retains the previous complete output. Generated files are ignored by Git.

### Keeping the gallery lightweight

The 3D tour and Studio load case-study JavaScript and CSS when a study opens. The 3D tour waits until visitors approach each photo, and Studio loads project covers as the grid approaches the viewport. Gallery thumbnails use a 1440 × 900 layout captured at 1152 × 720, twice the desktop card size.

The 3D tour and Studio share identical public images through `"sharedMedia": ["projects", "studies", "development.webp"]` in `design.json`. The combined build compares the paths and contents, placing each unique collection under `dist/assets/media/<hash>/`. Both sites can use the same cached URLs. Changing one collection gives it a separate path. Press keeps its images in its own folder. Always publish the entire root `dist/` together.

This feature is optional. Only list image files or image-only directories directly inside `public/` when the app prefixes those URLs with `import.meta.env.VITE_SHARED_MEDIA || './'`. For individual builds that variable is unset, so local URLs and independent builds still work. Ordinary designs need no shared media configuration.

## Add or remove a website

1. Add one new root folder. Use a unique name starting with a letter or digit and containing only letters, digits, hyphens, dots or underscores. The folder name is the URL segment. For example, `bakery-01/` becomes `https://ark-am.github.io/designs/bakery-01/`.
2. Put the complete standalone website there. For a package project, include its own build script and commit one matching lockfile. npm uses `npm ci` when locked, falling back to `npm install` without a lock. Yarn and pnpm use Corepack. Bun runs through npx. Pin the tool with `packageManager` when appropriate.
3. Optionally add `design.json` beside the site's package or entry HTML. All fields are optional. Omit `thumbnail` to capture the page automatically.
4. Run `npm run list`, `npm run build`, `npm run preview` and `npm run test:gallery`. Test both the gallery and direct design URL. Include the new folder in the next approved push to `main`. No gallery or workflow edits are needed.

```json
{
  "name": "Ark-am Studio",
  "category": "Agency",
  "description": "A software studio showcase with nine case studies.",
  "thumbnail": "preview.webp",
  "tags": ["studio", "agency", "software"],
  "routing": "hash"
}
```

Without metadata, the card uses the HTML title or a readable folder name, the detected framework as its category and the HTML description or title. Search includes the folder, tags, name, description and category. A supplied thumbnail is a path within the project to a WebP, PNG, JPEG, AVIF or GIF. The build otherwise tries installed Chrome, then Playwright Chromium, at 1440 × 900 with reduced motion and local requests only. A design can specify `dismissPreviewLabel` to click a temporary notice's close button by accessible name. If capture is unavailable, the card shows the design name.

To remove a site, remove its root folder from the repository, rebuild and check the gallery. The next successful deployment drops the folder, card and thumbnail. Renaming changes the URL. The build refuses to publish an empty collection.

### Asset paths and routing

| Project | Build convention |
| --- | --- |
| Plain HTML/CSS/JS | Put `index.html` at the project root. Use relative assets. Root-relative HTML and CSS references are rebased during copying. Keep runtime JS paths relative. Use actual HTML files or directories with `index.html` for additional pages. |
| Vite, including React | End the package build script with `vite build`, optionally after type checks. The combined build supplies `--base=/designs/<folder>/` and an isolated output directory. Import bundled assets or use `import.meta.env.BASE_URL` for dynamic paths. Standalone Vite settings remain independent. |
| Create React App | Use `react-scripts build`. The combined build sets `PUBLIC_URL` and `BUILD_PATH`. |
| Other static React builds | Include `design.json` if the entry HTML is generated. Read `PAGES_BASE` in the build config and write a fresh `index.html` to `dist/`, `build/` or `out/`. Server rendering and server APIs are unavailable on Pages. |

Set `routing` to `hash` for hash routers or `static` for file-based navigation. The current sites already use hash routing, for example [Studio's Ark-FoM case study](https://ark-am.github.io/designs/ark-am-studio/#/projects/ark-fom). Hash routes refresh without a server rewrite.

For history routing, set `routing` to `history` and configure the router's basename to match the deployment path, for example `<BrowserRouter basename={import.meta.env.BASE_URL}>` in Vite. React builds default to history routing and other sites default to static. Pages first returns the shared 404 page for an unknown path. On extensionless routes within a registered history app, JavaScript loads the right entry point and restores the path, query and fragment before the app starts. Use real HTML pages or hash routes when an initial HTTP 200 is required.

## Configure GitHub Pages

1. For GitHub Free, use a **public** repository and enable GitHub Actions for the repository. Review the files before making anything public.
2. In [repository Pages settings](https://github.com/Ark-am/designs/settings/pages), under **Build and deployment**, set **Source** to **GitHub Actions**. See [GitHub's publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. When ready to publish, commit the source folders, metadata, lockfiles, gallery, build scripts, tests and workflow. Push to `main`. Leave generated output out of Git.
4. In **Actions**, inspect **Deploy designs to GitHub Pages**. After the first push you can also use **Run workflow** on `main` to rebuild manually.

[The workflow](.github/workflows/deploy.yml) uses official GitHub actions on a standard Ubuntu runner. It configures Pages, caches npm downloads using the root and project lockfiles, runs the build tests and builds all sites. Only the combined `dist/` is uploaded. A separate job deploys that artifact with Pages and OIDC permissions. No personal token, hosting account, backend or deployment branch is needed.

GitHub provides [free standard runners for public repositories](https://docs.github.com/en/billing/concepts/product-billing/github-actions). The [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) apply to the whole collection, including a 1 GB published site limit and a soft bandwidth limit of 100 GB per month. Compress media and check the size of `dist/` as the collection grows.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| A design is missing | Run `npm run list`. Check the root folder name, entry file, build script and optional metadata. Make sure Git includes the folder. |
| Install or build failed | Read the first error under the design's folder name. Check Node, the project's lockfile and package manager. Reproduce the build inside that project. |
| A blank page or missing asset | Use `npm run preview` under `/designs/`. Check Network requests for wrong capitalization or paths that point to the domain root. Move runtime files out of excluded source or test directories. Put public JSON data in `data/` or `assets/`. |
| Refresh gives a 404 | Check the trailing slash, router basename and `routing` setting. Confirm that `dist/404.html` was deployed with the project. |
| Text in place of a thumbnail | Install Chrome or run `npx playwright install chromium` at the root and rebuild. Use `PW_CHANNEL` to select another installed browser channel, or supply a local thumbnail for sites that require remote resources. |
| Deployment is missing or denied | Verify the push reached `main`, Pages uses GitHub Actions, and any `github-pages` environment rules allow `main`. Check the build and deploy job logs separately. |
