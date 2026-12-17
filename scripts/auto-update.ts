import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

type LockLevel = "none" | "patch" | "minor" | "major";

interface PolicyFile {
  _default?: { lock?: LockLevel };
  [appId: string]:
    | {
        lock?: LockLevel;
        images?: Record<string, { lock?: LockLevel }>;
      }
    | undefined;
}

interface AppConfig {
  id: string;
  name: string;
  available: boolean;
  deprecated?: boolean;
  version: string;
  tipi_version: number;
  updated_at?: number;
  supported_architectures?: string[];
  source?: string;
}

interface ComposeService {
  image?: string;
  "x-runtipi"?: {
    is_main?: boolean;
  };
}

interface ComposeFile {
  services?: Record<string, ComposeService>;
}

interface ParsedImage {
  raw: string;
  registry: string;
  repo: string;
  tag: string;
}

interface ParsedTag {
  raw: string;
  prefix: string;
  major: number;
  minor: number;
  patch: number;
  hasPatch: boolean;
  suffix: string;
}

interface UpdatedEntry {
  appId: string;
  appName: string;
  oldVersion: string;
  newVersion: string;
  services: string[];
  tipiVersion: number;
}

interface MajorAvailableEntry {
  appId: string;
  appName: string;
  currentVersion: string;
  latestMajor: string;
  source?: string;
}

interface Report {
  checkedAt: string;
  updated: UpdatedEntry[];
  majorAvailable: MajorAvailableEntry[];
  errors: Array<{ appId: string; message: string }>;
}

const ROOT_DIR = process.cwd();
const APPS_DIR = path.join(ROOT_DIR, "apps");
const POLICY_PATH = path.join(ROOT_DIR, "apps-policy.json");

const DRY_RUN = process.argv.includes("--dry-run");
const REPORT_ARG = process.argv.find((a) => a.startsWith("--report-json="));
const REPORT_PATH = REPORT_ARG ? REPORT_ARG.slice("--report-json=".length) : null;

const PROTECTED_IMAGE_RE =
  /(^|\/)(postgres|postgresql|mariadb|mysql|mongo|mongodb|redis|valkey|memcached|meilisearch|elasticsearch|qdrant|typesense|clickhouse|influxdb|alpine|busybox|tika|.*-chrome|.*-db)$/i;
const PRERELEASE_RE = /(alpha|beta|rc|dev|nightly|edge|canary|preview|test|dirty|debug|sha-|pr-)/i;

const tokenCache = new Map<string, string>();
const tagsCache = new Map<string, string[]>();
const manifestCache = new Map<string, Set<string>>();

function parseImage(imageStr: string): ParsedImage | null {
  const withoutDigest = imageStr.split("@")[0] ?? imageStr;
  const lastColon = withoutDigest.lastIndexOf(":");
  const lastSlash = withoutDigest.lastIndexOf("/");
  if (lastColon <= lastSlash) return null;

  const namePart = withoutDigest.slice(0, lastColon);
  const tag = withoutDigest.slice(lastColon + 1);
  if (!tag) return null;

  const firstSlash = namePart.indexOf("/");
  if (firstSlash === -1) {
    return { raw: imageStr, registry: "registry-1.docker.io", repo: `library/${namePart}`, tag };
  }

  const firstSegment = namePart.slice(0, firstSlash);
  if (firstSegment.includes(".") || firstSegment.includes(":") || firstSegment === "localhost") {
    return {
      raw: imageStr,
      registry: firstSegment === "docker.io" ? "registry-1.docker.io" : firstSegment,
      repo: namePart.slice(firstSlash + 1),
      tag,
    };
  }

  return { raw: imageStr, registry: "registry-1.docker.io", repo: namePart, tag };
}

