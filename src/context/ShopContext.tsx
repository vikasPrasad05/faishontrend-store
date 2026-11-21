'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Product, CartItem, Order, BulkQuote, ContactQuery } from '@/types';
import { PRODUCTS as INITIAL_PRODUCTS } from '@/data/products';

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minSpend?: number;
  description: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface ShopContextType {
  // Products Management (Store + Admin)
  products: Product[];
  updateProductStock: (productId: string, newStock: number) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  totalGst: number;
  shippingCost: number;
  couponDiscount: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  finalTotal: number;

  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;

  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;

  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // User Auth
  user: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    gstin?: string;
  } | null;
  login: (userData: { name: string; email: string; phone: string; company?: string; gstin?: string }) => void;
  logout: () => void;

  // Orders Management
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status'], trackingNumber?: string, carrier?: string) => void;

  // B2B RFQs
  bulkQuotes: BulkQuote[];
  addBulkQuote: (quote: BulkQuote) => void;
  updateQuoteStatus: (id: string, status: BulkQuote['status'], quotedAmount?: number) => void;

  // Contact Inquiries
  contactQueries: ContactQuery[];
  addContactQuery: (query: ContactQuery) => void;
  updateQueryStatus: (id: string, status: ContactQuery['status']) => void;
}

const AVAILABLE_COUPONS: Record<string, Coupon> = {
  'INDUS10': {
    code: 'INDUS10',
    type: 'percentage',
    value: 10,
    description: '10% instant discount on orders above ₹2,000',
    minSpend: 2000,
  },
  'FIRST500': {
    code: 'FIRST500',
    type: 'fixed',
    value: 500,
    description: 'Flat ₹500 off on first industrial order above ₹3,000',
    minSpend: 3000,
  },
  'MROPRO': {
    code: 'MROPRO',
    type: 'percentage',
    value: 15,
    description: '15% MSME procurement special discount above ₹8,000',
    minSpend: 8000,
  },
};

const INITIAL_ORDERS: Order[] = [
  {
    id: 'IND-89412',
    date: '28 Sep 2026',
    status: 'Delivered',
    items: [
      {
        id: 'prod-001',
        name: 'Bosch GWS 600 Professional 100mm Angle Grinder (670W)',
        price: 2449,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80',
        sku: 'BOS-GWS-600',
      },
      {
        id: 'prod-043',
        name: 'IndusPro Armored S3 ISI Certified Steel Toe Industrial Safety Shoes',
        price: 1399,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1578873375969-d7037741e410?auto=format&fit=crop&w=400&q=80',
        sku: 'IND-SS-TIGER',
      },
    ],
    total: 6297,
    shippingAddress: {
      name: 'Vikas Sharma',
      phone: '+91 98230 44120',
      address: 'Plot 18, MIDC Bhosari, Industrial Estate',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411026',
      gstin: '27AABCV1234F1Z5',
    },
    paymentMethod: 'UPI (Google Pay / PhonePe)',
    trackingNumber: 'DEL-IND-9948201',
    carrier: 'Delhivery Surface Logistics',
  },
  {
    id: 'IND-87239',
    date: '15 Aug 2026',
    status: 'Dispatched',
    items: [
      {
        id: 'prod-024',
        name: 'ESAB HandyArc 200i IGBT Inverter ARC/MMA Welding Machine (200 Amp)',
        price: 8490,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
        sku: 'ESAB-ARC-200',
      },
    ],
    total: 8490,
    shippingAddress: {
      name: 'Ramesh K. Patil',
      phone: '+91 98230 44120',
      address: 'Shed 4, Sanand GIDC Phase 2',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '382170',
      gstin: '24AAACP4412G1ZM',
    },
    paymentMethod: 'Net Banking (HDFC Corporate)',
    trackingNumber: 'BLU-88291039',
    carrier: 'BlueDart Express Air',
  },
  {
    id: 'IND-90145',
    date: '02 Oct 2026',
    status: 'Processing',
    items: [
      {
        id: 'prod-026',
        name: 'IndusPro 2.5 HP 50-Litre Direct Drive Lubricated Air Compressor',
        price: 11990,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
        sku: 'IND-AC-50L',
      },
      {
        id: 'prod-028',
        name: 'IndusPro W-77 Suction Feed 2.0mm Industrial Paint Spray Gun',
        price: 1450,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
        sku: 'IND-SG-W77',
      },
    ],
    total: 14890,
    shippingAddress: {
      name: 'Karthik Narayanan',
      phone: '+91 94440 21980',
      address: 'Plot 71, SIPCOT Industrial Park, Sriperumbudur',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '602105',
      gstin: '33AABCK9901P1Z8',
    },
    paymentMethod: 'Cash on Delivery (COD Verified)',
    trackingNumber: 'DEL-CHEN-551029',
    carrier: 'Delhivery Surface Logistics',
  },
];

