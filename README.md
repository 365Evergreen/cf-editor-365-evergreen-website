# evergreen-editor

Fullstack React Router v7 app for developing components and pages for [365evergreen.com](https://365evergreen.com), running on Cloudflare Workers.

## Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React Router v7 (SSR + API in one Worker) |
| **Database** | Cloudflare D1 (`evergreen-dev-db`) — content & metadata |
| **Storage** | Cloudflare R2 (`evergreen-dev-storage`) — media & assets |
| **Custom domain** | `editor.365evergreen.com` |
| **Styling** | CSS Modules per component + global design tokens |

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```

2. Run migration + seed locally:
   ```sh
   npm run db:migrate
   npm run db:seed
   ```

3. Generate Worker types:
   ```sh
   npm run cf-typegen
   ```

4. Start dev server:
   ```sh
   npm run dev
   ```

## Deploy

```sh
npm run deploy              # builds + deploys, provisions editor.365evergreen.com
npm run db:migrate:remote   # apply schema to remote D1
npm run db:seed:remote      # seed remote D1
```

## Bindings in code

Access D1 and R2 in any route loader/action via `context.cloudflare.env`:

```ts
export async function loader({ context }) {
  const { DB, STORAGE } = context.cloudflare.env;
  const rows = await DB.prepare("SELECT * FROM components").all();
  return { rows };
}
```
