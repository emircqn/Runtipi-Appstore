import { describe, expect, it } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { appInfoSchema } from "@runtipi/common/schemas";
import { type } from "arktype";
import yaml from "js-yaml";

// Mirrors Runtipi v4.12+ packages/common/src/schemas/compose-yaml.ts
// (published @runtipi/common@1.1.3 predates optional overrides & schema_version).
const xRuntipiService = type({
  is_main: "boolean?",
  internal_port: "number | string?",
  add_to_main_network: "boolean?",
});

const serviceObject = type({
  image: "string",
  networks: type({ "[string]": "unknown" }).or("string[]").optional(),
  ports: type("unknown[]").optional(),
  labels: type({ "[string]": "string | number | boolean" }).or("string[]").optional(),
  "x-runtipi": xRuntipiService.optional(),
  "[string]": "unknown",
});

const dynamicComposeSchemaYamlV4 = type({
  services: type({ "[string]": serviceObject }),
  networks: type({ "[string]": "unknown" }).optional(),
  "x-runtipi": type({
    schema_version: "1 | 2",
    migrations: type("never").optional(),
    overrides: type({
      architecture: '"arm64" | "amd64"',
      services: type({ "[string]": serviceObject.partial().and({ image: "string" }) }),
    })
      .array()
      .optional(),
  }),
  "[string]": "unknown",
});

interface AppConfig {
  id: string;
  name: string;
  available: boolean;
  port?: number;
  version: string;
  tipi_version: number;
  short_desc: string;
  description: string;
  author: string;
  source: string;
  website?: string;
  categories: string[];
  supported_architectures?: string[];
  dynamic_config?: boolean;
  min_tipi_version?: string;
  created_at?: number;
  updated_at?: number;
  form_fields?: Array<{
    type: string;
    label: string;
    required?: boolean;
    env_variable: string;
  }>;
}

interface ComposeFile {
  "x-runtipi"?: {
    schema_version?: number;
    overrides?: unknown[];
  };
  services?: Record<
    string,
    {
      image?: string;
      container_name?: string;
      "x-runtipi"?: {
        is_main?: boolean;
        internal_port?: number | string;
        add_to_main_network?: boolean;
      };
    }
  >;
}

const APPS_DIR = path.resolve(process.cwd(), "apps");

const getAppDirs = (): string[] => {
  if (!fs.existsSync(APPS_DIR)) return [];
  return fs
    .readdirSync(APPS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "__tests__")
    .map((entry) => entry.name)
    .sort();
};

const readAppConfig = (appId: string): AppConfig => {
  const configPath = path.join(APPS_DIR, appId, "config.json");
  return JSON.parse(fs.readFileSync(configPath, "utf8")) as AppConfig;
};

describe("Runtipi App Store validation", () => {
  const appDirs = getAppDirs();

  it("contains at least one available app", () => {
    expect(appDirs.length).toBeGreaterThan(0);
  });

  it("has unique app IDs and unique default host ports across the store", () => {
    const seenIds = new Set<string>();
    const seenPorts = new Map<number, string>();

    for (const dir of appDirs) {
      const config = readAppConfig(dir);
      expect(config.id).toBe(dir);
      expect(seenIds.has(config.id)).toBe(false);
      seenIds.add(config.id);

      if (config.port !== undefined) {
        expect(config.port).toBeGreaterThanOrEqual(1024);
        expect(config.port).toBeLessThanOrEqual(65535);
        expect(seenPorts.has(config.port)).toBe(false);
        seenPorts.set(config.port, config.id);
      }
    }
  });

  for (const appId of appDirs) {
    describe(`app: ${appId}`, () => {
      const appPath = path.join(APPS_DIR, appId);
      const config = readAppConfig(appId);

      it("passes @runtipi/common appInfoSchema validation", () => {
        const result = appInfoSchema({ ...config, urn: `${appId}:store` });
        if ("summary" in result) {
          throw new Error(`Invalid config.json for ${appId}: ${result.summary}`);
        }
        expect(config.available).toBe(true);
        expect(config.dynamic_config).toBe(true);
        expect(config.tipi_version).toBeGreaterThan(0);
        expect(config.categories.length).toBeGreaterThan(0);
        expect(Array.isArray(config.supported_architectures)).toBe(true);
      });

      it("has valid millisecond timestamps", () => {
        const createdAt = config.created_at ?? 0;
        const updatedAt = config.updated_at ?? 0;
        expect(createdAt).toBeGreaterThan(0);
        expect(updatedAt).toBeGreaterThan(0);
        expect(createdAt).toBeLessThan(Date.now());
        expect(updatedAt).toBeLessThan(Date.now());
        expect(new Date(createdAt).getFullYear()).toBeGreaterThanOrEqual(2023);
        expect(new Date(updatedAt).getFullYear()).toBeGreaterThanOrEqual(2023);
      });

      it("never marks random form fields as required", () => {
        for (const field of config.form_fields ?? []) {
          if (field.type === "random") {
            expect(Boolean(field.required)).toBe(false);
          }
        }
      });

      it("has valid native x-runtipi docker-compose.yml", () => {
        const composePath = path.join(appPath, "docker-compose.yml");
        expect(fs.existsSync(composePath)).toBe(true);

        const parsed = yaml.load(fs.readFileSync(composePath, "utf8")) as ComposeFile;
        const schemaResult = dynamicComposeSchemaYamlV4(parsed);
        if (schemaResult instanceof type.errors) {
          throw new Error(`Invalid docker-compose.yml for ${appId}: ${schemaResult.summary}`);
        }

        expect(parsed["x-runtipi"]?.schema_version).toBe(2);
        const services = parsed.services ?? {};
        expect(Object.keys(services).length).toBeGreaterThan(0);

        const mainServices = Object.entries(services).filter(([, svc]) => svc["x-runtipi"]?.is_main === true);
        expect(mainServices.length).toBe(1);

        const mainService = services[appId];
        expect(mainService).toBeDefined();
        expect(mainService?.image).toBeDefined();

        const imageTag = mainService?.image?.split(":")[1] ?? "";
        expect(imageTag.length).toBeGreaterThan(0);
        expect(imageTag).toContain(config.version);

        for (const [svcName, svc] of Object.entries(services)) {
          expect(svc.container_name, `Service ${svcName} must not hardcode container_name`).toBeUndefined();
        }
      });

      it("has metadata/description.md and metadata/logo.jpg", () => {
        const descPath = path.join(appPath, "metadata", "description.md");
        const logoPath = path.join(appPath, "metadata", "logo.jpg");

        expect(fs.existsSync(descPath)).toBe(true);
        expect(fs.readFileSync(descPath, "utf8").trim().length).toBeGreaterThan(20);
        expect(fs.existsSync(logoPath)).toBe(true);
        expect(fs.statSync(logoPath).size).toBeGreaterThan(500);
      });
    });
  }
});
