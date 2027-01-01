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
  const normalized = sizeStr.trim().replace(/\s*[*x×X]\s*/g, " × ");
  return /inch/i.test(normalized) ? normalized : `${normalized} inches`;
}

function upgradeImageUrl(url) {
  if (!url || typeof url !== "string") return `${BASE_URL}/og-decorom.jpg`;
  return url.replace(/\/w_\d+,/, "/w_800,");
}

function resolveCategorySlugs(material, categories, slugify) {
  const m = String(material || "").toLowerCase();
  if (!m) return [];
  const exact = categories.find((c) => c.name.toLowerCase() === m);
  if (exact) return [slugify(exact.name)];
  const rules = [
    { test: /\b(mild\s*steel|ms)\b/, slug: "mild-steel" },
    { test: /\b(stainless\s*steel|ss|steel)\b/, slug: "stainless-steel" },
    { test: /\bacrylic\b/, slug: "acrylic" },
    { test: /\bacp\b/, slug: "acp" },
    { test: /\bwood(en)?\b/, slug: "wooden" },
    { test: /\bresin\b/, slug: "resin" },
  ];
  const matched = rules
    .filter((r) => r.test.test(m) && categories.some((c) => slugify(c.name) === r.slug))
    .map((r) => r.slug);
  return Array.from(new Set(matched));
}

function resolveCategorySlug(material, categories, slugify) {
  return resolveCategorySlugs(material, categories, slugify)[0] || null;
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

function stripHomeHeadTags(html, { preserveJsonLd = false, stripHeroPreload = true } = {}) {
  let out = html
    .replace(/<title[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>/gi, "")
    .replace(/<meta\s+name="keywords"[^>]*>/gi, "")
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, "")
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "");

  if (!preserveJsonLd) {
    out = out.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "");
  }

  if (stripHeroPreload) {
    out = out.replace(/<link\s+rel="preload"\s+as="image"[^>]*fetchpriority="high"[^>]*\/?>/gi, "");
  }

  return out;
}

function buildHeadTags({ title, description, canonical, image, type = "website", jsonLd = [] }) {
  const escTitle = escapeHtml(title);
  const escDesc = escapeHtml(description);
  const escCanonical = escapeHtml(canonical);
  const resolvedImage = image || `${BASE_URL}/og-decorom.jpg`;
  const escImage = escapeHtml(resolvedImage);
  const isDefaultOg = resolvedImage.endsWith("/og-decorom.jpg");
  const ogImageType = isDefaultOg
    ? `<meta data-prerender="true" property="og:image:type" content="image/jpeg" />`
    : "";
  const ogImageDims = isDefaultOg
    ? [
        `<meta data-prerender="true" property="og:image:width" content="1200" />`,
        `<meta data-prerender="true" property="og:image:height" content="630" />`,
      ].join("\n    ")
    : "";

  const schemaBlocks = jsonLd
    .map(
      (schema) =>
        `<script data-prerender="true" type="application/ld+json">${safeJsonLd(schema)}</script>`
    )
    .join("\n    ");

  return [
    `<title data-prerender="true">${escTitle}</title>`,
    `<meta data-prerender="true" name="description" content="${escDesc}" />`,
    `<link data-prerender="true" rel="canonical" href="${escCanonical}" />`,
    `<meta data-prerender="true" property="og:type" content="${escapeHtml(type)}" />`,
    `<meta data-prerender="true" property="og:site_name" content="Decorom" />`,
    `<meta data-prerender="true" property="og:title" content="${escTitle}" />`,
    `<meta data-prerender="true" property="og:description" content="${escDesc}" />`,
    `<meta data-prerender="true" property="og:url" content="${escCanonical}" />`,
    `<meta data-prerender="true" property="og:image" content="${escImage}" />`,
    ogImageType,
    ogImageDims,
    `<meta data-prerender="true" property="og:image:alt" content="${escTitle}" />`,
    `<meta data-prerender="true" property="og:locale" content="en_IN" />`,
    `<meta data-prerender="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-prerender="true" name="twitter:site" content="@decorom_in" />`,
    `<meta data-prerender="true" name="twitter:title" content="${escTitle}" />`,
    `<meta data-prerender="true" name="twitter:description" content="${escDesc}" />`,
    `<meta data-prerender="true" name="twitter:image" content="${escImage}" />`,
    schemaBlocks,
  ]
    .filter(Boolean)
    .join("\n    ");
}

