import React, { createContext, useContext, useEffect, useState } from 'react';
import productsData from '../data/products.json';
import { BRAND } from '../data/storefront';
import type { CartItem, Product } from '../types/store';

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, selectedOptions?: Record<string, string>, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, selectedOptions: Record<string, string>) => void;
  updateQuantity: (productId: string, selectedOptions: Record<string, string>, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  getDiscountPercent: (product: Product) => number;
  formatINR: (amount: number) => string;
  buildWhatsAppUrl: (message: string) => string;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = 'nakshamanjari_cart_v1';
const WISHLIST_KEY = 'nakshamanjari_wishlist_v1';

function optionsKey(options: Record<string, string>): string {
  return Object.entries(options)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const products = productsData as Product[];

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota failures
    }
  }, [wishlist]);

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedOptions?: Record<string, string>,
    openDrawer = true
  ) => {
    const resolvedOptions: Record<string, string> =
      selectedOptions ??
      Object.fromEntries(product.variants.map((v) => [v.label, v.options[0] ?? 'Standard']));
    const targetKey = optionsKey(resolvedOptions);

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && optionsKey(item.selectedOptions) === targetKey
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, quantity, selectedOptions: resolvedOptions }];
    });

    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const removeFromCart = (productId: string, selectedOptions: Record<string, string>) => {
    const targetKey = optionsKey(selectedOptions);
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && optionsKey(item.selectedOptions) === targetKey))
    );
  };

  const updateQuantity = (productId: string, selectedOptions: Record<string, string>, quantity: number) => {
    const targetKey = optionsKey(selectedOptions);
    if (quantity <= 0) {
      removeFromCart(productId, selectedOptions);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && optionsKey(item.selectedOptions) === targetKey
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const getDiscountPercent = (product: Product) => {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  };

  const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        quickViewProduct,
        setQuickViewProduct,
        isSearchOpen,
        setIsSearchOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartCount,
        cartSubtotal,
        getDiscountPercent,
        formatINR,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
