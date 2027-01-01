const BASE_URL = "https://www.decorom.in";
const TRAILING_UUID_RE = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function slugifyProductName(name = "") {
  return String(name)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/, "");
}

export function extractProductId(param = "") {
  const raw = String(param || "").trim();
  const match = raw.match(TRAILING_UUID_RE);
  return match ? match[1] : raw;
}

export function getProductPath(productOrId, maybeName) {
  const isObj = productOrId && typeof productOrId === "object";
  const rawId = isObj ? productOrId.id : productOrId;
  const id = extractProductId(rawId);
  if (!id) return "/products";
  const name = isObj ? productOrId.name : maybeName;
  const slug = slugifyProductName(name);
  return slug ? `/products/${slug}--${id}` : `/products/${id}`;
}

export function getProductUrl(productOrId, maybeName) {
  return `${BASE_URL}${getProductPath(productOrId, maybeName)}`;
}
