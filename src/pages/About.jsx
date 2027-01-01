import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { CONTACT_ADDRESS } from "../constants/contact";

const AboutUs = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Decorom — crafting premium custom nameplates in Ahmedabad since 2019. Handcrafted with acrylic, wood, steel, and laser-cut finishes. Your home's first impression, perfected."
        keywords="About Decorom, Custom Nameplates Ahmedabad, Nameplate Maker Gujarat, Handcrafted Nameplates"
      />
      <section className="bg-decorom-alabaster min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-semibold text-decorom-obsidian">About Us</h1>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm">
              Ahmedabad's own nameplate workshop in Ghatlodiya — making custom door plates since 2019.
            </p>
          </div>

          {/* About Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
            <div>
              <img
                src="https://res.cloudinary.com/dowskut5u/image/upload/Shubh_Bhavsar_ms9xcl.jpg"
                alt="Shubh Bhavsar — Founder, Decorom"
                className="w-full rounded-xl shadow-md object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Welcome to Decorom
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 2019 in Ghatlodiya, Ahmedabad, Decorom builds custom house and office nameplates in-house — from laser-cut acrylic and teak wood to weatherproof ACP, mild steel, SS 304, and resin art.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Before we cut any custom order, we share a WhatsApp layout proof in English, Gujarati, or Hindi so you can verify spelling, font, and size first.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every plate ships installation-ready with screws, bolts, and a <em>farmo</em> alignment template, backed by our 48-hour transit-damage replacement guarantee across India.
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center text-gray-800 mb-10">
              Our Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  🪧
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Custom Name Plates</h3>
                <p className="text-gray-600 text-sm">
                  Precision-crafted nameplates designed to reflect your personality and style. Each piece is durable, elegant, and made to last.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  ✏️
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Personalised Name &amp; Number Plates</h3>
                <p className="text-gray-600 text-sm">
                  Endless customisation — modern acrylic designs, warm wooden textures, or premium metallic finishes. We work closely with you to match your vision.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  🏡
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Home Décor Products</h3>
                <p className="text-gray-600 text-sm">
                  From decorative wall hangings to elegant centrepieces, our curated collection adds charm and sophistication to any living space.
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center text-gray-800 mb-10">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  🎨
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Custom-Made Designs</h3>
                <p className="text-gray-600 text-sm">
                  Never templated, always personal. Every nameplate begins with a consultation to understand your style and home aesthetics.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  ⭐
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Premium Quality</h3>
                <p className="text-gray-600 text-sm">
                  Acrylic, wood, steel, and laser-cut designs — all weather-resistant and built to maintain a pristine appearance for years.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
                <div className="w-14 h-14 mx-auto bg-decorom-linen border border-decorom-border flex items-center justify-center rounded-full mb-4 text-2xl">
                  ♻️
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Eco-Friendly &amp; Reliable</h3>
                <p className="text-gray-600 text-sm">
                  Sustainably sourced materials, eco-friendly production, and on-time delivery from our Ghatlodiya studio.
                </p>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white shadow-md rounded-lg p-8 text-center mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We focus on honest materials, clear pricing, and clean finishing — building durable nameplates for apartments, bungalows, offices, and housing societies across Ahmedabad and all of India.
            </p>
          </div>

          {/* Studio Address */}
          <div className="text-center text-gray-500 text-sm">
            <p className="font-medium text-gray-700 mb-1">Visit our studio</p>
            <p>{CONTACT_ADDRESS}</p>
            <Link to="/contact" className="mt-4 inline-block px-7 py-3 bg-decorom-obsidian hover:bg-white text-white hover:text-decorom-obsidian border border-decorom-obsidian rounded-full text-sm font-semibold transition-all duration-200 shadow-xs cursor-pointer">
              Get Directions
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default AboutUs;
