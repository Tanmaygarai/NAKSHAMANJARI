export interface ProductVariant {
  label: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  banglaName: string;
  category: string;
  subCategory: string;
  collection: string[];
  price: number;
  oldPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  color: string;
  material: string;
  inStock: boolean;
  leadTime?: string;
  customizable?: boolean;
  customPrompt?: string;
  tags: string[];
  shortDescription: string;
  description: string;
  materialsAndCare: string;
  variants: ProductVariant[];
}

export interface CategoryTile {
  slug: string;
  name: string;
  banglaName: string;
  image: string;
  description: string;
}

export interface WatchAndBuyReel {
  id: string;
  title: string;
  banglaTitle: string;
  duration: string;
  craftNote: string;
  productId: string;
  posterImage: string;
  accentColor: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  productName: string;
  text: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: Record<string, string>;
}