function parseVersionTag(tag: string): ParsedTag | null {
  // Standard SemVer / CalVer with optional "v" prefix and optional "-suffix" (e.g. v1.0.2, 35.0.4-apache, 2.1-stable, 8.40)
  const stdMatch = /^(v?)(\d+)\.(\d+)(?:\.(\d+))?(-[a-zA-Z0-9._-]+)?$/.exec(tag);
  if (stdMatch) {
    const [, prefix, maj, min, pat, suffix = ""] = stdMatch;
    return {
      raw: tag,
      prefix: prefix ?? "",
      major: Number(maj),
      minor: Number(min),
      patch: pat !== undefined ? Number(pat) : 0,
      hasPatch: pat !== undefined,
      suffix,
    };
  }

  // LinuxServer Jellyfin style: version-12.2ubu2604 or version-12.2.1ubu2604
  const lsioMatch = /^(version-)(\d+)\.(\d+)(?:\.(\d+))?(ubu\d+)?$/.exec(tag);
  if (lsioMatch) {
    const [, prefix, maj, min, pat, suffix = ""] = lsioMatch;
    return {
      raw: tag,
      prefix: prefix ?? "",
      major: Number(maj),
      minor: Number(min),
      patch: pat !== undefined ? Number(pat) : 0,
      hasPatch: pat !== undefined,
      suffix,
    };
  }

  return null;
}

function compareVersions(a: ParsedTag, b: ParsedTag): number {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  return a.patch - b.patch;
}

function isAllowedUpgrade(current: ParsedTag, candidate: ParsedTag, lock: LockLevel): boolean {
  if (lock === "none") return false;
  if (compareVersions(candidate, current) <= 0) return false;
  if (lock === "patch") {
    return candidate.major === current.major && candidate.minor === current.minor;
  }
  if (lock === "minor") {
    return candidate.major === current.major;
  }
  return true;
}

function isCompatibleTag(current: ParsedTag, candidate: ParsedTag): boolean {
  if (candidate.prefix !== current.prefix) return false;
  if (candidate.hasPatch !== current.hasPatch) return false;
  if (candidate.suffix !== current.suffix) return false;
  if (candidate.suffix && PRERELEASE_RE.test(candidate.suffix) && candidate.suffix !== current.suffix) {
    return false;
  }
  if (!current.suffix && PRERELEASE_RE.test(candidate.raw)) return false;
  return true;
}

async function fetchWithRetry(url: string, init?: RequestInit, retries = 2): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) });
      if (res.status >= 500 && attempt < retries) {
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }
      return res;
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

async function getRegistryToken(registry: string, repo: string): Promise<string> {
  const cacheKey = `${registry}/${repo}`;
  const cached = tokenCache.get(cacheKey);
  if (cached !== undefined) return cached;

  const probe = await fetchWithRetry(`https://${registry}/v2/`);
  const wwwAuth = probe.headers.get("www-authenticate") ?? "";
  const realmMatch = /realm="([^"]+)"/.exec(wwwAuth);
  if (!realmMatch?.[1]) {
    tokenCache.set(cacheKey, "");
    return "";
  }

  const serviceMatch = /service="([^"]+)"/.exec(wwwAuth);
  const url = new URL(realmMatch[1]);
  if (serviceMatch?.[1]) url.searchParams.set("service", serviceMatch[1]);
  url.searchParams.set("scope", `repository:${repo}:pull`);

  const tokenRes = await fetchWithRetry(url.toString());
  if (!tokenRes.ok) {
    throw new Error(`Token request failed (${tokenRes.status}) for ${registry}/${repo}`);
  }
  const body = (await tokenRes.json()) as { token?: string; access_token?: string };
  const token = body.token ?? body.access_token ?? "";
  tokenCache.set(cacheKey, token);
  return token;
}

async function listDockerHubTags(repo: string, maxPages = 5): Promise<string[]> {
  const tags: string[] = [];
  let nextUrl: string | null =
    `https://hub.docker.com/v2/repositories/${repo}/tags?page_size=100&ordering=last_updated`;

  for (let page = 0; page < maxPages && nextUrl; page++) {
    const res = await fetchWithRetry(nextUrl);
    if (!res.ok) {
      if (page === 0) throw new Error(`Docker Hub tags API failed (${res.status}) for ${repo}`);
      break;
    }
    const data = (await res.json()) as { results?: Array<{ name: string }>; next?: string | null };
    for (const item of data.results ?? []) {
      if (item.name) tags.push(item.name);
    }
    nextUrl = data.next ?? null;
  }
  return tags;
}

