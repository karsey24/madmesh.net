# madmesh.net

Built with Astro and deployed to Cloudflare Workers.

## Project Structure

```text
/
├── public/
│   └── Static assets served directly (CSS, favicons, hero images)
├── src/
│   ├── assets/
│   │   └── Page images processed by Astro
│   ├── components/
│   │   └── Header, Footer, PageBanner, GalleryBox, SingleImageBox
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── Site pages
├── astro.config.mjs
├── cloudflare.config.ts
└── package.json
```

## Commands

All commands are run from the root of the project:

| Command                   | Action                                            |
| :------------------------ | :------------------------------------------------ |
| `npm install`             | Install dependencies                              |
| `npm run dev`             | Start local dev server at `localhost:4321`        |
| `npm run build`           | Build the production site                         |
| `npm run preview`         | Preview the production build locally              |
| `npm run deploy`          | Build and deploy to Cloudflare Workers            |
| `npm run astro -- check`  | Run TypeScript and Astro diagnostics              |

## Contributing

Refer to [CONTRIBUTING.md](./CONTRIBUTING.md).

