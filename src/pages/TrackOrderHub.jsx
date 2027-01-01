import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PackageSearch, ArrowRight, MessageCircle, HelpCircle } from "lucide-react";
import SEO from "../components/SEO";
import { BreadcrumbStructuredData } from "../components/StructuredData";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";

const TrackOrderHub = () => {
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedId = orderId.trim();
    if (!trimmedId) {
      setError("Please enter your Order ID (e.g., DEC-1042 or your confirmation ID).");
      return;
    }
    setError("");
    navigate(`/track/${encodeURIComponent(trimmedId)}`);
  };

  return (
    <div className="min-h-screen bg-decorom-alabaster py-12 md:py-16 px-4">
      <SEO
        title="Track Your Nameplate Order"
        description="Check live crafting, quality check, and courier dispatch status for your custom Decorom nameplate using your Order ID."
        keywords="track decorom order, nameplate order status, decorom shipping tracking"
        url="https://www.decorom.in/track-order"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.decorom.in/" },
          { name: "Track Order", url: "https://www.decorom.in/track-order" },
        ]}
      />

      <div className="max-w-xl mx-auto">
        <div className="bg-white border border-decorom-border rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-decorom-linen border border-decorom-border flex items-center justify-center mb-5">
            <PackageSearch className="w-6 h-6 text-decorom-bronze" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-decorom-obsidian mb-2">
            Track Your Order
          </h1>
          <p className="text-sm text-decorom-stone mb-6 leading-relaxed">
            Enter the Order ID from your confirmation email or WhatsApp message to view live crafting and courier tracking status.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="track-order-id"
                className="block text-xs font-bold uppercase tracking-wider text-decorom-obsidian mb-1.5"
              >
                Order ID
              </label>
              <input
                id="track-order-id"
                type="text"
                value={orderId}
                onChange={(e) => {
                  setOrderId(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your Order ID (e.g. 1042 or DEC-1042)"
                className="w-full px-4 py-3 rounded-xl border border-decorom-border bg-white text-decorom-obsidian text-sm font-medium focus:outline-none focus:ring-2 focus:ring-decorom-gold focus:border-decorom-obsidian transition"
              />
              {error && (
                <p className="text-xs font-semibold text-red-600 mt-1.5" role="alert">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-decorom-gold hover:bg-decorom-gold-hover text-decorom-obsidian font-bold text-sm py-3.5 px-6 rounded-xl transition cursor-pointer shadow-xs"
            >
              <span>Track Order Status</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-decorom-border space-y-4">
            <div className="flex items-start gap-3 text-xs text-decorom-stone">
              <HelpCircle className="w-4 h-4 text-decorom-bronze shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Ordered directly via WhatsApp?</strong> Message our studio with your name and mobile number for an instant status update and courier link.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT_WHATSAPP_URL("Hello Decorom! Please share a status update for my nameplate order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-decorom-whatsapp text-decorom-whatsapp font-bold text-xs hover:bg-decorom-whatsapp hover:text-white transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
              <Link
                to="/shipping-policy"
                className="inline-flex items-center px-4 py-2.5 rounded-xl border border-decorom-border text-decorom-obsidian font-semibold text-xs hover:bg-decorom-linen transition"
              >
                View Shipping Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrderHub;
