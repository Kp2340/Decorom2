import { Link } from "react-router-dom";
import { Wrench, Ruler, Layers, CheckCircle2, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import { BreadcrumbStructuredData } from "../components/StructuredData";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";

const MOUNTING_METHODS = [
  {
    title: "1. Concealed Keyhole Slots",
    bestFor: "Wooden doors, flat entrances & flush wall mounts",
    steps: [
      "Place the included paper/acrylic farmo template against the door and level it.",
      "Mark the two keyhole screw points with a pencil.",
      "Drill pilot holes, insert wall plugs (for masonry), and leave screw heads ~3mm proud.",
      "Slide the nameplate down onto the concealed keyhole slots for a clean screw-free look.",
    ],
  },
  {
    title: "2. Floating Stainless Steel Studs (Spacers)",
    bestFor: "3D Acrylic, ACP, SS 304 & LED backlit nameplates",
    steps: [
      "Use the farmo corner markings to mark the 4 stud positions cleanly.",
      "Drill holes and secure the SS barrel bases onto the wall or gate.",
      "Align the nameplate over the barrels and tighten the decorative SS caps by hand.",
      "Creates a 1-inch floating architectural shadow (and room for LED glow).",
    ],
  },
  {
    title: "3. Industrial 3M VHB Mounting Tape",
    bestFor: "Smooth glass, laminates, tiles & no-drill rental doors",
    steps: [
      "Wipe the door surface thoroughly with a dry cloth (free of dust or oil).",
      "Peel the red backing from the pre-applied 3M VHB strips on the back.",
      "Align using a light pencil mark or farmo edge and press firmly for 30 seconds.",
      "Full bond strength develops over 24 hours.",
    ],
  },
];

const InstallationGuide = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Nameplate Installation Guide (Keyholes, SS Studs, 3M Tape & Farmo)"
        description="Step-by-step guide to installing your Decorom nameplate using concealed keyholes, floating SS studs, 3M VHB tape, and the included farmo alignment template."
        keywords="how to install nameplate, nameplate mounting guide, farmo alignment template, floating ss studs nameplate"
        url="https://www.decorom.in/installation-guide"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.decorom.in/" },
          { name: "Installation Guide", url: "https://www.decorom.in/installation-guide" },
        ]}
      />

      <section className="bg-decorom-obsidian text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-decorom-gold mb-2">
            DIY Mounting Guide
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Nameplate Installation Guide
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Every Decorom nameplate ships installation-ready with matching screws, studs or 3M tape, and a custom <strong>farmo</strong> alignment template.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Farmo Callout */}
        <div className="bg-decorom-linen border border-decorom-border rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-white border border-decorom-border flex items-center justify-center shrink-0">
            <Ruler className="w-6 h-6 text-decorom-bronze" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-decorom-obsidian mb-2">
              What is the Included &ldquo;Farmo&rdquo; Alignment Template?
            </h2>
            <p className="text-sm text-decorom-stone leading-relaxed">
              A <strong>farmo</strong> is a precision laser-cut mounting template included with your order. Simply tape it level onto your door or wall to see exact drill-hole positions and character spacing before you drill a single hole — ensuring zero crooked lettering.
            </p>
          </div>
        </div>

        {/* 3 Mounting Methods */}
        <div className="grid md:grid-cols-3 gap-6">
          {MOUNTING_METHODS.map((method) => (
            <div
              key={method.title}
              className="bg-decorom-alabaster border border-decorom-border rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-4 h-4 text-decorom-bronze shrink-0" />
                  <h2 className="font-bold text-base text-decorom-obsidian">{method.title}</h2>
                </div>
                <p className="text-xs font-semibold text-decorom-bronze mb-4">
                  Best for: {method.bestFor}
                </p>
                <ol className="space-y-2.5 text-sm text-decorom-stone">
                  {method.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="font-bold text-decorom-obsidian text-xs mt-0.5">
                        {i + 1}.
                      </span>
                      <span className="leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>

        {/* Need Help Footer */}
        <div className="bg-white border border-decorom-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Layers className="w-5 h-5 text-decorom-bronze shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-decorom-obsidian text-base">
                Need help with LED wiring or stone/granite drilling?
              </h2>
              <p className="text-xs text-decorom-stone mt-0.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-decorom-bronze" />
                <span>Our Ahmedabad team can guide your electrician or carpenter on a quick WhatsApp call.</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={CONTACT_WHATSAPP_URL("Hello Decorom! I need installation guidance for my nameplate.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-decorom-whatsapp text-white font-bold text-xs hover:opacity-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Support</span>
            </a>
            <Link
              to="/faq"
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-decorom-border text-decorom-obsidian font-semibold text-xs hover:bg-decorom-linen transition"
            >
              View FAQs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallationGuide;
