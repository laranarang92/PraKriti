
## What to Edit

| What you want to change | File |
|---|---|
| Names, blessings, Save the Date, itinerary, venue, loving family, RSVP, hashtag | [`src/config.js`](src/config.js) |
| Photos (`hero`, `venue`, `closing`, `coverBg`) | Put images inside `public/images/` and update `photos` in `src/config.js` |
| Song (*Alfaz*) | Save your MP3 as `public/music/alfaz.mp3` |
| Deep Punjabi pink & parchment shades | `:root` variables at the top of [`src/style.css`](src/style.css) |
| Cloudflare Pages project name | `name` in [`wrangler.jsonc`](wrangler.jsonc) |

## Run Locally

Needs Node.js 22.12 or newer:

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

### Option A: Wrangler CLI

```bash
npm install
npx wrangler login
npx wrangler pages project create our-wedding-invite --production-branch main
npm run deploy
```

*(Run `pages project create` only once. If you change the project name, update `wrangler.jsonc` to match.)*

### Option B: GitHub Integration

1. Push this folder to a GitHub repository.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `npm run build` · Build output directory: `dist`.
