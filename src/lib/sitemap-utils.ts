/**
 * Shared helpers for the split sitemap system. Each route file imports the
 * helpers it needs and emits a focused <urlset> so the parent sitemap index
 * (`/sitemap.xml`) can reference small, fast feeds instead of one giant file.
 */
export type SitemapImage = { loc: string; title?: string };
export type UrlEntry = {
  loc: string;
  lastmod: string;
  changefreq?: string;
  priority?: string;
  images?: SitemapImage[];
};

export const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const absUrl = (origin: string, u: string) =>
  /^https?:\/\//i.test(u) ? u : `${origin}${u.startsWith("/") ? u : `/${u}`}`;

export function renderUrlset(origin: string, entries: UrlEntry[]): string {
  const lines = entries.map((u) => {
    const imageXml = (u.images ?? [])
      .map(
        (img) =>
          `<image:image><image:loc>${escapeXml(img.loc)}</image:loc>${
            img.title ? `<image:title>${escapeXml(img.title)}</image:title>` : ""
          }</image:image>`,
      )
      .join("");
    return `  <url><loc>${origin}${u.loc}</loc><lastmod>${u.lastmod}</lastmod>${
      u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : ""
    }${u.priority ? `<priority>${u.priority}</priority>` : ""}${imageXml}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${lines.join("\n")}
</urlset>`;
}

export const sitemapHeaders = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
};

export const today = () => new Date().toISOString().slice(0, 10);
