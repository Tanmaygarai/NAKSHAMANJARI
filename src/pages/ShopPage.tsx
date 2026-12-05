import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { LotusDivider } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/storefront';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage({ mode }: { mode: 'shop' | 'category' | 'collection' }) {
  const { products } = useStore();
  const { name } = useParams<{ name: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const decodedName = name ? decodeURIComponent(name) : '';
  const urlQuery = searchParams.get('q') ?? '';
  const urlMaxPrice = searchParams.get('maxPrice');

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(urlMaxPrice ? Number(urlMaxPrice) : 6000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setVisibleCount(12);
    if (urlMaxPrice) {
      setMaxPrice(Number(urlMaxPrice));
    } else {
      setMaxPrice(6000);
    }
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
  }, [mode, decodedName, urlMaxPrice]);

  const allColors = useMemo(
    () => Array.from(new Set(products.map((p) => p.color))).sort(),
    [products]
  );
  const allMaterials = useMemo(
    () => Array.from(new Set(products.map((p) => p.material))).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (mode === 'category' && decodedName) {
      list = list.filter((p) => p.category.toLowerCase() === decodedName.toLowerCase());
    }
    if (mode === 'collection' && decodedName) {
      list = list.filter((p) =>
        p.collection.some((c) => c.toLowerCase() === decodedName.toLowerCase())
      );
    }
    if (urlQuery.trim()) {
      const q = urlQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }
    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedColors.length > 0) {
      list = list.filter((p) => selectedColors.includes(p.color));
    }
    if (selectedMaterials.length > 0) {
      list = list.filter((p) => selectedMaterials.includes(p.material));
    }
    list = list.filter((p) => p.price <= maxPrice);
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'newest')
      list.sort(
        (a, b) =>
          Number(b.tags.includes('new-arrival')) - Number(a.tags.includes('new-arrival'))
      );

    return list;
  }, [
    products,
    mode,
    decodedName,
    urlQuery,
    selectedCategories,
    selectedColors,
    selectedMaterials,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const toggleItem = (value: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setMaxPrice(6000);
    setInStockOnly(false);
    if (searchParams.has('q') || searchParams.has('maxPrice')) {
      setSearchParams({});
    }
  };

  const pageTitle =
    mode === 'category'
      ? decodedName
      : mode === 'collection'
      ? `${decodedName} Collection`
      : urlQuery
      ? `Search: "${urlQuery}"`
      : 'All Handcrafted Creations';

  const categoryInfo = CATEGORIES.find(
    (c) => c.slug.toLowerCase() === decodedName.toLowerCase()
  );

  const pageSubtitle =
    categoryInfo?.description ??
    'Curated Bengali textiles, Dokra brass, terracotta sculptures, and heritage jewellery.';

  const FilterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#C8932E]/35">
        <h2 className="font-display text-xl font-semibold text-[#6B0F1F]">Refine Selection</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-medium text-[#6B0F1F] hover:underline cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* Category Filter (when not already in a fixed category page) */}
      {mode !== 'category' && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3A1F1A] mb-2.5">
            Category
          </h3>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 text-sm text-[#3A1F1A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleItem(cat.slug, setSelectedCategories)}
                  className="accent-[#6B0F1F] w-4 h-4 rounded-none"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3A1F1A]">
            Max Price
          </h3>
          <span className="text-xs font-semibold text-[#6B0F1F] tabular-nums">
            Up to ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={450}
          max={6000}
          step={150}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#6B0F1F] cursor-pointer"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[499, 1499, 2999, 6000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setMaxPrice(val)}
              className={`px-2 py-1 text-[11px] border rounded-[2px] tabular-nums cursor-pointer ${
                maxPrice === val
                  ? 'bg-[#6B0F1F] text-[#FBF1DC] border-[#6B0F1F]'
                  : 'bg-[#FDF7EA] text-[#3A1F1A] border-[#C8932E]/50'
              }`}
            >
              {val === 6000 ? 'All' : `≤ ₹${val.toLocaleString('en-IN')}`}
            </button>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3A1F1A] mb-2.5">
          Shade & Finish
        </h3>
        <div className="space-y-2">
          {allColors.map((col) => (
            <label key={col} className="flex items-center gap-2.5 text-sm text-[#3A1F1A] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedColors.includes(col)}
                onChange={() => toggleItem(col, setSelectedColors)}
                className="accent-[#6B0F1F] w-4 h-4"
              />
              <span>{col}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Material */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3A1F1A] mb-2.5">
          Material
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {allMaterials.map((mat) => (
            <label key={mat} className="flex items-center gap-2.5 text-sm text-[#3A1F1A] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedMaterials.includes(mat)}
                onChange={() => toggleItem(mat, setSelectedMaterials)}
                className="accent-[#6B0F1F] w-4 h-4"
              />
              <span>{mat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-2 border-t border-[#C8932E]/30">
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#3A1F1A] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#6B0F1F] w-4 h-4"
          />
          <span>Ready to Ship Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6E4A42] mb-6">
        <Link to="/" className="hover:text-[#6B0F1F]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#6B0F1F]">
          Shop
        </Link>
        {decodedName && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#6B0F1F] font-medium">{decodedName}</span>
          </>
        )}
      </nav>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#6B0F1F]">
          {pageTitle}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#6E4A42]">{pageSubtitle}</p>
        <LotusDivider className="mt-4" />
      </div>

      {/* Quick Collection Tabs on Collection Mode */}
      {mode === 'collection' && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {['Festive', 'Wedding', 'Gifts', 'New Arrivals', 'Best Sellers', 'Trending'].map(
            (col) => {
              const active = decodedName.toLowerCase() === col.toLowerCase();
              return (
                <Link
                  key={col}
                  to={`/collection/${encodeURIComponent(col)}`}
                  className={`px-4 py-2 text-xs font-medium rounded-[2px] border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#6B0F1F] text-[#FBF1DC] border-[#6B0F1F]'
                      : 'bg-[#FDF7EA] text-[#3A1F1A] border-[#C8932E]/60 hover:border-[#6B0F1F]'
                  }`}
                >
                  {col}
                </Link>
              );
            }
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 p-5 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm sticky top-24">
          {FilterPanelContent}
        </aside>

        {/* Products Column */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#C8932E]/35">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-[#FDF7EA] border border-[#C8932E] text-xs font-medium text-[#6B0F1F] rounded-[2px] cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
              <span className="text-xs sm:text-sm text-[#6E4A42] tabular-nums">
                Showing <strong className="text-[#3A1F1A]">{filteredProducts.length}</strong>{' '}
                creations
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#6E4A42] hidden sm:inline">
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2 bg-[#FDF7EA] border border-[#C8932E]/70 text-xs sm:text-sm text-[#3A1F1A] rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
              >
                <option value="featured">Featured Curations</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-12 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm text-center">
              <p className="font-display text-2xl text-[#6B0F1F] font-semibold">
                No pieces match these filters
              </p>
              <p className="mt-1.5 text-sm text-[#6E4A42]">
                Try widening your price ceiling or resetting the craft filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-xs font-medium rounded-[2px] cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((v) => v + 8)}
                    className="px-6 py-3 border border-[#6B0F1F] text-[#6B0F1F] hover:bg-[#6B0F1F] hover:text-[#FBF1DC] text-sm font-medium rounded-[2px] transition-colors cursor-pointer"
                  >
                    Load More Creations ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-80 max-w-[88vw] h-full bg-[#FBF1DC] border-r border-[#C8932E] p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-xl font-semibold text-[#6B0F1F]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 text-[#6B0F1F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanelContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px]"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
