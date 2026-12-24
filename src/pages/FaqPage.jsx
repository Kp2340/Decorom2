import { Link } from "react-router-dom";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";
import { BreadcrumbStructuredData } from "../components/StructuredData";

const FaqPage = () => {
  return (
    <div className="min-h-screen bg-decorom-alabaster">
      <SEO
        title="Frequently Asked Questions (FAQ)"
        description="Answers about custom Decorom nameplates: materials, Gujarati/Hindi fonts, LED lighting, pricing, delivery timelines, and installation."
        keywords="decorom faq, custom nameplate questions, nameplate delivery ahmedabad, led nameplate faq"
        url="https://www.decorom.in/faq"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.decorom.in/" },
          { name: "FAQ", url: "https://www.decorom.in/faq" },
        ]}
      />

      <div className="bg-decorom-obsidian text-white py-10 px-4 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-decorom-gold mb-2">
          Help Center
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Nameplate Buying &amp; Care FAQs
        </h1>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Quick answers on custom sizing, regional scripts, shipping, and installation.
        </p>
      </div>

      <FAQ />

      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white border border-decorom-border rounded-2xl p-5 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold">
          <Link to="/installation-guide" className="text-decorom-bronze hover:underline">
            Installation Guide
          </Link>
          <span className="text-decorom-border">|</span>
          <Link to="/track-order" className="text-decorom-bronze hover:underline">
            Track Your Order
          </Link>
          <span className="text-decorom-border">|</span>
          <Link to="/bulk-orders" className="text-decorom-bronze hover:underline">
            Bulk &amp; Society Orders
          </Link>
          <span className="text-decorom-border">|</span>
          <Link to="/shipping-policy" className="text-decorom-bronze hover:underline">
            Shipping Policy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;
