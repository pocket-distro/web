# pocket-distro/web

Homepage and documentation site for **pocket-distro** (`https://pocket.dhruvbhavsar.in`), deployed on Cloudflare Workers Static Assets.

## Stack

- React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- React Router v7 with extensible `/docs` and `/docs/:slug` routes (`src/content/docs/registry.ts`)
- Cloudflare Workers Static Assets (`wrangler.jsonc`)

## Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
npm run deploy
```

## Contributing

`pocket-distro` is currently in early foundation and is **not accepting pull requests yet**. See [CONTRIBUTING.md](CONTRIBUTING.md).
