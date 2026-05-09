// Build-time SEO validation for per-page JSON-LD.
//
// For each route in PAGES, fetches the rendered HTML and validates:
//  1. All <script type="application/ld+json"> blocks parse.
//  2. Every JSON-LD node with an @id is unique within the page (no two nodes
//     share an @id, which would collapse them in Google's entity graph).
//  3. For Service / BlogPosting / CreativeWork / FAQPage / BreadcrumbList,
//     the @id must follow the `${canonical}#<fragment>` convention so the
//     entity is anchored to the page's canonical URL.
//  4. The canonical URL (from <link rel="canonical">) matches the URL portion
//     of every relevant @id (the part before the `#fragment`).
//  5. BreadcrumbList's last itemListElement points to the page's canonical URL.
//
// Run via: `node scripts/seo-jsonld-verify.mjs` (CI / pre-publish).

const ORIGIN = process.env.SEO_ORIGIN ?? "https://cms-wordpress.lovable.app";

// Static routes that always exist. Detail routes (blog/$slug, work/$slug)
// are discovered dynamically from the sitemap so the script stays accurate
// as CMS content changes.
const STATIC_PAGES = [
  "/",
  "/about",
  "/services",
  "/services/web-development",
  "/services/ai-development",
  "/services/mobile-app-development",
  "/services/saas-design",
  "/services/wordpress-development",
  "/services/shopify-store",
  "/services/graphic-design",
  "/process",
  "/work",
  "/blog",
  "/contact",
];

const ENTITY_TYPES_REQUIRING_PAGE_ID = new Set([
  "Service",
  "BlogPosting",
  "CreativeWork",
  "FAQPage",
  "BreadcrumbList",
]);

const results = [];
const ok = (n, d = "") => results.push({ status: "✅", n, d });
const fail = (n, d = "") => results.push({ status: "❌", n, d });

async function discoverDetailPaths() {
  const paths = [];
  for (const sm of ["/sitemap-blog.xml", "/sitemap-work.xml"]) {
    try {
      const res = await fetch(ORIGIN + sm);
      if (!res.ok) continue;
      const xml = await res.text();
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const u = new URL(m[1]);
        if (u.origin === ORIGIN) paths.push(u.pathname);
      }
    } catch {
      // ignore — sitemap may be unavailable in dev
    }
  }
  return paths;
}

function extractJsonLd(html) {
  const blocks = [
    ...html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  const nodes = [];
  for (const [i, m] of blocks.entries()) {
    let parsed;
    try {
      parsed = JSON.parse(m[1].trim());
    } catch (e) {
      throw new Error(`block #${i + 1} invalid JSON: ${e.message}`);
    }
    const flat = Array.isArray(parsed)
      ? parsed
      : parsed["@graph"]
        ? parsed["@graph"]
        : [parsed];
    for (const n of flat) nodes.push(n);
  }
  return nodes;
}

function extractCanonical(html) {
  const m = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
  return m?.[1];
}

async function validatePage(path) {
  const url = ORIGIN + path;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    fail(`GET ${path}`, `status ${res.status}`);
    return;
  }
  const html = await res.text();
  const canonical = extractCanonical(html);
  if (!canonical) {
    fail(`${path}: canonical present`);
    return;
  }

  let nodes;
  try {
    nodes = extractJsonLd(html);
  } catch (e) {
    fail(`${path}: JSON-LD parses`, e.message);
    return;
  }

  // 1. unique @id within page
  const seen = new Map();
  let dup = false;
  for (const n of nodes) {
    if (!n["@id"]) continue;
    if (seen.has(n["@id"])) {
      fail(
        `${path}: unique @id`,
        `duplicate ${n["@id"]} (types: ${seen.get(n["@id"])} & ${n["@type"]})`,
      );
      dup = true;
    } else {
      seen.set(n["@id"], n["@type"]);
    }
  }
  if (!dup) ok(`${path}: unique @id across ${seen.size} node(s)`);

  // 2. canonical-anchored @id for entity types that should be page-scoped
  for (const n of nodes) {
    const t = n["@type"];
    if (!t || !ENTITY_TYPES_REQUIRING_PAGE_ID.has(t)) continue;
    const id = n["@id"];
    if (!id) {
      fail(`${path}: ${t} has @id`);
      continue;
    }
    const [base] = id.split("#");
    if (base !== canonical) {
      fail(
        `${path}: ${t} @id matches canonical`,
        `@id base "${base}" !== canonical "${canonical}"`,
      );
    } else {
      ok(`${path}: ${t} @id matches canonical`);
    }
  }

  // 3. BreadcrumbList last item points at canonical
  const bc = nodes.find((n) => n["@type"] === "BreadcrumbList");
  if (bc) {
    const items = bc.itemListElement ?? [];
    const last = items[items.length - 1];
    if (!last) {
      fail(`${path}: BreadcrumbList non-empty`);
    } else if (last.item !== canonical) {
      fail(
        `${path}: BreadcrumbList tail = canonical`,
        `last.item "${last.item}" !== canonical "${canonical}"`,
      );
    } else {
      ok(`${path}: BreadcrumbList tail = canonical`);
    }
  }
}

const detailPaths = await discoverDetailPaths();
const all = [...STATIC_PAGES, ...detailPaths];
console.log(`Validating ${all.length} page(s) at ${ORIGIN}…\n`);
for (const p of all) await validatePage(p);

console.log("\n=== JSON-LD verification report ===");
for (const r of results)
  console.log(`${r.status} ${r.n}${r.d ? "  —  " + r.d : ""}`);
const failed = results.filter((r) => r.status === "❌").length;
console.log(
  `\n${failed === 0 ? "✅ all checks passed" : `❌ ${failed} check(s) failed`}`,
);
process.exit(failed === 0 ? 0 : 1);
