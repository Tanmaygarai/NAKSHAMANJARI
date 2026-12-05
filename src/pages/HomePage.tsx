import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  HandHeart,
  Play,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HorizontalCarousel } from '../components/HorizontalCarousel';
import { LotusDivider, SectionHeading } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import {
  BRAND,
  CATEGORIES,
  COLLECTION_BANNERS,
  CUSTOMER_REVIEWS,
  FEATURED_SUBCATEGORIES,
  HERO_SLIDES,
  PRICE_TIERS,
  WATCH_AND_BUY_REELS,
} from '../data/storefront';
import type { WatchAndBuyReel } from '../types/store';

export function HomePage() {
  const { products, addToCart, formatINR } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeReel, setActiveReel] = useState<WatchAndBuyReel | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const newArrivals = products.filter((p) => p.tags.includes('new-arrival') || p.collection.includes('New Arrivals'));
  const bestSellers = products.filter((p) => p.tags.includes('best-seller') || p.collection.includes('Best Sellers'));
  const trendingNow = products.filter((p) => p.tags.includes('trending') || p.collection.includes('Trending'));
  const featuredBouquetsAndFrames = products.filter(
    (p) =>
      p.category === 'Paper Flower Bouquets' ||
      p.category === 'Chocolate Bouquets' ||
      p.category === 'Handmade Photo Frames'
  );

  const slide = HERO_SLIDES[activeSlide];
  const reelProduct = activeReel
    ? products.find((p) => p.id === activeReel.productId) ?? null
    : null;

  return (
    <main className="overflow-x-hidden">
      {/* 1. HERO SLIDER */}
      <section aria-label="Featured collections" className="relative bg-[#6B0F1F] border-b border-[#C8932E]">
        <div className="max-w-7xl mx-auto">
          {slide.isBrandHero ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[440px] lg:min-h-[520px]">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 px-6 sm:px-10 lg:px-12 py-10 lg:py-14 flex flex-col justify-center bg-gradient-to-br from-[#6B0F1F] via-[#5A0B19] to-[#420611] text-[#FBF1DC]">
                <p className="font-bangla text-sm sm:text-base text-[#F1D9A0] tracking-wide">
                  {slide.eyebrow}
                </p>
                <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.08] tracking-tight text-[#FBF1DC]">
                  {slide.title}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#FBF1DC]/85 max-w-lg leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={slide.ctaLink}
                    className="px-6 py-3 bg-[#C8932E] hover:bg-[#F1D9A0] text-[#3A1F1A] text-sm font-semibold rounded-[2px] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={slide.secondaryLink}
                    className="px-6 py-3 border border-[#C8932E]/80 text-[#F1D9A0] hover:bg-[#F1D9A0]/15 text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    {slide.secondaryText}
                  </Link>
                </div>
              </div>

              {/* Right Brand Emblem Showcase (English Gold Lotus Emblem) */}
              <div className="lg:col-span-6 relative bg-[#FBF1DC] flex items-center justify-center p-6 sm:p-10 border-t lg:border-t-0 lg:border-l border-[#C8932E]/70">
                <div className="absolute inset-3 border border-[#C8932E]/45 pointer-events-none" />
                <img
                  src={BRAND.heroEmblemPath}
                  alt="Nakshamanjari — Gold Lotus Emblem"
                  className="relative z-10 w-full max-w-md lg:max-w-lg h-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>
          ) : (
            <div className="relative min-h-[440px] lg:min-h-[520px] flex items-center">
              <img
                src={slide.bannerImage}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2D050C]/90 via-[#4E0A16]/75 to-transparent" />
              <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 max-w-2xl text-[#FBF1DC]">
                <p className="font-bangla text-sm sm:text-base text-[#F1D9A0]">{slide.eyebrow}</p>
                <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight">
                  {slide.title}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#FBF1DC]/90 leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={slide.ctaLink}
                    className="px-6 py-3 bg-[#C8932E] hover:bg-[#F1D9A0] text-[#3A1F1A] text-sm font-semibold rounded-[2px] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={slide.secondaryLink}
                    className="px-6 py-3 border border-[#F1D9A0]/75 text-[#F1D9A0] hover:bg-[#F1D9A0]/15 text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    {slide.secondaryText}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Hero Controls */}
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous hero slide"
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#FBF1DC]/90 border border-[#C8932E] text-[#6B0F1F] absolute left-4 top-1/2 -translate-y-1/2 z-20 hover:bg-[#6B0F1F] hover:text-[#FBF1DC] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next hero slide"
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#FBF1DC]/90 border border-[#C8932E] text-[#6B0F1F] absolute right-4 top-1/2 -translate-y-1/2 z-20 hover:bg-[#6B0F1F] hover:text-[#FBF1DC] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeSlide
                  ? 'w-7 bg-[#C8932E]'
                  : 'w-2 bg-[#FBF1DC]/55 hover:bg-[#FBF1DC]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (Round gold-ringed scrolling row) */}
      <section className="py-12 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          banglaTitle="শ্রেণী অনুযায়ী খুঁজুন"
          title="Shop by Category"
          subtitle="Shola topor, kalka sindoor kouto, boran kulo, paper & chocolate bouquets & photo frames"
        />

        <HorizontalCarousel ariaLabel="Shop by category">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${encodeURIComponent(cat.slug)}`}
              className="group shrink-0 snap-start w-[112px] sm:w-[136px] lg:w-[144px] flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full p-1 border-2 border-[#C8932E] bg-[#FDF7EA] shadow-sm group-hover:border-[#6B0F1F] group-hover:scale-[1.03] transition-all duration-200 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="mt-2.5 text-xs sm:text-sm font-semibold text-[#3A1F1A] group-hover:text-[#6B0F1F] transition-colors">
                {cat.name}
              </span>
              <span className="font-bangla text-[11px] text-[#6E4A42]">{cat.banglaName}</span>
            </Link>
          ))}
        </HorizontalCarousel>
      </section>

      {/* 3. NEW ARRIVALS */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          banglaTitle="নতুন সম্ভার"
          title="New Arrivals"
          subtitle="Freshly crafted topors, kalka boxes, bouquets & keepsake frames"
          viewAllTo="/collection/New%20Arrivals"
        />

        <HorizontalCarousel ariaLabel="New Arrivals">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="shrink-0 snap-start w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[18.8%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </HorizontalCarousel>
      </motion.section>

      {/* 4. WATCH AND BUY (Vertical Artisan Craft Reels) */}
      <section className="py-12 sm:py-14 bg-[#FDF7EA] border-y border-[#C8932E]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            banglaTitle="দেখুন ও কিনুন"
            title="Watch and Buy"
            subtitle="Step inside our craft workshops — tap any reel to inspect and shop the creation"
          />

          <HorizontalCarousel ariaLabel="Watch and Buy craft reels">
            {WATCH_AND_BUY_REELS.map((reel) => {
              const linked = products.find((p) => p.id === reel.productId);
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group shrink-0 snap-start w-[56%] sm:w-[32%] md:w-[24%] lg:w-[18.8%] text-left rounded-sm overflow-hidden border border-[#C8932E]/50 bg-[#2A050B] relative aspect-[9/15] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6B0F1F]"
                >
                  <img
                    src={reel.posterImage}
                    alt={reel.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#240308]/95 via-[#240308]/25 to-transparent" />

                  {/* Play Button Center */}
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FBF1DC]/90 border border-[#C8932E] text-[#6B0F1F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>

                  {/* Top Duration */}
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-black/55 text-[#FBF1DC] text-[10px] font-medium tabular-nums rounded-[2px]">
                    {reel.duration}
                  </span>

                  {/* Bottom Info */}
                  <div className="absolute inset-x-0 bottom-0 p-3 text-[#FBF1DC]">
                    <p className="font-bangla text-[11px] text-[#F1D9A0] truncate">
                      {reel.banglaTitle}
                    </p>
                    <p className="text-xs sm:text-sm font-medium leading-snug line-clamp-2 mt-0.5">
                      {reel.title}
                    </p>
                    {linked && (
                      <p className="mt-1.5 text-xs font-semibold text-[#F1D9A0] tabular-nums">
                        {formatINR(linked.price)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </HorizontalCarousel>
        </div>
      </section>

      {/* 5. BEST SELLERS: Wide Editorial Banner + Product Carousel */}
      <section className="py-12 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-sm overflow-hidden border border-[#C8932E] bg-[#6B0F1F] text-[#FBF1DC] grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-7 p-6 sm:p-10">
            <p className="font-bangla text-sm text-[#F1D9A0]">সেরা শিল্পকর্ম · Collector Favourites</p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-5xl font-semibold leading-tight">
              Best Sellers
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#FBF1DC]/85 max-w-lg leading-relaxed">
              Our most cherished creations — Royal Shola Topor-Mukut pairs, Kalka Sindoor Koutos,
              Boran Kulos, and custom Ferrero bouquets.
            </p>
            <Link
              to="/collection/Best%20Sellers"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8932E] hover:bg-[#F1D9A0] text-[#3A1F1A] text-xs sm:text-sm font-semibold rounded-[2px] transition-colors"
            >
              <span>Explore All Best Sellers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="md:col-span-5 h-52 md:h-full min-h-[220px] relative">
            <img
              src="/images/banners/hero-wedding.svg"
              alt="Nakshamanjari Best Sellers"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <HorizontalCarousel ariaLabel="Best Sellers">
          {bestSellers.map((product) => (
            <div
              key={product.id}
              className="shrink-0 snap-start w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[18.8%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </HorizontalCarousel>
      </section>

      {/* 6. SHOP BY PRICE (Ornate Gold-Bordered Badges) */}
      <section className="py-12 sm:py-14 bg-[#FDF7EA] border-y border-[#C8932E]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            banglaTitle="বাজেট অনুযায়ী"
            title="Shop by Price"
            subtitle="Thoughtful handcrafted gifts and heirlooms for every budget"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {PRICE_TIERS.map((tier) => (
              <Link
                key={tier.maxPrice}
                to={`/shop?maxPrice=${tier.maxPrice}`}
                className="group relative p-4 sm:p-5 bg-gradient-to-b from-[#FBF1DC] to-[#F3E2BE] border-2 border-[#C8932E] rounded-sm text-center hover:border-[#6B0F1F] hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <div className="absolute inset-1.5 border border-[#C8932E]/45 pointer-events-none" />
                <p className="font-bangla text-xs text-[#6E4A42]">{tier.bangla}</p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#6B0F1F] tabular-nums">
                  {tier.label}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#8C5D12] group-hover:text-[#6B0F1F]">
                  Shop Now <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SIDE-BY-SIDE COLLECTION BANNERS */}
      <section className="py-12 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          banglaTitle="বিশেষ সংগ্রহ"
          title="Curated Collections"
          subtitle="Draped for festivals, weddings, and heartfelt gifting"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLLECTION_BANNERS.map((col) => (
            <Link
              key={col.slug}
              to={`/collection/${encodeURIComponent(col.slug)}`}
              className="group relative h-64 sm:h-72 rounded-sm overflow-hidden border border-[#C8932E] bg-[#4E0A16]"
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240308]/90 via-[#240308]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FBF1DC]">
                <p className="font-bangla text-xs text-[#F1D9A0]">{col.bangla}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                  {col.title}
                </h3>
                <p className="text-xs text-[#FBF1DC]/85 mt-1">{col.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F1D9A0] group-hover:underline">
                  Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. TRENDING NOW */}
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          banglaTitle="জনপ্রিয় পছন্দ"
          title="Trending Now"
          subtitle="Fresh styles for your beautiful moments"
          viewAllTo="/collection/Trending"
        />

        <HorizontalCarousel ariaLabel="Trending Now">
          {trendingNow.map((product) => (
            <div
              key={product.id}
              className="shrink-0 snap-start w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[18.8%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </HorizontalCarousel>
      </section>

      {/* 9. FEATURED CATEGORY SPOTLIGHT: Celebrate in Golden Elegance */}
      <section className="py-12 sm:py-14 bg-[#FDF7EA] border-y border-[#C8932E]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm overflow-hidden border border-[#C8932E] bg-gradient-to-r from-[#5B0B19] via-[#6B0F1F] to-[#460712] text-[#FBF1DC] p-6 sm:p-10 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-bangla text-sm text-[#F1D9A0]">ফুল, চকলেট ও ফটো ফ্রেম · Custom Gifting</p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold">
                Bouquets & Keepsake Photo Frames
              </h2>
              <p className="mt-2 text-sm text-[#FBF1DC]/85 max-w-xl">
                Everlasting crepe-paper flower bunches, Dairy Milk & Ferrero Rocher chocolate
                bouquets, and 3D floral or kalka-painted photo frames made to order.
              </p>
            </div>
            <Link
              to="/collection/Gifts"
              className="px-6 py-3 bg-[#C8932E] hover:bg-[#F1D9A0] text-[#3A1F1A] text-sm font-semibold rounded-[2px] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Shop Bouquets & Frames</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sub-categories round row */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-10">
            {FEATURED_SUBCATEGORIES.map((sub) => (
              <Link
                key={sub.name}
                to={`/category/${encodeURIComponent(sub.slug)}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 border-2 border-[#C8932E] bg-[#FBF1DC] group-hover:border-[#6B0F1F] transition-colors overflow-hidden">
                  <img
                    src={sub.image}
                    alt={sub.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <span className="mt-2 text-xs font-medium text-[#3A1F1A] group-hover:text-[#6B0F1F]">
                  {sub.name}
                </span>
              </Link>
            ))}
          </div>

          <HorizontalCarousel ariaLabel="Bouquets and Photo Frames">
            {featuredBouquetsAndFrames.map((product) => (
              <div
                key={product.id}
                className="shrink-0 snap-start w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[18.8%]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </HorizontalCarousel>
        </div>
      </section>

      {/* 10. CUSTOMER REVIEWS GRID */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          banglaTitle="গ্রাহকদের ভালোবাসা"
          title="Loved by Patrons Across India"
          subtitle="Verified stories from collectors of Bengali handcraft"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CUSTOMER_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="p-5 sm:p-6 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#C8932E]" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#6E4A42]">{rev.date}</span>
                </div>
                <p className="text-sm text-[#3A1F1A] leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#C8932E]/25 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-[#6B0F1F]">{rev.name}</p>
                  <p className="text-[#6E4A42]">
                    {rev.city} · {rev.productName}
                  </p>
                </div>
                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[#1B7A43] font-medium shrink-0">
                    <BadgeCheck className="w-4 h-4" />
                    Verified
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 11. TRUST STRIP */}
      <section className="py-10 bg-[#FDF7EA] border-t border-[#C8932E]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full border border-[#C8932E] bg-[#FBF1DC] text-[#6B0F1F] flex items-center justify-center mb-2.5">
                <HandHeart className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#6B0F1F]">
                100% Handmade
              </h3>
              <p className="text-xs text-[#6E4A42] mt-0.5">
                Direct from Bengal artisan clusters
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full border border-[#C8932E] bg-[#FBF1DC] text-[#6B0F1F] flex items-center justify-center mb-2.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#6B0F1F]">
                Secure Payment
              </h3>
              <p className="text-xs text-[#6E4A42] mt-0.5">
                UPI, Cards, Cash on Delivery & WhatsApp
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full border border-[#C8932E] bg-[#FBF1DC] text-[#6B0F1F] flex items-center justify-center mb-2.5">
                <RotateCcw className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#6B0F1F]">
                7-Day Easy Returns
              </h3>
              <p className="text-xs text-[#6E4A42] mt-0.5">
                Hassle-free exchange & transit protection
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full border border-[#C8932E] bg-[#FBF1DC] text-[#6B0F1F] flex items-center justify-center mb-2.5">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#6B0F1F]">
                Pan-India Delivery
              </h3>
              <p className="text-xs text-[#6E4A42] mt-0.5">
                Free insured shipping above ₹999
              </p>
            </div>
          </div>
          <LotusDivider className="mt-8" />
        </div>
      </section>

      {/* WATCH & BUY REEL PREVIEW MODAL */}
      {activeReel && reelProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-md bg-[#FBF1DC] border border-[#C8932E] rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close craft story"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FDF7EA] border border-[#C8932E] text-[#6B0F1F] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[4/5] bg-[#2D050C] overflow-hidden">
              <motion.img
                src={reelProduct.images[0]}
                alt={activeReel.title}
                initial={{ scale: 1 }}
                animate={{ scale: 1.07 }}
                transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 text-[#FBF1DC]">
                <p className="font-bangla text-xs text-[#F1D9A0]">{activeReel.banglaTitle}</p>
                <h3 className="font-display text-2xl font-semibold">{activeReel.title}</h3>
                <p className="text-xs text-[#FBF1DC]/85 mt-1">{activeReel.craftNote}</p>
              </div>
            </div>

            <div className="p-4 bg-[#FDF7EA] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#3A1F1A] truncate">{reelProduct.name}</p>
                <p className="text-sm font-semibold text-[#6B0F1F] tabular-nums">
                  {formatINR(reelProduct.price)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={`/product/${reelProduct.id}`}
                  onClick={() => setActiveReel(null)}
                  className="px-3 py-2 border border-[#C8932E] text-[#6B0F1F] text-xs font-medium rounded-[2px]"
                >
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(reelProduct, 1, undefined, true);
                    setActiveReel(null);
                  }}
                  className="px-3.5 py-2 bg-[#6B0F1F] text-[#FBF1DC] text-xs font-medium rounded-[2px] cursor-pointer"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
