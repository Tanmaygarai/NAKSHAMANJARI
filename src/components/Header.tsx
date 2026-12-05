import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/storefront';

export function Header() {
  const {
    products,
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    isSearchOpen,
    setIsSearchOpen,
    formatINR,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.banglaName.includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Collections', to: '/collection/Wedding' },
    { label: 'Custom Order', to: '/custom-order' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      {/* Slim Announcement Bar */}
      <div className="bg-[#6B0F1F] text-[#FBF1DC] text-[11px] sm:text-xs py-1.5 px-4 text-center border-b border-[#C8932E]/40">
        <span className="tracking-wide">
          Free shipping above ₹999 across India · Handcrafted Wedding Topor, Kalka, Bouquets &amp; Frames
        </span>
      </div>

      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-40 bg-[#FBF1DC]/95 backdrop-blur-md border-b border-[#C8932E]/40 transition-all duration-200 ${
          scrolled ? 'py-2 shadow-sm' : 'py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Lockup (Left) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5 text-[#6B0F1F] hover:bg-[#F1D9A0]/40 rounded-sm cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6B0F1F]"
            >
              <img
                src={BRAND.logoPath}
                alt="Nakshamanjari Crest Logo"
                className={`object-contain mix-blend-multiply transition-all duration-200 ${
                  scrolled ? 'h-9 w-auto' : 'h-11 sm:h-12 w-auto'
                }`}
              />
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#6B0F1F] whitespace-nowrap">
                {BRAND.name}
              </span>
            </Link>
          </div>

          {/* Zone 2: Center Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#6B0F1F] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C8932E]'
                      : 'text-[#3A1F1A] hover:text-[#6B0F1F]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Right Actions (Search, Wishlist, Bag) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search creations"
              className="w-9 h-9 flex items-center justify-center rounded-full text-[#3A1F1A] hover:text-[#6B0F1F] hover:bg-[#F1D9A0]/40 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#3A1F1A] hover:text-[#6B0F1F] hover:bg-[#F1D9A0]/40 transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#6B0F1F] text-[#FBF1DC] text-[10px] font-semibold rounded-full flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums font-semibold">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Full-Width Search Drawer */}
        {isSearchOpen && (
          <div className="border-t border-[#C8932E]/35 bg-[#FDF7EA] px-4 sm:px-6 lg:px-8 py-4 shadow-md">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-2 border border-[#C8932E] bg-[#FBF1DC] px-3.5 py-2 rounded-[2px]">
                <Search className="w-4 h-4 text-[#6B0F1F] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      setIsSearchOpen(false);
                      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                    }
                  }}
                  placeholder="Search wedding topor, sindoor kouto, boran kulo, chocolate bouquet, photo frame..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#3A1F1A] placeholder:text-[#6E4A42]/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setQuery('');
                  }}
                  aria-label="Close search"
                  className="text-[#6E4A42] hover:text-[#6B0F1F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {query.trim() && (
                <div className="mt-3 divide-y divide-[#C8932E]/20 max-h-72 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    searchResults.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setQuery('');
                        }}
                        className="flex items-center gap-3 py-2.5 hover:bg-[#F1D9A0]/25 px-2 transition-colors"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-11 h-12 object-cover rounded-[2px] border border-[#C8932E]/30 bg-[#F7EBD2]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#3A1F1A] truncate">{p.name}</p>
                          <p className="text-xs text-[#6E4A42]">{p.category}</p>
                        </div>
                        <span className="text-sm font-semibold text-[#6B0F1F] tabular-nums">
                          {formatINR(p.price)}
                        </span>
                      </Link>
                    ))
                  ) : (
                    <p className="py-4 text-sm text-center text-[#6E4A42]">
                      No handcrafted pieces matched &ldquo;{query}&rdquo;.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[#FBF1DC] border-r border-[#C8932E] p-5 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C8932E]/35">
                <span className="font-bangla text-lg text-[#6B0F1F]">নকশামঞ্জুরি</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 text-[#6B0F1F] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-4 flex flex-col gap-1">
                {navLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-2 text-sm font-medium text-[#3A1F1A] hover:text-[#6B0F1F] hover:bg-[#F1D9A0]/30 rounded-[2px]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-2 text-sm font-medium text-[#3A1F1A] hover:text-[#6B0F1F] hover:bg-[#F1D9A0]/30 rounded-[2px]"
                >
                  FAQ & Care
                </Link>
                <Link
                  to="/policies"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-2 text-sm font-medium text-[#3A1F1A] hover:text-[#6B0F1F] hover:bg-[#F1D9A0]/30 rounded-[2px]"
                >
                  Policies
                </Link>
              </nav>
            </div>
            <div className="pt-4 border-t border-[#C8932E]/35 text-xs text-[#6E4A42]">
              <p className="font-medium text-[#6B0F1F]">{BRAND.tagline}</p>
              <p className="mt-1">{BRAND.phoneDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
