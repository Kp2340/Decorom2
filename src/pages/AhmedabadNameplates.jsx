import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SEO from "../components/SEO";
import { CATEGORIES, slugify } from "../constants/categories";
import {
  CONTACT_ADDRESS,
  CONTACT_PHONE,
  CONTACT_WHATSAPP_URL,
  GOOGLE_MAPS_REVIEWS_URL,
} from "../constants/contact";

const MATERIALS = [
  {
    name: "Acrylic Nameplates",
    slug: "acrylic",
    starting: "From ₹799",
    bestFor: "Apartments, main doors, UV-printed & 3D embossed glossy plates",
    weather: "100% waterproof & UV-resistant",
  },
  {
    name: "Wooden Nameplates",
    slug: "wooden",
    starting: "From ₹999",
    bestFor: "Independent houses, villas & warm classic entrances",
    weather: "Marine PU coated for covered outdoor doors",
  },
  {
    name: "ACP Nameplates",
    slug: "acp",
    starting: "Custom quote",
    bestFor: "Exposed exterior gates & large bungalow facades",
    weather: "Rustproof PVDF exterior finish",
  },
  {
    name: "Mild Steel (MS)",
    slug: "mild-steel",
    starting: "Custom quote",
    bestFor: "Modern laser-cut minimalist entrances & family motifs",
    weather: "7-tank anti-corrosion powder coating",
  },
  {
    name: "Stainless Steel (SS 304)",
    slug: "stainless-steel",
    starting: "Custom quote",
    bestFor: "Luxury villas, offices, gold & rose gold PVD finishes",
    weather: "Corrosion-proof SS 304",
  },
  {
    name: "Resin Art Nameplates",
    slug: "resin",
    starting: "Custom quote",
    bestFor: "Artistic flat entrances, floral & marble swirl designs",
    weather: "High-gloss UV-stabilized epoxy",
  },
];

const AREAS_SERVED = [
  "Ghatlodiya",
  "Ghatlodia",
  "Nirnay Nagar",
  "Shastri Nagar",
  "Karmachari Nagar",
  "Satellite",
  "Prahlad Nagar",
  "Bodakdev",
  "Vastrapur",
  "SG Highway",
  "Bopal",
  "South Bopal",
  "Thaltej",
  "Science City",
  "Navrangpura",
  "Chandkheda",
  "Gota",
];

const FAQS = [
  {
    q: "Where is Decorom's nameplate studio located in Ahmedabad?",
    a: `Our studio is at ${CONTACT_ADDRESS}. You can visit for material consultation or order directly online via WhatsApp with free delivery across Ahmedabad and India.`,
  },
  {
    q: "How much does a custom house name plate cost in Ahmedabad?",
    a: "Acrylic door nameplates start at ₹799 and handcrafted wooden nameplates start at ₹999. Larger bungalow, LED backlit, SS 304, ACP, and resin plates are priced transparently by size and material.",
  },
  {
    q: "Can I order a nameplate in Gujarati or Hindi fonts?",
    a: "Yes. Every nameplate can be customized in English, Gujarati, or Hindi scripts with symbols such as Om, Swastik, Ganesha, or custom family motifs.",
  },
  {
    q: "Do you provide delivery across India?",
    a: "Yes, we offer free doorstep delivery across Ahmedabad and all of India with insured packaging. Every nameplate ships with screws, bolts, and a farmo (alignment base/template showing exactly where to place the characters and drill holes).",
  },
];

const AhmedabadNameplates = () => {
  const canonical = "https://www.decorom.in/name-plate-ahmedabad";
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.decorom.in/" },
      { "@type": "ListItem", position: 2, name: "Name Plate in Ahmedabad", item: canonical },
    ],
  };

  return (
    <div className="bg-white text-slate-900">
      <SEO
        title="Custom Name Plate in Ahmedabad | Maker & Shop"
        description="Custom house nameplates handcrafted in Ahmedabad with free delivery across India. Waterproof acrylic, wooden, ACP, metal & SS 304 door plates shipped with screws, bolts & farmo (character mounting template)."
        url={canonical}
        keywords="name plate for house ahmedabad, name plate ahmedabad, name plate maker ahmedabad, acrylic name plate ahmedabad, wooden name plate ahmedabad, custom name plate india"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="bg-decorom-obsidian text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-decorom-gold font-semibold uppercase tracking-widest text-xs mb-3">
            Ahmedabad Nameplate Studio
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Custom Name Plate in Ahmedabad
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-3xl mb-7 leading-relaxed">
            Handcrafted acrylic, wooden, ACP, mild steel, stainless steel (SS 304), and resin door nameplates for homes, villas, and society entrances — made in Ghatlodia, Ahmedabad in <strong>English, Hindi &amp; Gujarati fonts</strong>, delivered free across India with <strong>screws, bolts &amp; farmo</strong> (character placement mounting template) included.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT_WHATSAPP_URL(
                "Hello Decorom! I'm looking for a custom house name plate in Ahmedabad. Please share designs and pricing."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-decorom-whatsapp px-6 py-3 text-sm font-bold text-white hover:opacity-95 transition"
            >
              WhatsApp for Design &amp; Price
            </a>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Browse All Designs
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-2">Nameplate Materials &amp; Starting Prices</h2>
          <p className="text-slate-600 text-sm mb-5">
            Compare materials designed for Ahmedabad&apos;s heat, monsoon, and dust conditions.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Material</th>
                  <th className="px-4 py-3 font-semibold">Starting Price</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                  <th className="px-4 py-3 font-semibold">Durability</th>
                </tr>
              </thead>
              <tbody>
                {MATERIALS.map((mat, idx) => (
                  <tr key={mat.slug} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-3 font-semibold">
                      <Link
                        to={`/category/${mat.slug}`}
                        className="text-decorom-obsidian underline decoration-decorom-gold underline-offset-4 hover:text-decorom-bronze"
                      >
                        {mat.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{mat.starting}</td>
                    <td className="px-4 py-3 text-slate-700">{mat.bestFor}</td>
                    <td className="px-4 py-3 text-slate-700">{mat.weather}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Explore by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const slug = slugify(cat.name);
              return (
                <Link
                  key={cat.id}
                  to={`/category/${slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-decorom-border p-3 hover:border-decorom-bronze transition"
                >
                  {cat.images?.[0] && (
                    <img
                      src={cat.images[0]}
                      alt={`${cat.name} nameplate in Ahmedabad`}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                      loading="lazy"
                    />
                  )}
                  <span className="font-semibold text-sm group-hover:text-decorom-bronze">
                    {cat.name} Nameplates
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold mb-3">Visit or Contact Our Ahmedabad Studio</h2>
            <p className="text-sm text-slate-700 mb-3 leading-relaxed">{CONTACT_ADDRESS}</p>
            <p className="text-sm font-semibold text-slate-900 mb-4">Phone: {CONTACT_PHONE}</p>
            <a
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-semibold text-decorom-bronze underline"
            >
              Open in Google Maps &amp; Reviews &rarr;
            </a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold mb-3">Free Delivery Across India</h2>
            <p className="text-xs text-slate-700 mb-3 leading-relaxed">
              Every order ships installation-ready with <strong>screws, bolts, and a farmo</strong> (mounting base template showing where to place characters and drill holes).
            </p>
            <div className="flex flex-wrap gap-2">
              {AREAS_SERVED.map((area) => (
                <span
                  key={area}
                  className="text-xs font-medium bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-base mb-1.5">{item.q}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AhmedabadNameplates;
