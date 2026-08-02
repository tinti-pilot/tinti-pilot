import { promises as fs } from "fs";
import path from "path";
import type { SiteData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "sites.json");

async function readAll(): Promise<SiteData[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as SiteData[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeAll(sites: SiteData[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(sites, null, 2), "utf-8");
}

export async function saveSite(site: SiteData): Promise<void> {
  const sites = await readAll();
  const index = sites.findIndex((s) => s.id === site.id);
  if (index >= 0) {
    sites[index] = site;
  } else {
    sites.push(site);
  }
  await writeAll(sites);
}

export async function getSite(id: string): Promise<SiteData | undefined> {
  const sites = await readAll();
  return sites.find((s) => s.id === id);
}
