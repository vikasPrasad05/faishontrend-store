'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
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

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  gstin?: string;
  city?: string;
  lastLogin: string;
  isOnline?: boolean;
  status?: 'Active' | 'Blocked';
}

interface ShopContextType {
  // Products Management (Store + Admin)
  products: Product[];
  updateProductStock: (productId: string, newStock: number) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  updateProduct: (updatedProduct: Product) => void;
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

  // Customers Directory (Store + Admin)
  customers: CustomerRecord[];
  addCustomer: (customer: Omit<CustomerRecord, 'id' | 'lastLogin'>) => void;
  updateCustomer: (customer: CustomerRecord) => void;
  deleteCustomer: (customerId: string) => void;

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
        id: 'ft-ts-01',
        name: 'Calvornis Jacquard Collar Embroidered Polo Shirt',
        price: 1890,
        quantity: 2,
        image: '/clothing/tshirts/tshirt-10.jpg',
        sku: 'FT-POL-101',
      },
      {
        id: 'ft-sh-03',
        name: 'The Modern Summer Linen Overshirt',
        price: 2790,
        quantity: 1,
        image: '/clothing/menswear/menswear-14.jpg',
        sku: 'FT-SH-203',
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
        id: 'ft-jk-01',
        name: 'Minimalist Espresso Brown Casual Jacket',
        price: 4290,
        quantity: 1,
        image: '/clothing/menswear/menswear-12.jpg',
        sku: 'FT-JK-301',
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
        id: 'ft-dn-01',
        name: 'Summer Casual Linen & Denim Ensemble',
        price: 3290,
        quantity: 1,
        image: '/clothing/menswear/menswear-07.jpg',
        sku: 'FT-DN-401',
      },
      {
        id: 'ft-ts-02',
        name: 'Earth Brown Ribbed Knit Polo T-Shirt',
        price: 1650,
        quantity: 2,
        image: '/clothing/tshirts/tshirt-20.jpg',
        sku: 'FT-POL-102',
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
  } | null>(null);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<CustomerRecord[]>([
    {
      id: 'cust-1',
      name: 'Vikas Sharma',
      email: 'procurement@machineworks.in',
      phone: '+91 98230 44120',
      company: 'Apex Precision Engineering Pvt Ltd',
      gstin: '27AABCA1234F1Z6',
      city: 'Pune',
      lastLogin: 'Active now',
      isOnline: true,
    },
    {
      id: 'cust-2',
      name: 'Ramesh K. Patil',
      email: 'ramesh.patil@sanandfab.in',
      phone: '+91 98230 44120',
      city: 'Ahmedabad',
      lastLogin: '15 Aug 2026',
      isOnline: false,
    },
    {
      id: 'cust-3',
      name: 'Karthik Narayanan',
      email: 'karthik@sipcotworks.in',
      phone: '+91 94440 21980',
      city: 'Chennai',
      lastLogin: '02 Oct 2026',
      isOnline: false,
    },
  ]);
  const [bulkQuotes, setBulkQuotes] = useState<BulkQuote[]>(INITIAL_BULK_QUOTES);
  const [contactQueries, setContactQueries] = useState<ContactQuery[]>(INITIAL_QUERIES);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Load state from localStorage on mount (before enabling save effects)
  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem('faishontrend_products_v1');
      if (storedProducts) setProducts(JSON.parse(storedProducts));

      const storedCart = localStorage.getItem('induspro_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedWishlist = localStorage.getItem('induspro_wishlist');
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

      const storedRecent = localStorage.getItem('induspro_recent');
      if (storedRecent) setRecentlyViewed(JSON.parse(storedRecent));

      const storedOrders = localStorage.getItem('faishontrend_orders_v1');
      if (storedOrders) setOrders(JSON.parse(storedOrders));

      const storedUser = localStorage.getItem('faishontrend_user_v1');
      if (storedUser) setUser(JSON.parse(storedUser));

      const storedCustomers = localStorage.getItem('faishontrend_customers_v1');
      if (storedCustomers) setCustomers(JSON.parse(storedCustomers));

      const storedQuotes = localStorage.getItem('induspro_bulk_quotes');
      if (storedQuotes) setBulkQuotes(JSON.parse(storedQuotes));

      const storedQueries = localStorage.getItem('induspro_contact_queries');
      if (storedQueries) setContactQueries(JSON.parse(storedQueries));
    } catch {
      // LocalStorage access fallback
    } finally {
      setHasHydrated(true);
    }

    // Fetch live shared state from Cloudflare D1 Worker API
    (async () => {
      try {
        const [prodRes, ordRes, custRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/orders'),
          fetch('/api/customers'),
        ]);
        if (prodRes.ok) {
          const d = (await prodRes.json()) as { products?: Product[] };
          if (Array.isArray(d.products) && d.products.length > 0) {
            setProducts(d.products);
          }
        }
        if (ordRes.ok) {
          const d = (await ordRes.json()) as { orders?: Order[] };
          if (Array.isArray(d.orders) && d.orders.length > 0) {
            setOrders(d.orders);
          }
        }
        if (custRes.ok) {
          const d = (await custRes.json()) as { customers?: CustomerRecord[] };
          if (Array.isArray(d.customers) && d.customers.length > 0) {
            setCustomers(d.customers);
          }
        }
      } catch {
        // Offline / local dev fallback uses localStorage
      }
    })();

    // Cross-tab live sync (if Admin is open in another tab)
    const handleStorage = (e: StorageEvent) => {
      try {
        if (e.key === 'faishontrend_products_v1' && e.newValue) {
          setProducts(JSON.parse(e.newValue));
        } else if (e.key === 'faishontrend_orders_v1' && e.newValue) {
          setOrders(JSON.parse(e.newValue));
        } else if (e.key === 'faishontrend_customers_v1' && e.newValue) {
          setCustomers(JSON.parse(e.newValue));
        } else if (e.key === 'faishontrend_user_v1' && e.newValue) {
          setUser(JSON.parse(e.newValue));
        }
      } catch {}
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Save changes to localStorage only after hydration
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('faishontrend_products_v1', JSON.stringify(products));
    } catch {}
  }, [products, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('induspro_cart', JSON.stringify(cart));
    } catch {}
  }, [cart, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('induspro_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('induspro_recent', JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('faishontrend_orders_v1', JSON.stringify(orders));
    } catch {}
  }, [orders, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('faishontrend_user_v1', JSON.stringify(user));
    } catch {}
  }, [user, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('faishontrend_customers_v1', JSON.stringify(customers));
    } catch {}
  }, [customers, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('induspro_bulk_quotes', JSON.stringify(bulkQuotes));
    } catch {}
  }, [bulkQuotes, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem('induspro_contact_queries', JSON.stringify(contactQueries));
    } catch {}
  }, [contactQueries, hasHydrated]);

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
    const safeStock = Math.max(0, newStock);
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: safeStock } : p))
    );
    fetch(`/api/products/${encodeURIComponent(productId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock: safeStock }),
    }).catch(() => {});
    addToast('Product stock updated successfully', 'success');
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    const safePrice = Math.max(1, newPrice);
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: safePrice } : p))
    );
    fetch(`/api/products/${encodeURIComponent(productId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: safePrice }),
    }).catch(() => {});
    addToast('Product price updated', 'success');
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    fetch(`/api/products/${encodeURIComponent(updatedProduct.id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProduct),
    }).catch(() => {});
    addToast(`Updated "${updatedProduct.name}"`, 'success');
  };

  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    }).catch(() => {});
    addToast(`Product "${newProduct.name}" added to catalog`, 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    fetch(`/api/products/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    }).catch(() => {});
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

  const addRecentlyViewed = useCallback((product: Product) => {
    setRecentlyViewed((prev) => {
      if (prev[0]?.id === product.id) return prev;
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  }, []);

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
    setCustomers((prev) => {
      const existing = prev.find(
        (c) => c.email.toLowerCase() === userData.email.toLowerCase()
      );
      if (existing) {
        return prev.map((c) =>
          c.email.toLowerCase() === userData.email.toLowerCase()
            ? { ...c, ...userData, lastLogin: 'Just now', isOnline: true }
            : c
        );
      }
      return [
        {
          id: 'cust-' + Date.now(),
          ...userData,
          lastLogin: 'Just now',
          isOnline: true,
        },
        ...prev,
      ];
    });
    fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...userData, lastLogin: 'Just now' }),
    }).catch(() => {});
    addToast(`Welcome back, ${userData.name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    addToast('Logged out successfully', 'info');
  };

  // Orders Admin Operations
  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    }).catch(() => {});
    // Also register/update customer from checkout shipping info
    const matchEmail = user?.email || `${order.shippingAddress.phone}@customer.faishontrend.in`;
    fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: order.shippingAddress.name,
        email: matchEmail,
        phone: order.shippingAddress.phone,
        city: order.shippingAddress.city,
        lastLogin: `Ordered ${order.date}`,
      }),
    }).catch(() => {});
    setCustomers((prev) => {
      const existing = prev.find(
        (c) =>
          c.phone === order.shippingAddress.phone ||
          c.email.toLowerCase() === matchEmail.toLowerCase()
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                name: order.shippingAddress.name || c.name,
                city: order.shippingAddress.city || c.city,
                lastLogin: `Ordered ${order.date}`,
              }
            : c
        );
      }
      return [
        {
          id: 'cust-' + Date.now(),
          name: order.shippingAddress.name,
          email: matchEmail,
          phone: order.shippingAddress.phone,
          gstin: order.shippingAddress.gstin,
          city: order.shippingAddress.city,
          lastLogin: `Ordered ${order.date}`,
          isOnline: true,
        },
        ...prev,
      ];
    });
    // Decrement stock for ordered items
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = order.items.find((i) => i.id === p.id || i.sku === p.sku);
        if (!ordered) return p;
        return { ...p, stock: Math.max(0, p.stock - ordered.quantity) };
      })
    );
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
    fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, trackingNumber, carrier }),
    }).catch(() => {});
    addToast(`Order ${orderId} updated to status "${status}"`, 'success');
  };

  // Customers Admin Operations
  const addCustomer = (customerData: Omit<CustomerRecord, 'id' | 'lastLogin'>) => {
    const newCustomer: CustomerRecord = {
      id: 'cust-' + Date.now(),
      ...customerData,
      lastLogin: 'Added by Admin',
      status: customerData.status || 'Active',
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCustomer),
    }).catch(() => {});
    addToast(`Client "${customerData.name}" added`, 'success');
  };

  const updateCustomer = (updated: CustomerRecord) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    fetch(`/api/customers/${encodeURIComponent(updated.id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {});
    addToast(`Client "${updated.name}" updated`, 'success');
  };

  const deleteCustomer = (customerId: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== customerId));
    fetch(`/api/customers/${encodeURIComponent(customerId)}`, {
      method: 'DELETE',
    }).catch(() => {});
    addToast('Client removed', 'info');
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
        updateProduct,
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
        customers,
        addCustomer,
        updateCustomer,
        deleteCustomer,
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
