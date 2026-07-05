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

  const pageBanners = {
    apply: `<div class="banner container-fluid">
      <div class="imgrow">
        <img src="/assets/images/subpage/apply-now.jpg" width="100%" height="100%" alt="Engineers collaborating on a product design" />
      </div>
    </div>`
  };
  const html = pageBanners[slug]
    ? page.html.replace('<div class="wrapper">', `<div class="wrapper">\n${pageBanners[slug]}`)
    : page.html;

  return {
    ...page,
    html: rewriteLegacyLinks(html)
  };
}
