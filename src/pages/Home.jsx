import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import HorizontalRail from "../components/HorizontalRail";
import RecentlyViewedRail from "../components/RecentlyViewedRail";
import CategoryBrowse from "../components/CategoryBrowse";
import VideoShowcase from "../components/VideoShowcase";
import FAQ from "../components/FAQ";
import CustomerReviews from "../components/CustomerReviews";
import InstagramGrid from "../components/InstagramGrid";
import SEO from "../components/SEO";

const Home = () => (
  <div className="flex flex-col min-h-screen">
    <SEO
      title="Premium Designer Nameplates in Ahmedabad"
      description="Discover the best designer nameplates in Ahmedabad, Gujarat. Handcrafted custom nameplates for your home and office. Shop our collection now."
      keywords="Designer Nameplates Ahmedabad, Custom Nameplates Gujarat, Home Entrance Decor, LED Nameplates Ahmedabad"
      url="https://www.decorom.in/"
    />

    {/* 1. Hero (100vh fold containing Carousel image, Headline, CTAs, and All Features) */}
    <Hero />

    {/* 2. Recently viewed (renders nothing if the visitor has no history yet) */}
    <RecentlyViewedRail />

    {/* 3. Best Selling Nameplates */}
    <HorizontalRail />

    {/* 3b. View All Best Sellers CTA */}
    <div className="bg-white pb-8 flex flex-wrap items-center justify-center gap-3 px-4">
      <Link
        to="/best-sellers"
        className="inline-flex items-center gap-2 text-sm font-bold bg-decorom-obsidian hover:bg-white text-white hover:text-decorom-obsidian border border-decorom-obsidian px-7 py-3 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer"
      >
        View All Best Sellers →
      </Link>
      <Link
        to="/name-plate-ahmedabad"
        className="inline-flex items-center gap-2 text-sm font-semibold text-decorom-bronze hover:text-decorom-led-text underline underline-offset-4 px-3 py-2 transition-colors"
      >
        Nameplate Studio in Ahmedabad →
      </Link>
    </div>

    {/* 4. Browse by Category */}
    <CategoryBrowse />

    {/* 5. Video showcase */}
    <VideoShowcase />

    {/* 6. FAQ */}
    <FAQ />

    {/* 7. Google Reviews */}
    <CustomerReviews />

    {/* 8. Instagram grid */}
    <InstagramGrid />
  </div>
);

export default Home;
