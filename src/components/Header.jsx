import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, ChevronDown } from "lucide-react";
import SearchBar from "./SearchBar";
import MiniCartDrawer from "./MiniCartDrawer";
import { useWishlist } from "../wishlist/WishlistContext";
import { CATEGORIES, slugify } from "../constants/categories";
import { COLLECTION_LIST } from "../config/collections";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const { count: wishlistCount, toggleDrawer } = useWishlist();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHomePage && !isScrolled;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => {
    setIsMenuOpen(false);
    setCategoriesDropdownOpen(false);
  };

  // Simplified navigation items per agreed design strategy
  const menuItems = [
    { name: "Products", path: "/products" },
    { name: "Best Sellers", path: "/best-sellers" },
    { name: "Custom Design", path: "/custom-design" },
    { name: "Customers", path: "/customers" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const desktopLinkClass = ({ isActive }) =>
    `py-1 px-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
      isActive
        ? "text-decorom-gold font-semibold"
        : isTransparent
        ? "text-white hover:text-decorom-gold"
        : "text-slate-200 hover:text-decorom-gold"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block font-semibold text-base transition-colors duration-200 py-2 ${
      isActive
        ? "text-decorom-gold border-l-2 border-decorom-gold pl-3"
        : "text-slate-300 hover:text-decorom-gold pl-3"
    }`;

  const headerBtnClass = `w-11 h-11 sm:w-9 sm:h-9 p-2 sm:p-[4px] rounded-[88px] transition-all duration-200 cursor-pointer shadow-xs flex items-center justify-center shrink-0 ${
    isTransparent
      ? "border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-decorom-gold hover:text-decorom-obsidian hover:border-decorom-gold"
      : "border border-transparent bg-white text-decorom-bronze hover:bg-decorom-gold hover:text-decorom-obsidian"
  }`;

  return (
    <>
      {/* Header */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent"
            : "bg-decorom-obsidian/95 backdrop-blur-md border-b border-decorom-obsidian-hover shadow-md"
        }`}
      >
        <nav className="flex items-center justify-between h-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Mobile/Tablet Toggle Button (Left on screens < xl) */}
          <button
            className={`xl:hidden flex flex-col justify-center items-center z-50 ${headerBtnClass}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-4 rounded-sm bg-current transition-all duration-300 ease-out ${
                isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
              }`}
            />
            <span
              className={`h-0.5 w-4 rounded-sm bg-current transition-all duration-300 ease-out ${
                isMenuOpen ? "opacity-0" : "opacity-100 my-0.5"
              }`}
            />
            <span
              className={`h-0.5 w-4 rounded-sm bg-current transition-all duration-300 ease-out ${
                isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
              }`}
            />
          </button>

          {/* Left: Logo (Center on mobile/tablet < xl, left on desktop xl+) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:relative xl:left-auto xl:top-auto xl:translate-x-0 xl:translate-y-0 xl:flex-1 xl:flex xl:justify-start z-40">
            <NavLink to="/" onClick={closeMenu} className="flex items-center" aria-label="Decorom Homepage">
              <img
                src="/logo/decorom-nav.webp"
                alt="Decorom"
                width="72"
                height="38"
                className="h-9 w-auto rounded-md drop-shadow-xs shrink-0"
              />
            </NavLink>
          </div>

          {/* Center: Desktop Menu (Visible on xl+ 1280px+) — centered */}
          <div className="hidden xl:flex items-center justify-center flex-1">
            <ul className="flex items-center space-x-5 2xl:space-x-7 text-sm font-medium">
              <li>
                <NavLink to="/products" className={desktopLinkClass}>
                  Products
                </NavLink>
              </li>

              {/* Categories Dropdown */}
              <li
                className="relative group py-1"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`${desktopLinkClass({
                    isActive: location.pathname.startsWith("/category"),
                  })} flex items-center gap-1 cursor-pointer`}
                  onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
                  aria-expanded={categoriesDropdownOpen}
                  aria-haspopup="true"
                >
                  Categories
                  <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                </button>

                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
                    categoriesDropdownOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                  }`}
                >
                  <div className="bg-decorom-obsidian border border-decorom-obsidian-hover rounded-xl shadow-xl py-2 px-1 min-w-[210px] backdrop-blur-md">
                    {CATEGORIES.map((cat) => (
                      <NavLink
                        key={cat.name}
                        to={`/category/${slugify(cat.name)}`}
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                            isActive
                              ? "text-decorom-gold bg-white/5 font-semibold"
                              : "text-slate-300 hover:text-decorom-gold hover:bg-white/5"
                          }`
                        }
                      >
                        {cat.name}
                      </NavLink>
                    ))}
                    <div className="my-1.5 border-t border-decorom-obsidian-hover" />
                    {COLLECTION_LIST.map((col) => (
                      <NavLink
                        key={col.slug}
                        to={`/category/${col.slug}`}
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                            isActive
                              ? "text-decorom-gold bg-white/5 font-semibold"
                              : "text-slate-300 hover:text-decorom-gold hover:bg-white/5"
                          }`
                        }
                      >
                        {col.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </li>

              {menuItems
                .filter((item) => item.name !== "Products")
                .map((item) => (
                  <li key={item.name}>
                    <NavLink to={item.path} className={desktopLinkClass}>
                      {item.name}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </div>

          {/* Right: Search + Mini-Cart Drawer Trigger — right aligned */}
          <div className="flex items-center justify-end gap-2 xl:flex-1 z-40">
            <SearchBar
              isTransparent={isTransparent}
              headerBtnClass={headerBtnClass}
            />
            <button
              onClick={toggleDrawer}
              aria-label="Saved Designs Cart"
              className={`relative ${headerBtnClass}`}
              title="View saved designs"
            >
              <ShoppingBag className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-4 px-1 flex items-center justify-center rounded-full bg-decorom-gold text-decorom-obsidian text-[10px] font-bold leading-none shadow-xs border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Global Mini-Cart Drawer */}
      <MiniCartDrawer />

      {/* Mobile/Tablet Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-40 xl:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />

      {/* Mobile/Tablet Menu Panel (Left Slide) */}
      <div
        className={`fixed top-0 left-0 h-full w-4/5 max-w-xs bg-decorom-obsidian border-r border-decorom-obsidian-hover z-50 transform transition-transform duration-300 ease-out shadow-2xl xl:hidden overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Logo + Close */}
        <div className="flex items-center justify-between p-4 border-b border-decorom-obsidian-hover">
          <img
            src="/logo/decorom-nav.webp"
            alt="Decorom"
            width="72"
            height="38"
            className="h-9 w-auto rounded-md drop-shadow-xs shrink-0"
          />
          <button
            onClick={closeMenu}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md cursor-pointer transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Items */}
        <ul className="flex flex-col py-6 space-y-2 px-6">
          <li>
            <NavLink
              to="/products"
              onClick={closeMenu}
              className={mobileLinkClass}
            >
              Products
            </NavLink>
          </li>

          {/* Categories for Mobile */}
          <li className="py-1">
            <span className="block text-xs uppercase font-bold tracking-wider text-slate-400 pl-3 mb-1.5">
              Categories
            </span>
            <div className="pl-3 space-y-1">
              {CATEGORIES.map((cat) => (
                <NavLink
                  key={cat.name}
                  to={`/category/${slugify(cat.name)}`}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block text-sm py-1 pl-3 transition-colors ${
                      isActive
                        ? "text-decorom-gold font-semibold"
                        : "text-slate-300 hover:text-decorom-gold"
                    }`
                  }
                >
                  {cat.name} Nameplates
                </NavLink>
              ))}
            </div>
          </li>

          {menuItems
            .filter((item) => item.name !== "Products")
            .map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          <li>
            <NavLink to="/track-order" onClick={closeMenu} className={mobileLinkClass}>
              Track Order
            </NavLink>
          </li>
          <li>
            <NavLink to="/bulk-orders" onClick={closeMenu} className={mobileLinkClass}>
              Bulk Orders
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;

