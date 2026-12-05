import { Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    getDiscountPercent,
    formatINR,
  } = useStore();

  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product);
  const displayImg =
    hovered && product.images.length > 1 ? product.images[1] : product.images[0];

  return (
    <article
      className="group relative flex flex-col bg-[#FDF7EA] border border-[#C8932E]/35 rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8932E] hover:shadow-[0_10px_28px_-12px_rgba(107,15,31,0.18)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Area */}
      <div className="relative aspect-[5/6] w-full bg-[#F7EBD2] overflow-hidden">
        <Link
          to={`/product/${product.id}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#6B0F1F]"
          aria-label={`View ${product.name}`}
        >
          {!imgError ? (
            <img
              src={displayImg}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#FBF1DC] to-[#EFE0BE]">
              <span className="font-bangla text-lg text-[#6B0F1F]">{product.banglaName}</span>
              <span className="mt-1 text-xs text-[#6E4A42]">{product.category}</span>
            </div>
          )}
        </Link>

        {/* Top-left discount tag (single clean tag, no badge cluster) */}
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#6B0F1F] text-[#FBF1DC] text-[11px] font-semibold tracking-wide tabular-nums rounded-[2px]">
            {discount}% OFF
          </span>
        )}

        {/* Top-right wishlist heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6B0F1F] ${
            wishlisted
              ? 'bg-[#6B0F1F] border-[#6B0F1F] text-[#FBF1DC]'
              : 'bg-[#FBF1DC]/90 border-[#C8932E]/50 text-[#6B0F1F] hover:bg-[#6B0F1F] hover:text-[#FBF1DC]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E4A42] tracking-wide uppercase">
          <span className="truncate">{product.category}</span>
          <span className="inline-flex items-center gap-1 text-[#3A1F1A] font-medium tabular-nums shrink-0">
            <Star className="w-3 h-3 fill-[#C8932E] text-[#C8932E]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 font-medium text-[14px] sm:text-[15px] text-[#3A1F1A] hover:text-[#6B0F1F] leading-snug line-clamp-2 min-h-[2.5rem] transition-colors"
        >
          {product.name}
        </Link>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-[15px] sm:text-base font-semibold text-[#6B0F1F]">
            {formatINR(product.price)}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-xs text-[#6E4A42]/75 line-through">
              {formatINR(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Full-width Maroon Action Button */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="mt-3.5 w-full py-2.5 px-4 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-xs sm:text-[13px] font-medium tracking-wide rounded-[2px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B0F1F]"
        >
          Choose Options
        </button>
      </div>
    </article>
  );
}
