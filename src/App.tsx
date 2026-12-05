/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav, WhatsAppFab } from './components/MobileNavAndWhatsApp';
import { QuickOptionsModal } from './components/QuickOptionsModal';
import { StoreProvider } from './context/StoreContext';
import { CartPage, CheckoutPage, WishlistPage } from './pages/CartAndCheckoutPages';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  CustomOrderPage,
  FaqPage,
  PoliciesPage,
} from './pages/InfoAndOrderPages';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FBF1DC] text-[#3A1F1A]">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage mode="shop" />} />
              <Route path="/category/:name" element={<ShopPage mode="category" />} />
              <Route path="/collection/:name" element={<ShopPage mode="collection" />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/custom-order" element={<CustomOrderPage />} />
              <Route path="/policies" element={<PoliciesPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
          <MobileBottomNav />
          <WhatsAppFab />
          <CartDrawer />
          <QuickOptionsModal />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