function writeRouteHtml(template, routePath, pageMeta, bodyHtml, stripOpts) {
  const cleaned = stripHomeHeadTags(template, stripOpts);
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
  const { BEST_SELLER_IDS, BEST_SELLER_FALLBACKS } = bestSellersModule;

  const productUrlModule = await import(
    pathToFileURL(path.join(rootDir, "src", "utils", "productUrl.js")).href
  );
  const { getProductPath, slugifyProductName } = productUrlModule;
  const bestSellerSet = new Set(BEST_SELLER_IDS || []);

  const liveProducts = await fetchLiveProducts();
  const seenIds = new Set();
  const products = [];
  for (const prod of [...liveProducts, ...(BEST_SELLER_FALLBACKS || [])]) {
    if (prod?.id && !seenIds.has(prod.id)) {
      seenIds.add(prod.id);
      products.push({ ...prod });
    }
  }

  // Ensure unique slugs even if live API hasn't returned prod.slug yet
  const usedSlugs = new Set();
  for (const prod of products) {
    if (prod.slug && String(prod.slug).trim()) {
      usedSlugs.add(String(prod.slug).trim());
    }
  }
  for (const prod of products) {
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
      title: "Best Selling House Name Plates in Ahmedabad | From ₹999 | Decorom",
      description:
        "Shop Decorom's most-loved custom house & door name plates in Ahmedabad starting at ₹999. Acrylic, wooden, MS, SS 304 & LED designs with free delivery across India.",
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
    {
      route: "/track-order",
      title: "Track Your Nameplate Order | Decorom",
      description: "Check live crafting, quality check, and courier dispatch status for your custom Decorom nameplate using your Order ID.",
      heading: "Track Your Order",
      summary: "Enter your Order ID to track crafting and courier delivery status.",
    },
    {
      route: "/bulk-orders",
      title: "Bulk Nameplate Orders for Builders, Societies & Corporate Gifting | Decorom",
      description: "Order bulk apartment door nameplates, society numbering, architect projects, and corporate desk plaques with GST invoicing from Decorom Ahmedabad.",
      heading: "Bulk & Society Nameplate Orders",
      summary: "Volume pricing and GST invoicing for builders, housing societies, architects, and corporate gifting.",
    },
    {
      route: "/installation-guide",
      title: "Nameplate Installation Guide (Keyholes, SS Studs, 3M Tape & Farmo) | Decorom",
      description: "Step-by-step guide to installing your Decorom nameplate using concealed keyholes, floating SS studs, 3M VHB tape, and the included farmo alignment template.",
      heading: "Nameplate Installation Guide",
      summary: "How to mount your Decorom nameplate using concealed keyholes, SS studs, 3M tape, and the farmo alignment template.",
    },
    {
      route: "/faq",
      title: "Frequently Asked Questions (FAQ) | Decorom",
      description: "Answers about custom Decorom nameplates: materials, Gujarati/Hindi fonts, LED lighting, pricing, delivery timelines, and installation.",
      heading: "Nameplate Buying & Care FAQs",
      summary: "Frequently asked questions on custom sizing, regional scripts, shipping, and installation.",
    },
    {
      route: "/category/led-nameplates",
      title: "LED & Backlit Door Nameplates in Ahmedabad | Decorom",
      description: "Shop custom LED backlit acrylic, wooden, and SS 304 door nameplates in Ahmedabad. Waterproof, energy-efficient lighting with free pan-India delivery.",
      heading: "LED & Backlit Nameplates",
      summary: "Warm white 3000K and cool white 6500K illuminated door nameplates with 12V adapter included.",
    },
    {
      route: "/category/vastu-religious-nameplates",
      title: "Vastu & Religious Door Nameplates (Ganesha, Om, Swastik) | Decorom",
      description: "Handcrafted Vastu-aligned house nameplates with Ganesha, Om, Swastik, Krishna, and Jain motifs in wood, acrylic, and metal. Free delivery across India.",
      heading: "Vastu & Religious Nameplates",
      summary: "Auspicious Ganesha, Om, Swastik, Krishna, and Jain Navkar Mantra door nameplates with Vastu placement tips.",
    },
    {
      route: "/category/round-nameplates",
      title: "Round & Circle Designer Door Nameplates | Decorom",
      description: "Explore modern round, circle, and oval custom door nameplates in resin, wood, acrylic, and mild steel. Made in Ahmedabad with free pan-India delivery.",
      heading: "Round, Circle & Oval Nameplates",
      summary: "Sculpted circular and oval entrance nameplates in acrylic, resin art, wood, and mild steel.",
    },
    {
      route: "/category/gujarati-nameplates",
      title: "Gujarati & Hindi Custom Door Nameplates in Ahmedabad | Decorom",
      description: "Order custom Gujarati, Hindi, and Devanagari font house nameplates handcrafted in Ahmedabad. Free WhatsApp script proof before production.",
      heading: "Gujarati, Hindi & Regional Script Nameplates",
      summary: "Custom Gujarati, Hindi (Devanagari), and Jain Navkar typography door nameplates crafted in Ahmedabad.",
    },
    {
      route: "/category/office-desk-nameplates",
      title: "Office, Corporate & Desk Nameplates (SS 304 & Acrylic) | Decorom",
      description: "Professional SS 304, PVD gold, and acrylic nameplates for offices, doctors, advocates, and corporate cabins. GST billing & bulk orders available.",
      heading: "Office, Corporate & Desk Nameplates",
      summary: "Executive SS 304, PVD gold, and architectural acrylic signage for offices, clinics, and corporate cabins.",
    },
  ];

  const categoryLinksHtml = CATEGORIES.map((cat) => {
    const slug = slugify(cat.name);
    return `<li><a href="/category/${escapeHtml(slug)}">${escapeHtml(cat.name)} Nameplates</a></li>`;
  }).join("");

  const curatedCollectionLinksHtml = [
    { slug: "led-nameplates", label: "LED & Backlit Nameplates" },
    { slug: "vastu-religious-nameplates", label: "Vastu & Religious Nameplates" },
    { slug: "round-nameplates", label: "Round & Circle Nameplates" },
    { slug: "gujarati-nameplates", label: "Gujarati & Hindi Nameplates" },
    { slug: "office-desk-nameplates", label: "Office & Desk Nameplates" },
  ]
    .map((c) => `<li><a href="/category/${c.slug}">${c.label}</a></li>`)
    .join("");

  const bestSellerProducts = products.filter(
    (p) => bestSellerSet.has(p.id) || p.featured === true
  );
  const homeFeaturedProducts = (bestSellerProducts.length > 0 ? bestSellerProducts : products).slice(0, 12);
  const homeProductLinksHtml = homeFeaturedProducts
    .map((p) => `<li><a href="${escapeHtml(getProductPath(p))}">${escapeHtml(p.name)}</a></li>`)
    .join("");

  let count = 0;

  // Prerender root / (dist/index.html) preserving baseline LocalBusiness JSON-LD & hero preload
  const homeBodyHtml = `<main data-prerender-body="true" style="padding:2rem;max-width:960px;margin:0 auto"><h1>Unique Nameplates for Your Dream Home</h1><p>Shop handcrafted acrylic, wooden, ACP, mild steel, stainless steel (SS 304), and resin designer door nameplates in Ahmedabad, Gujarat with free delivery across India.</p><nav aria-label="Categories"><ul>${categoryLinksHtml}${curatedCollectionLinksHtml}<li><a href="/name-plate-ahmedabad">Custom Name Plate in Ahmedabad</a></li><li><a href="/best-sellers">Best Sellers</a></li><li><a href="/products">All Products</a></li><li><a href="/custom-design">Custom Design</a></li><li><a href="/bulk-orders">Bulk &amp; Society Orders</a></li><li><a href="/installation-guide">Installation Guide</a></li><li><a href="/faq">FAQs</a></li><li><a href="/customers">Happy Customers</a></li><li><a href="/track-order">Track Order</a></li></ul></nav>${homeProductLinksHtml ? `<section><h2>Popular Designer Nameplates</h2><ul>${homeProductLinksHtml}</ul></section>` : ""}</main>`;
  writeRouteHtml(
    template,
    "/",
    {
      title: "Premium Designer Nameplates in Ahmedabad - Decorom",
      description:
        "Discover the best designer nameplates in Ahmedabad, Gujarat. Handcrafted custom nameplates for your home and office. Shop our collection now.",
      canonical: `${BASE_URL}/`,
      image: `${BASE_URL}/og-decorom.jpg`,
    },
    homeBodyHtml,
    { preserveJsonLd: true, stripHeroPreload: false }
  );

  const filterCollectionProducts = (route) => {
    switch (route) {
      case "/category/led-nameplates":
        return products.filter((p) => p.ledAvailable === true);
      case "/category/vastu-religious-nameplates":
        return products.filter((p) => p.religious === true);
      case "/category/round-nameplates":
        return products.filter((p) => {
          const shape = String(p.shape || "").toLowerCase();
          return shape.includes("round") || shape.includes("circle") || shape.includes("oval") || shape.includes("capsule");
        });
      case "/category/gujarati-nameplates":
        return products.filter((p) => p.gujaratiOrHindi === true);
      case "/category/office-desk-nameplates":
        return products.filter((p) => p.officeDesk === true);
      default:
        return [];
    }
  };

  for (const page of staticPages) {
    const canonical = `${BASE_URL}${page.route}`;
    let listSource = [];
    if (page.route === "/products") {
      listSource = products;
    } else if (page.route === "/best-sellers") {
      listSource = bestSellerProducts;
    } else if (page.route.startsWith("/category/")) {
      const matched = filterCollectionProducts(page.route);
      listSource = matched.length > 0 ? matched : products.slice(0, 12);
    }
    const linksList =
      listSource.length > 0
        ? `<ul>${listSource
            .map((p) => `<li><a href="${escapeHtml(getProductPath(p))}">${escapeHtml(p.name)}</a></li>`)
            .join("")}</ul>`
        : "";
    const bodyHtml = `<main data-prerender-body="true" style="padding:2rem;max-width:960px;margin:0 auto"><h1>${escapeHtml(
      page.heading
    )}</h1><p>${escapeHtml(page.summary)}</p><nav aria-label="Categories"><ul>${categoryLinksHtml}${curatedCollectionLinksHtml}</ul></nav>${linksList}<p><a href="/">Back to Decorom Home</a></p></main>`;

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
    const title = seo.title
      ? seo.title.trim().endsWith("Decorom")
        ? seo.title.trim()
        : `${seo.title.trim()} | Decorom`
      : `${cat.name} Nameplates | Decorom`;
    const description =
      seo.description ||
      `Shop custom handcrafted ${cat.name} nameplates in Ahmedabad with free delivery across India.`;
    const catProducts = products.filter((p) =>
      resolveCategorySlugs(p.material, CATEGORIES, slugify).includes(slug)
    );
    const productLinks = (catProducts.length > 0 ? catProducts : products.slice(0, 8))
      .map((p) => `<li><a href="${escapeHtml(getProductPath(p))}">${escapeHtml(p.name)}</a></li>`)
      .join("");

    const bodyHtml = `<main data-prerender-body="true" style="padding:2rem;max-width:960px;margin:0 auto"><h1>${escapeHtml(
      cat.name
    )} Nameplates</h1><p>${escapeHtml(description)}</p><ul>${productLinks}</ul><nav aria-label="Categories"><ul>${categoryLinksHtml}</ul></nav></main>`;

    writeRouteHtml(
      template,
      `/category/${slug}`,
      {
        title,
        description,
        canonical,
        image: `${BASE_URL}/og-decorom.jpg`,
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
    const route = getProductPath(prod);
    const canonical = `${BASE_URL}${route}`;
    const image = upgradeImageUrl(prod.thumbnailUrl);
    const sizeText = formatSize(prod.defaultSize);
    const price = Number(prod.basePrice) > 0 ? Number(prod.basePrice) : 0;
    const catSlug = resolveCategorySlug(prod.material, CATEGORIES, slugify);
    const catName = catSlug
      ? CATEGORIES.find((c) => slugify(c.name) === catSlug)?.name || prod.material
      : prod.material || "Custom";

    const title = `${prod.name} | Custom Door Nameplate in Ahmedabad - Decorom`;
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
      .filter(
        (other) =>
          other.id !== prod.id &&
          (!catSlug || resolveCategorySlugs(other.material, CATEGORIES, slugify).includes(catSlug))
      )
      .slice(0, 4);
    const relatedHtml = related
      .map((r) => `<li><a href="${escapeHtml(getProductPath(r))}">${escapeHtml(r.name)}</a></li>`)
      .join("");

    const bodyHtml = `<main data-prerender-body="true" style="padding:2rem;max-width:960px;margin:0 auto"><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/products">Products</a>${
      catSlug ? ` &gt; <a href="/category/${escapeHtml(catSlug)}">${escapeHtml(catName)} Nameplates</a>` : ""
    }</nav><h1>${escapeHtml(prod.name)}</h1><img src="${escapeHtml(image)}" alt="${escapeHtml(
      prod.name
    )}" /><p>${escapeHtml(description)}</p><ul>${
      prod.material ? `<li><strong>Material:</strong> ${escapeHtml(prod.material)}</li>` : ""
    }${sizeText ? `<li><strong>Standard Size:</strong> ${escapeHtml(sizeText)}</li>` : ""}${
      price > 0 ? `<li><strong>Price:</strong> ₹${escapeHtml(price)} (In Stock)</li>` : ""
    }<li><strong>Customization:</strong> English, Gujarati, or Hindi scripts with custom symbols &amp; WhatsApp proof before production</li><li><strong>Included Mounting Kit:</strong> Concealed keyhole brackets, brass/SS screws &amp; bolts, and <em>farmo</em> alignment template</li><li><strong>Delivery:</strong> Handcrafted in Ghatlodiya, Ahmedabad with free pan-India doorstep shipping</li></ul><p>${
      catSlug ? `<a href="/category/${escapeHtml(catSlug)}">View all ${escapeHtml(catName)} Nameplates</a> | ` : ""
    }<a href="/installation-guide">Installation Guide</a> | <a href="/name-plate-ahmedabad">Ahmedabad Nameplate Studio</a></p>${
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

    // Legacy UUID redirect + canonical stub so Google drops bare UUIDs and indexes the readable slug
    if (route !== `/products/${prod.id}`) {
      const legacyDir = path.join(distDir, "products", String(prod.id));
      fs.mkdirSync(legacyDir, { recursive: true });
      const legacyHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>${escapeHtml(
        title
      )}</title><meta name="robots" content="noindex, follow" /><link rel="canonical" href="${escapeHtml(
        canonical
      )}" /><meta http-equiv="refresh" content="0;url=${escapeHtml(
        route
      )}" /></head><body><p>Moved permanently to <a href="${escapeHtml(
        route
      )}">${escapeHtml(prod.name)}</a>.</p></body></html>`;
      fs.writeFileSync(path.join(legacyDir, "index.html"), legacyHtml, "utf-8");
    }
  }

  console.log(`[Prerender] Generated ${count} static route HTML files in dist/ (plus root /index.html = ${count + 1} total URLs).`);
}

prerender().catch((err) => {
  console.error("[Prerender] Failed:", err);
  process.exit(1);
});
