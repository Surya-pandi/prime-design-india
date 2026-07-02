export function toPublicPath(slug) {
  const value = String(slug || "").replace(/^\/+/, "");

  if (!value || value === "index" || value === "index.php") return "/";
  if (value.endsWith(".php")) return `/${value.slice(0, -4)}`;

  return `/${value}`;
}

export function toLegacyPageKey(slug) {
  const value = String(slug || "").replace(/^\/+|\/+$/g, "");

  if (!value || value === "index" || value === "index.php") return "index.php";
  return value.endsWith(".php") ? value : `${value}.php`;
}

export function rewriteLegacyLinks(html) {
  return String(html || "").replace(
    /\bhref=(["'])(?:\/)?([a-z0-9_-]+)\.php\1/gi,
    (_, quote, slug) => `href=${quote}${toPublicPath(`${slug}.php`)}${quote}`
  );
}
