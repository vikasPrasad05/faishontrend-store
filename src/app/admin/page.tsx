'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useShop, CustomerRecord } from '@/context/ShopContext';
import { Order, Product } from '@/types';
import { CATEGORIES, BRANDS } from '@/data/categories';
import {
  LayoutGrid,
  ShoppingBag,
  Package,
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  X,
  ArrowUpRight,
  Upload,
  LogOut,
  Lock,
} from 'lucide-react';

const ADMIN_ID = process.env.NEXT_PUBLIC_ADMIN_ID || 'admin123@gmail.com';
const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'admin123';

type AdminTab = 'overview' | 'products' | 'orders' | 'customers';

const CLOTHING_IMAGE_PRESETS = [
  { label: 'Polo Shirt (Black/Cream)', path: '/clothing/tshirts/tshirt-10.jpg' },
  { label: 'Brown Ribbed Polo', path: '/clothing/tshirts/tshirt-20.jpg' },
  { label: 'Open-Knit Summer Tee', path: '/clothing/tshirts/tshirt-04.jpg' },
  { label: 'Checked Casual Shirt', path: '/clothing/menswear/menswear-18.jpg' },
  { label: 'Linen Summer Overshirt', path: '/clothing/menswear/menswear-14.jpg' },
  { label: 'Espresso Brown Jacket', path: '/clothing/menswear/menswear-12.jpg' },
  { label: 'Beige Utility Jacket', path: '/clothing/menswear/menswear-25.jpg' },
  { label: 'Dark Indigo Jeans', path: '/clothing/menswear/menswear-03.jpg' },
  { label: 'Classic Blue Jeans', path: '/clothing/menswear/menswear-32.jpg' },
  { label: 'Vintage Light Blue Jeans', path: '/clothing/menswear/menswear-27.jpg' },
  { label: 'Formal White Shirt', path: '/clothing/menswear/menswear-23.jpg' },
];