async function listOciTags(registry: string, repo: string, maxPages = 20): Promise<string[]> {
  const token = await getRegistryToken(registry, repo);
  const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
  const tags: string[] = [];
  let nextUrl: string | null = `https://${registry}/v2/${repo}/tags/list?n=1000`;

  for (let page = 0; page < maxPages && nextUrl; page++) {
    const res = await fetchWithRetry(nextUrl, { headers });
    if (!res.ok) {
      throw new Error(`OCI tags/list failed (${res.status}) for ${registry}/${repo}`);
    }
    const data = (await res.json()) as { tags?: string[] };
    for (const t of data.tags ?? []) tags.push(t);

    const link = res.headers.get("link") ?? "";
    const nextMatch = /<([^>]+)>;\s*rel="next"/.exec(link);
    if (nextMatch?.[1]) {
      nextUrl = nextMatch[1].startsWith("http") ? nextMatch[1] : `https://${registry}${nextMatch[1]}`;
    } else {
      nextUrl = null;
    }
  }
  return tags;
}

async function listTags(registry: string, repo: string): Promise<string[]> {
  const key = `${registry}/${repo}`;
  const cached = tagsCache.get(key);
  if (cached) return cached;

  const tags = registry === "registry-1.docker.io" ? await listDockerHubTags(repo) : await listOciTags(registry, repo);
  tagsCache.set(key, tags);
  return tags;
}

