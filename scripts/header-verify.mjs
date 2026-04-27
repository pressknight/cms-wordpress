// HTTP header crawl-readiness verification.
// For every URL in the sitemap (and a handful of asset URLs scraped from the
// homepage), probe:
//   - Final status after following redirects
//   - Redirect chain (length, types, host changes, http→https upgrades)
//   - Content-Type accuracy
//   - Cache-Control (long-lived for static assets, short/none for HTML)
//   - X-Robots-Tag (no accidental noindex)
//   - HSTS (Strict-Transport-Security)
//   - Vary (presence on HTML — important for cache keying)
//   - Compression negotiation (gzip/br accepted)
import { writeFileSync } from "node:fs";

const ORIGIN = "https://cms-wordpress.lovable.app";

async function chase(url, hops = []) {
  const res = await fetch(url, {
    redirect: "manual",
    headers: { "Accept-Encoding": "gzip, br", "User-Agent": "Mozilla/5.0 SEO-Header-Verifier" },
  });
  hops.push({
    url,
    status: res.status,
    headers: Object.fromEntries(res.headers.entries()),
  });
  if (res.status >= 300 && res.status < 400 && hops.length < 6) {
    const loc = res.headers.get("location");
    if (!loc) return hops;
    const next = loc.startsWith("http") ? loc : new URL(loc, url).href;
    return chase(next, hops);
  }
  return hops;
}

function classify(contentType = "") {
  const ct = contentType.toLowerCase();
  if (ct.includes("text/html")) return "html";
  if (ct.includes("application/xml") || ct.includes("text/xml")) return "xml";
  if (ct.includes("text/plain")) return "text";
  if (ct.includes("javascript")) return "js";
  if (ct.includes("text/css")) return "css";
  if (ct.startsWith("image/")) return "image";
  if (ct.startsWith("font/") || ct.includes("woff")) return "font";
  if (ct.includes("application/json")) return "json";
  return "other";
}

function judgeCache(kind, cc = "") {
  const lc = cc.toLowerCase();
  // Static assets: want long max-age + immutable
  if (kind === "js" || kind === "css" || kind === "image" || kind === "font") {
    const m = lc.match(/max-age=(\d+)/);
    const age = m ? parseInt(m[1]) : 0;
    if (age >= 86400 * 30 || lc.includes("immutable")) return { ok: true, note: `long-lived (${age || "immutable"})` };
    if (age > 0) return { ok: false, note: `short max-age=${age} for static asset (want ≥30d + immutable)` };
    return { ok: false, note: "no max-age — static asset will be re-validated each visit" };
  }
  // HTML / XML / text: should be revalidated; long-cache is BAD because it
  // makes deploys invisible and CMS edits stale.
  if (kind === "html" || kind === "xml" || kind === "text") {
    if (lc.includes("no-store")) return { ok: true, note: "no-store (always fresh)" };
    if (lc.includes("no-cache") || lc.includes("must-revalidate")) return { ok: true, note: lc };
    const m = lc.match(/max-age=(\d+)/);
    const age = m ? parseInt(m[1]) : 0;
    if (age === 0 && (lc.includes("public") || lc.includes("private"))) return { ok: true, note: lc };
    if (age > 0 && age <= 3600) return { ok: true, note: `short max-age=${age}` };
    if (age > 3600) return { ok: false, note: `max-age=${age}s too long for ${kind} — CMS edits will be stale` };
    if (!cc) return { ok: false, note: "no Cache-Control — browsers/CDNs guess heuristically" };
    return { ok: true, note: lc };
  }
  return { ok: true, note: lc || "n/a" };
}

// 1. Sitemap URLs
const smXml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
const sitemapUrls = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => !u.includes("#") && !u.endsWith("/lumen-analytics") && !u.endsWith("/northwave-store") && !u.endsWith("/helio-platform") && !u.endsWith("/vault-finance"))
  // Keep distinct docs only
  .filter((u, i, a) => a.indexOf(u) === i);

// 2. Asset URLs scraped from homepage HTML
const homeHtml = await (await fetch(ORIGIN + "/")).text();
const assetUrls = [
  ...homeHtml.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),
].map((m) => ORIGIN + m[1]).slice(0, 4);

// 3. Crawler-related endpoints
const utilUrls = [
  `${ORIGIN}/robots.txt`,
  `${ORIGIN}/sitemap.xml`,
  `${ORIGIN}/favicon.ico`,
];

const all = [...sitemapUrls.slice(0, 8), ...utilUrls, ...assetUrls];

