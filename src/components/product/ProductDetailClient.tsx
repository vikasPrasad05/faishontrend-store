'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { useShop } from '@/context/ShopContext';
import { REVIEWS } from '@/data/reviews';
import ProductCard from '@/components/product/ProductCard';
import {
  Star,
  ShieldCheck,
  Truck,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  ChevronRight,
  Home,
  MapPin,
  FileCheck2,
  PackageCheck,
  RotateCcw,
  Zap,
  Info,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    addRecentlyViewed,
    recentlyViewed,
    setIsDrawerOpen,
    addToast,
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'inbox' | 'warranty' | 'shipping' | 'reviews'>('specs');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<{ checked: boolean; valid: boolean; message: string } | null>(null);

  const inWishlist = isInWishlist(product.id);

  // Add to recently viewed on mount
  useEffect(() => {
    addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsDrawerOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push('/checkout');
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.trim().length !== 6 || isNaN(Number(pincode))) {
      setPincodeStatus({
        checked: true,
        valid: false,
        message: 'Please enter a valid 6-digit Indian PIN code',
      });
      return;
    }

    // Realistic delivery simulation based on regional warehouses
    const firstDigit = pincode.charAt(0);
    let estDays = '2 - 3 Days';
    if (firstDigit === '4' || firstDigit === '3') {
      estDays = 'Next Day (Dispatches from Pune/Ahmedabad Hub)';
    } else if (firstDigit === '5' || firstDigit === '6') {
      estDays = '1 - 2 Days (Dispatches from Chennai/Bengaluru Hub)';
    } else if (firstDigit === '1' || firstDigit === '2') {
      estDays = '1 - 2 Days (Dispatches from Delhi NCR Hub)';
    }

    setPincodeStatus({
      checked: true,
      valid: true,
      message: `Delivery available to PIN ${pincode}! Estimated delivery: ${estDays}. Cash on Delivery (COD) supported.`,
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-amber-600 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <Link href="/collections" className="hover:text-amber-600">
            Catalog
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <Link
            href={`/collections/${product.category}`}
            className="hover:text-amber-600 capitalize"
          >
            {product.category.replace(/-/g, ' ')}
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-800 font-semibold truncate max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Top Product Hero: Left Gallery & Right Information */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 mb-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: Product Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square w-full rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                <Image
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 550px"
                />

                {discountPercent > 0 && (
                  <div className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-md shadow-sm">
                    {discountPercent}% OFF MRP
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition shadow-sm ${
                    inWishlist
                      ? 'bg-rose-50 text-rose-600 border border-rose-200'
                      : 'bg-white/90 text-slate-600 hover:text-rose-600 border border-slate-200'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 rounded-xl border-2 overflow-hidden bg-slate-50 transition ${
                        activeImageIndex === idx
                          ? 'border-amber-500 ring-2 ring-amber-500/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Indicators below Image */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block">100% Genuine OEM</span>
                    <span className="text-slate-500 text-[11px]">{product.warranty}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <FileCheck2 className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block">GST Input Credit</span>
                    <span className="text-slate-500 text-[11px]">Instant GSTIN Tax Invoice</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Product Information */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                    {product.brand}
                  </span>
                  <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
                    SKU: {product.sku}
                  </span>
                  <span className="text-xs text-slate-400 capitalize">
                    {product.category.replace(/-/g, ' ')}
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-950 leading-tight mb-3">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-900">{product.rating} / 5.0</span>
                  <span className="text-xs text-slate-400">({product.reviewCount} verified customer reviews)</span>
                </div>
              </div>

              {/* Price Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-black text-slate-950">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-base text-slate-400 line-through">
                      ₹{product.compareAtPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="text-xs font-black text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md">
                      Save ₹{(product.compareAtPrice! - product.price).toLocaleString('en-IN')} ({discountPercent}% OFF)
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded border border-emerald-200">
                    Price Inclusive of {product.gstPercentage}% GST
                  </span>
                  <span className="text-xs text-slate-500">
                    Base: ₹{Math.round(product.price / (1 + product.gstPercentage / 100)).toLocaleString('en-IN')} + GST ₹
                    {Math.round(product.price - product.price / (1 + product.gstPercentage / 100)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Delivery Availability PIN Code Checker */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span>Check Pan-India Delivery & COD Availability</span>
                </div>

                <form onSubmit={checkPincode} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit delivery PIN code..."
                    className="flex-1 h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition"
                  >
                    Check PIN
                  </button>
                </form>

                {pincodeStatus && (
                  <div
                    className={`text-xs p-2 rounded-lg ${
                      pincodeStatus.valid
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {pincodeStatus.message}
                  </div>
                )}
              </div>

              {/* Stock Status & Quantity Controls */}
              <div className="space-y-4 pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-700">Quantity:</span>
                    <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-slate-200 text-slate-700 transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-12 text-center text-xs font-black text-slate-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 hover:bg-slate-200 text-slate-700 transition"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    In Stock ({product.stock} units ready in Pune &amp; Delhi depots)
                  </span>
                </div>

                {/* Action Buttons: Add to Cart, Buy Now, Bulk Quote */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <Zap className="w-5 h-5 text-amber-400" />
                    <span>Buy Now (Instant Checkout)</span>
                  </button>
                </div>

                {/* Bulk B2B Inquiry Link */}
                <div className="text-center pt-2">
                  <Link
                    href={`/bulk-order?sku=${product.sku}&product=${encodeURIComponent(product.name)}`}
                    className="text-xs font-bold text-amber-700 hover:text-amber-800 underline"
                  >
                    Purchasing for a factory or project? Request B2B Bulk Price Quote →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs Section */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-12 shadow-xs">
          {/* Tab Headers */}
          <div className="flex border-b border-slate-200 overflow-x-auto bg-slate-50/70 scrollbar-none">
            {[
              { id: 'specs' as const, label: 'Technical Specifications' },
              { id: 'features' as const, label: 'Key Features' },
              { id: 'inbox' as const, label: 'What\'s in the Box' },
              { id: 'warranty' as const, label: 'Warranty & Service' },
              { id: 'shipping' as const, label: 'Shipping & Returns' },
              { id: 'reviews' as const, label: `Customer Reviews (${product.reviewCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? 'border-amber-500 text-slate-950 bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {/* 1. Specifications */}
            {activeTab === 'specs' && (
              <div className="space-y-4 max-w-3xl">
                <h3 className="text-base font-bold text-slate-900 mb-3">
                  Technical Specifications for {product.name}
                </h3>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <div className="grid grid-cols-2 p-3 bg-slate-50 font-semibold text-slate-600">
                    <span>Parameter</span>
                    <span>Value / Standard</span>
                  </div>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-2 p-3 hover:bg-slate-50/50">
                      <span className="font-semibold text-slate-700">{key}</span>
                      <span className="text-slate-900 font-mono">{val}</span>
                    </div>
                  ))}
                  <div className="grid grid-cols-2 p-3 hover:bg-slate-50/50">
                    <span className="font-semibold text-slate-700">GST Rate</span>
                    <span className="text-slate-900 font-mono">{product.gstPercentage}% (ITC Claimable)</span>
                  </div>
                  <div className="grid grid-cols-2 p-3 hover:bg-slate-50/50">
                    <span className="font-semibold text-slate-700">Official Brand Warranty</span>
                    <span className="text-slate-900 font-mono">{product.warranty}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Features */}
            {activeTab === 'features' && (
              <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-slate-700">
                <h3 className="text-base font-bold text-slate-900">
                  Industrial Design Features
                </h3>
                <ul className="space-y-2.5 list-disc pl-5 leading-relaxed">
                  <li>Reinforced copper motor windings with epoxy resin insulation to resist conductive metal grinding dust.</li>
                  <li>Heat-treated helical steel gears delivering smooth torque transfer and minimal job-site noise.</li>
                  <li>Ergonomic textured grip barrel optimized for continuous multi-shift fabrication duty.</li>
                  <li>Precision engineered spindle bearings with labyrinth anti-dust seals ensuring maximum service life.</li>
                  <li>Conforms with Bureau of Indian Standards (BIS) and international CE safety compliance protocols.</li>
                </ul>
              </div>
            )}

            {/* 3. In the Box */}
            {activeTab === 'inbox' && (
              <div className="space-y-4 max-w-2xl">
                <h3 className="text-base font-bold text-slate-900">
                  Included Factory Accessories
                </h3>
                {product.inBox && product.inBox.length > 0 ? (
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {product.inBox.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                        <PackageCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-medium text-slate-800">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">Includes main machine unit, safety guard, handle, wrench, and user instructions.</p>
                )}
              </div>
            )}

            {/* 4. Warranty */}
            {activeTab === 'warranty' && (
              <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-slate-700 leading-relaxed">
                <h3 className="text-base font-bold text-slate-900">
                  Brand Warranty &amp; Service Network
                </h3>
                <p>
                  This product is backed by <strong>{product.warranty}</strong>. All tools distributed by IndusPro carry authentic serial numbers registered directly with the authorized brand manufacturer.
                </p>
                <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5 text-xs">
                  <div className="font-bold text-amber-900">How to claim warranty service:</div>
                  <p className="text-amber-800">
                    Present the IndusPro GST invoice at any of the 1,200+ authorized brand service centers across India, or contact IndusPro helpline at 1800-419-7890 for assisted pickup and return.
                  </p>
                </div>
              </div>
            )}

            {/* 5. Shipping & Returns */}
            {activeTab === 'shipping' && (
              <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-slate-700 leading-relaxed">
                <h3 className="text-base font-bold text-slate-900">
                  Shipping Logistics &amp; 7-Day Replacement Policy
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-amber-600" />
                      Pan-India Dispatch
                    </span>
                    <p className="text-slate-500">
                      Dispatched within 24 hours via BlueDart Air, Delhivery Surface, or V-Trans heavy freight. Tracking ID sent via SMS and email.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <RotateCcw className="w-4 h-4 text-emerald-600" />
                      7-Day Replacement Guarantee
                    </span>
                    <p className="text-slate-500">
                      In the rare event of transit damage or manufacturing defect, we provide immediate free door-step pickup and replacement.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Customer Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-6 max-w-3xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Verified Industrial User Reviews
                    </h3>
                    <p className="text-xs text-slate-500">
                      Feedback from fabrication shops, plant engineers, and maintenance managers.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToast('Review submission modal opened. Thank you for your feedback!', 'info')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-lg transition"
                  >
                    Write a Review
                  </button>
                </div>

                <div className="space-y-4">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-slate-900">{rev.author}</span>
                          {rev.company && (
                            <span className="text-[11px] text-slate-500">({rev.company})</span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-slate-800">{rev.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6">
              Related Industrial Tools &amp; Accessories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 1 && (
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-4">
              Recently Viewed Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recentlyViewed
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
