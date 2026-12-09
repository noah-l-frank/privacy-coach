# Deployment

Cloudflare Workers hosts production at <https://pc.noah-frank.de>. Workers Builds watches `main` and serves the Vite output in `dist`. The custom domain is attached to the `privacy-coach` Worker in the Cloudflare dashboard.

## Cloudflare Workers Builds

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Root directory | Repository root |

`wrangler.jsonc` defines the static assets directory, Vue Router fallback, and Worker Previews. The deployment redirect in `.wrangler/deploy/config.json` makes Wrangler load this file even when an existing dashboard build command creates a `wrangler.json` after running the build. New setups can use the build command above directly.

Vite copies `public/_headers` into `dist`. Workers applies these response headers to the static app and its client-side routes.

To validate the production configuration locally:

```sh
npm ci
npm run build
npx wrangler deploy --dry-run
npx wrangler dev
```

The [GitHub Actions workflow](./ci-cd.md) still publishes Docker images for optional container deployments.