// Compress uploaded image to a lightweight JPEG data URL for localStorage persistence
function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPanelPage() {
  const {
    products,
    updateProductStock,
    updateProductPrice,
    updateProduct,
    addProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    deleteOrder,
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    user,
    addToast,
  } = useShop();

  const [isAdminAuthed, setIsAdminAuthed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [adminIdInput, setAdminIdInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [authError, setAuthError] = useState('');

  React.useEffect(() => {
    queueMicrotask(() => {
      try {
        if (sessionStorage.getItem('faishontrend_admin_auth') === 'true') {
          setIsAdminAuthed(true);
        }
      } catch {}
      setAuthChecked(true);
    });
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (
      adminIdInput.trim().toLowerCase() === ADMIN_ID.toLowerCase() &&
      adminPassInput === ADMIN_PASS
    ) {
      setIsAdminAuthed(true);
      try {
        sessionStorage.setItem('faishontrend_admin_auth', 'true');
      } catch {}
      addToast('Signed in to Admin Panel', 'success');
    } else {
      setAuthError('Invalid Admin ID or Password.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthed(false);
    setAdminIdInput('');
    setAdminPassInput('');
    try {
      sessionStorage.removeItem('faishontrend_admin_auth');
    } catch {}
    addToast('Signed out of Admin Panel', 'info');
  };

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product Modal (Add / Edit)
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    sku: '',
    brand: 'FaishonTrend Studio',
    category: 't-shirts-polos',
    subcategory: 'polos',
    price: 1890,
    stock: 20,
    image: '/clothing/tshirts/tshirt-10.jpg',
    hoverImage: '',
    description: '',
  });

  // Customer Modal (Add / Edit)
  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CustomerRecord | null>(null);
  const [customerForm, setCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    company: '',
    gstin: '',
    status: 'Active' as 'Active' | 'Blocked',
  });

  // Order Detail Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [trackingInput, setTrackingInput] = useState('');

  // Live KPIs
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 5),
    [products]
  );

  // Filtered Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, categoryFilter, searchQuery]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus =
        orderStatusFilter === 'all' || o.status === orderStatusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.shippingAddress.name.toLowerCase().includes(q) ||
        o.shippingAddress.city.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [orders, orderStatusFilter, searchQuery]);

  // Enrich customers with live order counts & total spent
  const enrichedCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers
      .map((c: CustomerRecord) => {
        const custOrders = orders.filter(
          (o) =>
            o.shippingAddress.phone === c.phone ||
            o.shippingAddress.name.toLowerCase() === c.name.toLowerCase()
        );
        const spent = custOrders
          .filter((o) => o.status !== 'Cancelled')
          .reduce((s, o) => s + o.total, 0);
        const isCurrentUser =
          user && user.email.toLowerCase() === c.email.toLowerCase();
        return {
          ...c,
          ordersCount: custOrders.length,
          totalSpent: spent,
          isCurrentUser,
        };
      })
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          (c.city || '').toLowerCase().includes(q)
      );
  }, [customers, orders, user, searchQuery]);

  // Product Handlers
  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormState({
      name: '',
      sku: `FT-${Math.floor(100 + Math.random() * 900)}`,
      brand: 'FaishonTrend Studio',
      category: 't-shirts-polos',
      subcategory: 'polos',
      price: 1890,
      stock: 20,
      image: '/clothing/tshirts/tshirt-10.jpg',
      hoverImage: '',
      description: '',
    });
    setProductModalOpen(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProduct(p);
    setFormState({
      name: p.name,
      sku: p.sku,
      brand: p.brand,
      category: p.category,
      subcategory: p.subcategory,
      price: p.price,
      stock: p.stock,
      image: p.images[0] || '/clothing/tshirts/tshirt-10.jpg',
      hoverImage: p.images[1] || '',
      description: p.description,
    });
    setProductModalOpen(true);
  };

  const handleImageFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'image' | 'hoverImage'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setFormState((prev) => ({ ...prev, [field]: dataUrl }));
      addToast('Image uploaded and ready', 'success');
    } catch {
      addToast('Could not read image file', 'warning');
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;

    const slug = formState.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const images = [formState.image.trim() || '/clothing/tshirts/tshirt-10.jpg'];
    if (formState.hoverImage.trim()) {
      images.push(formState.hoverImage.trim());
    }

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: formState.name.trim(),
        sku: formState.sku.trim(),
        brand: formState.brand,
        category: formState.category,
        subcategory: formState.subcategory,
        price: Number(formState.price),
        stock: Number(formState.stock),
        images,
        description: formState.description.trim() || editingProduct.description,
      });
    } else {
      const newProd: Product = {
        id: 'ft-' + Date.now(),
        sku: formState.sku.trim() || `FT-${Date.now().toString().slice(-4)}`,
        name: formState.name.trim(),
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        category: formState.category,
        subcategory: formState.subcategory,
        brand: formState.brand,
        description:
          formState.description.trim() ||
          `${formState.brand} garment crafted for everyday wear.`,
        specifications: { Fabric: '100% Cotton', Fit: 'Regular' },
        images,
        price: Number(formState.price),
        gstPercentage: 18,
        stock: Number(formState.stock),
        rating: 4.8,
        reviewCount: 1,
        warranty: '7-Day Easy Exchange',
        tags: [formState.category],
        isFeatured: true,
      };
      addProduct(newProd);
    }

    setProductModalOpen(false);
  };

  // Customer Handlers
  const openAddCustomerModal = () => {
    setEditingCustomer(null);
    setCustomerForm({
      name: '',
      email: '',
      phone: '',
      city: '',
      company: '',
      gstin: '',
      status: 'Active',
    });
    setCustomerModalOpen(true);
  };

  const openEditCustomerModal = (c: CustomerRecord) => {
    setEditingCustomer(c);
    setCustomerForm({
      name: c.name,
      email: c.email,
      phone: c.phone,
      city: c.city || '',
      company: c.company || '',
      gstin: c.gstin || '',
      status: c.status || 'Active',
    });
    setCustomerModalOpen(true);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerForm.name.trim() || !customerForm.email.trim()) return;

    if (editingCustomer) {
      updateCustomer({
        ...editingCustomer,
        ...customerForm,
      });
    } else {
      addCustomer(customerForm);
    }
    setCustomerModalOpen(false);
  };

  const selectedCategoryObj = CATEGORIES.find((c) => c.slug === formState.category);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f5f3ee] flex items-center justify-center text-[13px] text-[#6a6a6a]">
        Checking admin session…
      </div>
    );
  }

  if (!isAdminAuthed) {
    return (
      <div className="min-h-screen bg-[#f5f3ee] flex items-center justify-center p-6 font-sans">
        <div className="w-full max-w-md bg-[#ffffff] border border-[#d9d5cc] p-8 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#d9d5cc]">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#6a6a6a] mb-2">
              <Lock className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Restricted Access</span>
            </div>
            <h1 className="font-editorial text-3xl text-[#1a1a1a]">
              FaishonTrend Admin
            </h1>
            <p className="text-[13px] text-[#6a6a6a] mt-1">
              Enter your administrator ID and password to continue.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-5 text-[13px]">
            <div>
              <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                Admin ID *
              </label>
              <input
                type="text"
                required
                value={adminIdInput}
                onChange={(e) => setAdminIdInput(e.target.value)}
                placeholder="admin123@gmail.com"
                className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                Password *
              </label>
              <input
                type="password"
                required
                value={adminPassInput}
                onChange={(e) => setAdminPassInput(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-[12px] text-[#8b2e2e]">{authError}</p>
            )}

            <button type="submit" className="btn-aesop w-full h-11">
              Sign in to Admin
            </button>
          </form>

          <div className="pt-4 border-t border-[#d9d5cc] flex items-center justify-between text-[12px] text-[#6a6a6a]">
            <Link href="/" className="hover:text-[#1a1a1a] underline underline-offset-4">
              Return to storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#333333] flex flex-col lg:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#1a1a1a] text-[#f5f3ee] shrink-0 flex flex-col justify-between">
        <div>
          <div className="px-6 h-16 border-b border-[#333333] flex items-center justify-between">
            <div>
              <span className="font-editorial text-xl text-[#f5f3ee]">
                FaishonTrend
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#9a968e] ml-2">
                Admin
              </span>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {[
              { id: 'overview' as const, label: 'Overview', icon: LayoutGrid },
              {
                id: 'products' as const,
                label: `Products (${products.length})`,
                icon: Package,
              },
              {
                id: 'orders' as const,
                label: `Orders (${orders.length})`,
                icon: ShoppingBag,
              },
              {
                id: 'customers' as const,
                label: `Clients (${customers.length})`,
                icon: Users,
              },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearchQuery('');
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-[13px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f5f3ee] text-[#1a1a1a] font-medium'
                      : 'text-[#b8b4ac] hover:text-[#f5f3ee] hover:bg-[#262626]'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#333333] space-y-2">
          <Link
            href="/"
            className="flex items-center justify-between px-4 py-2.5 text-[12px] text-[#b8b4ac] hover:text-[#f5f3ee] border border-[#333333] hover:border-[#666666] transition-colors"
          >
            <span>View Storefront</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleAdminLogout}
            className="w-full flex items-center justify-between px-4 py-2.5 text-[12px] text-[#b8b4ac] hover:text-[#f5f3ee] border border-[#333333] hover:border-[#666666] transition-colors cursor-pointer"
          >
            <span>Sign Out</span>
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-[#ffffff] border-b border-[#d9d5cc] px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <h1 className="font-editorial text-2xl text-[#1a1a1a] capitalize">
            {activeTab === 'customers' ? 'Clients' : activeTab}
          </h1>

          <div className="flex items-center gap-3">
            {activeTab !== 'overview' && (
              <div className="relative w-48 sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#6a6a6a] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${activeTab}…`}
                  className="w-full h-9 pl-9 pr-3 text-[12px] bg-[#f5f3ee] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                />
              </div>
            )}

            {activeTab === 'products' && (
              <button
                type="button"
                onClick={openAddProductModal}
                className="btn-aesop h-9 px-4 text-[12px] flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            )}

            {activeTab === 'customers' && (
              <button
                type="button"
                onClick={openAddCustomerModal}
                className="btn-aesop h-9 px-4 text-[12px] flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Client</span>
              </button>
            )}
          </div>
        </header>

        {/* Tab Body */}
        <main className="flex-1 p-6 lg:p-10 space-y-8">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#ffffff] border border-[#d9d5cc] p-6">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
                    Total Revenue
                  </p>
                  <p className="font-editorial text-3xl text-[#1a1a1a]">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="bg-[#ffffff] border border-[#d9d5cc] p-6">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
                    Total Orders
                  </p>
                  <p className="font-editorial text-3xl text-[#1a1a1a]">
                    {orders.length}
                  </p>
                </div>
                <div className="bg-[#ffffff] border border-[#d9d5cc] p-6">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
                    Catalogue Products
                  </p>
                  <p className="font-editorial text-3xl text-[#1a1a1a]">
                    {products.length}
                  </p>
                </div>
                <div className="bg-[#ffffff] border border-[#d9d5cc] p-6">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
                    Clients
                  </p>
                  <p className="font-editorial text-3xl text-[#1a1a1a]">
                    {customers.length}
                  </p>
                </div>
              </div>

              {/* Low Stock Alert Strip */}
              {lowStockProducts.length > 0 && (
                <div className="bg-[#ffffff] border border-[#d9d5cc] p-6">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#d9d5cc]">
                    <h2 className="text-[13px] font-medium uppercase tracking-[0.04em] text-[#8b2e2e]">
                      Low / Out of Stock Alerts ({lowStockProducts.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('products')}
                      className="text-[12px] text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
                    >
                      Open inventory
                    </button>
                  </div>
                  <div className="divide-y divide-[#d9d5cc]">
                    {lowStockProducts.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        className="py-3 flex items-center justify-between gap-4 text-[13px]"
                      >
                        <div>
                          <p className="text-[#1a1a1a]">{p.name}</p>
                          <p className="text-[11px] text-[#8b2e2e]">
                            Stock remaining: {p.stock}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateProductStock(p.id, p.stock + 10)}
                          className="px-3 py-1.5 border border-[#1a1a1a] text-[11px] uppercase tracking-[0.04em] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#f5f3ee] transition-colors cursor-pointer"
                        >
                          +10 Restock
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-7 bg-[#ffffff] border border-[#d9d5cc]">
                  <div className="px-6 py-4 border-b border-[#d9d5cc] flex items-center justify-between">
                    <h2 className="text-[13px] font-medium uppercase tracking-[0.04em] text-[#1a1a1a]">
                      Recent Orders
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-[12px] text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
                    >
                      Manage all
                    </button>
                  </div>
                  <div className="divide-y divide-[#d9d5cc]">
                    {orders.slice(0, 5).map((order) => (
                      <div
                        key={order.id}
                        className="px-6 py-4 flex items-center justify-between gap-4 text-[13px]"
                      >
                        <div>
                          <p className="font-medium text-[#1a1a1a]">{order.id}</p>
                          <p className="text-[12px] text-[#6a6a6a]">
                            {order.shippingAddress.name} · {order.shippingAddress.city}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#1a1a1a]">
                            ₹{order.total.toLocaleString('en-IN')}
                          </p>
                          <span className="text-[11px] uppercase tracking-[0.04em] text-[#6a6a6a]">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Clients */}
                <div className="lg:col-span-5 bg-[#ffffff] border border-[#d9d5cc]">
                  <div className="px-6 py-4 border-b border-[#d9d5cc] flex items-center justify-between">
                    <h2 className="text-[13px] font-medium uppercase tracking-[0.04em] text-[#1a1a1a]">
                      Recent Clients
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('customers')}
                      className="text-[12px] text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
                    >
                      Manage all
                    </button>
                  </div>
                  <div className="divide-y divide-[#d9d5cc]">
                    {enrichedCustomers.slice(0, 5).map((cust) => (
                      <div
                        key={cust.id}
                        className="px-6 py-4 flex items-center justify-between gap-4 text-[13px]"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#1a1a1a] truncate">
                            {cust.name}
                          </p>
                          <p className="text-[12px] text-[#6a6a6a] truncate">
                            {cust.email}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#6a6a6a] shrink-0">
                          {cust.lastLogin}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 2. PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3 py-1.5 text-[12px] border cursor-pointer ${
                    categoryFilter === 'all'
                      ? 'bg-[#1a1a1a] text-[#f5f3ee] border-[#1a1a1a]'
                      : 'bg-[#ffffff] text-[#333333] border-[#d9d5cc]'
                  }`}
                >
                  All ({products.length})
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`px-3 py-1.5 text-[12px] border cursor-pointer ${
                      categoryFilter === cat.slug
                        ? 'bg-[#1a1a1a] text-[#f5f3ee] border-[#1a1a1a]'
                        : 'bg-[#ffffff] text-[#333333] border-[#d9d5cc]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="bg-[#ffffff] border border-[#d9d5cc] overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-[#d9d5cc] bg-[#ebe7df]/60 text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Price (₹)</th>
                      <th className="py-3.5 px-4">Stock</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d9d5cc]">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-[#f5f3ee]/50">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-12 bg-[#ebe7df] shrink-0 overflow-hidden">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover object-top"
                                sizes="40px"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-[#1a1a1a] truncate max-w-xs">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#6a6a6a]">
                                {product.brand} · {product.sku}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#6a6a6a] text-[12px]">
                          {CATEGORIES.find((c) => c.slug === product.category)?.name ||
                            product.category}
                        </td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            value={product.price}
                            onChange={(e) =>
                              updateProductPrice(product.id, Number(e.target.value))
                            }
                            className="w-24 h-8 px-2 border border-[#d9d5cc] text-[13px] bg-transparent focus:border-[#1a1a1a] focus:outline-none"
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            value={product.stock}
                            onChange={(e) =>
                              updateProductStock(product.id, Number(e.target.value))
                            }
                            className={`w-20 h-8 px-2 border text-[13px] bg-transparent focus:outline-none ${
                              product.stock === 0
                                ? 'border-[#8b2e2e] text-[#8b2e2e]'
                                : 'border-[#d9d5cc] text-[#1a1a1a]'
                            }`}
                          />
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditProductModal(product)}
                              className="p-1.5 text-[#333333] hover:text-[#1a1a1a] border border-[#d9d5cc] cursor-pointer"
                              aria-label="Edit product"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              className="p-1.5 text-[#6a6a6a] hover:text-[#8b2e2e] border border-[#d9d5cc] cursor-pointer"
                              aria-label="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {['all', 'Processing', 'Packed', 'Dispatched', 'Delivered', 'Cancelled'].map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`px-3 py-1.5 text-[12px] border cursor-pointer ${
                        orderStatusFilter === st
                          ? 'bg-[#1a1a1a] text-[#f5f3ee] border-[#1a1a1a]'
                          : 'bg-[#ffffff] text-[#333333] border-[#d9d5cc]'
                      }`}
                    >
                      {st === 'all' ? `All (${orders.length})` : st}
                    </button>
                  )
                )}
              </div>

              <div className="bg-[#ffffff] border border-[#d9d5cc] overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-[#d9d5cc] bg-[#ebe7df]/60 text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                      <th className="py-3.5 px-4">Order ID</th>
                      <th className="py-3.5 px-4">Client</th>
                      <th className="py-3.5 px-4">Items</th>
                      <th className="py-3.5 px-4">Total</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d9d5cc]">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#f5f3ee]/50">
                        <td className="py-4 px-4">
                          <p className="font-medium text-[#1a1a1a]">{order.id}</p>
                          <p className="text-[11px] text-[#6a6a6a]">{order.date}</p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-[#1a1a1a]">{order.shippingAddress.name}</p>
                          <p className="text-[11px] text-[#6a6a6a]">
                            {order.shippingAddress.city} · {order.shippingAddress.phone}
                          </p>
                        </td>
                        <td className="py-4 px-4 text-[12px] text-[#6a6a6a]">
                          {order.items.length} item(s)
                        </td>
                        <td className="py-4 px-4 font-medium text-[#1a1a1a]">
                          ₹{order.total.toLocaleString('en-IN')}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(
                                order.id,
                                e.target.value as Order['status']
                              )
                            }
                            className="h-8 px-2 border border-[#d9d5cc] bg-[#ffffff] text-[12px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none cursor-pointer"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Packed">Packed</option>
                            <option value="Dispatched">Dispatched</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedOrder(order);
                                setTrackingInput(order.trackingNumber || '');
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#d9d5cc] text-[12px] text-[#1a1a1a] hover:border-[#1a1a1a] cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm(`Delete order ${order.id}?`)) {
                                  deleteOrder(order.id);
                                }
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#d9d5cc] text-[12px] text-red-700 hover:border-red-700 cursor-pointer"
                              title="Delete order"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. CLIENTS MANAGEMENT */}
          {activeTab === 'customers' && (
            <div className="bg-[#ffffff] border border-[#d9d5cc] overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#d9d5cc] bg-[#ebe7df]/60 text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                    <th className="py-3.5 px-4">Client</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Orders / Spent</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d9d5cc]">
                  {enrichedCustomers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-[#f5f3ee]/50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#1a1a1a]">
                            {cust.name}
                          </span>
                          {cust.isCurrentUser && (
                            <span className="text-[10px] uppercase tracking-[0.04em] border border-[#4a5a3a] text-[#4a5a3a] px-1.5 py-0.5">
                              Signed in
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#6a6a6a]">
                          {cust.city || 'India'} · {cust.lastLogin}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="text-[#1a1a1a]">{cust.email}</p>
                        <p className="text-[11px] text-[#6a6a6a]">{cust.phone}</p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="text-[#1a1a1a]">
                          {cust.ordersCount} order(s)
                        </p>
                        <p className="text-[11px] text-[#6a6a6a]">
                          ₹{cust.totalSpent.toLocaleString('en-IN')}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() =>
                            updateCustomer({
                              ...cust,
                              status:
                                cust.status === 'Blocked' ? 'Active' : 'Blocked',
                            })
                          }
                          className={`text-[11px] uppercase tracking-[0.04em] px-2.5 py-1 border cursor-pointer ${
                            cust.status === 'Blocked'
                              ? 'border-[#8b2e2e] text-[#8b2e2e]'
                              : 'border-[#4a5a3a] text-[#4a5a3a]'
                          }`}
                        >
                          {cust.status || 'Active'}
                        </button>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('orders');
                              setSearchQuery(cust.name);
                            }}
                            className="px-2.5 py-1.5 border border-[#d9d5cc] text-[11px] text-[#1a1a1a] hover:border-[#1a1a1a] cursor-pointer"
                          >
                            Orders
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditCustomerModal(cust)}
                            className="p-1.5 text-[#333333] hover:text-[#1a1a1a] border border-[#d9d5cc] cursor-pointer"
                            aria-label="Edit client"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCustomer(cust.id)}
                            className="p-1.5 text-[#6a6a6a] hover:text-[#8b2e2e] border border-[#d9d5cc] cursor-pointer"
                            aria-label="Delete client"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal with Device Upload + URL + Presets */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#1a1a1a]/50"
            onClick={() => setProductModalOpen(false)}
          />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-[#f5f3ee] border border-[#d9d5cc] p-6 sm:p-8 z-10">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#d9d5cc]">
                <h2 className="font-editorial text-2xl text-[#1a1a1a]">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="p-1 text-[#1a1a1a] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-5 text-[13px]">
                {/* Image Upload & Live Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start bg-[#ffffff] border border-[#d9d5cc] p-4">
                  <div className="sm:col-span-4">
                    <p className="text-[11px] uppercase tracking-[0.04em] text-[#6a6a6a] mb-2">
                      Live Preview
                    </p>
                    <div className="relative aspect-[3/4] w-full bg-[#ebe7df] overflow-hidden">
                      <Image
                        src={formState.image || '/clothing/tshirts/tshirt-10.jpg'}
                        alt="Product preview"
                        fill
                        className="object-cover object-top"
                        sizes="180px"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                        1. Upload from Computer / Phone
                      </label>
                      <input
                        type="file"
                        id="adminProductImageUpload"
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e, 'image')}
                        className="hidden"
                      />
                      <label
                        htmlFor="adminProductImageUpload"
                        className="inline-flex items-center gap-2 px-4 h-10 bg-[#1a1a1a] text-[#f5f3ee] text-[12px] uppercase tracking-[0.04em] cursor-pointer hover:opacity-90"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Choose Image File</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-1">
                        2. Or Paste Image URL
                      </label>
                      <input
                        type="text"
                        value={formState.image}
                        onChange={(e) =>
                          setFormState({ ...formState, image: e.target.value })
                        }
                        placeholder="https://... or /clothing/..."
                        className="w-full h-10 px-3 bg-[#f5f3ee] border border-[#d9d5cc] text-[12px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-1">
                        3. Or Pick from Studio Presets
                      </label>
                      <select
                        value={
                          CLOTHING_IMAGE_PRESETS.some(
                            (p) => p.path === formState.image
                          )
                            ? formState.image
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            setFormState({ ...formState, image: e.target.value });
                          }
                        }}
                        className="w-full h-10 px-3 bg-[#f5f3ee] border border-[#d9d5cc] text-[12px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      >
                        <option value="">Select preset image…</option>
                        {CLOTHING_IMAGE_PRESETS.map((preset) => (
                          <option key={preset.path} value={preset.path}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-1">
                        Optional Hover Image (Upload)
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e, 'hoverImage')}
                        className="text-[11px] text-[#6a6a6a]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      SKU *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.sku}
                      onChange={(e) =>
                        setFormState({ ...formState, sku: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Brand
                    </label>
                    <select
                      value={formState.brand}
                      onChange={(e) =>
                        setFormState({ ...formState, brand: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    >
                      {BRANDS.map((b) => (
                        <option key={b.slug} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Category
                    </label>
                    <select
                      value={formState.category}
                      onChange={(e) => {
                        const catSlug = e.target.value;
                        const catObj = CATEGORIES.find((c) => c.slug === catSlug);
                        setFormState({
                          ...formState,
                          category: catSlug,
                          subcategory: catObj?.subcategories[0]?.slug || '',
                        });
                      }}
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Subcategory
                    </label>
                    <select
                      value={formState.subcategory}
                      onChange={(e) =>
                        setFormState({ ...formState, subcategory: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    >
                      {(selectedCategoryObj?.subcategories || []).map((s) => (
                        <option key={s.id} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={formState.price}
                      onChange={(e) =>
                        setFormState({ ...formState, price: Number(e.target.value) })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Stock Quantity *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formState.stock}
                      onChange={(e) =>
                        setFormState({ ...formState, stock: Number(e.target.value) })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={formState.description}
                    onChange={(e) =>
                      setFormState({ ...formState, description: e.target.value })
                    }
                    className="w-full p-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setProductModalOpen(false)}
                    className="btn-aesop-ghost"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-aesop">
                    {editingProduct ? 'Save Changes' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Client Modal */}
      {customerModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#1a1a1a]/50"
            onClick={() => setCustomerModalOpen(false)}
          />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-[#f5f3ee] border border-[#d9d5cc] p-6 sm:p-8 z-10">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#d9d5cc]">
                <h2 className="font-editorial text-2xl text-[#1a1a1a]">
                  {editingCustomer ? 'Edit Client' : 'Add New Client'}
                </h2>
                <button
                  type="button"
                  onClick={() => setCustomerModalOpen(false)}
                  className="p-1 text-[#1a1a1a] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCustomer} className="space-y-4 text-[13px]">
                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerForm.name}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, name: e.target.value })
                    }
                    className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={customerForm.email}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, email: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerForm.phone}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, phone: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={customerForm.city}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, city: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Status
                    </label>
                    <select
                      value={customerForm.status}
                      onChange={(e) =>
                        setCustomerForm({
                          ...customerForm,
                          status: e.target.value as 'Active' | 'Blocked',
                        })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    >
                      <option value="Active">Active</option>
                      <option value="Blocked">Blocked</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      Company / Boutique (Optional)
                    </label>
                    <input
                      type="text"
                      value={customerForm.company}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, company: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1">
                      GSTIN (Optional)
                    </label>
                    <input
                      type="text"
                      value={customerForm.gstin}
                      onChange={(e) =>
                        setCustomerForm({
                          ...customerForm,
                          gstin: e.target.value.toUpperCase(),
                        })
                      }
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none uppercase"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setCustomerModalOpen(false)}
                    className="btn-aesop-ghost"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-aesop">
                    {editingCustomer ? 'Save Client' : 'Add Client'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#1a1a1a]/50"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-[#f5f3ee] border border-[#d9d5cc] p-6 sm:p-8 z-10 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#d9d5cc]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                    Order Details
                  </p>
                  <h2 className="font-editorial text-2xl text-[#1a1a1a]">
                    {selectedOrder.id}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="p-1 text-[#1a1a1a] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-[13px]">
                <p className="font-medium text-[#1a1a1a]">
                  {selectedOrder.shippingAddress.name}
                </p>
                <p className="text-[#6a6a6a]">
                  {selectedOrder.shippingAddress.address},{' '}
                  {selectedOrder.shippingAddress.city},{' '}
                  {selectedOrder.shippingAddress.state} —{' '}
                  {selectedOrder.shippingAddress.pincode}
                </p>
                <p className="text-[#6a6a6a]">
                  Phone: {selectedOrder.shippingAddress.phone} ·{' '}
                  {selectedOrder.paymentMethod}
                </p>
              </div>

              <div className="border-t border-b border-[#d9d5cc] py-4 space-y-3">
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-[13px]"
                  >
                    <span className="text-[#1a1a1a]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-[#1a1a1a]">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-[#d9d5cc] font-medium text-[#1a1a1a]">
                  <span>Total</span>
                  <span>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-3 text-[13px]">
                <label className="block text-[12px] text-[#6a6a6a]">
                  Tracking / Airway Bill Number
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    placeholder="e.g. DEL-9948201"
                    className="flex-1 h-10 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      updateOrderStatus(
                        selectedOrder.id,
                        selectedOrder.status,
                        trackingInput
                      );
                      setSelectedOrder({
                        ...selectedOrder,
                        trackingNumber: trackingInput,
                      });
                    }}
                    className="btn-aesop h-10 px-4"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
