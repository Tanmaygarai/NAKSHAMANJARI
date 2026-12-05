import { Check, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/storefront';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#6B0F1F] text-[#FBF1DC] border-t-2 border-[#C8932E] pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Centered Large Supplied Logo */}
        <div className="flex flex-col items-center text-center pb-10 border-b border-[#C8932E]/35">
          <Link
            to="/"
            className="inline-flex flex-col items-center bg-[#FBF1DC] px-6 py-4 rounded-sm border-2 border-[#C8932E] shadow-lg"
          >
            <img
              src={BRAND.logoPath}
              alt="Nakshamanjari — Art · Craft · Elegance"
              className="h-24 sm:h-28 w-auto object-contain mix-blend-multiply"
            />
            <span className="mt-1 font-display text-xl font-semibold tracking-wider text-[#6B0F1F] uppercase">
              {BRAND.name}
            </span>
          </Link>
          <p className="mt-4 text-xs sm:text-sm text-[#F1D9A0] max-w-xl leading-relaxed">
            Handcrafting sacred Bengali wedding essentials—shola topor, kalka sindoor kouto, boran
            kulo &amp; alpana piri—alongside everlasting paper-flower &amp; chocolate bouquets and
            bespoke photo frames.
          </p>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
          {/* Col 1: Quick Links */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F1D9A0] mb-3">
              Shop &amp; Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#FBF1DC]/85">
              <li>
                <Link to="/shop" className="hover:text-[#F1D9A0] transition-colors">
                  All Handcrafted Creations
                </Link>
              </li>
              <li>
                <Link to="/category/Wedding%20Topor%20%26%20Mukut" className="hover:text-[#F1D9A0] transition-colors">
                  Wedding Topor &amp; Mukut
                </Link>
              </li>
              <li>
                <Link to="/category/Kalka%20%26%20Sindoor%20Kouto" className="hover:text-[#F1D9A0] transition-colors">
                  Kalka &amp; Sindoor Kouto
                </Link>
              </li>
              <li>
                <Link to="/category/Chocolate%20Bouquets" className="hover:text-[#F1D9A0] transition-colors">
                  Paper &amp; Chocolate Bouquets
                </Link>
              </li>
              <li>
                <Link to="/category/Handmade%20Photo%20Frames" className="hover:text-[#F1D9A0] transition-colors">
                  Handmade Photo Frames
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Policies & Care */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F1D9A0] mb-3">
              Policies & Support
            </h3>
            <ul className="space-y-2 text-sm text-[#FBF1DC]/85">
              <li>
                <Link to="/about" className="hover:text-[#F1D9A0] transition-colors">
                  Our Artisan Story
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#F1D9A0] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-[#F1D9A0] transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link to="/policies#returns" className="hover:text-[#F1D9A0] transition-colors">
                  Returns & Damage Replacement
                </Link>
              </li>
              <li>
                <Link to="/policies#privacy" className="hover:text-[#F1D9A0] transition-colors">
                  Privacy & Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F1D9A0] mb-3">
              Kolkata Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FBF1DC]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F1D9A0] shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F1D9A0] shrink-0" />
                <a href={`tel:${BRAND.phoneDisplay}`} className="hover:text-[#F1D9A0]">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F1D9A0] shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#F1D9A0]">
                  {BRAND.email}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nakshamanjari on Instagram"
                className="w-9 h-9 rounded-full border border-[#C8932E]/60 flex items-center justify-center text-[#F1D9A0] hover:bg-[#C8932E] hover:text-[#3A1F1A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nakshamanjari on Facebook"
                className="w-9 h-9 rounded-full border border-[#C8932E]/60 flex items-center justify-center text-[#F1D9A0] hover:bg-[#C8932E] hover:text-[#3A1F1A] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nakshamanjari on YouTube"
                className="w-9 h-9 rounded-full border border-[#C8932E]/60 flex items-center justify-center text-[#F1D9A0] hover:bg-[#C8932E] hover:text-[#3A1F1A] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F1D9A0] mb-3">
              Atelier Letters
            </h3>
            <p className="text-xs sm:text-sm text-[#FBF1DC]/85 leading-relaxed mb-3">
              Receive quiet notes on seasonal kantha releases, festival curations, and artisan
              stories.
            </p>
            {subscribed ? (
              <div className="p-3 bg-[#4E0A16] border border-[#C8932E] rounded-[2px] flex items-center gap-2 text-xs text-[#F1D9A0]">
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you for joining Nakshamanjari Atelier Letters.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="px-3.5 py-2.5 bg-[#4E0A16] border border-[#C8932E]/60 text-sm text-[#FBF1DC] placeholder:text-[#FBF1DC]/55 rounded-[2px] focus:outline-none focus:border-[#F1D9A0]"
                />
                <button
                  type="submit"
                  className="py-2.5 px-4 bg-[#C8932E] hover:bg-[#F1D9A0] text-[#3A1F1A] text-xs font-semibold tracking-wide rounded-[2px] transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#C8932E]/30 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FBF1DC]/75">
          <p>© {new Date().getFullYear()} নকশামঞ্জুরি (Nakshamanjari). All rights reserved.</p>
          <p>Art · Craft · Elegance · Crafted in West Bengal, India</p>
        </div>
      </div>
    </footer>
  );
}
