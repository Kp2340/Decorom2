import { Link } from "react-router-dom";
import { Building2, CheckCircle2, FileText, Layers, MessageCircle, Mail } from "lucide-react";
import SEO from "../components/SEO";
import { BreadcrumbStructuredData } from "../components/StructuredData";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "../constants/contact";

const SEGMENTS = [
  {
    title: "Builders & Housing Societies",
    desc: "Uniform flat number plates, wing signage, and main society entrance boards across Ahmedabad, Gandhinagar, Surat & Vadodara.",
  },
  {
    title: "Architects & Interior Designers",
    desc: "Custom material finishes (SS 304 PVD, Teak Wood, ACP, Laser-Cut MS) matched to your project elevation palette.",
  },
  {
    title: "Corporate Offices & Gifting",
    desc: "Cabin nameplates, desk plaques, and personalized housewarming or corporate Diwali gifting in bulk quantities.",
  },
];

const BENEFITS = [
  "Tiered volume discounts starting from 10+ units",
  "GST tax invoice & formal B2B quotation support",
  "Dedicated WhatsApp mockup approval before production",
  "Matching flat-number series & bilingual Gujarati/English scripts",
  "Shockproof bulk packaging with screws & farmo templates",
];

const BulkOrders = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Bulk Nameplate Orders for Builders, Societies & Corporate Gifting"
        description="Order bulk apartment door nameplates, society numbering, architect projects, and corporate desk plaques with GST invoicing from Decorom Ahmedabad."
        keywords="bulk nameplate order ahmedabad, society flat number plates, builder nameplate supplier gujarat, corporate nameplate gifting"
        url="https://www.decorom.in/bulk-orders"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.decorom.in/" },
          { name: "Bulk Orders", url: "https://www.decorom.in/bulk-orders" },
        ]}
      />

      <section className="bg-decorom-obsidian text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-decorom-gold mb-2">
            B2B &amp; Project Fulfillment
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Bulk &amp; Society Nameplate Orders
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mb-7">
            Partner directly with Decorom&apos;s Ahmedabad manufacturing studio for residential towers, bungalows, corporate offices, and architect-specified signage — with GST billing and pan-India dispatch.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT_WHATSAPP_URL(
                "Hello Decorom! We have a bulk/society nameplate requirement. Please share project pricing and samples."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-decorom-gold hover:bg-decorom-gold-hover text-decorom-obsidian px-6 py-3 text-sm font-bold transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request Bulk Quote on WhatsApp</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Bulk%20Nameplate%20Inquiry`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-white px-6 py-3 text-sm font-semibold transition"
            >
              <Mail className="w-4 h-4" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid md:grid-cols-3 gap-6">
          {SEGMENTS.map((seg) => (
            <div
              key={seg.title}
              className="bg-decorom-alabaster border border-decorom-border rounded-2xl p-6 space-y-2"
            >
              <Building2 className="w-6 h-6 text-decorom-bronze" />
              <h2 className="font-bold text-lg text-decorom-obsidian">{seg.title}</h2>
              <p className="text-sm text-decorom-stone leading-relaxed">{seg.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="bg-decorom-linen border border-decorom-border rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-decorom-bronze" />
              <h2 className="text-xl font-bold text-decorom-obsidian">Why Builders &amp; Architects Choose Us</h2>
            </div>
            <ul className="space-y-3">
              {BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-decorom-obsidian">
                  <CheckCircle2 className="w-4 h-4 text-decorom-bronze shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-decorom-border rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-decorom-bronze" />
              <h2 className="text-xl font-bold text-decorom-obsidian">How Bulk Ordering Works</h2>
            </div>
            <ol className="space-y-3 text-sm text-decorom-stone list-decimal list-inside">
              <li>Share unit count, preferred material (Acrylic, ACP, Wood, MS, or SS 304), and dimensions.</li>
              <li>Receive a GST-inclusive quote and 1 physical or digital sample proof.</li>
              <li>Approve the Excel/number list and typography — we fabricate and pack unit-by-unit with labels.</li>
            </ol>
            <div className="pt-2">
              <Link
                to="/products"
                className="text-sm font-bold text-decorom-bronze hover:underline"
              >
                Explore Base Material Designs &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkOrders;
