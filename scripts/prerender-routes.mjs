import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const BASE_URL = "https://www.decorom.in";
const API_PRODUCTS_URL = "https://api.decorom.in/api/products?page=0&size=300";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function formatSize(sizeStr) {
  if (!sizeStr || typeof sizeStr !== "string") return "";
  return sizeStr.replace(/\s*\*\s*/g, " x ") + " inches";
}

function upgradeImageUrl(url) {
  if (!url || typeof url !== "string") return `${BASE_URL}/og-decorom.jpg`;
  return url.replace(/\/w_\d+,/, "/w_800,");
}

function resolveCategorySlug(material, categories, slugify) {
  const m = String(material || "").toLowerCase();
  if (!m) return null;
  const exact = categories.find((c) => c.name.toLowerCase() === m);
  if (exact) return slugify(exact.name);
  const partial = categories.find((c) => m.includes(c.name.toLowerCase()));
  return partial ? slugify(partial.name) : null;
}

async function fetchLiveProducts() {
  try {
    const res = await fetch(API_PRODUCTS_URL, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const list = payload?.content ?? payload?.data ?? (Array.isArray(payload) ? payload : []);
    return Array.isArray(list) ? list : [];
  } catch (err) {
    console.warn(`[Prerender] Live API fetch skipped (${err.message}); using fallback catalog.`);
    return [];
  }
}

function stripHomeHeadTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>/gi, "")
    .replace(/<meta\s+name="keywords"[^>]*>/gi, "")
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, "")
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
    .replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "");
}

function buildHeadTags({ title, description, canonical, image, type = "website", jsonLd = [] }) {
  const escTitle = escapeHtml(title);
  const escDesc = escapeHtml(description);
  const escCanonical = escapeHtml(canonical);
  const resolvedImage = image || `${BASE_URL}/og-decorom.jpg`;
  const escImage = escapeHtml(resolvedImage);
  const isDefaultOg = resolvedImage.endsWith("/og-decorom.jpg");
  const ogImageType = isDefaultOg
    ? `<meta data-rh="true" property="og:image:type" content="image/jpeg" />`
    : "";
  const ogImageDims = isDefaultOg
    ? [
        `<meta data-rh="true" property="og:image:width" content="1200" />`,
        `<meta data-rh="true" property="og:image:height" content="630" />`,
      ].join("\n    ")
    : "";

  const schemaBlocks = jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json">${safeJsonLd(schema)}</script>`
    )
    .join("\n    ");

  return [
    `<title data-rh="true">${escTitle}</title>`,
    `<meta data-rh="true" name="description" content="${escDesc}" />`,
    `<link data-rh="true" rel="canonical" href="${escCanonical}" />`,
    `<meta data-rh="true" property="og:type" content="${escapeHtml(type)}" />`,
    `<meta data-rh="true" property="og:site_name" content="Decorom" />`,
    `<meta data-rh="true" property="og:title" content="${escTitle}" />`,
    `<meta data-rh="true" property="og:description" content="${escDesc}" />`,
    `<meta data-rh="true" property="og:url" content="${escCanonical}" />`,
    `<meta data-rh="true" property="og:image" content="${escImage}" />`,
    ogImageType,
    ogImageDims,
    `<meta data-rh="true" property="og:image:alt" content="${escTitle}" />`,
    `<meta data-rh="true" property="og:locale" content="en_IN" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:site" content="@decorom_in" />`,
    `<meta data-rh="true" name="twitter:title" content="${escTitle}" />`,
    `<meta data-rh="true" name="twitter:description" content="${escDesc}" />`,
    `<meta data-rh="true" name="twitter:image" content="${escImage}" />`,
    schemaBlocks,
  ]
    .filter(Boolean)
    .join("\n    ");
}

