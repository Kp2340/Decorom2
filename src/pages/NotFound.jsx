import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const NotFound = () => (
  <>
    <SEO
      title="Page Not Found"
      description="The page you're looking for doesn't exist. Head back to browse Decorom's designer nameplates collection."
      noindex={true}
    />
    <section className="min-h-[70vh] flex items-center justify-center bg-decorom-alabaster px-4 py-16">
      <div className="text-center max-w-md">
        <p className="text-8xl font-black text-decorom-gold leading-none select-none">404</p>
        <h1 className="text-2xl font-bold text-decorom-obsidian mt-2 mb-3">Page not found</h1>
        <p className="text-decorom-stone text-sm mb-8">
          The page you're looking for doesn't exist or may have moved. Head back to browse our designer nameplate collection.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/products"
            className="px-6 py-3 bg-decorom-gold hover:bg-decorom-gold-hover text-decorom-obsidian border border-decorom-gold font-semibold text-sm rounded-xl transition-all shadow-sm active:scale-95 focus:outline-none focus:ring-2 focus:ring-decorom-gold"
          >
            Browse Products
          </Link>
          <Link
            to="/"
            className="px-6 py-3 bg-decorom-obsidian hover:bg-white text-white hover:text-decorom-obsidian border border-decorom-obsidian font-semibold text-sm rounded-xl transition-colors focus:outline-none"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
