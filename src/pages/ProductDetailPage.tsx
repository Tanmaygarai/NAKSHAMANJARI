import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HorizontalCarousel } from '../components/HorizontalCarousel';
import { SectionHeading } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CUSTOMER_REVIEWS } from '../data/storefront';

type DetailTab = 'description' | 'materials' | 'shipping' | 'reviews';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    products,
    addToCart,
    toggleWishlist,
    isWishlisted,
    getDiscountPercent,
    formatINR,
    buildWhatsAppUrl,
  } = useStore();

  const product = products.find((p) => p.id === id || p.slug === id);

  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [customNote, setCustomNote] = useState('');
  const [activeTab, setActiveTab] = useState<DetailTab>('description');

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setZoomed(false);
      setQuantity(1);
      setCustomNote('');
      setSelectedOptions(
        Object.fromEntries(product.variants.map((v) => [v.label, v.options[0] ?? 'Standard']))
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product]);

  if (!product) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-[#6B0F1F] font-semibold">
          Creation Not Found
        </h1>
        <p className="mt-2 text-sm text-[#6E4A42]">
          This piece may have moved or sold out from our atelier.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block px-6 py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px]"
        >
          Return to Shop
        </Link>
      </main>
    );
  }

  const discount = getDiscountPercent(product);
  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 6);

  const finalOptions = customNote.trim()
    ? { ...selectedOptions, 'Custom Note': customNote.trim() }
    : selectedOptions;

  const optionSummary = Object.entries(finalOptions)
    .map(([k, v]) => `${k}: ${v}`)
    .join(', ');

  const waOrderHref = buildWhatsAppUrl(
    `Namaskar Nakshamanjari! I wish to order:\n• Item: ${product.name}\n• Options: ${optionSummary}\n• Quantity: ${quantity}\n• Total: ${formatINR(product.price * quantity)}`
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6E4A42] mb-6">
        <Link to="/" className="hover:text-[#6B0F1F]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          className="hover:text-[#6B0F1F]"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#6B0F1F] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div
            className="relative aspect-[5/6] bg-[#F7EBD2] border border-[#C8932E]/55 rounded-sm overflow-hidden cursor-zoom-in"
            onClick={() => setZoomed(!zoomed)}
          >
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            />
            {discount > 0 && (
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#6B0F1F] text-[#FBF1DC] text-xs font-semibold tabular-nums rounded-[2px]">
                {discount}% OFF
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomed(!zoomed);
              }}
              aria-label="Toggle image zoom"
              className="absolute bottom-3 right-3 px-2.5 py-1.5 bg-[#FDF7EA]/90 border border-[#C8932E]/60 text-[#6B0F1F] text-xs font-medium rounded-[2px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>{zoomed ? 'Reset Zoom' : 'Zoom'}</span>
            </button>
          </div>

          {/* Thumbnails */}
          <div className="mt-3 flex items-center gap-3">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => {
                  setActiveImage(idx);
                  setZoomed(false);
                }}
                className={`w-20 h-24 rounded-[2px] overflow-hidden border-2 bg-[#F7EBD2] cursor-pointer transition-colors ${
                  activeImage === idx ? 'border-[#6B0F1F]' : 'border-[#C8932E]/40 hover:border-[#C8932E]'
                }`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6E4A42]">
              {product.category} · {product.subCategory}
            </p>
            <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#6B0F1F] leading-tight">
              {product.name}
            </h1>
            <p className="font-bangla text-base text-[#6E4A42] mt-1">{product.banglaName}</p>

            {/* Rating & Stock */}
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1 font-medium text-[#3A1F1A] tabular-nums">
                <Star className="w-4 h-4 fill-[#C8932E] text-[#C8932E]" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
              <span className="text-[#6E4A42]">·</span>
              <span className="inline-flex items-center gap-1 text-[#1B7A43] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {product.leadTime || (product.inStock ? 'In Stock — Dispatches in 24h' : 'Made to Order')}
              </span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl sm:text-3xl font-semibold text-[#6B0F1F]">
                {formatINR(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <span className="text-base text-[#6E4A42]/75 line-through">
                  {formatINR(product.oldPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-xs font-semibold text-[#6B0F1F]">
                  ({discount}% savings)
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#6E4A42] mt-1">
              Inclusive of all taxes · Free delivery above ₹999
            </p>
          </div>

          <p className="text-sm text-[#3A1F1A] leading-relaxed border-y border-[#C8932E]/30 py-4">
            {product.shortDescription}
          </p>

          {/* Variant Selectors */}
          <div className="space-y-4">
            {product.variants.map((variant) => (
              <div key={variant.label}>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#3A1F1A] mb-2">
                  {variant.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((opt) => {
                    const active = selectedOptions[variant.label] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({ ...prev, [variant.label]: opt }))
                        }
                        className={`px-4 py-2 text-xs sm:text-sm rounded-[2px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#6B0F1F] text-[#FBF1DC] border-[#6B0F1F]'
                            : 'bg-[#FDF7EA] text-[#3A1F1A] border-[#C8932E]/60 hover:border-[#6B0F1F]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {product.customizable && (
              <div>
                <label
                  htmlFor="pdp-custom-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3A1F1A] mb-2"
                >
                  Custom Name / Wedding Date / Gift Message (Optional)
                </label>
                <input
                  id="pdp-custom-note"
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={product.customPrompt || 'Add names, date, or special instruction'}
                  className="w-full px-3.5 py-2.5 bg-[#FDF7EA] border border-[#C8932E]/70 text-sm text-[#3A1F1A] rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#C8932E] bg-[#FDF7EA] rounded-[2px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, quantity, finalOptions, true)}
                className="flex-1 h-11 px-6 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag · {formatINR(product.price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className={`w-11 h-11 rounded-[2px] border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#6B0F1F] border-[#6B0F1F] text-[#FBF1DC]'
                    : 'bg-[#FDF7EA] border-[#C8932E] text-[#6B0F1F] hover:bg-[#6B0F1F] hover:text-[#FBF1DC]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <a
              href={waOrderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 px-6 border border-[#1B7A43] text-[#1B7A43] hover:bg-[#1B7A43] hover:text-white text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Directly on WhatsApp</span>
            </a>
          </div>

          {/* Detail Tabs */}
          <div className="pt-4">
            <div className="flex flex-wrap border-b border-[#C8932E]/40 gap-4 sm:gap-6">
              {(
                [
                  ['description', 'Description'],
                  ['materials', 'Materials & Care'],
                  ['shipping', 'Shipping & Returns'],
                  ['reviews', `Reviews (${product.reviewCount})`],
                ] as [DetailTab, string][]
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`pb-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === tabKey
                      ? 'border-[#6B0F1F] text-[#6B0F1F]'
                      : 'border-transparent text-[#6E4A42] hover:text-[#3A1F1A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="pt-4 text-sm text-[#3A1F1A] leading-relaxed">
              {activeTab === 'description' && <p>{product.description}</p>}
              {activeTab === 'materials' && <p>{product.materialsAndCare}</p>}
              {activeTab === 'shipping' && (
                <p>
                  Complimentary insured shipping across India on orders above ₹999 (₹85 flat fee
                  below ₹999). Dispatched within 24–48 hours in protective archival packaging.
                  7-day easy returns & free transit damage replacement.
                </p>
              )}
              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  {CUSTOMER_REVIEWS.slice(0, 3).map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 bg-[#FDF7EA] border border-[#C8932E]/35 rounded-[2px]"
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#6B0F1F]">
                          {r.name} · {r.city}
                        </span>
                        <span className="text-[#C8932E] tabular-nums">★★★★★ {r.rating}.0</span>
                      </div>
                      <p className="text-xs text-[#3A1F1A]">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 pt-12 border-t border-[#C8932E]/40">
        <SectionHeading
          banglaTitle="আরও দেখুন"
          title="You May Also Like"
          subtitle="Complementary handcrafted pieces from our atelier"
        />
        <HorizontalCarousel ariaLabel="Related Products">
          {related.map((p) => (
            <div
              key={p.id}
              className="shrink-0 snap-start w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[18.8%]"
            >
              <ProductCard product={p} />
            </div>
          ))}
        </HorizontalCarousel>
      </section>
    </main>
  );
}
