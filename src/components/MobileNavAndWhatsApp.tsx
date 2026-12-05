import { Heart, Home, MessageCircle, ShoppingBag, Store } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const { pathname } = useLocation();
  const { cartCount, wishlist, setIsCartDrawerOpen } = useStore();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FDF7EA]/95 backdrop-blur-md border-t border-[#C8932E]/50 grid grid-cols-4"
    >
      <Link
        to="/"
        className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
          pathname === '/' ? 'text-[#6B0F1F]' : 'text-[#6E4A42]'
        }`}
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </Link>
      <Link
        to="/shop"
        className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
          pathname.startsWith('/shop') || pathname.startsWith('/category')
            ? 'text-[#6B0F1F]'
            : 'text-[#6E4A42]'
        }`}
      >
        <Store className="w-4 h-4" />
        <span>Shop</span>
      </Link>
      <Link
        to="/wishlist"
        className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
          pathname === '/wishlist' ? 'text-[#6B0F1F]' : 'text-[#6E4A42]'
        }`}
      >
        <Heart className="w-4 h-4" />
        <span>Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</span>
      </Link>
      <button
        type="button"
        onClick={() => setIsCartDrawerOpen(true)}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#6B0F1F] cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4" />
        <span className="tabular-nums">Bag ({cartCount})</span>
      </button>
    </nav>
  );
}

export function WhatsAppFab() {
  const { buildWhatsAppUrl } = useStore();
  const href = buildWhatsAppUrl(
    'Namaskar Nakshamanjari! I would like assistance choosing a handcrafted piece.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nakshamanjari on WhatsApp"
      className="fixed right-4 bottom-18 lg:bottom-6 z-40 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#1B7A43] hover:bg-[#145C32] text-white shadow-lg border-2 border-[#FBF1DC] flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B7A43]"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
