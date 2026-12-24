# dervishixhoni.github.io

My personal portfolio site, live at https://dervishixhoni.github.io

Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), based on the [devportfolio](https://github.com/RyanFitzgerald/devportfolio) template by Ryan Fitzgerald (MIT).

## Editing

All content lives in `src/config.ts`. Each section hides itself when its list is empty, and each social icon hides when its link is left out.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploying

Every push to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/deploy.yml`). In the repo settings, Pages must use **GitHub Actions** as its source.
