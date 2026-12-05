import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
    formatINR,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const freeShippingThreshold = 999;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={() => setIsCartDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#FBF1DC] border-l border-[#C8932E] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#C8932E]/40 flex items-center justify-between bg-[#FDF7EA]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#6B0F1F]" />
            <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
              Your Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping bar */}
        <div className="px-5 py-3 bg-[#F1D9A0]/35 border-b border-[#C8932E]/30">
          <p className="text-xs text-[#3A1F1A] font-medium">
            {remaining === 0
              ? 'Complimentary insured shipping unlocked across India.'
              : `Add ${formatINR(remaining)} more for complimentary shipping across India.`}
          </p>
          <div className="mt-2 h-1.5 w-full bg-[#EAD6AD] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#6B0F1F] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-[#C8932E] mb-3" />
              <p className="font-display text-2xl text-[#6B0F1F] font-semibold">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-[#6E4A42] max-w-xs">
                Explore handcrafted kantha silks, Dokra brass, and festive decor.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartDrawerOpen(false)}
                className="mt-5 px-5 py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px] hover:bg-[#4E0A16] transition-colors"
              >
                Explore Creations
              </Link>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${idx}`}
                className="flex gap-3.5 pb-4 border-b border-[#C8932E]/25"
              >
                <Link
                  to={`/product/${item.product.id}`}
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-20 h-24 bg-[#F7EBD2] border border-[#C8932E]/35 rounded-[2px] overflow-hidden shrink-0"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="text-sm font-medium text-[#3A1F1A] hover:text-[#6B0F1F] line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-0.5 text-[11px] text-[#6E4A42] truncate">
                    {Object.entries(item.selectedOptions)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(' · ')}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#C8932E]/60 bg-[#FDF7EA] rounded-[2px]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedOptions,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease item quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedOptions,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase item quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-semibold text-[#6B0F1F] tabular-nums">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.selectedOptions)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#6E4A42] hover:text-[#6B0F1F] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#C8932E]/45 bg-[#FDF7EA] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6E4A42]">Subtotal</span>
              <span className="text-lg font-semibold text-[#6B0F1F] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setIsCartDrawerOpen(false)}
                className="py-2.5 px-4 border border-[#6B0F1F] text-[#6B0F1F] hover:bg-[#6B0F1F]/5 text-xs font-medium text-center rounded-[2px] transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartDrawerOpen(false)}
                className="py-2.5 px-4 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
