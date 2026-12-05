import type { CategoryTile, CustomerReview, WatchAndBuyReel } from '../types/store';

export const BRAND = {
  name: 'Nakshamanjari',
  banglaName: 'নকশামঞ্জুরি',
  tagline: 'Art · Craft · Elegance',
  logoPath: '/assets/aistudio/Glossy_Gold_NA_Lotus_Crest_4e390869.png',
  heroEmblemPath: '/assets/aistudio/Nakshamanjari_Gold_Lotus_Emblem__1__72d7d0ab.png',
  bengaliEmblemPath: '/assets/aistudio/Nakshamanjari_Floral_Maroon_Gold_Logo__1__75b6c6a8.png',
  whatsappNumber: '919830012345',
  phoneDisplay: '+91 98300 12345',
  email: 'atelier@nakshamanjari.in',
  address: '42B Rashbehari Avenue, Ballygunge, Kolkata — 700029, West Bengal',
};

export const CATEGORIES: CategoryTile[] = [
  {
    slug: 'Wedding Topor & Mukut',
    name: 'Topor & Mukut',
    banglaName: 'বিয়ের টোপর ও মুকুট',
    image: '/images/categories/cat-topor.svg',
    description: 'Traditional hand-carved shola pith groom topors and delicate bridal mukuts.',
  },
  {
    slug: 'Kalka & Sindoor Kouto',
    name: 'Kalka & Sindoor Kouto',
    banglaName: 'কলকা ও সিঁদুর কৌটো',
    image: '/images/categories/cat-kouto.svg',
    description: 'Hand-painted kalka sindoor boxes, gachhkouto, kajal-lata, and bridal darpan.',
  },
  {
    slug: 'Boran Dala & Kulo',
    name: 'Boran Dala & Kulo',
    banglaName: 'বরণ ডালা ও কুলো',
    image: '/images/categories/cat-kulo.svg',
    description: 'Cowrie-decorated bamboo boran kulos and velvet-lined ceremonial dalas.',
  },
  {
    slug: 'Puja & Feast Crafts',
    name: 'Puja & Feast Crafts',
    banglaName: 'পূজা ও ভোজের সামগ্রী',
    image: '/images/categories/cat-puja.svg',
    description: 'Alpana wooden piri seats, kalka clay diyas, and mangal ghat sets.',
  },
  {
    slug: 'Paper Flower Bouquets',
    name: 'Paper Bouquets',
    banglaName: 'কাগজের ফুলের তোড়া',
    image: '/images/categories/cat-paper-flowers.svg',
    description: 'Everlasting crepe-paper roses, sunflowers, and peonies crafted petal by petal.',
  },
  {
    slug: 'Chocolate Bouquets',
    name: 'Chocolate Bouquets',
    banglaName: 'চকলেট ফ্লাওয়ার বুকে',
    image: '/images/categories/cat-chocolate.svg',
    description: 'Ferrero Rocher, Dairy Milk & KitKat bouquets styled with handmade paper blooms.',
  },
  {
    slug: 'Handmade Photo Frames',
    name: 'Photo Frames',
    banglaName: 'হ্যান্ডমেড ফটো ফ্রেম',
    image: '/images/categories/cat-frames.svg',
    description: 'Kalka-painted wooden frames and 3D paper flower shadowboxes customized with names.',
  },
  {
    slug: 'Wedding Combos',
    name: 'Wedding Combos',
    banglaName: 'বিয়ের কম্বো ও তত্ত্ব',
    image: '/images/categories/cat-combos.svg',
    description: 'Matched Bengali wedding ritual kits, Tattwa hampers, and anniversary combos.',
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'নকশামঞ্জুরি · Handcrafted Wedding & Gift Atelier',
    title: 'Handcrafted Topor, Kalka Art, Floral Bouquets & Frames',
    subtitle:
      'From sacred Bengali wedding essentials—shola topor, sindoor kouto & boran kulo—to bespoke paper-flower, chocolate bouquets & keepsake photo frames.',
    ctaText: 'Shop All Creations',
    ctaLink: '/shop',
    secondaryText: 'Wedding Collection',
    secondaryLink: '/collection/Wedding',
    isBrandHero: true,
    bannerImage: BRAND.heroEmblemPath,
  },
  {
    id: 'slide-2',
    eyebrow: 'শুভ বিবাহ সম্ভার · Bengali Wedding Crafts',
    title: 'Royal Shola Topor, Kalka Sindoor Kouto & Boran Kulo',
    subtitle:
      'Hand-carved and hand-dotted by Bengal artisans with custom couple names and wedding dates.',
    ctaText: 'Explore Wedding Crafts',
    ctaLink: '/category/Wedding%20Topor%20%26%20Mukut',
    secondaryText: 'View Combos',
    secondaryLink: '/category/Wedding%20Combos',
    isBrandHero: false,
    bannerImage: '/images/banners/hero-wedding.svg',
  },
  {
    id: 'slide-3',
    eyebrow: 'উপহার ও স্মৃতি · Custom Bouquets & Photo Frames',
    title: 'Everlasting Paper Blooms, Chocolate Bouquets & 3D Frames',
    subtitle:
      'Personalized chocolate-flower bunches and hand-painted photo frames made fresh for birthdays, anniversaries & weddings.',
    ctaText: 'Shop Bouquets & Frames',
    ctaLink: '/category/Chocolate%20Bouquets',
    secondaryText: 'Custom Orders',
    secondaryLink: '/custom-order',
    isBrandHero: false,
    bannerImage: '/images/banners/hero-bouquets.svg',
  },
];

