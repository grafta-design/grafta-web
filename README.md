<p align="center">
  <a href="https://grafta.design/">
    <img src="https://raw.githubusercontent.com/n0ss4/grafta/main/.github/readme/icon.svg" width="80" height="80" alt="grafta logo" />
  </a>
</p>

<h1 align="center">grafta-web</h1>

<p align="center">The website for grafta, at grafta.design.</p>

<p align="center">
  <a href="https://grafta.design/"><strong>Website</strong></a>&ensp;
  <a href="#run-it">Run it</a>&ensp;
  <a href="#where-each-fact-lives">Where each fact lives</a>&ensp;
  <a href="#adding-a-section">Adding a section</a>&ensp;
  <a href="https://github.com/n0ss4/grafta">grafta</a>
</p>

<p align="center">
  <a href="https://grafta.design/">
    <img src="public/card.png" width="100%" alt="The grafta logo above the words Talk to your Figma. From the AI you already use. Free and open source. Below, the icons of five AI apps and an arrow to the Figma logo." />
  </a>
</p>

**The site that presents [grafta](https://github.com/n0ss4/grafta) and its
tools.** Every page is pre-rendered to HTML and served by Cloudflare. The tool
list, the changelog, the pictures and the browser reader are not written here:
they are copied from grafta's repository at build time, so the site shows what
grafta's last release does.

## What's on the site

- **[Home](https://grafta.design/)**: what grafta does and how to install it.
- **[Tools](https://grafta.design/tools)**: every tool and its arguments.
- **[Open](https://grafta.design/open)**: a `.fig` read in the browser, by
  grafta compiled to WebAssembly. Nothing is sent anywhere.
- **[Changelog](https://grafta.design/changelog)**: grafta's releases.

## Run it

React 19 and TypeScript on Vite. React Router pre-renders each route
(`ssr: false`, `prerender`), and a Cloudflare Worker serves the result as
static assets (`wrangler.jsonc`).

The site builds from grafta's repository, cloned beside this one (`../grafta`)
or wherever `GRAFTA` points. `npm run sync`, run before `dev`, `build`,
`typecheck`, `lint` and `test`, copies what it needs from there.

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
`main` deploys with `wrangler deploy`. It also runs each day, so the site
follows a grafta release. A change that touches only `README.md` or
`AGENTS.md` runs nothing.

## Where each fact lives

| What                                     | Where                                                                                  | Written by                                                       |
| ---------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Products, FAQ, clients, nav, footer      | `src/content/*.ts`, typed by `src/content/types.ts`                                    | hand; a stat without its source does not compile                 |
| Every tool and its arguments             | grafta's `docs/tools.json`, copied to `src/generated/`                                 | grafta's `scripts/tool-reference.py`, checked in grafta's CI     |
| The changelog                            | grafta's `CHANGELOG.md`, copied to `src/generated/`                                    | grafta's release pull request; rendered at build time            |
| Pictures, brand, sample, install scripts | grafta's `docs/assets`, `docs/brand`, `docs/sample`, `install.*`, `scripts/snapshot.*` | copied into `public/` by `scripts/sync-public.mjs` (git-ignored) |
| The browser reader                       | grafta's `target/web-reader/`                                                          | grafta's `scripts/web-reader.sh`, from its crates                |

The Markdown renderer runs in a route loader at build time only; it does not
reach the browser. A change to a tool's words is made in grafta, never in
`src/generated/`.

## Adding a section

Write its words in `src/content/`, typed by `src/content/types.ts`, its
component in `src/components/home/` (sections share `Section.tsx`), and place
it in `src/routes/home.tsx`. Add a sidecar test when it has behaviour.

## Contributing

Read [AGENTS.md](AGENTS.md): the checks to run before a pull request, and the
rules every page keeps. Branch from `main`; pull requests go into `main`, which
deploys to grafta.design. Changes to grafta itself go to
[n0ss4/grafta](https://github.com/n0ss4/grafta).

grafta is not affiliated with Figma.
