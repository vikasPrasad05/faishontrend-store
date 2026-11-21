'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useShop } from '@/context/ShopContext';
import { Order, Product, BulkQuote } from '@/types';
import {
  LayoutGrid,
  ShoppingBag,
  Package,
  User,
  Users,
  BarChart2,
  Megaphone,
  Percent,
  Store,
  CreditCard,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Calendar,
  Bell,
  Search,
  SlidersHorizontal,
  Check,
  CheckCircle2,
  Boxes,
  FileSpreadsheet,
  Headphones,
  Settings,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Clock,
  Truck,
  ExternalLink,
  Edit2,
  Trash2,
  Eye,
  X,
  FileText,
  DollarSign,
  Building,
  RotateCcw,
} from 'lucide-react';

// Platform Brand Logos
function ShopeeLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center bg-[#ee4d2d] text-white rounded-md p-0.5 shrink-0 ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M19.5 7.5h-3.2A4.3 4.3 0 0 0 12 3.5a4.3 4.3 0 0 0-4.3 4H4.5A1.5 1.5 0 0 0 3 9v11.5A1.5 1.5 0 0 0 4.5 22h15a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5zm-7.5-2.5a2.8 2.8 0 0 1 2.8 2.5H9.2a2.8 2.8 0 0 1 2.8-2.5zm4 11.2c-.4 1.5-1.7 2.6-3.4 2.8-1.5.2-3.1-.7-3.6-2.1-.2-.5.1-1.1.7-1.1.4 0 .7.3.8.6.3.8 1.1 1.3 2.1 1.2 1.1-.1 1.9-.9 2.1-1.9.2-1.2-.6-2.2-1.9-2.6l-1.1-.4C10.1 12.3 9 11.2 9 9.8c0-1.7 1.4-3.1 3.2-3.1 1.4 0 2.6.8 3.1 2.1.2.5-.2 1-.7 1-.4 0-.7-.3-.8-.6-.3-.7-1-1.1-1.6-1.1-1 0-1.8.8-1.8 1.7 0 .9.7 1.5 1.7 1.9l1.1.4c1.7.6 2.8 1.9 2.5 3.7z" />
      </svg>
    </span>
  );
}

function TiktokLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center bg-black text-white rounded-md p-0.5 shrink-0 ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.35a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.1 15.63a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.78a8.18 8.18 0 0 0 4.81 1.56V6.89a4.84 4.84 0 0 1-1-.2z" />
      </svg>
    </span>
  );
}

function TokopediaLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center bg-[#03ac0e] text-white rounded-md p-0.5 shrink-0 ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 2a9 9 0 0 0-9 9c0 3.4 1.9 6.4 4.7 7.9L7 21a1 1 0 0 0 1.5.9L11 20.3c.3.1.7.1 1 .1 5 0 9-4 9-9s-4-9-9-9zm-3.5 10c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm7 0c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z" />
      </svg>
    </span>
  );
}

function SaledashLogo() {
  return (
    <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#38bdf8] to-[#0ea5e9] flex items-center justify-center shadow-xs text-white">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </svg>
    </div>
  );
}

// Chart Month Data for Interactive Hover/Click
interface MonthSalesData {
  month: string;
  short: string;
  blueY: number; // percentage from top 0..100
  orangeY: number;
  transactions: number;
  products: number;
  dateStr: string;
}

const MONTH_DATA: MonthSalesData[] = [
  { month: 'January', short: 'Jan', blueY: 72, orangeY: 62, transactions: 118, products: 26, dateStr: '15 Jan 2023' },
  { month: 'February', short: 'Feb', blueY: 64, orangeY: 52, transactions: 142, products: 31, dateStr: '12 Feb 2023' },
  { month: 'March', short: 'Mar', blueY: 74, orangeY: 66, transactions: 125, products: 28, dateStr: '18 Mar 2023' },
  { month: 'April', short: 'Apr', blueY: 68, orangeY: 58, transactions: 160, products: 34, dateStr: '22 Apr 2023' },
  { month: 'May', short: 'May', blueY: 60, orangeY: 54, transactions: 178, products: 38, dateStr: '10 May 2023' },
  { month: 'June', short: 'Jun', blueY: 62, orangeY: 65, transactions: 154, products: 30, dateStr: '08 Jun 2023' },
  { month: 'July', short: 'Jul', blueY: 50, orangeY: 58, transactions: 189, products: 39, dateStr: '27 Jul 2023' },
  { month: 'August', short: 'Aug', blueY: 34, orangeY: 48, transactions: 222, products: 44, dateStr: '14 Aug 2023' },
  { month: 'September', short: 'Sep', blueY: 48, orangeY: 44, transactions: 195, products: 36, dateStr: '19 Sep 2023' },
  { month: 'October', short: 'Oct', blueY: 40, orangeY: 55, transactions: 205, products: 41, dateStr: '24 Oct 2023' },
  { month: 'November', short: 'Nov', blueY: 36, orangeY: 50, transactions: 215, products: 43, dateStr: '16 Nov 2023' },
  { month: 'December', short: 'Des', blueY: 42, orangeY: 52, transactions: 210, products: 40, dateStr: '20 Dec 2023' },
];

