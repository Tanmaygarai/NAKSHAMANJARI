import {
  ArrowRight,
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LotusDivider } from '../components/Ornaments';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartSubtotal, formatINR } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; pct: number } | null>(
    null
  );
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (clean === 'NAKSHA10') {
      setAppliedDiscount({ code: 'NAKSHA10', pct: 10 });
      setCouponError('');
    } else if (clean === 'FESTIVE15') {
      setAppliedDiscount({ code: 'FESTIVE15', pct: 15 });
      setCouponError('');
    } else {
      setCouponError('Try NAKSHA10 (10% off) or FESTIVE15 (15% off).');
    }
  };

  const discountAmount = appliedDiscount
    ? Math.round((cartSubtotal * appliedDiscount.pct) / 100)
    : 0;
  const discountedSubtotal = cartSubtotal - discountAmount;
  const shippingFee = discountedSubtotal >= 999 || cart.length === 0 ? 0 : 85;
  const finalTotal = discountedSubtotal + shippingFee;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Your Shopping Bag
        </h1>
        <LotusDivider className="mt-3" />
      </div>

      {cart.length === 0 ? (
        <div className="max-w-lg mx-auto p-10 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm text-center">
          <ShoppingBag className="w-12 h-12 text-[#C8932E] mx-auto mb-3" />
          <p className="font-display text-2xl text-[#6B0F1F] font-semibold">
            Your bag is currently empty
          </p>
          <p className="mt-1.5 text-sm text-[#6E4A42]">
            Browse our handcrafted silk stoles, Dokra jewellery, and brass decor.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-6 py-3 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items */}
          <div className="lg:col-span-8 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm divide-y divide-[#C8932E]/30">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${idx}`}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <Link
                  to={`/product/${item.product.id}`}
                  className="w-24 h-28 bg-[#F7EBD2] border border-[#C8932E]/40 rounded-[2px] overflow-hidden shrink-0"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-medium text-base text-[#3A1F1A] hover:text-[#6B0F1F]"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-[#6E4A42] mt-0.5">
                    {Object.entries(item.selectedOptions)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(' · ')}
                  </p>
                  <p className="text-sm font-semibold text-[#6B0F1F] mt-2 tabular-nums">
                    {formatINR(item.product.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center border border-[#C8932E] bg-[#FBF1DC] rounded-[2px]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.selectedOptions, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="w-8 h-9 flex items-center justify-center text-[#6B0F1F] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.selectedOptions, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="w-8 h-9 flex items-center justify-center text-[#6B0F1F] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="w-24 text-right font-semibold text-[#6B0F1F] tabular-nums">
                    {formatINR(item.product.price * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id, item.selectedOptions)}
                    aria-label="Remove item"
                    className="text-[#6E4A42] hover:text-[#6B0F1F] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 p-6 bg-[#FDF7EA] border border-[#C8932E] rounded-sm space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">Order Summary</h2>

            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label htmlFor="coupon-input" className="block text-xs font-medium text-[#3A1F1A]">
                Atelier Coupon (try <span className="font-semibold">NAKSHA10</span>)
              </label>
              <div className="flex gap-2">
                <input
                  id="coupon-input"
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 bg-[#FBF1DC] border border-[#C8932E]/70 text-xs rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6B0F1F] text-[#FBF1DC] text-xs font-medium rounded-[2px] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-[11px] text-[#6B0F1F]">{couponError}</p>}
              {appliedDiscount && (
                <p className="text-[11px] text-[#1B7A43] font-medium">
                  Applied {appliedDiscount.code} ({appliedDiscount.pct}% off)
                </p>
              )}
            </form>

            <div className="space-y-2.5 pt-3 border-t border-[#C8932E]/35 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#6E4A42]">Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1B7A43]">
                  <span>Discount ({appliedDiscount?.code})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#6E4A42]">Insured Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#C8932E]/35 text-base font-semibold text-[#6B0F1F]">
                <span>Total</span>
                <span>{formatINR(finalTotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="w-full py-3 px-5 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, formatINR, buildWhatsAppUrl } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    customerName: string;
    method: string;
  } | null>(null);

  const shippingFee = cartSubtotal >= 999 || cart.length === 0 ? 0 : 85;
  const total = cartSubtotal + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = `NM-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderId,
      total,
      customerName: name,
      method: paymentMethod,
    });
    clearCart();
  };

  const whatsappSummary = cart
    .map(
      (i) =>
        `• ${i.product.name} (${Object.values(i.selectedOptions).join(', ')}) × ${i.quantity} = ${formatINR(i.product.price * i.quantity)}`
    )
    .join('\n');

  const waCheckoutHref = buildWhatsAppUrl(
    `Namaskar Nakshamanjari! I would like to confirm my order:\n${whatsappSummary}\n\nTotal: ${formatINR(total)}\nName: ${name || 'Patron'}\nPhone: ${phone || '-'}\nAddress: ${address || '-'}, ${city || ''} ${pincode || ''}`
  );

  if (confirmedOrder) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-14">
        <div className="p-8 sm:p-10 bg-[#FDF7EA] border-2 border-[#C8932E] rounded-sm text-center">
          <CheckCircle2 className="w-12 h-12 text-[#1B7A43] mx-auto mb-3" />
          <p className="font-bangla text-base text-[#6B0F1F]">ধন্যবাদ · Thank You</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#6B0F1F]">
            Order #{confirmedOrder.orderId} Confirmed
          </h1>
          <p className="mt-2 text-sm text-[#3A1F1A]">
            Preparing shipment for <strong>{confirmedOrder.customerName}</strong> · Payment:{' '}
            <strong>{confirmedOrder.method}</strong>
          </p>
          <p className="mt-3 text-lg font-semibold text-[#6B0F1F] tabular-nums">
            Total Amount: {formatINR(confirmedOrder.total)}
          </p>
          <LotusDivider className="my-6" />
          <p className="text-xs text-[#6E4A42] leading-relaxed max-w-md mx-auto">
            Our Kolkata atelier will send your tracking details via SMS and WhatsApp once your
            handcrafted parcel leaves our studio.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-6 py-3 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px]"
          >
            Explore More Creations
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Checkout & Delivery
        </h1>
        <LotusDivider className="mt-3" />
      </div>

      {cart.length === 0 ? (
        <div className="max-w-md mx-auto p-8 bg-[#FDF7EA] border border-[#C8932E]/45 text-center rounded-sm">
          <p className="text-sm text-[#6E4A42] mb-4">Your shopping bag is empty.</p>
          <Link
            to="/shop"
            className="inline-block px-5 py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-sm rounded-[2px]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FDF7EA] border border-[#C8932E]/50 rounded-sm space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
              Delivery Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Chatterjee"
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98300 00000"
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                Street Address & Landmark *
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Flat / House No, Street, Locality"
                className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">City & State *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kolkata, West Bengal"
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="700029"
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] tabular-nums focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
            </div>

            {/* Payment Option */}
            <div className="pt-4 border-t border-[#C8932E]/35">
              <h2 className="font-display text-2xl font-semibold text-[#6B0F1F] mb-3">
                Payment Choice
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    ['UPI', 'UPI (GPay / PhonePe)'],
                    ['Card', 'Credit / Debit Card'],
                    ['COD', 'Cash on Delivery'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setPaymentMethod(val)}
                    className={`p-3 text-xs sm:text-sm font-medium rounded-[2px] border text-left transition-colors cursor-pointer ${
                      paymentMethod === val
                        ? 'bg-[#6B0F1F] text-[#FBF1DC] border-[#6B0F1F]'
                        : 'bg-[#FBF1DC] text-[#3A1F1A] border-[#C8932E]/70'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <aside className="lg:col-span-5 p-6 bg-[#FDF7EA] border border-[#C8932E] rounded-sm space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
              Order Summary ({cart.length})
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-[#C8932E]/25">
              {cart.map((item, idx) => (
                <div key={idx} className="pt-2.5 first:pt-0 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[#3A1F1A] truncate">{item.product.name}</p>
                    <p className="text-xs text-[#6E4A42]">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-[#6B0F1F] tabular-nums shrink-0">
                    {formatINR(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#C8932E]/35 space-y-2 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#6E4A42]">Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E4A42]">Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#C8932E]/35 text-base font-semibold text-[#6B0F1F]">
                <span>Total Payable</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="submit"
                className="w-full py-3 px-5 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                Confirm Order · {formatINR(total)}
              </button>
              <a
                href={waCheckoutHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-5 border border-[#1B7A43] text-[#1B7A43] hover:bg-[#1B7A43] hover:text-white text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order Directly on WhatsApp</span>
              </a>
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}

export function WishlistPage() {
  const { products, wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <p className="font-bangla text-sm text-[#6B0F1F]">আপনার পছন্দের তালিকা</p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Your Wishlist
        </h1>
        <LotusDivider className="mt-3" />
      </div>

      {saved.length === 0 ? (
        <div className="max-w-md mx-auto p-10 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm text-center">
          <Heart className="w-10 h-10 text-[#C8932E] mx-auto mb-3" />
          <p className="font-display text-2xl text-[#6B0F1F] font-semibold">
            No saved pieces yet
          </p>
          <p className="mt-1.5 text-sm text-[#6E4A42]">
            Tap the heart icon on any creation to save it for later.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-block px-6 py-2.5 bg-[#6B0F1F] text-[#FBF1DC] text-sm font-medium rounded-[2px]"
          >
            Discover Creations
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
