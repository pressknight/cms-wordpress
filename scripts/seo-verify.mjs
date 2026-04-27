// Automated SEO validation for the production homepage.
// Checks:
//  1. OG image is publicly reachable and has the declared 1200x630 dimensions.
//  2. Homepage JSON-LD parses, contains Organization/WebSite/WebPage, and
//     links to the canonical URL (og:url / canonical / WebPage.url all match).
//  3. /sitemap.xml is served, includes the homepage URL, and the homepage
//     entry has a valid <lastmod> in YYYY-MM-DD form.

const ORIGIN = "https://cms-wordpress.lovable.app";
const results = [];
const ok = (name, detail = "") => results.push({ status: "✅", name, detail });
const fail = (name, detail = "") => results.push({ status: "❌", name, detail });

// --- 1. Fetch homepage HTML ---
const homeRes = await fetch(ORIGIN + "/", { redirect: "follow" });
if (!homeRes.ok) {
  fail("Homepage reachable", `status ${homeRes.status}`);
  console.log(results);
  process.exit(1);
}
ok("Homepage reachable", `status ${homeRes.status}`);
const html = await homeRes.text();

// --- 2. Extract meta tags ---
const metaTags = [...html.matchAll(/<meta\s+([^>]+?)\/?>/gi)].map((m) => {
  const attrs = {};
  for (const a of m[1].matchAll(/(\w[\w:-]*)\s*=\s*"([^"]*)"/g)) attrs[a[1]] = a[2];
  return attrs;
});
const getMeta = (key, val) =>
  metaTags.find((t) => (t.property === val || t.name === val))?.content;

const ogUrl = getMeta("property", "og:url");
const ogImage = getMeta("property", "og:image");
const ogImageW = getMeta("property", "og:image:width");
const ogImageH = getMeta("property", "og:image:height");
const ogImageAlt = getMeta("property", "og:image:alt");
const ogSiteName = getMeta("property", "og:site_name");
const ogLocale = getMeta("property", "og:locale");
const twImage = getMeta("name", "twitter:image");
const twImageAlt = getMeta("name", "twitter:image:alt");

const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
const canonical = canonicalMatch?.[1];

ogSiteName ? ok("og:site_name present", ogSiteName) : fail("og:site_name present");
ogLocale ? ok("og:locale present", ogLocale) : fail("og:locale present");
ogImageAlt ? ok("og:image:alt present", ogImageAlt) : fail("og:image:alt present");
twImageAlt ? ok("twitter:image:alt present", twImageAlt) : fail("twitter:image:alt present");
ogImage === twImage
  ? ok("og:image === twitter:image")
  : fail("og:image === twitter:image", `${ogImage} vs ${twImage}`);
canonical === ogUrl
  ? ok("canonical === og:url", canonical)
  : fail("canonical === og:url", `${canonical} vs ${ogUrl}`);

// --- 3. Verify OG image is publicly accessible & dimensions ---
if (ogImage) {
  const imgRes = await fetch(ogImage, { redirect: "follow" });
  if (!imgRes.ok) {
    fail("og:image publicly accessible", `status ${imgRes.status}`);
  } else {
    ok("og:image publicly accessible", `status ${imgRes.status}, type ${imgRes.headers.get("content-type")}`);
    // Read image bytes to inspect dimensions (PNG / JPEG headers).
    const buf = new Uint8Array(await imgRes.arrayBuffer());
    let actualW, actualH;
    // PNG: bytes 16-23 are width/height big-endian uint32
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      actualW = (buf[16] << 24) | (buf[17] << 16) | (buf[18] << 8) | buf[19];
      actualH = (buf[20] << 24) | (buf[21] << 16) | (buf[22] << 8) | buf[23];
    } else if (buf[0] === 0xff && buf[1] === 0xd8) {
      // JPEG: scan for SOF0/SOF2 marker
      let i = 2;
      while (i < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        const len = (buf[i + 2] << 8) | buf[i + 3];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          actualH = (buf[i + 5] << 8) | buf[i + 6];
          actualW = (buf[i + 7] << 8) | buf[i + 8];
          break;
        }
        i += 2 + len;
      }
    }
    if (actualW && actualH) {
      const aspect = actualW / actualH;
      const declaredW = parseInt(ogImageW || "0");
      const declaredH = parseInt(ogImageH || "0");
      ok("og:image actual dimensions", `${actualW}x${actualH} (aspect ${aspect.toFixed(3)})`);
      // Warn if declared dimensions don't match actual.
      if (declaredW && declaredH) {
        if (declaredW === actualW && declaredH === actualH) {
          ok("og:image declared = actual", `${declaredW}x${declaredH}`);
        } else {
          fail("og:image declared = actual", `declared ${declaredW}x${declaredH} vs actual ${actualW}x${actualH}`);
        }
      }
      // Recommended: 1200x630 (1.91:1) for Facebook/LinkedIn/Twitter summary_large_image.
      if (Math.abs(aspect - 1.91) < 0.05) {
        ok("og:image aspect ratio ~1.91:1");
      } else {
        fail("og:image aspect ratio ~1.91:1", `actual aspect ${aspect.toFixed(3)} — recommended 1.91:1`);
      }
    } else {
      fail("og:image dimensions readable", "could not parse image header");
    }
  }
} else {
  fail("og:image present in HTML");
}

