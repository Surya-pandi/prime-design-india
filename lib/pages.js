import { readFile } from "node:fs/promises";
import path from "node:path";
import { rewriteLegacyLinks, toLegacyPageKey } from "./routes";

const CONTENT_FILE = path.join(process.cwd(), "content", "pages.json");

export async function getPages() {
  const raw = await readFile(CONTENT_FILE, "utf8");
  return JSON.parse(raw);
}

export async function getLegacyPage(slug) {
  const pages = await getPages();
  const page = pages[toLegacyPageKey(slug)] || null;

  if (!page) return null;

  return {
    ...page,
    html: rewriteLegacyLinks(page.html)
  };
}
