import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitCustomInquiry } from "../api/orders.api";
import SEO from "../components/SEO";
import { BEST_SELLER_FALLBACKS } from "../config/bestSellers";

const BG_CAROUSEL_IMAGES = BEST_SELLER_FALLBACKS.slice(0, 6).map((item) => ({
  id: item.id,
  src: item.thumbnailUrl.replace("/w_380,", "/w_1200,"),
  alt: item.name,
}));

const CustomDesign = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    description: "",
  });
  const [referenceImage, setReferenceImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [activeBgIndex, setActiveBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % BG_CAROUSEL_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WEBP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Reference image must be 5 MB or smaller.");
      return;
    }
    setError(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setReferenceImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setReferenceImage(null);
    setPreviewUrl(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await submitCustomInquiry(formData, referenceImage);
      if (response && response.orderId) {
        navigate(`/track/${response.orderId}`);
      } else {
        throw new Error("Failed to generate Order ID. Please contact support.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setSubmitting(false); // Only reset on error; navigation handles success reset
    }
  };

  return (
    <div className="relative min-h-screen bg-decorom-alabaster font-sans overflow-hidden">
      <SEO
        title="Custom Nameplate Design Inquiry"
        description="Request a bespoke designer nameplate tailored to your home entrance. Choose custom dimensions, acrylic, wood, steel, or resin with regional font personalization in Ahmedabad."
        keywords="custom nameplate design ahmedabad, personalized house name plate maker, bespoke entrance nameplate"
        url="https://www.decorom.in/custom-design"
      />
      {/* Subtle Auto-Fading Nameplate Carousel Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {BG_CAROUSEL_IMAGES.map((img, idx) => (
          <img
            key={img.id}
            src={img.src}
            alt=""
            loading={idx === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out scale-105 ${
              idx === activeBgIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-decorom-alabaster/95 via-decorom-alabaster/90 to-decorom-linen/85 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Content Side */}
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-block px-4 py-2 bg-decorom-linen text-decorom-bronze rounded-full text-xs font-black tracking-widest uppercase mb-4 border border-decorom-border">
              ✨ Bespoke Service
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-decorom-obsidian leading-tight">
              Dream it.<br/>We'll <span className="text-decorom-bronze">Build it.</span>
            </h1>
            <p className="text-xl text-decorom-stone leading-relaxed max-w-lg">
              Can't find a design that fits your home? Share your vision with our master artisans. 
              From material selection to custom typography, we'll create a masterpiece just for you.
            </p>
            
            <div className="flex flex-wrap gap-8 py-8 border-t border-decorom-border">
                <div>
                    <h4 className="font-black text-decorom-obsidian text-2xl">48h</h4>
                    <p className="text-sm text-decorom-stone">Design Draft</p>
                </div>
                <div className="w-px h-12 bg-decorom-border"/>
                <div>
                    <h4 className="font-black text-decorom-obsidian text-2xl">100%</h4>
                    <p className="text-sm text-decorom-stone">Handcrafted</p>
                </div>
                <div className="w-px h-12 bg-decorom-border"/>
                <div>
                    <h4 className="font-black text-decorom-obsidian text-2xl">Life</h4>
                    <p className="text-sm text-decorom-stone">Time Support</p>
                </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 w-full max-w-xl">
            <div className="bg-white/95 backdrop-blur-sm rounded-[40px] shadow-2xl shadow-decorom-obsidian/10 p-10 border border-decorom-border relative">
              
              <h2 className="text-2xl font-black text-decorom-obsidian mb-8 flex items-center gap-3">
                <span className="w-8 h-8 bg-decorom-gold text-decorom-obsidian rounded-lg flex items-center justify-center text-sm">✦</span>
                Start Your Design
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Full Name</label>
                    <input
                      id="fullName"
                      required
                      type="text"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-decorom-gold transition-all font-bold text-gray-700"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Mobile Number</label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-decorom-gold transition-all font-bold text-gray-700"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Email (Optional)</label>
                    <input
                      id="email"
                      type="email"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-decorom-gold transition-all font-bold text-gray-700"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="city" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">City</label>
                    <input
                      id="city"
                      required
                      type="text"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-decorom-gold transition-all font-bold text-gray-700"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="description" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Share Your Idea</label>
                  <textarea
                    id="description"
                    required
                    rows="4"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-decorom-gold transition-all font-bold text-gray-700 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="referenceImage" className="text-[10px] uppercase font-black text-gray-400 tracking-wider">
                    Reference Image (Optional, max 5 MB)
                  </label>
                  {previewUrl ? (
                    <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-200">
                      <img
                        src={previewUrl}
                        alt="Reference preview"
                        className="w-16 h-16 rounded-xl object-cover border border-gray-200"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-gray-700 truncate">{referenceImage?.name}</p>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="mt-1 text-xs font-bold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove image
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label
                      htmlFor="referenceImage"
                      className="flex items-center justify-center gap-2 w-full px-5 py-4 bg-gray-50 border-2 border-dashed border-gray-200 hover:border-decorom-bronze rounded-2xl cursor-pointer transition-colors text-sm font-bold text-gray-500"
                    >
                      <span>Upload a reference photo (JPG, PNG, WEBP)</span>
                      <input
                        id="referenceImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                {error && <p className="text-red-500 text-xs font-bold">{error}</p>}

                <button
                  disabled={submitting}
                  type="submit"
                  className="w-full bg-white hover:bg-decorom-gold text-decorom-bronze hover:text-decorom-obsidian border border-decorom-gold font-black py-5 rounded-2xl transition-all duration-200 shadow-md active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 group cursor-pointer"
                >
                  {submitting ? "SUBMITTING..." : "INITIATE CUSTOM DESIGN"}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>

                <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest leading-loose">
                  * By submitting, you agree to have our designer contact you for a free consultation.
                </p>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomDesign;
