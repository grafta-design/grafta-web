// Lay build/client out as Cloudflare serves it: the pre-rendered /404 becomes
// 404.html (wrangler.jsonc, not_found_handling), the SPA fallback goes, since
// every page is pre-rendered, and the sitemap lists the pages
// (react-router.config.ts).
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const client = join(web, "build/client");

rmSync(join(client, "__spa-fallback.html"), { force: true });
renameSync(join(client, "404/index.html"), join(client, "404.html"));
rmSync(join(client, "404"), { recursive: true });
rmSync(join(client, "404.data"), { force: true });

const config = readFileSync(join(web, "react-router.config.ts"), "utf-8");
const pages = JSON.parse(/export const pages = (\[[^\]]*\])/.exec(config)?.[1] ?? "[]");
const site = "https://grafta.design";
writeFileSync(
  join(client, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((page) => `  <url><loc>${site}${page === "/" ? "/" : `${page}/`}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);

for (const page of ["index.html", "tools/index.html", "changelog/index.html", "404.html", "robots.txt"]) {
  if (!existsSync(join(client, page))) throw new Error(`build/client/${page} is missing`);
}