function writeRouteHtml(template, routePath, pageMeta, bodyHtml) {
  const cleaned = stripHomeHeadTags(template);
  const headInject = buildHeadTags(pageMeta);
  let html = cleaned.replace("</head>", `    ${headInject}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml}</div>`
  );

  const normalized = routePath.replace(/^\/+|\/+$/g, "");
  const outDir = normalized ? path.join(distDir, normalized) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf-8");
}

async function prerender() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }
  const template = fs.readFileSync(templatePath, "utf-8");

  const categoriesModule = await import(
    pathToFileURL(path.join(rootDir, "src", "constants", "categories.js")).href
  );
  const { CATEGORIES, CATEGORY_SEO_DATA, slugify } = categoriesModule;

  const bestSellersModule = await import(
    pathToFileURL(path.join(rootDir, "src", "config", "bestSellers.js")).href
  );
  const { BEST_SELLER_FALLBACKS } = bestSellersModule;

  const liveProducts = await fetchLiveProducts();
  const seenIds = new Set();
  const products = [];
  for (const prod of [...liveProducts, ...(BEST_SELLER_FALLBACKS || [])]) {
    if (prod?.id && !seenIds.has(prod.id)) {
      seenIds.add(prod.id);
      products.push(prod);
    }
  }

  const staticPages = [
    {
      route: "/products",
      title: "Custom Designer Nameplates Catalog | Decorom Ahmedabad",
      description:
        "Browse handcrafted acrylic, wooden, ACP, mild steel, stainless steel, and resin nameplates for homes, villas, and offices. Free delivery across India.",
      heading: "All Designer Nameplates",
      summary:
        "Explore Decorom's full catalog of custom handcrafted door nameplates made in Ahmedabad with free pan-India delivery.",
    },
    {
      route: "/best-sellers",
      title: "Best Selling House Name Plates in Ahmedabad | From ₹799 | Decorom",
      description:
        "Shop Decorom's most-loved custom house & door name plates in Ahmedabad starting at ₹799. Acrylic, wooden, MS, SS 304 & LED designs with free delivery across India.",
      heading: "Best Selling Nameplates",
      summary:
        "Our most popular ready-to-order home and office nameplate designs crafted in Ahmedabad.",
    },
    {
      route: "/name-plate-ahmedabad",
      title: "Custom Name Plate in Ahmedabad | Maker & Shop | Decorom",
      description:
        "Custom house nameplates handcrafted in Ahmedabad with free delivery across India. Waterproof acrylic, wooden, ACP, metal & SS 304 door plates shipped with screws, bolts & farmo (character mounting template).",
      heading: "Custom Name Plate in Ahmedabad",
      summary:
        "Handcrafted acrylic, wooden, ACP, mild steel, stainless steel (SS 304), and resin door nameplates made in Ahmedabad and delivered across India with screws, bolts & farmo (character placement base template).",
    },
    {
      route: "/customers",
      title: "Happy Customers & Nameplate Gallery | Decorom",
      description:
        "See real installed custom nameplates at homes, villas, and offices across Ahmedabad and India crafted by Decorom.",
      heading: "Our Customers",
      summary:
        "Photos and stories from homeowners across Ahmedabad and India using Decorom nameplates.",
    },
    {
      route: "/custom-design",
      title: "Custom Nameplate Design Studio | Decorom Ahmedabad",
      description:
        "Design your custom home entrance nameplate online in English, Gujarati, or Hindi with instant preview and free delivery across India.",
      heading: "Custom Nameplate Design",
      summary:
        "Request a bespoke nameplate tailored to your door size, material, and font style.",
    },
    {
      route: "/about",
      title: "About Decorom | Handcrafted Nameplate Makers in Ahmedabad",
      description:
        "Learn about Decorom, Ahmedabad's custom nameplate studio crafting weatherproof wooden, acrylic, ACP, metal, and resin door plates.",
      heading: "About Decorom",
      summary:
        "Handcrafted custom designer nameplates made in Ahmedabad with pan-India doorstep delivery.",
    },
    {
      route: "/contact",
      title: "Contact Decorom | Nameplate Studio in Ahmedabad",
      description:
        "Get in touch with Decorom in Ahmedabad for custom home or office nameplates, bulk orders, and WhatsApp design assistance.",
      heading: "Contact Decorom",
      summary:
        "Reach our Ahmedabad nameplate team for custom sizing, language options, and order help.",
    },
    {
      route: "/privacy-policy",
      title: "Privacy Policy | Decorom",
      description: "Read how Decorom collects, uses, and protects your order and personal information.",
      heading: "Privacy Policy",
      summary: "Privacy and data protection practices for Decorom customers.",
    },
    {
      route: "/terms",
      title: "Terms & Conditions | Decorom",
      description: "Review Decorom's terms and conditions for custom nameplate orders, delivery, and usage.",
      heading: "Terms & Conditions",
      summary: "Order terms and conditions for custom nameplates from Decorom.",
    },
    {
      route: "/refund-policy",
      title: "Refund & Replacement Policy | Decorom",
      description: "Understand Decorom's damaged-in-transit replacement and refund policy for custom nameplates.",
      heading: "Refund Policy",
      summary: "Replacement and refund guidelines for Decorom custom nameplate orders.",
    },
    {
      route: "/shipping-policy",
      title: "Shipping & Delivery Policy | Decorom",
      description: "Free pan-India shipping timelines and packaging details for handcrafted Decorom nameplates.",
      heading: "Shipping Policy",
      summary: "Free doorstep delivery across India from our Ahmedabad studio.",
    },
  ];

  const categoryLinksHtml = CATEGORIES.map((cat) => {
    const slug = slugify(cat.name);
    return `<li><a href="/category/${escapeHtml(slug)}">${escapeHtml(cat.name)} Nameplates</a></li>`;
  }).join("");

  let count = 0;

  for (const page of staticPages) {
    const canonical = `${BASE_URL}${page.route}`;
    const linksList =
      page.route === "/products" || page.route === "/best-sellers"
        ? `<ul>${products
            .slice(0, 68)
            .map((p) => `<li><a href="/products/${escapeHtml(p.id)}">${escapeHtml(p.name)}</a></li>`)
            .join("")}</ul>`
        : "";
    const bodyHtml = `<main style="padding:2rem;max-width:960px;margin:0 auto"><h1>${escapeHtml(
      page.heading
    )}</h1><p>${escapeHtml(page.summary)}</p><nav aria-label="Categories"><ul>${categoryLinksHtml}</ul></nav>${linksList}<p><a href="/">Back to Decorom Home</a></p></main>`;

    writeRouteHtml(
      template,
      page.route,
      {
        title: page.title,
        description: page.description,
        canonical,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
              { "@type": "ListItem", position: 2, name: page.heading, item: canonical },
            ],
          },
        ],
      },
      bodyHtml
    );
    count++;
  }

  for (const cat of CATEGORIES) {
    const slug = slugify(cat.name);
    const seo = CATEGORY_SEO_DATA[slug] || {};
    const canonical = `${BASE_URL}/category/${slug}`;
    const title = seo.title ? `${seo.title} | Decorom` : `${cat.name} Nameplates | Decorom`;
    const description =
      seo.description ||
      `Shop custom handcrafted ${cat.name} nameplates in Ahmedabad with free delivery across India.`;
    const catProducts = products.filter(
      (p) => resolveCategorySlug(p.material, CATEGORIES, slugify) === slug
    );
    const productLinks = (catProducts.length > 0 ? catProducts : products.slice(0, 8))
      .map((p) => `<li><a href="/products/${escapeHtml(p.id)}">${escapeHtml(p.name)}</a></li>`)
      .join("");

    const bodyHtml = `<main style="padding:2rem;max-width:960px;margin:0 auto"><h1>${escapeHtml(
      cat.name
    )} Nameplates</h1><p>${escapeHtml(description)}</p><ul>${productLinks}</ul><nav aria-label="Categories"><ul>${categoryLinksHtml}</ul></nav></main>`;

    writeRouteHtml(
      template,
      `/category/${slug}`,
      {
        title,
        description,
        canonical,
        image: cat.images?.[0] || `${BASE_URL}/logo/hero-bg.jpg`,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Products", item: `${BASE_URL}/products` },
              { "@type": "ListItem", position: 3, name: `${cat.name} Nameplates`, item: canonical },
            ],
          },
        ],
      },
      bodyHtml
    );
    count++;
  }

  for (const prod of products) {
    const route = `/products/${prod.id}`;
    const canonical = `${BASE_URL}${route}`;
    const image = upgradeImageUrl(prod.thumbnailUrl);
    const sizeText = formatSize(prod.defaultSize);
    const price = Number(prod.basePrice) > 0 ? Number(prod.basePrice) : 0;
    const catSlug = resolveCategorySlug(prod.material, CATEGORIES, slugify);
    const catName = catSlug
      ? CATEGORIES.find((c) => slugify(c.name) === catSlug)?.name || prod.material
      : prod.material || "Custom";

    const title = `${prod.name} | Decorom`;
    const description = [
      `Buy ${prod.name} handcrafted by Decorom in Ahmedabad.`,
      prod.material ? `Material: ${prod.material}.` : "",
      sizeText ? `Size: ${sizeText}.` : "",
      price > 0 ? `Price: ₹${price}.` : "",
      "Free doorstep delivery across India.",
    ]
      .filter(Boolean)
      .join(" ");

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: prod.name,
      image: [image],
      description,
      sku: String(prod.id),
      brand: { "@type": "Brand", name: "Decorom" },
      ...(prod.material ? { material: prod.material } : {}),
      ...(price > 0
        ? {
            offers: {
              "@type": "Offer",
              url: canonical,
              priceCurrency: "INR",
              price,
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
    };

    const breadcrumbItems = [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${BASE_URL}/products` },
    ];
    if (catSlug) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 3,
        name: `${catName} Nameplates`,
        item: `${BASE_URL}/category/${catSlug}`,
      });
    }
    breadcrumbItems.push({
      "@type": "ListItem",
      position: breadcrumbItems.length + 1,
      name: prod.name,
      item: canonical,
    });

    const related = products
      .filter((other) => other.id !== prod.id && (!catSlug || resolveCategorySlug(other.material, CATEGORIES, slugify) === catSlug))
      .slice(0, 4);
    const relatedHtml = related
      .map((r) => `<li><a href="/products/${escapeHtml(r.id)}">${escapeHtml(r.name)}</a></li>`)
      .join("");

    const bodyHtml = `<main style="padding:2rem;max-width:960px;margin:0 auto"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/products">Products</a>${
      catSlug ? ` / <a href="/category/${escapeHtml(catSlug)}">${escapeHtml(catName)} Nameplates</a>` : ""
    }</nav><h1>${escapeHtml(prod.name)}</h1><img src="${escapeHtml(image)}" alt="${escapeHtml(
      prod.name
    )}" /><p>${escapeHtml(description)}</p>${
      price > 0 ? `<p><strong>Price:</strong> ₹${escapeHtml(price)}</p>` : ""
    }${catSlug ? `<p><a href="/category/${escapeHtml(catSlug)}">View all ${escapeHtml(catName)} Nameplates</a></p>` : ""}${
      relatedHtml ? `<section><h2>Related Nameplates</h2><ul>${relatedHtml}</ul></section>` : ""
    }</main>`;

    writeRouteHtml(
      template,
      route,
      {
        title,
        description,
        canonical,
        image,
        type: "product",
        jsonLd: [
          productSchema,
          { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems },
        ],
      },
      bodyHtml
    );
    count++;
  }

  console.log(`[Prerender] Generated ${count} static route HTML files in dist/ (plus root /index.html = ${count + 1} total URLs).`);
}

prerender().catch((err) => {
  console.error("[Prerender] Failed:", err);
  process.exit(1);
});
