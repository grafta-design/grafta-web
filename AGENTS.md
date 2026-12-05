# grafta-web

grafta's website, at grafta.design. How it builds and where each fact lives:
[README.md](README.md). grafta itself is
[grafta-design/grafta](https://github.com/grafta-design/grafta); this repository holds no part
of it, only copies made at build time.

## Before proposing a change

```bash
npm run typecheck && npm run lint && npm test
python3 scripts/check-public-figures.py
npm run build && npm run e2e && npm run lighthouse   # for visible changes
```

## Rules

- Tool data comes from `src/generated/`, copied from grafta. Never edit it by
  hand; a change to a tool's words is made in grafta.
- No page types a version or a tool count by hand
  (`scripts/check-public-figures.py`).
- Every number on a page is measured, with its source.
- Branch from `main` as `<type>/<short-description>` (`feat/…`, `fix/…`,
  `docs/…`, `chore/…`, `refactor/…`, `test/…`). Pull request titles are
  Conventional Commits.
- No attribution in commits or pull requests (no `Co-Authored-By`, no
  "Generated with" lines).
- Plain, concrete sentences, British spelling, no marketing words, no emoji.
