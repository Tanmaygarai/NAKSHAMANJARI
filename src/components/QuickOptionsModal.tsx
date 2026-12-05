import { MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function QuickOptionsModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    formatINR,
    getDiscountPercent,
    buildWhatsAppUrl,
  } = useStore();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [customNote, setCustomNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedOptions(
        Object.fromEntries(
          quickViewProduct.variants.map((v) => [v.label, v.options[0] ?? 'Standard'])
        )
      );
      setCustomNote('');
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const discount = getDiscountPercent(quickViewProduct);
  const finalOptions = customNote.trim()
    ? { ...selectedOptions, 'Custom Note': customNote.trim() }
    : selectedOptions;
  const optionSummary = Object.entries(finalOptions)
    .map(([k, v]) => `${k}: ${v}`)
    .join(', ');
  const waHref = buildWhatsAppUrl(
    `Namaskar Nakshamanjari! I would like to order "${quickViewProduct.name}" (${optionSummary}), Qty: ${quantity}, Price: ${formatINR(quickViewProduct.price * quantity)}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-options-title"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FBF1DC] border border-[#C8932E] rounded-sm shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close options dialog"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FDF7EA] border border-[#C8932E]/60 text-[#6B0F1F] flex items-center justify-center hover:bg-[#6B0F1F] hover:text-[#FBF1DC] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image preview */}
        <div className="bg-[#F7EBD2] aspect-square sm:aspect-auto flex items-center justify-center">
          <img
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details & variant selectors */}
        <div className="p-5 sm:p-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#6E4A42]">
              {quickViewProduct.category} · {quickViewProduct.material}
            </p>
            <h3
              id="quick-options-title"
              className="mt-1 font-display text-2xl font-semibold text-[#6B0F1F] leading-snug"
            >
              {quickViewProduct.name}
            </h3>
            <p className="font-bangla text-xs text-[#6E4A42] mt-0.5">
              {quickViewProduct.banglaName}
            </p>

            <div className="mt-3 flex flex-wrap items-baseline gap-2.5 tabular-nums">
              <span className="text-xl font-semibold text-[#6B0F1F]">
                {formatINR(quickViewProduct.price)}
              </span>
              {quickViewProduct.oldPrice > quickViewProduct.price && (
                <span className="text-sm text-[#6E4A42]/75 line-through">
                  {formatINR(quickViewProduct.oldPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-xs font-medium text-[#6B0F1F]">
                  Save {discount}%
                </span>
              )}
            </div>

            {quickViewProduct.leadTime && (
              <p className="mt-1 text-[11px] font-medium text-[#1B7A43]">
                {quickViewProduct.leadTime}
              </p>
            )}

            <p className="mt-2.5 text-xs text-[#3A1F1A]/90 leading-relaxed">
              {quickViewProduct.shortDescription}
            </p>

            {/* Variants */}
            <div className="mt-4 space-y-3">
              {quickViewProduct.variants.map((variant) => (
                <div key={variant.label}>
                  <span className="block text-xs font-medium text-[#3A1F1A] mb-1.5">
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
                          className={`px-3 py-1.5 text-xs rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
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
            </div>

            {/* Optional Custom Name / Message */}
            {quickViewProduct.customizable && (
              <div className="mt-3.5">
                <label
                  htmlFor="quick-custom-note"
                  className="block text-xs font-medium text-[#3A1F1A] mb-1"
                >
                  Personalization (Optional)
                </label>
                <input
                  id="quick-custom-note"
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={quickViewProduct.customPrompt || 'Add names, date, or gift note'}
                  className="w-full px-3 py-1.5 bg-[#FDF7EA] border border-[#C8932E]/70 text-xs text-[#3A1F1A] rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
            )}

            {/* Quantity */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xs font-medium text-[#3A1F1A]">Quantity</span>
              <div className="inline-flex items-center border border-[#C8932E]/70 bg-[#FDF7EA] rounded-[2px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 flex items-center justify-center text-[#6B0F1F] hover:bg-[#F1D9A0]/40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct, quantity, finalOptions, true);
                setQuickViewProduct(null);
              }}
              className="w-full py-2.5 px-4 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag · {formatINR(quickViewProduct.price * quantity)}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 border border-[#1E6E3E] text-[#1E6E3E] hover:bg-[#1E6E3E] hover:text-white text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Order</span>
              </a>
              <Link
                to={`/product/${quickViewProduct.id}`}
                onClick={() => setQuickViewProduct(null)}
                className="py-2 px-3 border border-[#C8932E] text-[#6B0F1F] hover:bg-[#F1D9A0]/45 text-xs font-medium rounded-[2px] inline-flex items-center justify-center transition-colors whitespace-nowrap"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
