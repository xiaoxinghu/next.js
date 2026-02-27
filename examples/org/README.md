# Example app with Org

This example shows using [org-mode](https://orgmode.org/) files as top level pages for your Next.js app.

## How to use (local repo)

This example currently depends on the local `packages/next-org` package in this repository.

```bash
cd examples/org
pnpm install --ignore-workspace
pnpm dev
```

Then open `http://localhost:3000`.

## What to check quickly

- The home page renders content from `app/message.org`
- The blog route `http://localhost:3000/blog/hello-world` renders `app/blog/hello-world/page.org`
- `org-components.tsx` is used as the global components provider hook (`useOrgComponents`)