const INITIAL_BULK_QUOTES: BulkQuote[] = [
  {
    id: 'RFQ-7801',
    date: '01 Oct 2026',
    name: 'Sunil Menon',
    company: 'Menon Infrastructure & Metro Works',
    email: 'menon.procure@infrastructure.in',
    phone: '+91 98450 11200',
    gstin: '29AABCM8821R1ZT',
    city: 'Bengaluru',
    productRequirement: 'Bosch GSH 500 Demolition Breakers & SDS Plus Drills',
    quantity: '20 Units',
    message: 'Urgent civil requirement for metro line 3 foundation excavation. Please quote with ITC tax invoice.',
    status: 'Pending',
  },
  {
    id: 'RFQ-7744',
    date: '27 Sep 2026',
    name: 'Mahesh Chawla',
    company: 'Chawla Auto Fabricators Pvt Ltd',
    email: 'mchawla@chawlafab.com',
    phone: '+91 98110 33412',
    gstin: '07AABCC3310D1Z9',
    city: 'Faridabad',
    productRequirement: 'ESAB HandyArc 200i Inverter Welders & MIG-200 Machines',
    quantity: '15 Units',
    message: 'Need commercial proforma quotation including freight to Faridabad depot.',
    status: 'Quoted',
    quotedAmount: 185000,
  },
];