// --- 4. JSON-LD validation ---
const ldBlocks = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(
  (m) => m[1].trim(),
);
ok("JSON-LD blocks found", `count=${ldBlocks.length}`);
let parsedAll = [];
for (const [i, block] of ldBlocks.entries()) {
  try {
    const parsed = JSON.parse(block);
    parsedAll.push(parsed);
    ok(`JSON-LD #${i + 1} parses`);
  } catch (e) {
    fail(`JSON-LD #${i + 1} parses`, e.message);
  }
}
const allNodes = parsedAll.flatMap((p) =>
  Array.isArray(p) ? p : p["@graph"] ? p["@graph"] : [p],
);
const types = allNodes.map((n) => n["@type"]).filter(Boolean);
["Organization", "WebSite", "WebPage"].forEach((t) =>
  types.includes(t) ? ok(`Schema type ${t} present`) : fail(`Schema type ${t} present`, `found: ${types.join(", ")}`),
);
const webPage = allNodes.find((n) => n["@type"] === "WebPage");
if (webPage) {
  webPage.url === canonical
    ? ok("WebPage.url === canonical", webPage.url)
    : fail("WebPage.url === canonical", `${webPage.url} vs ${canonical}`);
  const isPartOfId = webPage.isPartOf?.["@id"];
  const website = allNodes.find((n) => n["@type"] === "WebSite");
  if (website && isPartOfId === website["@id"]) {
    ok("WebPage.isPartOf links to WebSite", isPartOfId);
  } else {
    fail("WebPage.isPartOf links to WebSite", `WebPage.isPartOf=${isPartOfId} WebSite.@id=${website?.["@id"]}`);
  }
}

// --- 5. Sitemap validation ---
const smRes = await fetch(ORIGIN + "/sitemap.xml");
if (!smRes.ok) {
  fail("Sitemap reachable", `status ${smRes.status}`);
} else {
  ok("Sitemap reachable", `status ${smRes.status}, type ${smRes.headers.get("content-type")}`);
  const xml = await smRes.text();
  const homeEntry = xml.match(
    new RegExp(`<url>\\s*<loc>${ORIGIN}/</loc>\\s*<lastmod>(\\d{4}-\\d{2}-\\d{2})</lastmod>`),
  );
  homeEntry
    ? ok("Sitemap has homepage with valid YYYY-MM-DD lastmod", homeEntry[1])
    : fail("Sitemap has homepage with valid YYYY-MM-DD lastmod", "homepage <url> entry not found");
}

console.log("\n=== SEO verification report ===");
for (const r of results) console.log(`${r.status} ${r.name}${r.detail ? "  —  " + r.detail : ""}`);
const failed = results.filter((r) => r.status === "❌").length;
console.log(`\n${failed === 0 ? "✅ all checks passed" : `❌ ${failed} check(s) failed`}`);
process.exit(failed === 0 ? 0 : 1);
