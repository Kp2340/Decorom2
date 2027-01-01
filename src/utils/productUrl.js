const BASE_URL = "https://www.decorom.in";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TRAILING_UUID_RE = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function isUuid(value = "") {
  return UUID_RE.test(String(value || "").trim());
}

export function slugifyProductName(name = "") {
  return String(name)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

export function extractProductId(param = "") {
  const raw = String(param || "").trim();
  const match = raw.match(TRAILING_UUID_RE);
  return match ? match[1] : raw;
}

export function getProductPath(productOrId, maybeName) {
  if (!productOrId) return "/products";
  const isObj = typeof productOrId === "object";
  if (isObj && typeof productOrId.slug === "string" && productOrId.slug.trim()) {
    return `/products/${productOrId.slug.trim()}`;
  }
  const rawId = isObj ? productOrId.id : productOrId;
  const id = extractProductId(rawId);
  const name = isObj ? productOrId.name : maybeName;
  const slug = slugifyProductName(name);
  if (slug) return `/products/${slug}`;
  return id ? `/products/${id}` : "/products";
}

export function getProductUrl(productOrId, maybeName) {
  return `${BASE_URL}${getProductPath(productOrId, maybeName)}`;
}
