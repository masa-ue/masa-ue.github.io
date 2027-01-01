# Masatoshi Uehara’s homepage

Static Astro site with local fonts, a portrait, research figures and animations.

## Preview locally

Use pnpm 11. The project specifies Node 24 as its development runtime.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local homepage](http://127.0.0.1:4321/). Astro reloads the page as you edit.
Run `pnpm exec astro dev stop` to stop the background server.

## Edit content

- Edit the biography, talks, panels, tutorials and academic service in `src/pages/index.astro`.
- The original Questions and RERD URLs are served by `src/pages/home/questions.astro` and `src/pages/research/rerd.astro`. The old Home and Research paths redirect to sections of the homepage.
- Keep paper details in `src/data/publications.ts` and reference them in research topics.
- Edit the two featured works in `mainWorks` in `src/data/research.ts`. Each links to an OpenAI article and its paper. The same file holds earlier research topics and figures.
- Store media in `public/images/`. The WebP illustrations introduce research topics. The original research figures appear in the detail views.
- Adjust the layout and color themes in `src/styles/site.css`.

The content comes from the [original homepage](https://www.masatoshiuehara.com/) and [RERD project](https://www.masatoshiuehara.com/research/rerd). Publication links point to proceedings and preprints. The NeurIPS 2026 entries follow the [BeNTo program](https://bento-neurips.github.io/), [SIMBIOCHEM II agenda](https://www.simbiochem.com/#agenda) and [AgenticLS organizer list](https://agenticls.github.io/organizers.html).

## Check the static build

Run `pnpm build` to generate `dist/`. Run `pnpm preview` to inspect the build at the address Astro prints.

## Publish

Each push to `main` runs the [GitHub Pages workflow](https://github.com/masa-ue/masa-ue.github.io/actions/workflows/pages.yml). It builds with Node 24 and pnpm 11 and publishes the static output to [GitHub Pages](https://masa-ue.github.io/). The site uses root-relative URLs and points canonical links to `https://www.masatoshiuehara.com`.
