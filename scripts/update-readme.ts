import fs from "node:fs";
import path from "node:path";

interface AppConfig {
  id: string;
  name: string;
  available: boolean;
  deprecated?: boolean;
  version: string;
  short_desc: string;
  categories: string[];
  supported_architectures?: string[];
  website?: string;
  source: string;
}

const ROOT_DIR = process.cwd();
const APPS_DIR = path.join(ROOT_DIR, "apps");
const README_PATH = path.join(ROOT_DIR, "README.md");

const apps: AppConfig[] = fs
  .readdirSync(APPS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "__tests__")
  .map((entry) => {
    const configPath = path.join(APPS_DIR, entry.name, "config.json");
    return JSON.parse(fs.readFileSync(configPath, "utf8")) as AppConfig;
  })
  .filter((app) => app.available && !app.deprecated)
  .sort((a, b) => a.name.localeCompare(b.name));

const rows = apps.map((app) => {
  const link = app.website || app.source;
  const categories = app.categories.map((c) => `\`${c}\``).join(" ");
  const archs = (app.supported_architectures ?? ["arm64", "amd64"]).map((a) => `\`${a}\``).join(" ");
  return `| <img src="apps/${app.id}/metadata/logo.jpg" alt="${app.name}" width="48" height="48" /> | [**${app.name}**](${link}) | \`${app.version}\` | ${categories} | ${archs} | ${app.short_desc} |`;
});

const countBlock = `<!-- APPS_COUNT_START -->\n> **${apps.length} curated apps** supporting native \`x-runtipi\` Compose (\`v4.7+\`) for both \`arm64\` (Raspberry Pi) and \`amd64\`.\n<!-- APPS_COUNT_END -->`;

const tableBlock = [
  "<!-- APPS_LIST_START -->",
  "| Logo | App | Version | Category | Arch | Description |",
  "| :---: | :--- | :---: | :--- | :---: | :--- |",
  ...rows,
  "<!-- APPS_LIST_END -->",
].join("\n");

let readme = fs.readFileSync(README_PATH, "utf8");
readme = readme.replace(
  /img\.shields\.io\/badge\/Apps-\d+%20Curated-22c55e\?style=for-the-badge" alt="\d+ Curated Apps"/,
  `img.shields.io/badge/Apps-${apps.length}%20Curated-22c55e?style=for-the-badge" alt="${apps.length} Curated Apps"`,
);
readme = readme.replace(
  /All \d+ apps will immediately appear in your \*\*App Store\*\*\./,
  `All ${apps.length} apps will immediately appear in your **App Store**.`,
);
readme = readme.replace(/<!-- APPS_COUNT_START -->[\s\S]*?<!-- APPS_COUNT_END -->/, countBlock);
readme = readme.replace(/<!-- APPS_LIST_START -->[\s\S]*?<!-- APPS_LIST_END -->/, tableBlock);

fs.writeFileSync(README_PATH, readme, "utf8");
console.log(`Updated README.md with ${apps.length} apps.`);
