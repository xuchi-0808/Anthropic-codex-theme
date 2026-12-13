import assert from "node:assert/strict";
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { desktopSizes, serifThemes, shareThemes, themes } from "../src/theme-spec.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const check = process.argv.includes("--check");
const files = new Map();

async function readText(path) {
  const text = await readFile(resolve(root, path), "utf8");
  return text.replaceAll("\r\n", "\n");
}

function tomlTable(name, entries) {
  const lines = Object.entries(entries)
    .filter(([, value]) => value != null)
    .map(([key, value]) => `${key} = ${JSON.stringify(value)}`);
  return [`[${name}]`, ...lines].join("\n");
}

function desktopExample() {
  const desktop = { ...desktopSizes };
  const tables = [];
  for (const { data } of serifThemes) {
    const variant = data.variant === "light" ? "Light" : "Dark";
    const section = `desktop.appearance${variant}ChromeTheme`;
    const { fonts, semanticColors, ...colors } = data.theme;
    desktop[`appearance${variant}CodeThemeId`] = data.codeThemeId;
    tables.push(tomlTable(section, colors));
    tables.push(tomlTable(`${section}.fonts`, fonts));
    tables.push(tomlTable(`${section}.semanticColors`, semanticColors));
  }
  return [tomlTable("desktop", desktop), ...tables].join("\n\n") + "\n";
}

for (const { slug, data } of themes) {
  files.set(`themes/${slug}.json`, `${JSON.stringify(data, null, 2)}\n`);
}

for (const { slug, data } of shareThemes) {
  files.set(`share/${slug}.txt`, `codex-theme-v1:${JSON.stringify(data)}\n`);
}

assert.deepEqual(serifThemes.map(({ data }) => data.variant), ["light", "dark"]);
for (const { slug, data } of serifThemes) {
  const { fonts } = data.theme;
  assert.match(fonts.ui, /"Songti SC".*"Noto Serif CJK SC"/, slug);
  assert.equal(fonts.content, fonts.ui, `${slug} needs matching UI and content fonts`);
  assert.equal(fonts.code, null, `${slug} should use the system code font`);
}
files.set("settings/codex-desktop.example.toml", desktopExample());

for (const name of ["README.md", "README.en.md"]) {
  const readme = await readText(name);
  const lines = readme.split("\n");
  assert.doesNotMatch(readme, /minilv\.github\.io\/Anthropic-codex-theme/i, `${name} links to the old theme picker`);
  const links = Array.from(readme.matchAll(/\]\(\.\/share\/([\w-]+)\.txt\)/g), match => match[1]);
  assert.deepEqual(links.slice(0, 2), serifThemes.map(theme => theme.slug), `${name} should feature Serif first`);
  assert.deepEqual(links.sort(), shareThemes.map(theme => theme.slug).sort(), `${name} needs all theme links`);
  const sizes = lines.find(line => line.includes("**UI font size**"));
  const expectedSizes = [desktopSizes.sansFontSize, desktopSizes.codeFontSize];
  assert.deepEqual(Array.from(sizes?.matchAll(/\*\*(\d+) px\*\*/g) ?? [], match => Number(match[1])), expectedSizes, `${name} font sizes`);
  for (const { slug } of serifThemes) {
    const path = `share/${slug}.txt`;
    const link = lines.findIndex(line => line.endsWith(`](./${path})`));
    assert.ok(link >= 0 && lines[link + 2] === "```text" && lines[link + 4] === "```",
      `${name} needs a single-line copy block below ${slug}`);
    lines[link + 3] = files.get(path).trimEnd();
  }
  files.set(name, lines.join("\n"));
}

for (const [directory, extension] of [["themes", ".json"], ["share", ".txt"]]) {
  const folder = resolve(root, directory);
  if (!check) await mkdir(folder, { recursive: true });
  for (const name of await readdir(folder)) {
    if (!name.endsWith(extension) || files.has(`${directory}/${name}`)) continue;
    assert.ok(!check, `Stale file: ${directory}/${name}`);
    await unlink(resolve(folder, name));
  }
}

for (const [name, expected] of files) {
  const path = resolve(root, name);
  if (check) {
    const actual = await readText(name);
    assert.ok(actual === expected, `${name} is out of date. Run npm run build.`);
  } else {
    await writeFile(path, expected, "utf8");
  }
}

if (check) JSON.parse(await readText("settings/public-fonts.example.json"));
console.log(`${check ? "Verified" : "Built"} ${shareThemes.length} themes, desktop settings and both READMEs.`);
