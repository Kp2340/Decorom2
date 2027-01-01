import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Compass, Sparkles } from "lucide-react";
import { getProductPath } from "../utils/productUrl";
import { getProducts } from "../api/products.api";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import {
  BreadcrumbStructuredData,
  CollectionPageStructuredData,
  FAQStructuredData,
} from "../components/StructuredData";
import { CURATED_COLLECTIONS, COLLECTION_LIST } from "../config/collections";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";
import { calculateFinalPrice } from "../utils/pricingUtils";
import { getDisplayPrice, isFixedPrice, parseDefaultSize } from "../utils/productUtils";
import NotFound from "./NotFound";

const getProductPrice = (product) => {
  if (isFixedPrice(product)) return getDisplayPrice(product);
  const { width, height } = parseDefaultSize(product.defaultSize || product.size);
  return getDisplayPrice(product, calculateFinalPrice(product.material, width, height));
};

const CollectionPage = ({ slug }) => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("default");
  const collection = CURATED_COLLECTIONS[slug];

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", "collection-catalog"],
    queryFn: () => getProducts(0, 300),
    enabled: Boolean(collection),
  });

  const matchingProducts = useMemo(() => {
    if (!collection) return [];
    const list = data?.content ?? data?.data ?? (Array.isArray(data) ? data : []);
    const filtered = list.filter(collection.filter);

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => getProductPrice(a) - getProductPrice(b));
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => getProductPrice(b) - getProductPrice(a));
    }
    return filtered;
  }, [data, collection, sortBy]);

  if (!collection) {
    return <NotFound />;
  }

  const canonicalUrl = `https://www.decorom.in/category/${collection.slug}`;
  const breadcrumbItems = [
    { name: "Home", url: "https://www.decorom.in/" },
    { name: "Products", url: "https://www.decorom.in/products" },
    { name: collection.name, url: canonicalUrl },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={collection.seoTitle}
        description={collection.seoDescription}
        keywords={collection.seoKeywords}
        url={canonicalUrl}
      />
      <BreadcrumbStructuredData items={breadcrumbItems} />
      <CollectionPageStructuredData
        name={collection.name}
        description={collection.seoDescription}
        url={canonicalUrl}
        products={matchingProducts}
      />
      <FAQStructuredData faqs={collection.faqs} />

      {/* Collection Switcher Bar */}
      <div className="bg-decorom-alabaster border-b border-decorom-border overflow-x-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3 text-xs sm:text-sm whitespace-nowrap">
          {COLLECTION_LIST.map((item) => (
            <Link
              key={item.slug}
              to={`/category/${item.slug}`}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                item.slug === collection.slug
                  ? "bg-decorom-gold text-decorom-obsidian shadow-xs"
                  : "bg-white text-decorom-stone border border-decorom-border hover:bg-decorom-obsidian hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-decorom-obsidian text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-decorom-gold mb-2">
            Curated Collection
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{collection.headline}</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mb-6">
            {collection.subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            {collection.highlights.map((tip) => (
              <span
                key={tip}
                className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 text-slate-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-decorom-gold shrink-0" />
                {tip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="sr-only">{collection.name} Products</h2>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-sm font-medium text-decorom-stone">
            {isLoading
              ? "Loading curated designs..."
              : `Showing ${matchingProducts.length} design${matchingProducts.length === 1 ? "" : "s"}`}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort" className="text-sm text-decorom-stone">
              Sort
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-decorom-border rounded-lg text-sm bg-white text-decorom-obsidian focus:outline-none focus:ring-2 focus:ring-decorom-gold"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 rounded-2xl bg-decorom-linen animate-pulse border border-decorom-border"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16 rounded-2xl bg-decorom-alabaster border border-decorom-border px-4">
            <p className="text-decorom-obsidian font-semibold mb-2">
              Unable to load products right now.
            </p>
            <Link
              to="/products"
              className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-decorom-gold text-decorom-obsidian font-bold text-sm"
            >
              Browse All Products
            </Link>
          </div>
        ) : matchingProducts.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-decorom-linen border border-decorom-border px-6">
            <Sparkles className="w-8 h-8 text-decorom-bronze mx-auto mb-3" />
            <h2 className="text-xl font-bold text-decorom-obsidian mb-2">
              Custom {collection.name} Made to Order
            </h2>
            <p className="text-sm text-decorom-stone max-w-xl mx-auto mb-6">
              Every Decorom nameplate can be customized in this style — including Gujarati, Hindi, or English fonts and custom dimensions.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/custom-design"
                className="px-5 py-2.5 rounded-xl bg-decorom-gold hover:bg-decorom-gold-hover text-decorom-obsidian font-bold text-sm transition"
              >
                Request Custom Design
              </Link>
              <a
                href={CONTACT_WHATSAPP_URL(`Hello Decorom! I'm interested in ${collection.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl border border-decorom-whatsapp text-decorom-whatsapp font-bold text-sm hover:bg-decorom-whatsapp hover:text-white transition"
              >
                WhatsApp Our Studio
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
            {matchingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(getProductPath(product))}
              />
            ))}
          </div>
        )}

        {/* Vastu Direction Placement Tips (only on Vastu collection) */}
        {collection.vastuTips && (
          <section className="mt-14 bg-decorom-linen border border-decorom-border rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-5 h-5 text-decorom-bronze" />
              <h2 className="text-xl sm:text-2xl font-bold text-decorom-obsidian">
                Vastu Direction Placement Guide
              </h2>
            </div>
            <p className="text-sm text-decorom-stone mb-6">
              Choose the material and color tone that harmonizes with your main door direction:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {collection.vastuTips.map((tip) => (
                <div
                  key={tip.direction}
                  className="bg-white rounded-xl border border-decorom-border p-4 space-y-1.5"
                >
                  <h3 className="font-bold text-decorom-obsidian text-sm">{tip.direction}</h3>
                  <p className="text-xs font-semibold text-decorom-bronze">{tip.material}</p>
                  <p className="text-xs text-decorom-stone">Colors: {tip.colors}</p>
                  <p className="text-xs text-decorom-stone/90 pt-1">{tip.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {collection.faqs?.length > 0 && (
          <section className="mt-12 pt-8 border-t border-decorom-border">
            <h2 className="text-xl font-bold text-decorom-obsidian mb-4">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {collection.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="bg-decorom-alabaster border border-decorom-border rounded-2xl p-5"
                >
                  <h3 className="font-semibold text-decorom-obsidian text-base mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-decorom-stone leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
