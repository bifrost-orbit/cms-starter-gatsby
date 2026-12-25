# CMS Orbit starter for Gatsby

A static Gatsby website that builds its pages from [CMS Orbit](https://bifrostorbit.com/products/cms-orbit/), the headless CMS in Bifröst Orbit. It is the finished project from the [Gatsby quickstart](https://docs.bifrostorbit.com/cms/developers/quickstart-gatsby/): every published page built as HTML at its own address with the [gatsby-source-cms-orbit](https://www.npmjs.com/package/gatsby-source-cms-orbit) plugin, which fetches only what changed on later builds, images through `gatsby-plugin-image`, your own React components for the blocks editors place, drafts in the live preview as editors type, and a small server that serves the site, follows redirects and holds the secret key.

[![Deploy to Divio](https://img.shields.io/badge/Deploy%20to-Divio-1F2937)](https://control.divio.com/app/new/?template_url=https://github.com/bifrost-orbit/cms-starter-gatsby/archive/refs/heads/main.zip)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/bifrost-orbit/cms-starter-gatsby?quickstart=1)

## Set up

1. **Create your copy.** Select **Use this template** on GitHub, or run `gh repo create my-website --template bifrost-orbit/cms-starter-gatsby --private --clone`.
2. **Add your settings.** Copy `.env.example` to `.env` and fill in the API address, keys and region from **Configuration › API keys** and **Configuration › Environments** in CMS Orbit.
3. **Run it.** Run `npm install`, then `npm run develop`, and open `http://localhost:8000`.

## What's inside

| File | What it does |
| --- | --- |
| `settings.mjs` | Reads the settings from the environment or `.env` |
| `gatsby-config.mjs` | Adds `gatsby-source-cms-orbit` and `gatsby-plugin-image`, and answers draft requests in `gatsby develop` |
| `gatsby-node.mjs` | Creates a Gatsby page for each page from CMS Orbit |
| `src/templates/cms-page.tsx` | Draws a page, with its title, description and canonical address |
| `src/cms/registry.tsx` | Which React component draws which CMS component |
| `src/components/blocks/` | The components: `hero`, `action`, `featureGrid`, `featureItem` and `featureSpotlight`, which draws its image with `GatsbyImage` |
| `src/components/cms-view.tsx`, `src/lib/preview.ts` | Shows the draft instead of the built page when the editor opens it |
| `server/index.mjs` | Serves the built site, follows redirects from CMS Orbit and answers draft requests |
| `server/draft.mjs` | Reads drafts with the secret key, for `npm run develop` and the server |
| `Dockerfile` | Builds the site when the container starts, with that environment's settings, then serves it on port 80, for Divio or any Docker host |

## Make it yours

- Run `npm run cms:types` to write your space's components to `src/cms/types.ts`.
- Draw your components in `src/components/blocks/` and register them in `src/cms/registry.tsx`, using the component keys from your own space.
- For the live preview, set **Preview URL** in the space's **Settings** to a copy of the website that has `CMS_PREVIEW_KEY` set.
- Later builds fetch only the pages that changed, when the `.cache` and `public` folders are kept between builds. See the [plugin's options](https://www.npmjs.com/package/gatsby-source-cms-orbit).
- The pages are built ahead of time, so a published change shows after the next build. In CMS Orbit, turn on **Deploy after publishing** for the environment, with Vercel, Netlify or Divio connected in Orbit, and each publish starts a new build.
- On Divio, add `CMS_API_URL`, `CMS_PUBLIC_KEY` and `CMS_DEFAULT_REGION` under **Environment variables** for each environment, and `CMS_PREVIEW_KEY` on Test only. The site is built with them each time the environment starts. See [Deploy to Divio](https://docs.bifrostorbit.com/cms/developers/quickstart-gatsby/#deploy-to-divio).
- To run it yourself, run `npm run build`, then `npm start`. It listens on `PORT` (8000 by default). Set `SITE_INDEXABLE=true` on the live website so search engines may index it.

Needs Node.js 22.12 or later and `@bifrost-orbit-cms/sdk` 0.20.

## Licence

MIT. See [LICENSE](LICENSE).
