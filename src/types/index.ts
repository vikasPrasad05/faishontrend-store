export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  brand: string;
  description: string;
  specifications: Record<string, string>;
  images: string[];
  price: number;
  compareAtPrice?: number;
  gstPercentage: 18 | 28;
  stock: number;
  rating: number;
  reviewCount: number;
  warranty: string;
  tags: string[];
  inBox?: string[];
  powerSource?: 'Corded Electric' | 'Cordless / Battery' | 'Pneumatic' | 'Manual' | 'Gasoline';
  weight?: string;
  voltage?: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image: string;
  description: string;
  subcategories: {
    id: string;
    name: string;
    slug: string;
    group?: string;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  category?: string;
  subcategory?: string;
  brands: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  gstRates: number[];
  rating: number | null;
  powerSource: string[];
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  timing: string;
  mapQuery: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isWarehouse: boolean;
  hasShowroom: boolean;
}

export interface Review {
  id: string;
  author: string;
  company?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Order {
  id: string;
  customerEmail?: string;
  date: string;
  status: 'Processing' | 'Confirmed' | 'Packed' | 'Dispatched' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    sku: string;
  }[];
  total: number;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    gstin?: string;
  };
  paymentMethod: string;
  trackingNumber?: string;
  carrier?: string;
}

export interface BulkQuote {
  id: string;
  date: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  gstin: string;
  city: string;
  productRequirement: string;
  quantity: string;
  message: string;
  fileName?: string;
  status: 'Pending' | 'Quoted' | 'Approved' | 'Closed';
  quotedAmount?: number;
}

export interface ContactQuery {
  id: string;
  date: string;
  name: string;
  email: string;
  phone: string;
  queryType: string;
  gstin?: string;
  city: string;
  message: string;
  status: 'New' | 'In Progress' | 'Resolved';
}

