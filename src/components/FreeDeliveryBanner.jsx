import { Truck } from "lucide-react";

/**
 * Free delivery & WhatsApp proof announcement banner.
 *
 * @param {"strip"|"inline"} variant  strip = full-width page banner, inline = inside a card
 */
const FreeDeliveryBanner = ({ variant = "strip", className = "" }) => {
  if (variant === "inline") {
    return (
      <div
        className={`flex items-center gap-2 rounded-xl border border-decorom-border bg-decorom-linen px-3 py-2 ${className}`}
      >
        <Truck className="h-4 w-4 shrink-0 text-decorom-bronze" aria-hidden="true" />
        <p className="text-[11px] font-semibold leading-snug text-decorom-obsidian">
          Free delivery on fixed-price designs &amp; orders above ₹2,000 · Order before 4 PM for next-day WhatsApp design proof
        </p>
      </div>
    );
  }

  return (
    <section
      className={`border-y border-decorom-border bg-decorom-linen py-3 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 text-center">
        <Truck className="h-5 w-5 text-decorom-obsidian" aria-hidden="true" />
        <p className="text-sm font-bold uppercase tracking-wide text-decorom-obsidian">
          Free delivery on fixed-price designs &amp; orders above ₹2,000
        </p>
        <p className="text-xs font-semibold text-decorom-stone">
          Order before 4 PM for next-day WhatsApp design proof
        </p>
      </div>
    </section>
  );
};

export default FreeDeliveryBanner;