// Carousel items for "Congratulations!" card
const TOP_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'T-shirt Rainbow White',
    soldCount: '271 sold',
    image: '/admin/tshirt_rainbow_white.jpg',
    tag: 'Highest Buyers',
    price: '$49',
  },
  {
    id: 'prod-2',
    name: 'Studio Essentials Black Tee',
    soldCount: '238 sold',
    image: '/admin/tshirt_black_minimal.jpg',
    tag: 'Trending Now',
    price: '$55',
  },
  {
    id: 'prod-3',
    name: 'Trail & Peak Co. Yellow Tee',
    soldCount: '194 sold',
    image: '/admin/tshirt_yellow_summer.jpg',
    tag: 'Fast Mover',
    price: '$52',
  },
];

export default function AdminPanelPage() {
  const {
    products,
    updateProductStock,
    updateProductPrice,
    addProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    bulkQuotes,
    updateQuoteStatus,
    contactQueries,
    updateQueryStatus,
    addToast,
  } = useShop();

  // Navigation tab: 'overview' matches the screenshot identically
  const [activeTab, setActiveTab] = useState<
    'overview' | 'orders' | 'products' | 'costumer' | 'analytics' | 'marketing' | 'discount' | 'settings'
  >('overview');

  // Sidebar collapsed state for responsive toggle
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Time filter state on sales chart: 1d, 7d, 30d, 16m, Max
  const [timeFilter, setTimeFilter] = useState<'1d' | '7d' | '30d' | '16m' | 'Max'>('7d');

  // Interactive Chart active month (default: August index 7)
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(7);

  // Carousel index for Congratulations card
  const [carouselIdx, setCarouselIdx] = useState(0);

  // Transactions search & table state
  const [txSearch, setTxSearch] = useState('');
  const [selectedTxIds, setSelectedTxIds] = useState<{ [id: string]: boolean }>({
    'tx-2': true, // row 2 is checked by default in the image!
  });

  // Modal & Management States
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // Add Product Form State
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    sku: '',
    brand: 'Saledash Studio',
    category: 'fashion',
    subcategory: 't-shirts',
    price: 49,
    compareAtPrice: 69,
    gstPercentage: 18 as 18 | 28,
    stock: 120,
    imageUrl: '/admin/tshirt_rainbow_white.jpg',
    description: 'Premium heavyweight combed cotton tee with soft-touch graphic print.',
    warranty: 'Standard Store Guarantee',
  });

  // Quote input state
  const [quoteInput, setQuoteInput] = useState<{ [id: string]: number }>({});

  // Summary Metrics calculations
  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, o) => sum + o.total, 0);
  }, [orders]);

  // Demo Transactions Matching Image
  const demoTransactions = [
    {
      id: 'tx-1',
      orderId: 'CTG0291',
      item: 'Crop top pants',
      date: '12/02/2022',
      price: '$599',
      platform: 'Shopee',
      platformType: 'shopee' as const,
    },
    {
      id: 'tx-2',
      orderId: 'CTG0291',
      item: 'T-shirt rainbow...',
      date: '12/02/2022',
      price: '$49',
      platform: 'Tokopedia',
      platformType: 'tokopedia' as const,
    },
    {
      id: 'tx-3',
      orderId: 'CTG0291',
      item: 'Huzzle black cap',
      date: '12/02/2022',
      price: '$109',
      platform: 'Tokopedia',
      platformType: 'tokopedia' as const,
    },
    {
      id: 'tx-4',
      orderId: 'CTG0291',
      item: 'Crop top pants',
      date: '12/02/2022',
      price: '$666',
      platform: 'Shopee',
      platformType: 'shopee' as const,
    },
    {
      id: 'tx-5',
      orderId: 'CTG0291',
      item: 'Crop top pants',
      date: '12/02/2022',
      price: '$239',
      platform: 'Tiktok',
      platformType: 'tiktok' as const,
    },
  ];

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    if (!txSearch.trim()) return demoTransactions;
    const q = txSearch.toLowerCase();
    return demoTransactions.filter(
      (t) =>
        t.orderId.toLowerCase().includes(q) ||
        t.item.toLowerCase().includes(q) ||
        t.platform.toLowerCase().includes(q) ||
        t.price.includes(q)
    );
  }, [txSearch]);

  const toggleSelectTx = (id: string) => {
    setSelectedTxIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductForm.name || !newProductForm.sku) return;

    const slug = newProductForm.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const created: Product = {
      id: 'prod-' + Date.now(),
      sku: newProductForm.sku.toUpperCase(),
      name: newProductForm.name,
      slug,
      category: newProductForm.category,
      subcategory: newProductForm.subcategory,
      brand: newProductForm.brand,
      description: newProductForm.description,
      specifications: {
        Material: '100% Combed Cotton',
        Fit: 'Regular Unisex',
        Care: 'Machine Wash Cold',
      },
      images: [newProductForm.imageUrl],
      price: Number(newProductForm.price),
      compareAtPrice: Number(newProductForm.compareAtPrice),
      gstPercentage: newProductForm.gstPercentage,
      stock: Number(newProductForm.stock),
      rating: 4.9,
      reviewCount: 14,
      warranty: newProductForm.warranty,
      tags: [newProductForm.brand, 'Best Seller'],
    };

    addProduct(created);
    setShowAddProductModal(false);
    addToast('Product published to catalog successfully!', 'success');
  };

  // Carousel navigation
  const nextCarousel = () => {
    setCarouselIdx((prev) => (prev + 1) % TOP_PRODUCTS.length);
  };
  const prevCarousel = () => {
    setCarouselIdx((prev) => (prev - 1 + TOP_PRODUCTS.length) % TOP_PRODUCTS.length);
  };

  const currentMonthData = MONTH_DATA[selectedMonthIdx];

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-800 flex font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* ========================================================
          LEFT SIDEBAR
         ======================================================== */}
      <aside
        className={`${
          sidebarCollapsed ? 'w-20' : 'w-64'
        } shrink-0 bg-[#fbfcfd] border-r border-slate-200/80 transition-all duration-300 flex flex-col justify-between min-h-screen sticky top-0 z-30 select-none`}
      >
        <div>
          {/* Header & Logo */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100/60">
            <Link href="/admin" className="flex items-center gap-3 group">
              <SaledashLogo />
              {!sidebarCollapsed && (
                <span className="text-xl font-bold text-slate-900 tracking-tight">
                  Saledash
                </span>
              )}
            </Link>

            {/* Collapse toggle button on sidebar header */}
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="w-7 h-7 rounded-full bg-white border border-slate-200/90 shadow-xs flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-300 transition"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronLeft
                className={`w-4 h-4 transition-transform duration-300 ${
                  sidebarCollapsed ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="py-4 px-3 space-y-6">
            {/* Section: Main Menu */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 mb-2 text-[11px] font-semibold text-slate-400 tracking-wider">
                  Main Menu
                </div>
              )}
              <div className="space-y-1">
                {/* Overview (Exact Match) */}
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    activeTab === 'overview'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Overview</span>}
                </button>

                {/* Orders */}
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'orders'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    {!sidebarCollapsed && <span>Orders</span>}
                  </div>
                  {!sidebarCollapsed && (
                    <span className="bg-[#ff4d4f] text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                      10
                    </span>
                  )}
                </button>

                {/* Products */}
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'products'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <Package className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Products</span>}
                </button>

                {/* Costumer */}
                <button
                  type="button"
                  onClick={() => setActiveTab('costumer')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'costumer'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <User className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Costumer</span>}
                </button>

                {/* Analytics */}
                <button
                  type="button"
                  onClick={() => setActiveTab('analytics')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'analytics'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <BarChart2 className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Analytics</span>}
                </button>

                {/* Marketing */}
                <button
                  type="button"
                  onClick={() => setActiveTab('marketing')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'marketing'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <Megaphone className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Marketing</span>}
                </button>

                {/* Discount */}
                <button
                  type="button"
                  onClick={() => setActiveTab('discount')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'discount'
                      ? 'bg-slate-200/60 text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <Percent className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Discount</span>}
                </button>
              </div>
            </div>

            {/* Section: Sales Channel */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 mb-2 text-[11px] font-semibold text-slate-400 tracking-wider">
                  Sales Channel
                </div>
              )}
              <div className="space-y-1">
                <Link
                  href="/"
                  target="_blank"
                  className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100/60 transition group"
                >
                  <Store className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && (
                    <div className="flex items-center justify-between w-full">
                      <span>Online store</span>
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition" />
                    </div>
                  )}
                </Link>

                <button
                  type="button"
                  onClick={() => addToast('Point of sale terminal ready', 'info')}
                  className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100/60 transition"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Point of sale</span>}
                </button>
              </div>
            </div>

            {/* Section: Apps */}
            <div>
              {!sidebarCollapsed && (
                <div className="px-3 mb-2 text-[11px] font-semibold text-slate-400 tracking-wider">
                  Apps
                </div>
              )}
              <div className="space-y-1.5">
                <div className="flex items-center gap-3 px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer rounded-xl hover:bg-slate-100/60 transition">
                  <ShopeeLogo className="w-4 h-4" />
                  {!sidebarCollapsed && <span>Shopee</span>}
                </div>

                <div className="flex items-center gap-3 px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer rounded-xl hover:bg-slate-100/60 transition">
                  <TiktokLogo className="w-4 h-4" />
                  {!sidebarCollapsed && <span>Tiktok</span>}
                </div>

                <div className="flex items-center gap-3 px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer rounded-xl hover:bg-slate-100/60 transition">
                  <TokopediaLogo className="w-4 h-4" />
                  {!sidebarCollapsed && <span>Tokopedia</span>}
                </div>

                <button
                  type="button"
                  onClick={() => addToast('Integrations marketplace opens soon', 'info')}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>Add apps</span>}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Footer Link */}
        <div className="p-4 border-t border-slate-100">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 py-2 px-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
          >
            <Store className="w-3.5 h-3.5 text-slate-500" />
            {!sidebarCollapsed && <span>Back to Storefront</span>}
          </Link>
        </div>
      </aside>

      {/* ========================================================
          MAIN CONTENT AREA
         ======================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-20 px-6 sm:px-10 flex items-center justify-between border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          {/* Left Greeting */}
          <div>
            <h1 className="text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight">
              Good Morning, Jonathan!
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-400 font-normal mt-0.5">
              Here's what's happening with your store today
            </p>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Date Pill Button */}
            <button
              type="button"
              onClick={() => addToast('Displaying store date: 14 Aug 2023', 'info')}
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200/90 bg-white text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 transition"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>14 Aug 2023</span>
            </button>

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => addToast('You have 7 pending notifications', 'info')}
              className="w-9 h-9 rounded-full bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:text-slate-900 shadow-xs relative transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 bg-[#ff4d4f] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                7
              </span>
            </button>

            {/* Profile Avatar with Verified Badge */}
            <div className="flex items-center gap-1.5 cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-slate-950 text-white flex items-center justify-center text-[9px] font-bold tracking-widest relative ring-1 ring-slate-200">
                <span>MRN</span>
                {/* Verified Blue Checkmark Badge */}
                <span className="absolute -bottom-0.5 -right-0.5 bg-[#0ea5e9] text-white rounded-full p-0.5 ring-1.5 ring-white">
                  <Check className="w-2 h-2 stroke-[3]" />
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition" />
            </div>
          </div>
        </header>

        {/* Tab Content Container */}
        <main className="p-6 sm:p-10 space-y-7 max-w-[1440px] mx-auto w-full">
          {/* ========================================================
              TAB 1: OVERVIEW (EXACT SCREENSHOT IMPLEMENTATION)
             ======================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-7">
              {/* Row 1: 4 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* 1. Total products */}
                <div className="bg-white rounded-[22px] p-5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center gap-4 hover:shadow-md transition">
                  <div className="w-11 h-11 rounded-full bg-[#f4f5f7] flex items-center justify-center text-slate-800 shrink-0">
                    <Package className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-slate-400">
                      Total products
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-2xl font-bold text-slate-900 tracking-tight">
                        250
                      </span>
                      <span className="text-emerald-500 font-semibold text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        +2.5%
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Completed order */}
                <div className="bg-white rounded-[22px] p-5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center gap-4 hover:shadow-md transition">
                  <div className="w-11 h-11 rounded-full bg-[#f4f5f7] flex items-center justify-center text-slate-800 shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <rect x="5" y="4" width="14" height="17" rx="2" />
                      <path d="M9 9h6" />
                      <path d="M9 13h6" />
                      <path d="m9 17 2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-slate-400">
                      Completed order
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-2xl font-bold text-slate-900 tracking-tight">
                        124
                      </span>
                      <span className="text-emerald-500 font-semibold text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        +2.5%
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Canceled order */}
                <div className="bg-white rounded-[22px] p-5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center gap-4 hover:shadow-md transition">
                  <div className="w-11 h-11 rounded-full bg-[#f4f5f7] flex items-center justify-center text-slate-800 shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <rect x="5" y="4" width="14" height="17" rx="2" />
                      <path d="m10 11 4 4" />
                      <path d="m14 11-4 4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-slate-400">
                      Canceled order
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-2xl font-bold text-slate-900 tracking-tight">
                        14
                      </span>
                      <span className="text-rose-500 font-semibold text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
                        -1.5%
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4. Top products */}
                <div className="bg-white rounded-[22px] p-5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center gap-4 hover:shadow-md transition">
                  <div className="w-11 h-11 rounded-full bg-[#f4f5f7] flex items-center justify-center text-slate-800 shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <circle cx="12" cy="8" r="5" />
                      <path d="m8.5 13-2 8 5.5-3 5.5 3-2-8" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-slate-400">
                      Top products
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-2xl font-bold text-slate-900 tracking-tight">
                        119
                      </span>
                      <span className="text-emerald-500 font-semibold text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        +2.5%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Your sales report Chart Card */}
              <div className="bg-white rounded-[26px] p-6 sm:p-8 border border-slate-100 shadow-[0_2px_16px_rgba(0,0,0,0.02)] relative">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 tracking-tight">
                      Your sales report
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">Look at your sale</p>
                  </div>

                  {/* Dropdown Filter */}
                  <div className="relative">
                    <button
                      type="button"
                      className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200/90 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition shadow-xs"
                    >
                      <span>Total Sales</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Big Currency Figure & Percentage */}
                <div className="mt-3">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    $4,435.70
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>$2,330.00 (+2.5%)</span>
                  </div>
                </div>

                {/* Chart Graphic Area */}
                <div className="mt-6 relative pt-4 pb-2">
                  {/* Floating Tooltip at Selected Month */}
                  <div
                    className="absolute z-20 pointer-events-none transition-all duration-300"
                    style={{
                      left: `${((selectedMonthIdx + 0.5) / 12) * 100}%`,
                      top: '10px',
                      transform: 'translateX(-50%)',
                    }}
                  >
                    <div className="bg-[#0f172a] text-white rounded-2xl shadow-2xl p-3 min-w-[145px] border border-slate-800">
                      <div className="font-bold text-xs text-white pb-2 border-b border-slate-800 mb-2">
                        {currentMonthData.dateStr}
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex items-center gap-2 text-slate-300">
                          <span className="w-1 h-3.5 bg-[#38bdf8] rounded-full inline-block" />
                          <span>
                            <strong className="text-white font-semibold">{currentMonthData.transactions}</strong> Transactions
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-300">
                          <span className="w-1 h-3.5 bg-[#fb923c] rounded-full inline-block" />
                          <span>
                            <strong className="text-white font-semibold">{currentMonthData.products}</strong> Product
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SVG Curves */}
                  <div className="w-full h-44 sm:h-52 relative">
                    <svg
                      viewBox="0 0 1000 220"
                      className="w-full h-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.12" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Vertical Dotted Guideline at Selected Month */}
                      <line
                        x1={((selectedMonthIdx + 0.5) / 12) * 1000}
                        y1="10"
                        x2={((selectedMonthIdx + 0.5) / 12) * 1000}
                        y2="210"
                        stroke="#94a3b8"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />

                      {/* Orange Line: Smooth Bezier Wave */}
                      <path
                        d="M 40 145 C 100 130, 160 160, 220 140 C 280 120, 340 150, 400 135 C 460 120, 520 160, 580 145 C 640 130, 700 120, 760 105 C 820 90, 880 130, 960 115"
                        fill="none"
                        stroke="#fb923c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />

                      {/* Blue Line: Smooth Bezier Wave */}
                      <path
                        d="M 40 160 C 100 150, 160 170, 220 155 C 280 140, 340 165, 400 145 C 460 125, 520 140, 580 135 C 640 125, 700 100, 760 75 C 820 100, 880 105, 960 90"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {/* Active points on peak */}
                      <circle
                        cx={((selectedMonthIdx + 0.5) / 12) * 1000}
                        cy="75"
                        r="4"
                        fill="#38bdf8"
                        className="animate-pulse"
                      />
                      <circle
                        cx={((selectedMonthIdx + 0.5) / 12) * 1000}
                        cy="105"
                        r="3.5"
                        fill="#fb923c"
                      />
                    </svg>
                  </div>

                  {/* Bottom Controls Row: Time Filters on Left, Months on Right */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100/60">
                    {/* Time Period Filter Pills */}
                    <div className="flex items-center gap-1.5 self-start">
                      {(['1d', '7d', '30d', '16m', 'Max'] as const).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setTimeFilter(period)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            timeFilter === period
                              ? 'bg-slate-950 text-white shadow-xs'
                              : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100/60'
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>

                    {/* Months Clickable Axis */}
                    <div className="grid grid-cols-12 w-full sm:w-auto sm:flex sm:items-center sm:gap-4 text-center">
                      {MONTH_DATA.map((m, idx) => (
                        <button
                          key={m.short}
                          type="button"
                          onClick={() => setSelectedMonthIdx(idx)}
                          className={`text-xs font-medium transition py-1 px-1 rounded-md ${
                            selectedMonthIdx === idx
                              ? 'text-slate-900 font-bold bg-slate-100'
                              : 'text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          {m.short}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: Last transaction & Congratulations! */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Left 7 Columns: Last transaction */}
                <div className="lg:col-span-7 bg-white rounded-[26px] p-6 sm:p-7 border border-slate-100 shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
                  {/* Title & Search / Filter Controls */}
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Last transaction
                    </h3>

                    <div className="flex items-center gap-2">
                      {/* Search Pill */}
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={txSearch}
                          onChange={(e) => setTxSearch(e.target.value)}
                          placeholder="Search"
                          className="pl-8 pr-3 py-1.5 rounded-full border border-slate-200/90 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 w-28 sm:w-36 transition"
                        />
                      </div>

                      {/* Filter Button */}
                      <button
                        type="button"
                        onClick={() => addToast('Filter options active', 'info')}
                        className="p-1.5 rounded-full border border-slate-200/90 text-slate-500 hover:text-slate-900 hover:bg-slate-50 shadow-xs transition"
                        title="Filter Transactions"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Transactions Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="text-slate-400 font-semibold border-b border-slate-100/80">
                          <th className="pb-3 w-8">
                            <span className="sr-only">Select</span>
                          </th>
                          <th className="pb-3 font-semibold">Order ID</th>
                          <th className="pb-3 font-semibold">Item</th>
                          <th className="pb-3 font-semibold">Date</th>
                          <th className="pb-3 font-semibold">Price</th>
                          <th className="pb-3 font-semibold">Platform</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100/60">
                        {filteredTransactions.map((tx) => {
                          const isChecked = !!selectedTxIds[tx.id];
                          return (
                            <tr
                              key={tx.id}
                              className={`transition hover:bg-slate-50/70 ${
                                isChecked ? 'bg-blue-50/20' : ''
                              }`}
                            >
                              {/* Checkbox */}
                              <td className="py-3.5">
                                <button
                                  type="button"
                                  onClick={() => toggleSelectTx(tx.id)}
                                  className={`w-4 h-4 rounded-[4px] border flex items-center justify-center transition ${
                                    isChecked
                                      ? 'bg-[#3b82f6] border-[#3b82f6] text-white shadow-2xs'
                                      : 'border-slate-300 hover:border-slate-400 bg-white'
                                  }`}
                                >
                                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                </button>
                              </td>

                              {/* Order ID */}
                              <td className="py-3.5 font-semibold text-slate-800">
                                {tx.orderId}
                              </td>

                              {/* Item */}
                              <td className="py-3.5 text-slate-600 font-medium max-w-[140px] truncate">
                                {tx.item}
                              </td>

                              {/* Date */}
                              <td className="py-3.5 text-slate-400 font-medium">
                                {tx.date}
                              </td>

                              {/* Price */}
                              <td className="py-3.5 font-bold text-slate-900">
                                {tx.price}
                              </td>

                              {/* Platform Badge */}
                              <td className="py-3.5">
                                <div className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                                  {tx.platformType === 'shopee' && <ShopeeLogo className="w-3.5 h-3.5" />}
                                  {tx.platformType === 'tiktok' && <TiktokLogo className="w-3.5 h-3.5" />}
                                  {tx.platformType === 'tokopedia' && <TokopediaLogo className="w-3.5 h-3.5" />}
                                  <span className="text-xs">{tx.platform}</span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right 5 Columns: Congratulations! Promo Showcase */}
                <div className="lg:col-span-5 bg-[#f8f9fa] rounded-[26px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden">
                  {/* Top Header */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                      <span>Congratulations!</span>
                      <span>🎉</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Some of your products already have the highest buyers
                    </p>
                  </div>

                  {/* 3D Staggered Product Cards Carousel */}
                  <div className="relative py-6 flex items-center justify-center my-auto min-h-[200px]">
                    {/* Navigation Buttons */}
                    <button
                      type="button"
                      onClick={prevCarousel}
                      className="w-7 h-7 rounded-full bg-white shadow-md border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-slate-900 absolute left-1 top-1/2 -translate-y-1/2 z-20 hover:scale-105 active:scale-95 transition"
                      title="Previous product"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={nextCarousel}
                      className="w-7 h-7 rounded-full bg-white shadow-md border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-slate-900 absolute right-1 top-1/2 -translate-y-1/2 z-20 hover:scale-105 active:scale-95 transition"
                      title="Next product"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Stacked 3 Cards Visual */}
                    <div className="flex items-center justify-center relative w-full">
                      {/* Left Peek: Black Tee */}
                      <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl bg-slate-900 overflow-hidden shadow-md opacity-80 -rotate-6 scale-90 -mr-6 z-0 flex items-center justify-center border border-slate-800">
                        <Image
                          src="/admin/tshirt_black_minimal.jpg"
                          alt="Black Tee"
                          width={120}
                          height={120}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Center Elevated Card (Main Featured) */}
                      <div className="w-36 h-44 sm:w-44 sm:h-48 rounded-2xl bg-white shadow-xl border border-slate-100 p-2.5 z-10 scale-105 flex flex-col items-center justify-center transition-transform duration-300">
                        <div className="w-full h-full rounded-xl overflow-hidden relative flex items-center justify-center bg-slate-50">
                          <Image
                            src={TOP_PRODUCTS[carouselIdx].image}
                            alt={TOP_PRODUCTS[carouselIdx].name}
                            width={180}
                            height={180}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Right Peek: Yellow Tee */}
                      <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl bg-amber-400 overflow-hidden shadow-md opacity-80 rotate-6 scale-90 -ml-6 z-0 flex items-center justify-center border border-amber-300">
                        <Image
                          src="/admin/tshirt_yellow_summer.jpg"
                          alt="Yellow Tee"
                          width={120}
                          height={120}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Caption underneath */}
                  <div className="text-center pt-2">
                    <div className="text-sm font-bold text-slate-900 tracking-tight">
                      {TOP_PRODUCTS[carouselIdx].name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {TOP_PRODUCTS[carouselIdx].soldCount}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 2: ORDERS MANAGEMENT
             ======================================================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Orders Management</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Track customer purchases, update fulfillment statuses, and manage shipments.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Search orders or customer..."
                      className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 bg-white"
                  >
                    <option value="All">All Status</option>
                    <option value="Processing">Processing</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Orders Table */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                      <th className="pb-3">Order ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Items</th>
                      <th className="pb-3">Total Amount</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders
                      .filter(
                        (o) =>
                          (orderStatusFilter === 'All' || o.status === orderStatusFilter) &&
                          (o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
                            o.shippingAddress.name.toLowerCase().includes(orderSearch.toLowerCase()))
                      )
                      .map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50 transition">
                          <td className="py-3.5 font-bold text-slate-900 font-mono">
                            {order.id}
                          </td>
                          <td className="py-3.5">
                            <span className="font-semibold block text-slate-900">
                              {order.shippingAddress.name}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {order.shippingAddress.city}, {order.shippingAddress.phone}
                            </span>
                          </td>
                          <td className="py-3.5 text-slate-600">
                            {order.items.length} product(s)
                          </td>
                          <td className="py-3.5 font-bold text-slate-900">
                            ${order.total.toLocaleString()}
                          </td>
                          <td className="py-3.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                order.status === 'Delivered'
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : order.status === 'Dispatched'
                                  ? 'bg-blue-50 text-blue-600'
                                  : order.status === 'Processing'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-rose-50 text-rose-600'
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedOrder(order)}
                              className="px-3 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                            >
                              View &amp; Update
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 3: PRODUCTS CATALOG
             ======================================================== */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Products &amp; Inventory</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage active store inventory, stock counts, and pricing in real time.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Search SKU or title..."
                      className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(true)}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 shadow-xs transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Product</span>
                  </button>
                </div>
              </div>

              {/* Products Grid / Table */}
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                      <th className="pb-3">Product</th>
                      <th className="pb-3">SKU</th>
                      <th className="pb-3">Price</th>
                      <th className="pb-3">In Stock</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products
                      .filter(
                        (p) =>
                          p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
                          p.sku.toLowerCase().includes(productSearch.toLowerCase())
                      )
                      .map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50 transition">
                          <td className="py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                                <Image
                                  src={product.images[0] || '/admin/tshirt_rainbow_white.jpg'}
                                  alt={product.name}
                                  width={40}
                                  height={40}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <span className="font-semibold block text-slate-900 max-w-xs truncate">
                                  {product.name}
                                </span>
                                <span className="text-[11px] text-slate-400">{product.brand}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 font-mono text-slate-600 font-medium">
                            {product.sku}
                          </td>
                          <td className="py-3.5 font-bold text-slate-900">
                            ${product.price}
                          </td>
                          <td className="py-3.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                product.stock <= 5
                                  ? 'bg-rose-50 text-rose-600'
                                  : 'bg-emerald-50 text-emerald-600'
                              }`}
                            >
                              {product.stock} units
                            </span>
                          </td>
                          <td className="py-3.5 text-slate-500 capitalize">
                            {product.category}
                          </td>
                          <td className="py-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  const newPrice = prompt('Enter updated price ($):', String(product.price));
                                  if (newPrice && !isNaN(Number(newPrice))) {
                                    updateProductPrice(product.id, Number(newPrice));
                                    addToast('Price updated successfully', 'success');
                                  }
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
                                title="Edit Price"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm(`Delete product ${product.name}?`)) {
                                    deleteProduct(product.id);
                                    addToast('Product removed from catalog', 'info');
                                  }
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 transition"
                                title="Delete Product"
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

          {/* ========================================================
              TAB 4: COSTUMER / INQUIRIES
             ======================================================== */}
          {activeTab === 'costumer' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs">
                <h2 className="text-lg font-bold text-slate-900">Customer Messages &amp; Inquiries</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Direct customer assistance tickets and support messages.
                </p>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs divide-y divide-slate-100">
                {contactQueries.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">
                    No open customer inquiries at this time.
                  </div>
                ) : (
                  contactQueries.map((q) => (
                    <div key={q.id} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{q.name}</div>
                        <div className="text-xs text-slate-400">{q.email} • {q.phone}</div>
                        <p className="text-xs text-slate-600 mt-1">{q.message}</p>
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700">
                          {q.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            updateQueryStatus(q.id, 'Resolved');
                            addToast('Query marked resolved', 'success');
                          }}
                          className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-semibold"
                        >
                          Mark Resolved
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 5: MARKETING & B2B QUOTES
             ======================================================== */}
          {activeTab === 'marketing' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs">
                <h2 className="text-lg font-bold text-slate-900">Marketing &amp; Wholesale RFQ Quotes</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Review bulk buyer quote inquiries and send custom pricing.
                </p>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-xs divide-y divide-slate-100">
                {bulkQuotes.map((quote) => (
                  <div key={quote.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">
                        {quote.company} • {quote.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        Requirement: {quote.productRequirement} • Qty: {quote.quantity} • GSTIN: {quote.gstin || 'N/A'}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                        {quote.status}
                      </span>
                      {quote.status === 'Pending' && (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            placeholder="Quote ($)"
                            value={quoteInput[quote.id] || ''}
                            onChange={(e) =>
                              setQuoteInput((prev) => ({ ...prev, [quote.id]: Number(e.target.value) }))
                            }
                            className="w-24 px-2 py-1 rounded-lg border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const amount = quoteInput[quote.id];
                              if (amount && amount > 0) {
                                updateQuoteStatus(quote.id, 'Quoted', amount);
                                addToast('Official quote dispatched!', 'success');
                              }
                            }}
                            className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold"
                          >
                            Send Quote
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 6: ANALYTICS & DISCOUNT
             ======================================================== */}
          {(activeTab === 'analytics' || activeTab === 'discount') && (
            <div className="bg-white rounded-[24px] p-8 border border-slate-100 shadow-xs text-center space-y-3">
              <h2 className="text-lg font-bold text-slate-900 capitalize">{activeTab} Hub</h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Real-time tracking is connected with Shopee, TikTok, and Tokopedia channels. Sales report is dynamically refreshed every 15 minutes.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className="mt-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
              >
                Return to Overview
              </button>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================
          ADD PRODUCT MODAL
         ======================================================== */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Add New Catalog Product</h3>
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. T-shirt Rainbow White"
                  value={newProductForm.name}
                  onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">SKU</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. TSHIRT-RBW-01"
                    value={newProductForm.sku}
                    onChange={(e) => setNewProductForm({ ...newProductForm, sku: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Price ($)</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.price}
                    onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Stock Units</label>
                  <input
                    type="number"
                    required
                    value={newProductForm.stock}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stock: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Category</label>
                  <input
                    type="text"
                    value={newProductForm.category}
                    onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Product Image URL</label>
                <input
                  type="text"
                  value={newProductForm.imageUrl}
                  onChange={(e) => setNewProductForm({ ...newProductForm, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-950 text-white font-semibold hover:bg-slate-800"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          ORDER DISPATCH / DETAILS MODAL
         ======================================================== */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Order {selectedOrder.id}</h3>
                <span className="text-xs text-slate-400">{selectedOrder.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="font-bold text-slate-900">{selectedOrder.shippingAddress.name}</div>
                <div className="text-slate-600">{selectedOrder.shippingAddress.address}</div>
                <div className="text-slate-600">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.pincode}</div>
                <div className="text-slate-500 mt-1">Phone: {selectedOrder.shippingAddress.phone}</div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Update Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Processing', 'Dispatched', 'Delivered', 'Cancelled'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, st);
                        setSelectedOrder({ ...selectedOrder, status: st });
                        addToast(`Order marked as ${st}`, 'success');
                      }}
                      className={`py-2 px-3 rounded-xl font-semibold border text-center transition ${
                        selectedOrder.status === st
                          ? 'bg-slate-950 text-white border-slate-950'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
