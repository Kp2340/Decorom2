import React, { useEffect, useMemo, useState } from "react";
import { calculateFinalPrice } from "../utils/pricingUtils";
import { isFixedPrice, parseDefaultSize as parseSize } from "../utils/productUtils";
import { BEST_SELLER_IDS } from "../config/bestSellers";

/**
 * ProductPriceCalculator
 *
 * Rules:
 * - Uses ONLY backend data (basePrice, defaultSize) as the starting point
 * - Mirrors backend Tiered Pricing Logic from PricingService.java
 * - No hardcoded product prices
 *
 * Fixed-price products (customizable === false) bypass all of that: they sell for exactly
 * basePrice at exactly defaultSize, so the size inputs and add-on toggles are replaced with a
 * read-only summary. The backend enforces the same in PricingService.resolveGoodsPrice(), so a
 * crafted request cannot buy a best seller at a different size.
 */
const ProductPriceCalculator = ({ product, onChange, externalDimensions = null }) => {
  const { basePrice = 0, defaultSize, material = "" } = product || {};
  const fixed = isFixedPrice(product);
  const isBestSeller = BEST_SELLER_IDS.includes(product?.id);

  const defaultDims = useMemo(() => parseSize(defaultSize), [defaultSize]);

  const [width, setWidth] = useState(defaultDims.width || 0);
  const [height, setHeight] = useState(defaultDims.height || 0);
  const [withLighting, setWithLighting] = useState(false);
  const [withFitting, setWithFitting] = useState(false);
  const [finalPrice, setFinalPrice] = useState(basePrice || 0);

  // Keep local inputs in sync if backend default size changes.
  // Also reset add-on flags so selections don't carry over between products.
  useEffect(() => {
    setWidth(defaultDims.width || 0);
    setHeight(defaultDims.height || 0);
    setWithLighting(false);
    setWithFitting(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  // When a live nameplate editor drives dimensions (e.g. resizing the preview),
  // keep the calculator's width/height in sync so price stays authoritative.
  // Ignored for fixed SKUs — their size is not negotiable.
  useEffect(() => {
    if (fixed) return;
    if (externalDimensions?.width && externalDimensions?.height) {
      setWidth(externalDimensions.width);
      setHeight(externalDimensions.height);
    }
  }, [externalDimensions, fixed]);

  useEffect(() => {
    // Fixed SKU: report the configured price and size, never a computed one.
    if (fixed) {
      const w = defaultDims.width || 0;
      const h = defaultDims.height || 0;

      setFinalPrice(basePrice);

      if (onChange) {
        onChange({
          width: w,
          height: h,
          price: basePrice,
          withLighting: false,
          withFitting: false,
          material,
          totalSqInch: w * h,
          isValid: basePrice > 0,
          fixedPrice: true,
        });
      }
      return;
    }

    const w = Number(width) || 0;
    const h = Number(height) || 0;

    // Calculate price using synchronized utility
    const calculated = calculateFinalPrice(material, w, h, withLighting, withFitting);

    // New Range: 1x1 to 96x96
    const isValid = w >= 1 && w <= 96 && h >= 1 && h <= 96 && calculated > 0;

    setFinalPrice(calculated);

    if (onChange) {
      onChange({
        width: w,
        height: h,
        price: calculated,
        withLighting,
        withFitting,
        material,
        totalSqInch: w * h,
        isValid,
        fixedPrice: false,
      });
    }
  }, [
    fixed,
    basePrice,
    defaultDims,
    width,
    height,
    withLighting,
    withFitting,
    material,
    onChange,
  ]);

  // Fixed SKU: one price, one size, nothing to configure.
  if (fixed) {
    return (
      <div className="bg-decorom-alabaster p-4 rounded-xl border border-decorom-border mt-4">
        <h4 className="text-base font-bold mb-3 text-decorom-obsidian">
          {isBestSeller ? "Best Seller — Fixed Price" : "Fixed Size & Price"}
        </h4>

        <div className="flex items-center justify-between rounded-lg border border-decorom-border bg-white px-3 py-2">
          <span className="text-sm font-medium text-decorom-stone">Size (Width × Height)</span>
          <span className="text-sm font-bold text-decorom-obsidian">
            {defaultDims.width || "?"}" × {defaultDims.height || "?"}"
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-decorom-border pt-3">
          <span className="font-medium text-decorom-stone">Price:</span>
          <div className="text-right">
            <span className="text-2xl font-bold text-decorom-obsidian">
              ₹{Number(basePrice).toLocaleString("en-IN")}
            </span>
            <p className="text-[10px] text-slate-400">Inclusive of all taxes</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-decorom-alabaster p-4 rounded-xl border border-decorom-border mt-4">
      <h4 className="text-base font-bold mb-3 text-decorom-obsidian">
        Interactive Price Calculator
      </h4>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-decorom-obsidian mb-1">
            Width (inch)
          </label>
          <input
            type="number"
            min="1"
            max="96"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 border-decorom-input-border/60 focus:outline-none focus:ring-2 focus:ring-decorom-gold focus:border-decorom-obsidian text-sm text-decorom-obsidian bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-decorom-obsidian mb-1">
            Height (inch)
          </label>
          <input
            type="number"
            min="1"
            max="96"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 border-decorom-input-border/60 focus:outline-none focus:ring-2 focus:ring-decorom-gold focus:border-decorom-obsidian text-sm text-decorom-obsidian bg-white transition-all"
          />
        </div>
      </div>

      <div className="space-y-2.5 border-t border-decorom-border pt-3 mb-4">
        <label className="flex items-center space-x-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={withLighting}
            onChange={(e) => setWithLighting(e.target.checked)}
            className="w-4 h-4 rounded text-decorom-bronze accent-decorom-bronze focus:ring-decorom-gold"
          />
          <span className="text-xs sm:text-sm text-decorom-stone font-medium group-hover:text-decorom-obsidian">
            Include LED Lighting (Warm/White)
          </span>
        </label>

        <label className="flex items-center space-x-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={withFitting}
            onChange={(e) => setWithFitting(e.target.checked)}
            className="w-4 h-4 rounded text-decorom-bronze accent-decorom-bronze focus:ring-decorom-gold"
          />
          <span className="text-xs sm:text-sm text-decorom-stone font-medium group-hover:text-decorom-obsidian">
            Professional Installation (+₹500)
          </span>
        </label>
      </div>

      <div className="space-y-0.5 text-[10px] text-slate-400 uppercase tracking-tight mb-3">
        <p>Dimensions: 1x1" to 96x96" | Material: {material || "Standard"}</p>
      </div>

      <div className="flex items-center justify-between border-t border-decorom-border pt-3">
        <span className="text-xs sm:text-sm font-semibold text-decorom-stone">Total Calculated Price:</span>
        <div className="text-right">
          <span className="text-2xl font-bold text-decorom-obsidian">
            ₹{finalPrice.toLocaleString("en-IN")}
          </span>
          <p className="text-[10px] text-decorom-success font-medium">✓ Inclusive of all taxes & free design</p>
        </div>
      </div>
    </div>
  );
};

export default ProductPriceCalculator;