const INITIAL_QUERIES: ContactQuery[] = [
  {
    id: 'QRY-301',
    date: '02 Oct 2026',
    name: 'Anand Kulkarni',
    email: 'anand.k@precisiontools.in',
    phone: '+91 98220 55190',
    queryType: 'Technical Tool Sizing',
    city: 'Pune',
    message: 'What is the recommended CFM rating for continuous spray painting using the IndusPro 50L compressor?',
    status: 'New',
  },
  {
    id: 'QRY-298',
    date: '29 Sep 2026',
    name: 'Ravi Teja',
    email: 'teja@srifab.com',
    phone: '+91 98490 88200',
    queryType: 'Warranty & Service',
    city: 'Hyderabad',
    message: 'Where is the authorized service center for DeWalt impact wrenches in Hyderabad?',
    status: 'Resolved',
  },
];

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    phone: string;
    company?: string;
    gstin?: string;
  } | null>({
    name: 'Industrial Procurement Officer',
    email: 'procurement@machineworks.in',
    phone: '+91 98230 44120',
    company: 'Apex Precision Engineering Pvt Ltd',
    gstin: '27AABCA1234F1Z6',
  });
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [bulkQuotes, setBulkQuotes] = useState<BulkQuote[]>(INITIAL_BULK_QUOTES);
  const [contactQueries, setContactQueries] = useState<ContactQuery[]>(INITIAL_QUERIES);
  const isMountedRef = useRef(false);

  // Load state from localStorage on mount
  useEffect(() => {
    isMountedRef.current = true;
    const timer = setTimeout(() => {
      try {
        const storedProducts = localStorage.getItem('induspro_products');
        if (storedProducts) setProducts(JSON.parse(storedProducts));

        const storedCart = localStorage.getItem('induspro_cart');
        if (storedCart) setCart(JSON.parse(storedCart));

        const storedWishlist = localStorage.getItem('induspro_wishlist');
        if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

        const storedRecent = localStorage.getItem('induspro_recent');
        if (storedRecent) setRecentlyViewed(JSON.parse(storedRecent));

        const storedOrders = localStorage.getItem('induspro_orders');
        if (storedOrders) setOrders(JSON.parse(storedOrders));

        const storedQuotes = localStorage.getItem('induspro_bulk_quotes');
        if (storedQuotes) setBulkQuotes(JSON.parse(storedQuotes));

        const storedQueries = localStorage.getItem('induspro_contact_queries');
        if (storedQueries) setContactQueries(JSON.parse(storedQueries));
      } catch {
        // LocalStorage access fallback
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_products', JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_recent', JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_bulk_quotes', JSON.stringify(bulkQuotes));
    } catch {}
  }, [bulkQuotes]);

  useEffect(() => {
    if (!isMountedRef.current) return;
    try {
      localStorage.setItem('induspro_contact_queries', JSON.stringify(contactQueries));
    } catch {}
  }, [contactQueries]);

  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product Admin Operations
  const updateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, newStock) } : p))
    );
    addToast('Product stock updated successfully', 'success');
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: Math.max(1, newPrice) } : p))
    );
    addToast('Product price updated', 'success');
  };

  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    addToast(`Product "${newProduct.name}" added to catalog`, 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast('Product removed from catalog', 'info');
  };

  // Cart Operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    addToast(`Added "${product.name.slice(0, 32)}..." to cart!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('Item removed from cart', 'info');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        addToast(`Removed from Wishlist`, 'info');
        return prev.filter((item) => item.id !== product.id);
      } else {
        addToast(`Added to Wishlist!`, 'success');
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const addRecentlyViewed = (product: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const coupon = AVAILABLE_COUPONS[cleanCode];
    if (!coupon) {
      return { success: false, message: 'Invalid coupon code. Try INDUS10 or FIRST500' };
    }
    if (coupon.minSpend && subtotal < coupon.minSpend) {
      return {
        success: false,
        message: `Coupon requires minimum order value of ₹${coupon.minSpend.toLocaleString('en-IN')}`,
      };
    }
    setAppliedCoupon(coupon);
    addToast(`Coupon ${coupon.code} applied successfully!`, 'success');
    return { success: true, message: `Coupon ${coupon.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed', 'info');
  };

  const login = (userData: { name: string; email: string; phone: string; company?: string; gstin?: string }) => {
    setUser(userData);
    addToast(`Welcome back, ${userData.name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    addToast('Logged out successfully', 'info');
  };

  // Orders Admin Operations
  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (
    orderId: string,
    status: Order['status'],
    trackingNumber?: string,
    carrier?: string
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              ...(trackingNumber ? { trackingNumber } : {}),
              ...(carrier ? { carrier } : {}),
            }
          : o
      )
    );
    addToast(`Order ${orderId} updated to status "${status}"`, 'success');
  };

  // B2B Quotes Admin Operations
  const addBulkQuote = (quote: BulkQuote) => {
    setBulkQuotes((prev) => [quote, ...prev]);
  };

  const updateQuoteStatus = (id: string, status: BulkQuote['status'], quotedAmount?: number) => {
    setBulkQuotes((prev) =>
      prev.map((q) =>
        q.id === id
          ? {
              ...q,
              status,
              ...(quotedAmount !== undefined ? { quotedAmount } : {}),
            }
          : q
      )
    );
    addToast(`Quote ${id} status updated to "${status}"`, 'success');
  };

  // Contact Inquiries Admin Operations
  const addContactQuery = (query: ContactQuery) => {
    setContactQueries((prev) => [query, ...prev]);
  };

  const updateQueryStatus = (id: string, status: ContactQuery['status']) => {
    setContactQueries((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status } : q))
    );
    addToast(`Query ${id} updated to "${status}"`, 'success');
  };

  // Computations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const totalGst = Math.round(
    cart.reduce((acc, item) => {
      const rate = item.product.gstPercentage || 18;
      const base = (item.product.price * item.quantity) / (1 + rate / 100);
      return acc + (item.product.price * item.quantity - base);
    }, 0)
  );

  const shippingCost = subtotal > 999 || subtotal === 0 ? 0 : 99;

  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      couponDiscount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else {
      couponDiscount = appliedCoupon.value;
    }
  }

  const finalTotal = Math.max(0, subtotal - couponDiscount + shippingCost);

  return (
    <ShopContext.Provider
      value={{
        products,
        updateProductStock,
        updateProductPrice,
        addProduct,
        deleteProduct,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        totalGst,
        shippingCost,
        couponDiscount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        finalTotal,
        isDrawerOpen,
        setIsDrawerOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        recentlyViewed,
        addRecentlyViewed,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        addToast,
        removeToast,
        user,
        login,
        logout,
        orders,
        addOrder,
        updateOrderStatus,
        bulkQuotes,
        addBulkQuote,
        updateQuoteStatus,
        contactQueries,
        addContactQuery,
        updateQueryStatus,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}