async function getSupportedArchitectures(registry: string, repo: string, tag: string): Promise<Set<string>> {
  const key = `${registry}/${repo}:${tag}`;
  const cached = manifestCache.get(key);
  if (cached) return cached;

  const token = await getRegistryToken(registry, repo);
  const headers: Record<string, string> = {
    Accept: [
      "application/vnd.oci.image.index.v1+json",
      "application/vnd.docker.distribution.manifest.list.v2+json",
      "application/vnd.oci.image.manifest.v1+json",
      "application/vnd.docker.distribution.manifest.v2+json",
    ].join(", "),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetchWithRetry(`https://${registry}/v2/${repo}/manifests/${tag}`, { headers });
  if (!res.ok) {
    const empty = new Set<string>();
    manifestCache.set(key, empty);
    return empty;
  }

  const body = (await res.json()) as {
    manifests?: Array<{ platform?: { os?: string; architecture?: string } }>;
    config?: { digest?: string };
  };

  const archs = new Set<string>();
  if (Array.isArray(body.manifests)) {
    for (const m of body.manifests) {
      if (m.platform?.os === "linux" && m.platform.architecture && m.platform.architecture !== "unknown") {
        archs.add(m.platform.architecture);
      }
    }
  } else if (body.config?.digest) {
    const cfgRes = await fetchWithRetry(`https://${registry}/v2/${repo}/blobs/${body.config.digest}`, {
      headers,
    });
    if (cfgRes.ok) {
      const cfg = (await cfgRes.json()) as { os?: string; architecture?: string };
      if (cfg.os === "linux" && cfg.architecture) archs.add(cfg.architecture);
    }
  }

  manifestCache.set(key, archs);
  return archs;
}

async function hasAllRequiredArchs(
  images: Array<{ registry: string; repo: string }>,
  tag: string,
  requiredArchs: string[],
): Promise<boolean> {
  for (const img of images) {
    const archs = await getSupportedArchitectures(img.registry, img.repo, tag);
    for (const req of requiredArchs) {
      if (!archs.has(req)) return false;
    }
  }
  return true;
}

function resolvePolicy(
  policy: PolicyFile,
  appId: string,
  serviceName: string,
  isMain: boolean,
  repo: string,
): LockLevel {
  const explicit = policy[appId]?.images?.[serviceName]?.lock ?? policy[appId]?.lock;
  if (explicit) return explicit;
  if (!isMain && PROTECTED_IMAGE_RE.test(repo)) return "none";
  return isMain ? (policy._default?.lock ?? "minor") : "none";
}

function deriveConfigVersion(oldConfigVersion: string, oldTag: string, newTag: string, suffix: string): string {
  if (suffix && oldConfigVersion === oldTag.slice(0, oldTag.length - suffix.length)) {
    return newTag.slice(0, newTag.length - suffix.length);
  }
  return newTag;
}

async function main() {
  const policy: PolicyFile = fs.existsSync(POLICY_PATH)
    ? (JSON.parse(fs.readFileSync(POLICY_PATH, "utf8")) as PolicyFile)
    : { _default: { lock: "minor" } };

  const report: Report = {
    checkedAt: new Date().toISOString(),
    updated: [],
    majorAvailable: [],
    errors: [],
  };

  const appDirs = fs
    .readdirSync(APPS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "__tests__")
    .map((d) => d.name)
    .sort();

  for (const appId of appDirs) {
    const appDir = path.join(APPS_DIR, appId);
    const configPath = path.join(appDir, "config.json");
    const composePath = path.join(appDir, "docker-compose.yml");
    if (!fs.existsSync(configPath) || !fs.existsSync(composePath)) continue;

    const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as AppConfig;
    if (!config.available || config.deprecated) continue;

    let composeRaw = fs.readFileSync(composePath, "utf8");
    const compose = yaml.load(composeRaw) as ComposeFile;
    const services = compose.services ?? {};
    const requiredArchs = config.supported_architectures ?? ["arm64", "amd64"];

    const mainEntry = Object.entries(services).find(([, s]) => s["x-runtipi"]?.is_main === true);
    const mainImageStr = mainEntry?.[1].image;
    if (!mainEntry || !mainImageStr) continue;

    const [mainName] = mainEntry;
    const mainImg = parseImage(mainImageStr);
    if (!mainImg) continue;

    const mainParsed = parseVersionTag(mainImg.tag);
    const mainLock = resolvePolicy(policy, appId, mainName, true, mainImg.repo);

    let appChanged = false;
    const updatedServices: string[] = [];
    const oldConfigVersion = config.version;

    // 1. Check main service + any non-locked paired siblings sharing the exact same tag
    if (mainParsed && mainLock !== "none") {
      try {
        const pairedServices: Array<{ name: string; img: ParsedImage }> = [{ name: mainName, img: mainImg }];
        for (const [svcName, svcDef] of Object.entries(services)) {
          if (svcName === mainName || !svcDef.image) continue;
          const img = parseImage(svcDef.image);
          if (!img || img.tag !== mainImg.tag) continue;
          const explicitLock = policy[appId]?.images?.[svcName]?.lock;
          if (explicitLock === "none") continue;
          if (!explicitLock && PROTECTED_IMAGE_RE.test(img.repo)) continue;
          pairedServices.push({ name: svcName, img });
        }

        const allTags = await listTags(mainImg.registry, mainImg.repo);
        const compatible = allTags
          .map((t) => parseVersionTag(t))
          .filter((p): p is ParsedTag => p !== null && isCompatibleTag(mainParsed, p));

        const allowed = compatible
          .filter((c) => isAllowedUpgrade(mainParsed, c, mainLock))
          .sort((a, b) => compareVersions(b, a));

        const blockedMajors = compatible
          .filter((c) => compareVersions(c, mainParsed) > 0 && !isAllowedUpgrade(mainParsed, c, mainLock))
          .sort((a, b) => compareVersions(b, a));

        if (blockedMajors[0]) {
          const topMajor = blockedMajors[0];
          const majorOk = await hasAllRequiredArchs(
            pairedServices.map((p) => p.img),
            topMajor.raw,
            requiredArchs,
          );
          if (majorOk) {
            report.majorAvailable.push({
              appId,
              appName: config.name,
              currentVersion: config.version,
              latestMajor: deriveConfigVersion(config.version, mainImg.tag, topMajor.raw, mainParsed.suffix),
              source: config.source,
            });
          }
        }

        let chosen: ParsedTag | null = null;
        for (const cand of allowed.slice(0, 8)) {
          const ok = await hasAllRequiredArchs(
            pairedServices.map((p) => p.img),
            cand.raw,
            requiredArchs,
          );
          if (ok) {
            chosen = cand;
            break;
          }
        }

        if (chosen) {
          for (const pair of pairedServices) {
            const newImageRef = `${pair.img.raw.slice(0, pair.img.raw.lastIndexOf(":"))}:${chosen.raw}`;
            composeRaw = composeRaw.split(pair.img.raw).join(newImageRef);
            updatedServices.push(`${pair.name}:${chosen.raw}`);
          }
          config.version = deriveConfigVersion(config.version, mainImg.tag, chosen.raw, mainParsed.suffix);
          appChanged = true;
          console.log(`[UPDATE] ${appId}: ${oldConfigVersion} -> ${config.version} (${updatedServices.join(", ")})`);
        } else {
          const majorNote = blockedMajors[0] ? ` (major available: ${blockedMajors[0].raw})` : "";
          console.log(`[OK]     ${appId}: ${config.version} is up to date${majorNote}`);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`[ERROR]  ${appId}: ${message}`);
        report.errors.push({ appId, message });
      }
    } else {
      console.log(`[SKIP]   ${appId}: ${mainImg.tag} (rolling or locked)`);
    }

    // 2. Check independent auxiliary services explicitly opted into policy (e.g. paperless-gotenberg)
    for (const [svcName, svcDef] of Object.entries(services)) {
      if (svcName === mainName || !svcDef.image) continue;
      const explicitLock = policy[appId]?.images?.[svcName]?.lock;
      if (!explicitLock || explicitLock === "none") continue;
      const img = parseImage(svcDef.image);
      if (!img || img.tag === mainImg.tag) continue;
      const parsed = parseVersionTag(img.tag);
      if (!parsed) continue;

      try {
        const allTags = await listTags(img.registry, img.repo);
        const allowed = allTags
          .map((t) => parseVersionTag(t))
          .filter(
            (p): p is ParsedTag =>
              p !== null && isCompatibleTag(parsed, p) && isAllowedUpgrade(parsed, p, explicitLock),
          )
          .sort((a, b) => compareVersions(b, a));

        for (const cand of allowed.slice(0, 5)) {
          if (await hasAllRequiredArchs([img], cand.raw, requiredArchs)) {
            const newImageRef = `${img.raw.slice(0, img.raw.lastIndexOf(":"))}:${cand.raw}`;
            composeRaw = composeRaw.split(img.raw).join(newImageRef);
            updatedServices.push(`${svcName}:${cand.raw}`);
            appChanged = true;
            console.log(`[UPDATE] ${appId}/${svcName}: ${img.tag} -> ${cand.raw}`);
            break;
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`[ERROR]  ${appId}/${svcName}: ${message}`);
        report.errors.push({ appId: `${appId}/${svcName}`, message });
      }
    }

    if (appChanged) {
      config.tipi_version = (config.tipi_version || 0) + 1;
      config.updated_at = Date.now();
      if (!DRY_RUN) {
        fs.writeFileSync(composePath, composeRaw, "utf8");
        fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
      }
      report.updated.push({
        appId,
        appName: config.name,
        oldVersion: oldConfigVersion,
        newVersion: config.version,
        services: updatedServices,
        tipiVersion: config.tipi_version,
      });
    }
  }

  if (REPORT_PATH) {
    fs.writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  }

  console.log(
    `\nSummary: ${report.updated.length} updated, ${report.majorAvailable.length} major available, ${report.errors.length} errors.${DRY_RUN ? " (dry-run)" : ""}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
