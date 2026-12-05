import {
  CheckCircle2,
  ChevronDown,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Upload,
  Youtube,
} from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LotusDivider } from '../components/Ornaments';
import { useStore } from '../context/StoreContext';
import { BRAND, FAQ_ITEMS } from '../data/storefront';

export function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="font-bangla text-base text-[#6B0F1F]">আমাদের গল্প · Art · Craft · Elegance</p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#6B0F1F]">
          The Story of Nakshamanjari
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E4A42] leading-relaxed">
          Crafted by hand in Bengal for sacred weddings, joyful pujas, and unforgettable gifts —
          blending traditional kalka artistry with everlasting paper &amp; chocolate bouquets and
          memory frames.
        </p>
        <LotusDivider className="mt-5" />
      </div>

      {/* Emblem & Heritage Story */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#FDF7EA] border border-[#C8932E]/60 p-6 sm:p-10 rounded-sm">
        <div className="md:col-span-5 flex justify-center">
          <img
            src={BRAND.logoPath}
            alt="Nakshamanjari Emblem"
            className="w-full max-w-xs rounded-sm border border-[#C8932E]/50"
          />
        </div>
        <div className="md:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#3A1F1A] leading-relaxed">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#6B0F1F]">
            From Wedding Rituals to Handmade Keepsakes
          </h2>
          <p>
            Every Nakshamanjari creation is made by hand without factory shortcuts. Our shola pith
            topors and bridal mukuts are sculpted petal by petal; our sindoor koutos, gachhkoutos,
            boran kulos, and wooden piris are hand-dotted with traditional Bengali kalka and alpana.
          </p>
          <p>
            Alongside wedding and bhog essentials, our gifting studio builds zero-wilt crepe paper
            flower bouquets, fresh chocolate-flower bunches, and custom 3D floral photo frames for
            birthdays, anniversaries, and family celebrations.
          </p>
        </div>
      </div>

      <LotusDivider className="my-12" />

      {/* Three Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Art (শিল্প)',
            text: 'Rooted in Bengal’s sacred motifs — freehand kalka dots, lotus alpana, and auspicious swastik borders.',
          },
          {
            title: 'Craft (নৈপুণ্য)',
            text: 'Natural carved sholapith, cowrie-rimmed bamboo kulos, Italian crepe paper blooms, and solid wood frames.',
          },
          {
            title: 'Elegance (সৌন্দর্য)',
            text: 'Personalized with couple names, ceremony dates, and heartfelt notes to turn moments into keepsakes.',
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="p-6 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm"
          >
            <h3 className="font-display text-2xl font-semibold text-[#6B0F1F]">{pillar.title}</h3>
            <p className="mt-2 text-sm text-[#3A1F1A] leading-relaxed">{pillar.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/shop"
          className="inline-block px-7 py-3 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-medium rounded-[2px] transition-colors"
        >
          Explore the Collection
        </Link>
      </div>
    </main>
  );
}

export function ContactPage() {
  const { buildWhatsAppUrl } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="font-bangla text-sm text-[#6B0F1F]">যোগাযোগ করুন</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Visit or Write to Our Atelier
        </h1>
        <p className="mt-2 text-sm text-[#6E4A42]">
          Questions about sizing, bridal styling, or bulk wedding favours? We reply within hours.
        </p>
        <LotusDivider className="mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FDF7EA] border border-[#C8932E]/50 rounded-sm">
          {sent ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#1B7A43] mx-auto mb-3" />
              <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
                Message Received
              </h2>
              <p className="mt-2 text-sm text-[#3A1F1A]">
                Thank you, {name}. Our Kolkata studio concierge will call or WhatsApp you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-5 px-5 py-2 border border-[#6B0F1F] text-[#6B0F1F] text-xs font-medium rounded-[2px] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
                Send a Note
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                  Phone or Email *
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which piece or custom styling you are looking for..."
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px] focus:outline-none focus:border-[#6B0F1F]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-medium rounded-[2px] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Info & Studio Map */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 bg-[#FDF7EA] border border-[#C8932E]/50 rounded-sm space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#6B0F1F]">
              Studio & Concierge
            </h2>
            <div className="space-y-3 text-sm text-[#3A1F1A]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6B0F1F] shrink-0 mt-1" />
                <span>{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6B0F1F] shrink-0" />
                <span>{BRAND.phoneDisplay} (Mon–Sat, 10:30 AM – 7:30 PM)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6B0F1F] shrink-0" />
                <span>{BRAND.email}</span>
              </p>
            </div>

            <a
              href={buildWhatsAppUrl('Namaskar Nakshamanjari! I have a question for the studio.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-[#1B7A43] hover:bg-[#145C32] text-white text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#6B0F1F] inline-flex items-center gap-1 hover:underline"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#6B0F1F] inline-flex items-center gap-1 hover:underline"
              >
                <Facebook className="w-4 h-4" /> Facebook
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#6B0F1F] inline-flex items-center gap-1 hover:underline"
              >
                <Youtube className="w-4 h-4" /> YouTube
              </a>
            </div>
          </div>

          <div className="p-5 bg-[#6B0F1F] text-[#FBF1DC] border border-[#C8932E] rounded-sm">
            <p className="font-display text-xl font-semibold text-[#F1D9A0]">
              Ballygunge Flagship Studio
            </p>
            <p className="text-xs text-[#FBF1DC]/85 mt-1">
              Near Triangular Park, Rashbehari Avenue · Private bridal trousseau previews available
              by appointment.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export function CustomOrderPage() {
  const { buildWhatsAppUrl } = useStore();
  const [craftType, setCraftType] = useState('Custom Wedding Topor / Mukut');
  const [budget, setBudget] = useState('₹1,000 – ₹2,500');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const waCustomUrl = buildWhatsAppUrl(
    `Namaskar Nakshamanjari! Custom Order Request:\n• Craft: ${craftType}\n• Budget: ${budget}\n• Desired Date: ${deadline || 'Flexible'}\n• Vision: ${notes || 'Custom design'}`
  );

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <p className="font-bangla text-sm text-[#6B0F1F]">স্বতন্ত্র ফরমায়েশ</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Bespoke &amp; Custom Orders
        </h1>
        <p className="mt-2 text-sm text-[#6E4A42]">
          Order personalized wedding topor &amp; boran kulo sets, custom chocolate-flower bouquets,
          or handmade photo frames with your portrait &amp; calligraphy.
        </p>
        <LotusDivider className="mt-4" />
      </div>

      <div className="p-6 sm:p-8 bg-[#FDF7EA] border border-[#C8932E] rounded-sm">
        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#1B7A43] mx-auto" />
            <h2 className="font-display text-3xl font-semibold text-[#6B0F1F]">
              Commission Request Logged
            </h2>
            <p className="text-sm text-[#3A1F1A] max-w-md mx-auto">
              Our atelier craft curator will review your brief for <strong>{craftType}</strong>{' '}
              and message you with design options and timeline within 24 hours.
            </p>
            <a
              href={waCustomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B7A43] text-white text-xs font-medium rounded-[2px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Also Send Brief on WhatsApp</span>
            </a>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                  Craft Category
                </label>
                <select
                  value={craftType}
                  onChange={(e) => setCraftType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px]"
                >
                  <option>Custom Wedding Topor / Mukut</option>
                  <option>Kalka Sindoor Kouto &amp; Boran Kulo Set</option>
                  <option>Custom Chocolate &amp; Paper Flower Bouquet</option>
                  <option>Personalized 3D / Kalka Photo Frame</option>
                  <option>Full Biyer Tattwa &amp; Ritual Combo</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                  Estimated Budget
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px]"
                >
                  <option>₹1,000 – ₹2,500</option>
                  <option>₹2,500 – ₹6,000</option>
                  <option>₹6,000 – ₹15,000</option>
                  <option>₹15,000+ (Trousseau / Bulk)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                Desired Delivery Date
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3A1F1A] mb-1">
                Describe Colour Palette, Motifs, or Dimensions *
              </label>
              <textarea
                rows={4}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Example: Looking for an ivory Tussar kantha saree with maroon lotus border for a December morning wedding..."
                className="w-full px-3.5 py-2.5 bg-[#FBF1DC] border border-[#C8932E]/70 text-sm rounded-[2px]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#3A1F1A] mb-1.5">
                Reference Photo (Optional)
              </span>
              <label className="flex flex-col items-center justify-center p-5 border border-dashed border-[#C8932E] bg-[#FBF1DC] rounded-[2px] cursor-pointer hover:bg-[#F1D9A0]/25 transition-colors">
                <Upload className="w-5 h-5 text-[#6B0F1F] mb-1.5" />
                <span className="text-xs text-[#3A1F1A] font-medium">
                  Click to attach an inspiration image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="Uploaded inspiration preview"
                  className="mt-3 h-32 w-auto rounded-[2px] border border-[#C8932E]"
                />
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 px-6 bg-[#6B0F1F] hover:bg-[#4E0A16] text-[#FBF1DC] text-sm font-semibold rounded-[2px] cursor-pointer"
              >
                Submit Custom Request
              </button>
              <a
                href={waCustomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 border border-[#1B7A43] text-[#1B7A43] hover:bg-[#1B7A43] hover:text-white text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}

export function PoliciesPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Atelier Policies
        </h1>
        <LotusDivider className="mt-3" />
      </div>

      <section id="shipping" className="p-6 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm">
        <h2 className="font-display text-2xl font-semibold text-[#6B0F1F] mb-2">
          Shipping & Delivery
        </h2>
        <p className="text-sm text-[#3A1F1A] leading-relaxed">
          All orders above ₹999 ship free across India via insured courier partners. Orders below
          ₹999 carry a nominal ₹85 packaging & transit fee. Ready-to-ship crafts leave Kolkata
          within 24–48 business hours and arrive in 3–7 days depending on pin code.
        </p>
      </section>

      <section id="returns" className="p-6 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm">
        <h2 className="font-display text-2xl font-semibold text-[#6B0F1F] mb-2">
          Returns, Exchanges & Fragile Craft Protection
        </h2>
        <p className="text-sm text-[#3A1F1A] leading-relaxed">
          Unused items in original tags and muslin/velvet pouches may be returned or exchanged
          within 7 days of delivery. For fragile terracotta or brass pieces, please record a quick
          unboxing video or photo within 48 hours of receipt for an immediate complimentary
          replacement. Custom-commissioned weaves are non-returnable unless defective.
        </p>
      </section>

      <section id="privacy" className="p-6 bg-[#FDF7EA] border border-[#C8932E]/45 rounded-sm">
        <h2 className="font-display text-2xl font-semibold text-[#6B0F1F] mb-2">
          Privacy & Terms of Craft
        </h2>
        <p className="text-sm text-[#3A1F1A] leading-relaxed">
          Nakshamanjari respects your privacy. Delivery addresses and contact numbers are used
          strictly to fulfill orders and share shipment updates. Because every creation is
          handcrafted, slight variations in stitch spacing, clay firing tone, and Dokra wax texture
          are natural signatures of authenticity.
        </p>
      </section>
    </main>
  );
}

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <p className="font-bangla text-sm text-[#6B0F1F]">সচরাচর জিজ্ঞাসিত প্রশ্ন</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#6B0F1F]">
          Frequently Asked Questions
        </h1>
        <LotusDivider className="mt-3" />
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const open = openIndex === idx;
          return (
            <div
              key={item.q}
              className="bg-[#FDF7EA] border border-[#C8932E]/55 rounded-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : idx)}
                aria-expanded={open}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-medium text-sm sm:text-base text-[#6B0F1F]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C8932E] shrink-0 transition-transform ${
                    open ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="px-5 pb-4 text-sm text-[#3A1F1A] leading-relaxed border-t border-[#C8932E]/25 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