export const WATCH_AND_BUY_REELS: WatchAndBuyReel[] = [
  {
    id: 'reel-1',
    title: 'Carving a Royal Shola Pith Topor',
    banglaTitle: 'শোলার টোপর তৈরির সূক্ষ্ম কাজ',
    duration: '0:26',
    craftNote: 'Layered natural sholapith petals with delicate gold gota kalka',
    productId: 'nm-01',
    posterImage: '/images/products/nm-01-a.svg',
    accentColor: '#6B0F1F',
  },
  {
    id: 'reel-2',
    title: 'Dotting Fine Kalka on Sindoor Kouto',
    banglaTitle: 'সিঁদুর কৌটোতে হাতে আঁকা কলকা',
    duration: '0:21',
    craftNote: 'Freehand white & antique gold kalka swirls sealed for lifelong shine',
    productId: 'nm-04',
    posterImage: '/images/products/nm-04-a.svg',
    accentColor: '#8B5A12',
  },
  {
    id: 'reel-3',
    title: 'Decorating the Kori Boran Kulo',
    banglaTitle: 'কড়ি ও গামছা বরণ কুলো সাজানো',
    duration: '0:24',
    craftNote: 'Traditional red-white gamcha border, cowrie shells & Swastik motif',
    productId: 'nm-07',
    posterImage: '/images/products/nm-07-a.svg',
    accentColor: '#5B1121',
  },
  {
    id: 'reel-4',
    title: 'Crafting a Ferrero Rocher Flower Bouquet',
    banglaTitle: 'চকলেট ও কাগজের ফুলের তোড়া',
    duration: '0:29',
    craftNote: '16 golden chocolates nestled inside handmade paper roses',
    productId: 'nm-17',
    posterImage: '/images/products/nm-17-a.svg',
    accentColor: '#7A341C',
  },
  {
    id: 'reel-5',
    title: 'Assembling 3D Paper Rose Photo Frames',
    banglaTitle: 'থ্রি-ডি ফুলের কাস্টম ফটো ফ্রেম',
    duration: '0:25',
    craftNote: 'Rolled crepe-paper blossoms, pearl accents & custom couple names',
    productId: 'nm-20',
    posterImage: '/images/products/nm-20-a.svg',
    accentColor: '#4A2B1D',
  },
  {
    id: 'reel-6',
    title: 'Alpana Wooden Piri for Subho Drishti',
    banglaTitle: 'বিয়ের পিঁড়িতে আলপনা নকশা',
    duration: '0:22',
    craftNote: 'Hand-painted lotus & shankha alpana sealed on seasoned timber',
    productId: 'nm-10',
    posterImage: '/images/products/nm-10-a.svg',
    accentColor: '#6B0F1F',
  },
];

export const PRICE_TIERS = [
  { label: 'Under ₹499', bangla: '৪৯৯-এর নিচে', maxPrice: 499 },
  { label: 'Under ₹999', bangla: '৯৯৯-এর নিচে', maxPrice: 999 },
  { label: 'Under ₹1,499', bangla: '১,৪৯৯-এর নিচে', maxPrice: 1499 },
  { label: 'Under ₹1,999', bangla: '১,৯৯৯-এর নিচে', maxPrice: 1999 },
  { label: 'Under ₹2,999', bangla: '২,৯৯৯-এর নিচে', maxPrice: 2999 },
  { label: 'Under ₹3,999', bangla: '৩,৯৯৯-এর নিচে', maxPrice: 3999 },
];

export const FEATURED_SUBCATEGORIES = [
  { name: 'Paper Roses', slug: 'Paper Flower Bouquets', image: '/images/products/nm-13-a.svg' },
  { name: 'Dairy Milk Bouquets', slug: 'Chocolate Bouquets', image: '/images/products/nm-16-a.svg' },
  { name: 'Ferrero Bouquets', slug: 'Chocolate Bouquets', image: '/images/products/nm-17-a.svg' },
  { name: 'Kalka Photo Frames', slug: 'Handmade Photo Frames', image: '/images/products/nm-19-a.svg' },
  { name: '3D Floral Frames', slug: 'Handmade Photo Frames', image: '/images/products/nm-20-a.svg' },
  { name: 'Gift Combos', slug: 'Wedding Combos', image: '/images/products/nm-24-a.svg' },
];

