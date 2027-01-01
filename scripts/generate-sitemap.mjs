import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const API_PRODUCTS_URL = "https://api.decorom.in/api/products?page=0&size=300";

async function fetchLiveProducts() {
  try {
    const res = await fetch(API_PRODUCTS_URL, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const payload = await res.json();
    const list = payload?.content ?? payload?.data ?? (Array.isArray(payload) ? payload : []);
    return Array.isArray(list) ? list : [];
  } catch (err) {
    console.warn(`[Sitemap Generator] Live API fetch skipped (${err.message}); using fallback catalog.`);
    return [];
  }
}

async function generateSitemap() {
  const BASE_URL = "https://www.decorom.in";
  const today = new Date().toISOString().split("T")[0];

  const categoriesUrl = pathToFileURL(
    path.join(rootDir, "src", "constants", "categories.js")
  ).href;
  const categoriesModule = await import(categoriesUrl);
  const { CATEGORIES, slugify } = categoriesModule;

  const bestSellersUrl = pathToFileURL(
    path.join(rootDir, "src", "config", "bestSellers.js")
  ).href;
  const bestSellersModule = await import(bestSellersUrl);
  const { BEST_SELLER_FALLBACKS } = bestSellersModule;

  const productUrlModule = await import(
    pathToFileURL(path.join(rootDir, "src", "utils", "productUrl.js")).href
  );
  const { getProductUrl, slugifyProductName } = productUrlModule;

  const urls = [
    { loc: `${BASE_URL}/`, lastmod: today, changefreq: "daily", priority: "1.0" },
    { loc: `${BASE_URL}/products`, lastmod: today, changefreq: "daily", priority: "0.9" },
    { loc: `${BASE_URL}/name-plate-ahmedabad`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { loc: `${BASE_URL}/best-sellers`, lastmod: today, changefreq: "weekly", priority: "0.85" },
    { loc: `${BASE_URL}/customers`, lastmod: today, changefreq: "weekly", priority: "0.8" },
    { loc: `${BASE_URL}/custom-design`, lastmod: today, changefreq: "monthly", priority: "0.75" },
    { loc: `${BASE_URL}/track-order`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/bulk-orders`, lastmod: today, changefreq: "monthly", priority: "0.75" },
    { loc: `${BASE_URL}/installation-guide`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/faq`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/about`, lastmod: today, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/contact`, lastmod: today, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/privacy-policy`, lastmod: today, changefreq: "yearly", priority: "0.3" },
    { loc: `${BASE_URL}/terms`, lastmod: today, changefreq: "yearly", priority: "0.3" },
    { loc: `${BASE_URL}/refund-policy`, lastmod: today, changefreq: "yearly", priority: "0.3" },
    { loc: `${BASE_URL}/shipping-policy`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  ];

  const staticCount = urls.length;

  let categoryCount = 0;
  if (Array.isArray(CATEGORIES)) {
    for (const cat of CATEGORIES) {
      const slug = slugify ? slugify(cat.name) : cat.name.toLowerCase().replace(/\s+/g, "-");
      urls.push({
        loc: `${BASE_URL}/category/${slug}`,
        lastmod: today,
        changefreq: "weekly",
        priority: "0.85",
      });
      categoryCount++;
    }
  }

  const curatedCollectionSlugs = [
    "led-nameplates",
    "vastu-religious-nameplates",
    "round-nameplates",
    "gujarati-nameplates",
    "office-desk-nameplates",
  ];
  for (const colSlug of curatedCollectionSlugs) {
    urls.push({
      loc: `${BASE_URL}/category/${colSlug}`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.85",
    });
    categoryCount++;
  }

  const liveProducts = await fetchLiveProducts();
  const seenIds = new Set();
  const mergedProducts = [];

  for (const prod of [...liveProducts, ...(Array.isArray(BEST_SELLER_FALLBACKS) ? BEST_SELLER_FALLBACKS : [])]) {
    if (prod?.id && !seenIds.has(prod.id)) {
      seenIds.add(prod.id);
      mergedProducts.push({ ...prod });
    }
  }

  // Ensure unique slugs even if live API hasn't returned prod.slug yet
  const usedSlugs = new Set();
  for (const prod of mergedProducts) {
    if (prod.slug && String(prod.slug).trim()) {
      usedSlugs.add(String(prod.slug).trim());
    }
  }
  for (const prod of mergedProducts) {
    if (!prod.slug || !String(prod.slug).trim()) {
      const base = slugifyProductName(prod.name) || "product";
      let candidate = base;
      let suffix = 2;
      while (usedSlugs.has(candidate)) {
        candidate = `${base}-${suffix++}`;
      }
      usedSlugs.add(candidate);
      prod.slug = candidate;
    }
  }

  let productCount = 0;
  for (const prod of mergedProducts) {
    const rawDate = prod.updatedAt || prod.createdAt;
    const parsedDate = rawDate ? new Date(rawDate) : null;
    const lastmod = parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toISOString().split("T")[0]
      : today;

    urls.push({
      loc: getProductUrl(prod),
      lastmod,
      changefreq: "weekly",
      priority: "0.8",
    });
    productCount++;
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const outputPath = path.join(rootDir, "public", "sitemap.xml");
  fs.writeFileSync(outputPath, xml, "utf-8");

  console.log(`[Sitemap Generator] Successfully generated public/sitemap.xml with ${urls.length} URLs:`);
  console.log(`  - ${staticCount} Core Static Pages`);
  console.log(`  - ${categoryCount} Material Category Pages`);
  console.log(`  - ${productCount} Individual Product Detail Pages (${liveProducts.length} live API + fallbacks)`);
}

generateSitemap().catch((err) => {
  console.error("[Sitemap Generator] Failed:", err);
  process.exit(1);
});
