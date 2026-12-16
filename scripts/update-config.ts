import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

interface ComposeFile {
  services?: Record<
    string,
    {
      image?: string;
      "x-runtipi"?: {
        is_main?: boolean;
      };
    }
  >;
}

interface AppConfig {
  id: string;
  version: string;
  tipi_version: number;
  updated_at: number;
}

const [, , appId, newVersion] = process.argv;

if (!appId || !newVersion) {
  console.error("Usage: bun ./scripts/update-config.ts <app-id> <new-version>");
  process.exit(1);
}

const appDir = path.join(process.cwd(), "apps", appId);
const configPath = path.join(appDir, "config.json");
const composePath = path.join(appDir, "docker-compose.yml");

if (!fs.existsSync(configPath) || !fs.existsSync(composePath)) {
  console.error(`App "${appId}" not found under apps/${appId}`);
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as AppConfig;
const composeRaw = fs.readFileSync(composePath, "utf8");
const compose = yaml.load(composeRaw) as ComposeFile;

const mainService = compose.services?.[appId];
if (!mainService?.image) {
  console.error(`Main service "${appId}" not found in apps/${appId}/docker-compose.yml`);
  process.exit(1);
}

const [imageName] = mainService.image.split(":");
const updatedCompose = composeRaw.replace(mainService.image, `${imageName}:${newVersion}`);
fs.writeFileSync(composePath, updatedCompose, "utf8");

config.version = newVersion;
config.tipi_version = (config.tipi_version || 0) + 1;
config.updated_at = Date.now();

fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
console.log(`Updated ${appId} to version ${newVersion} (tipi_version: ${config.tipi_version}).`);