export const COLLECTION_BANNERS = [
  {
    slug: 'Wedding',
    title: 'Biyer Shaj & Rituals',
    bangla: 'শুভ বিবাহ সম্ভার',
    subtitle: 'Topor, Mukut, Kalka Sindoor Kouto, Boran Kulo & Piri',
    image: '/images/banners/col-wedding.svg',
  },
  {
    slug: 'Gifts',
    title: 'Paper & Chocolate Bouquets',
    bangla: 'ফুল ও চকলেটের তোড়া',
    subtitle: 'Everlasting paper blooms & custom chocolate bunches',
    image: '/images/banners/col-bouquets.svg',
  },
  {
    slug: 'Festive',
    title: 'Puja, Bhog & Frames',
    bangla: 'পূজা, ভোজ ও ফটো ফ্রেম',
    subtitle: 'Alpana thalis, clay diyas & hand-painted photo frames',
    image: '/images/banners/col-puja.svg',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Sohini Chatterjee',
    city: 'Kolkata',
    rating: 5,
    productName: 'Bride & Groom Shola Topor-Mukut Pair',
    text: 'Ordered the matching topor and mukut for my brother’s wedding. The shola carving was super crisp, featherlight, and packed with extra care so nothing bent.',
    date: 'Nov 2026',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Poulomi Sen',
    city: 'Howrah',
    rating: 5,
    productName: 'Hand-Painted Kalka Sindoor Kouto',
    text: 'Got our wedding date and initials painted on the sindoor kouto and matching gachhkouto. Every auntie at the biye bari asked where we bought it!',
    date: 'Nov 2026',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Arjun Bhattacharya',
    city: 'Bengaluru',
    rating: 5,
    productName: 'Ferrero Rocher & Golden Rose Grand Bouquet',
    text: 'Gifted this to my wife on our first anniversary. The handmade paper roses around the Ferrero chocolates look unreal in person—and she still displays the flowers.',
    date: 'Oct 2026',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Mousumi Dey',
    city: 'Siliguri',
    rating: 5,
    productName: '3D Paper Flower & Pearl Shadowbox Frame',
    text: 'Shared our portrait on WhatsApp and they built the sweetest 3D maroon-and-cream flower shadowbox around it. Zero damage during delivery.',
    date: 'Oct 2026',
    verified: true,
  },
  {
    id: 'rev-5',
    name: 'Tania Mondal',
    city: 'Durgapur',
    rating: 5,
    productName: 'Shubho Bibaho Kori & Gamcha Boran Kulo',
    text: 'Ordered both an Aiburobhat kulo and a Boran dala. The cowrie shell border and hand-painted Swastik kalka looked truly festive.',
    date: 'Oct 2026',
    verified: true,
  },
  {
    id: 'rev-6',
    name: 'Rupsa Ghosh',
    city: 'Pune',
    rating: 5,
    productName: 'Dairy Milk Silk & Paper Rose Bouquet',
    text: 'Love that they mount the chocolates neatly on picks instead of gluing over them. Fresh chocolates and gorgeous maroon wrapping!',
    date: 'Sep 2026',
    verified: true,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How many days in advance should I order a Wedding Topor, Kulo, or Custom Photo Frame?',
    a: 'Most handcrafted wedding pieces (Shola Topor, Kalka Sindoor Kouto, Boran Kulo, Piri, and custom Photo Frames) take 3–5 days to craft and paint by hand. For wedding dates, we recommend ordering 10–14 days in advance.',
  },
  {
    q: 'Can I customize names, wedding dates, or specific chocolates in bouquets?',
    a: 'Yes! On product pages you can enter couple names, ceremony labels (শুভ বিবাহ / অন্নপ্রাশন / আইবুড়ো ভাত), or custom gift messages, and select your preferred chocolate mix or wrapping shade.',
  },
  {
    q: 'How do I send a photo for Handmade Photo Frames?',
    a: 'Simply place your order online or on WhatsApp, and share your high-resolution photo directly in our WhatsApp atelier chat with your Order ID—we print and mount it inside the frame before dispatch.',
  },
  {
    q: 'Are chocolate bouquets packed safely so chocolates do not melt or break?',
    a: 'Yes. We prepare chocolate bouquets fresh right before dispatch using insulated cushioning, sturdy boxes, and clean floral picks without piercing chocolate wrappers.',
  },
  {
    q: 'How long does shipping take across India?',
    a: 'Orders above ₹999 ship free across India. Ready items dispatch in 24–48 hours; handcrafted items dispatch in 3–5 days and deliver in 3–6 days depending on your pin code.',
  },
  {
    q: 'What if a fragile shola topor or frame gets damaged in transit?',
    a: 'We pack topors, kulos, and frames in double-walled rigid boxes. If any transit damage occurs, send an unboxing photo within 48 hours for an immediate complimentary replacement.',
  },
];
