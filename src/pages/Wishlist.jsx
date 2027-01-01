import { useNavigate, Link } from "react-router-dom";
import { useWishlist } from "../wishlist/WishlistContext";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import { getProductPath } from "../utils/productUrl";

const Wishlist = () => {
  const { items } = useWishlist();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-16">
      <SEO
        title="Your Wishlist — Decorom"
        description="Nameplates you've saved to come back to later."
        noindex={true}
      />

      <div className="container mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-decorom-obsidian mb-2">Your Wishlist</h1>
        <p className="text-gray-500 mb-8">
          Saved on this device — tap the heart on any product to remove it.
        </p>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">Your wishlist is empty.</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-decorom-gold hover:bg-decorom-gold-hover text-decorom-obsidian font-bold transition-all shadow-md active:scale-95"
            >
              Browse Nameplates
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(getProductPath(product))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
