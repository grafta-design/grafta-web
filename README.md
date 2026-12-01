# grafta's website

The site at [grafta.design](https://grafta.design) for
[grafta](https://github.com/n0ss4/grafta). React 19 and TypeScript on Vite,
every page pre-rendered to HTML by React Router (`ssr: false`, `prerender`),
served by a Cloudflare Worker with static assets (`wrangler.jsonc`).

The site builds from grafta's repository, cloned beside this one
(`../grafta`) or wherever `GRAFTA` points. `npm run sync`, run before `dev`,
`build`, `typecheck`, `lint` and `test`, copies what it needs from there.

```bash
git clone https://github.com/n0ss4/grafta.git ../grafta
(cd ../grafta && scripts/web-reader.sh)   # the browser reader /open/ runs; needs Rust, wasm-bindgen and wasm-opt
npm ci
npm run dev                  # http://localhost:5173/
npm run typecheck && npm run lint && npm test
python3 scripts/check-public-figures.py
npm run build && npm run preview   # the site as Cloudflare serves it: http://localhost:4173/
npm run e2e                  # Playwright: routes, keyboard, scripts off, axe
npm run lighthouse           # budgets: ≥ 95 in each category, ≤ 150 KB of script
```

`.github/workflows/site.yml` runs all of it on each pull request, and on
`main` deploys with `wrangler deploy`. It runs each day too, so the site
follows a grafta release.

## Where each fact lives

| What                                     | Where                                                                                  | Written by                                                       |
| ---------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Products, FAQ, clients, nav, footer      | `src/content/*.ts`, typed by `src/content/types.ts`                                    | hand; a stat without its source does not compile                 |
| Every tool and its arguments             | grafta's `docs/tools.json`, copied to `src/generated/`                                 | grafta's `scripts/tool-reference.py`, checked in grafta's CI     |
| The changelog                            | grafta's `CHANGELOG.md`, copied to `src/generated/`                                    | grafta's release pull request; rendered at build time            |
| Pictures, brand, sample, install scripts | grafta's `docs/assets`, `docs/brand`, `docs/sample`, `install.*`, `scripts/snapshot.*` | copied into `public/` by `scripts/sync-public.mjs` (git-ignored) |
| The browser reader                       | grafta's `target/web-reader/`                                                          | grafta's `scripts/web-reader.sh`, from its crates                |

The Markdown renderer runs in a route loader at build time only; it does not
reach the browser.

## Adding a section

Write its words in `src/content/` (`editorial.ts` for the home page's), its
component in `src/components/home/`, its Figma-inspired decoration in
`src/components/figma/`, and place it in `src/routes/home.tsx`. Add a sidecar
test when it has behaviour.