const rows = [];
for (const u of all) {
  try {
    const hops = await chase(u);
    const last = hops[hops.length - 1];
    const ct = last.headers["content-type"] || "";
    const cc = last.headers["cache-control"] || "";
    const xr = last.headers["x-robots-tag"] || "";
    const hsts = last.headers["strict-transport-security"] || "";
    const vary = last.headers["vary"] || "";
    const enc = last.headers["content-encoding"] || "";
    const kind = classify(ct);
    const cache = judgeCache(kind, cc);

    // Redirect chain analysis
    const redirectIssues = [];
    if (hops.length > 1) {
      const startsHttp = hops[0].url.startsWith("http://");
      const finalHttps = last.url.startsWith("https://");
      if (startsHttp && finalHttps) redirectIssues.push("✅ http→https upgrade");
      if (hops.length > 2) redirectIssues.push(`⚠ ${hops.length - 1}-hop chain (slows crawl)`);
      const codes = hops.slice(0, -1).map((h) => h.status);
      if (codes.includes(302)) redirectIssues.push("⚠ uses 302 (temporary) — use 301 for permanent moves");
    }

    rows.push({
      url: u,
      finalUrl: last.url,
      status: last.status,
      hops: hops.length,
      contentType: ct,
      kind,
      cacheControl: cc,
      cacheVerdict: cache.ok ? `✅ ${cache.note}` : `❌ ${cache.note}`,
      xRobotsTag: xr,
      xRobotsOk: !xr || !/noindex|nofollow|none/i.test(xr),
      hsts,
      vary,
      encoding: enc,
      redirectIssues,
    });
  } catch (e) {
    rows.push({ url: u, finalUrl: u, status: "ERR", hops: 0, contentType: "", kind: "?", cacheControl: "", cacheVerdict: `❌ ${e}`, xRobotsTag: "", xRobotsOk: true, hsts: "", vary: "", encoding: "", redirectIssues: [] });
  }
}

// 4. HTTPS-only test: hit http:// version of homepage to verify upgrade
let httpsUpgrade;
try {
  const hops = await chase("http://cms-wordpress.lovable.app/");
  httpsUpgrade = {
    hops: hops.length,
    finalScheme: hops[hops.length - 1].url.split(":")[0],
    chainStatuses: hops.map((h) => h.status),
  };
} catch (e) {
  httpsUpgrade = { error: String(e) };
}

// 5. Site-wide HTTPS / HSTS check (from homepage)
const homeHeaders = rows.find((r) => r.finalUrl === ORIGIN + "/")?.hsts || "";

// Render report
const lines = [];
const push = (s = "") => lines.push(s);

push("# HTTP Header Crawl-Readiness Report");
push(`Generated: ${new Date().toISOString()}`);
push(`Origin: ${ORIGIN}`);
push("");
push("## 1. Site-wide signals");
push(`- HTTPS upgrade from http://: ${httpsUpgrade.error ? "❌ " + httpsUpgrade.error : `${httpsUpgrade.hops}-hop chain (${httpsUpgrade.chainStatuses.join("→")}) → ${httpsUpgrade.finalScheme}`}`);
push(`- Strict-Transport-Security on homepage: ${homeHeaders ? "✅ `" + homeHeaders + "`" : "❌ missing — browsers won't pin HTTPS for repeat visits"}`);
push("");
push("## 2. Per-URL header summary");
push("");
push("| # | URL | Final | Hops | Kind | Content-Type | Cache verdict | X-Robots | Encoding |");
push("|---|-----|-------|------|------|--------------|---------------|----------|----------|");
rows.forEach((r, i) => {
  const xr = r.xRobotsOk ? (r.xRobotsTag ? `✅ \`${r.xRobotsTag}\`` : "✅ none") : `❌ \`${r.xRobotsTag}\``;
  push(`| ${i + 1} | \`${r.url.replace(ORIGIN, "")}\` | ${r.status} | ${r.hops} | ${r.kind} | \`${r.contentType.split(";")[0]}\` | ${r.cacheVerdict} | ${xr} | ${r.encoding || "—"} |`);
});
push("");
push("## 3. Redirect chain notes");
const withRedirects = rows.filter((r) => r.redirectIssues.length > 0);
if (withRedirects.length === 0) {
  push("- ✅ No redirect chains detected on sampled URLs.");
} else {
  for (const r of withRedirects) {
    push(`- \`${r.url.replace(ORIGIN, "")}\`: ${r.redirectIssues.join("; ")}`);
  }
}
push("");
push("## 4. Aggregate findings");
const cacheBad = rows.filter((r) => r.cacheVerdict.startsWith("❌"));
const xrBad = rows.filter((r) => !r.xRobotsOk);
const ctBad = rows.filter((r) => !r.contentType);
push(`- ❌ Cache-Control issues: ${cacheBad.length}`);
cacheBad.forEach((r) => push(`  - \`${r.url.replace(ORIGIN, "")}\` — ${r.cacheVerdict.slice(2)}`));
push(`- ❌ X-Robots-Tag issues (noindex/nofollow): ${xrBad.length}`);
xrBad.forEach((r) => push(`  - \`${r.url.replace(ORIGIN, "")}\` — ${r.xRobotsTag}`));
push(`- ❌ Missing Content-Type: ${ctBad.length}`);
ctBad.forEach((r) => push(`  - \`${r.url.replace(ORIGIN, "")}\``));
push("");
push("## 5. Recommendations checklist");
push("- HTML responses should use `Cache-Control: no-cache` or short `max-age` (≤1h) so CMS edits propagate.");
push("- Hashed static assets under `/assets/` should use `Cache-Control: public, max-age=31536000, immutable`.");
push("- Redirects should be 301 (permanent) when the destination is stable; 302 only for temporary.");
push("- Avoid redirect chains > 1 hop (each hop costs crawl budget).");
push("- `Strict-Transport-Security` should be set with at least `max-age=15552000` once HTTPS is stable.");
push("- Never set `X-Robots-Tag: noindex` on canonical pages (verified above).");

const md = lines.join("\n") + "\n";
writeFileSync("/mnt/documents/header-verification-report.md", md);
console.log(md);
