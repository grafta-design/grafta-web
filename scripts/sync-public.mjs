// Copy what the site takes from grafta's repository: the pictures, brand,
// install and snapshot scripts into public/, at the paths the old site
// published them; the changelog and the tool list into src/generated/; and the
// browser reader, when scripts/web-reader.sh has built it there.
// The copies are git-ignored: each file has one source, in grafta.
//
// grafta is found at $GRAFTA, or beside this repository (../grafta).
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const grafta = resolve(process.env.GRAFTA ?? join(web, "..", "grafta"));

if (!existsSync(join(grafta, "Cargo.toml"))) {
  throw new Error(`grafta's repository is not at ${grafta}: clone it there, or set GRAFTA to its path`);
}

const copy = (from, to) => {
  mkdirSync(dirname(join(web, to)), { recursive: true });
  cpSync(join(grafta, from), join(web, to), { recursive: true });
};

for (const name of readdirSync(join(grafta, "docs/assets")))
  copy(`docs/assets/${name}`, `public/assets/${name}`);
for (const name of readdirSync(join(grafta, "docs/brand"))) {
  if (name.endsWith(".svg") || name === "apple-touch-icon.png")
    copy(`docs/brand/${name}`, `public/brand/${name}`);
}
copy("docs/sample", "public/sample");
for (const name of ["install.sh", "install.ps1"]) copy(name, `public/${name}`);
for (const name of ["snapshot.js", "snapshot.sh"]) copy(`scripts/${name}`, `public/${name}`);
copy("CHANGELOG.md", "src/generated/CHANGELOG.md");
copy("docs/tools.json", "src/generated/tools.json");

const reader = "target/web-reader";
if (existsSync(join(grafta, reader))) copy(reader, "public/reader");
else
  console.warn(
    `No browser reader at ${join(grafta, reader)}: /open/ will not work. Build it with scripts/web-reader.sh in grafta.`,
  );
