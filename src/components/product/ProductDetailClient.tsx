'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/product/ProductCard';
import { Heart, Plus, Minus, ArrowRight } from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  isCustomLookup?: boolean;
}

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetailClient({
  product: initialProduct,
  relatedProducts: initialRelated,
  isCustomLookup = false,
}: ProductDetailClientProps) {
  const router = useRouter();
  const {
    products: liveProducts,
    addToCart,
    toggleWishlist,
    isInWishlist,
    addRecentlyViewed,
    recentlyViewed,
    setIsDrawerOpen,
  } = useShop();

  const [customSlug, setCustomSlug] = useState<string | null>(null);

  useEffect(() => {
    if (isCustomLookup && typeof window !== 'undefined') {
      const slugParam = new URLSearchParams(window.location.search).get('slug');
      queueMicrotask(() => setCustomSlug(slugParam));
    }
  }, [isCustomLookup]);

  const product =
    (customSlug
      ? liveProducts.find((p) => p.slug === customSlug)
      : liveProducts.find((p) => p.id === initialProduct.id)) || initialProduct;

  const relatedProducts = isCustomLookup
    ? liveProducts
        .filter(
          (p) =>
            p.id !== product.id &&
            (p.subcategory === product.subcategory || p.category === product.category)
        )
        .slice(0, 4)
    : initialRelated;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping' | 'care'>('details');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  const inWishlist = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;

  useEffect(() => {
    addRecentlyViewed(product);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setIsDrawerOpen(true);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    router.push('/checkout');
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.trim().length !== 6 || isNaN(Number(pincode))) {
      setPincodeStatus({
        valid: false,
        message: 'Please enter a valid 6-digit Indian PIN code.',
      });
      return;
    }

    const firstDigit = pincode.charAt(0);
    let estDays = '2–3 business days';
    if (firstDigit === '4' || firstDigit === '3') {
      estDays = 'Next business day (Ahmedabad / Pune dispatch)';
    } else if (firstDigit === '5' || firstDigit === '6') {
      estDays = '1–2 business days (Chennai / Bengaluru dispatch)';
    } else if (firstDigit === '1' || firstDigit === '2') {
      estDays = '1–2 business days (Delhi NCR dispatch)';
    }

    setPincodeStatus({
      valid: true,
      message: `Delivery available to ${pincode} — Estimated arrival: ${estDays}. Cash on Delivery supported.`,
    });
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#d9d5cc]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex flex-wrap items-center gap-2 text-[12px] text-[#6a6a6a]">
          <Link href="/" className="hover:text-[#1a1a1a]">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#1a1a1a]">
            Collections
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.category}`}
            className="hover:text-[#1a1a1a] capitalize"
          >
            {product.category.replace(/-/g, ' ')}
          </Link>
          <span>/</span>
          <span className="text-[#1a1a1a] truncate max-w-xs sm:max-w-md">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main 2-Column Product Showcase */}
      <section className="border-b border-[#d9d5cc]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Portrait Image Gallery */}
          <div className="lg:col-span-6 bg-[#ebe7df] px-6 sm:px-12 py-10 lg:py-14 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#d9d5cc]">
            <div className="relative w-full max-w-[460px] aspect-[3/4] bg-[#f5f3ee] overflow-hidden">
              <Image
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 mt-5">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-20 border overflow-hidden cursor-pointer transition-colors ${
                      activeImageIndex === idx
                        ? 'border-[#1a1a1a]'
                        : 'border-[#d9d5cc] opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      className="object-cover object-top"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Details & Purchase Controls */}
          <div className="lg:col-span-6 px-6 lg:px-14 py-10 lg:py-16 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
                  {product.brand} · {product.sku}
                </p>
                <h1 className="font-editorial text-[32px] sm:text-[42px] font-normal text-[#1a1a1a] leading-[1.15] tracking-[-0.01em] mb-4">
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-4 pb-5 border-b border-[#d9d5cc]">
                  <span className="text-[20px] text-[#1a1a1a]">
                    ₹{product.price.toLocaleString('en-IN')}.00
                  </span>
                  <span className="text-[12px] text-[#6a6a6a]">
                    Inclusive of all taxes &amp; GST
                  </span>
                </div>
              </div>

              <p className="text-[15px] text-[#333333] leading-[1.65] max-w-[52ch]">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[#6a6a6a] uppercase tracking-[0.04em]">
                    Size
                  </span>
                  <span className="text-[#1a1a1a]">Selected: {selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[48px] h-10 px-3 border text-[12px] tracking-[0.04em] transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#f5f3ee]'
                          : 'border-[#d9d5cc] bg-[#ffffff] text-[#1a1a1a] hover:border-[#1a1a1a]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Action Buttons */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#d9d5cc] bg-[#ffffff] h-12">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={isOutOfStock}
                      className="px-3.5 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-[13px] text-[#1a1a1a]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      disabled={isOutOfStock}
                      className="px-3.5 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className="btn-aesop flex-1 h-12 disabled:opacity-40"
                  >
                    {isOutOfStock ? 'Currently unavailable' : 'Add to cart'}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className="w-12 h-12 border border-[#d9d5cc] bg-[#ffffff] flex items-center justify-center text-[#1a1a1a] hover:border-[#1a1a1a] transition-colors cursor-pointer"
                    aria-label={inWishlist ? 'Remove from saved' : 'Save item'}
                  >
                    <Heart
                      className={`w-4 h-4 stroke-[1.5] ${
                        inWishlist ? 'fill-[#1a1a1a]' : ''
                      }`}
                    />
                  </button>
                </div>

                {!isOutOfStock && (
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="btn-aesop-ghost w-full h-12"
                  >
                    Proceed to instant checkout
                  </button>
                )}

                <p className="text-[12px] text-[#6a6a6a] pt-1">
                  {isOutOfStock
                    ? 'Currently out of stock.'
                    : `In stock (${product.stock} pieces ready for dispatch).`}
                </p>
              </div>

              {/* PIN Code Check */}
              <div className="pt-5 border-t border-[#d9d5cc] space-y-3">
                <p className="text-[12px] tracking-[0.04em] uppercase text-[#6a6a6a]">
                  Delivery availability
                </p>
                <form onSubmit={checkPincode} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit PIN code…"
                    className="flex-1 h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[13px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                  <button type="submit" className="btn-aesop-ghost h-11 px-5">
                    Check
                  </button>
                </form>
                {pincodeStatus && (
                  <p
                    className={`text-[12px] ${
                      pincodeStatus.valid ? 'text-[#4a5a3a]' : 'text-[#8b2e2e]'
                    }`}
                  >
                    {pincodeStatus.message}
                  </p>
                )}
              </div>
            </div>

            {/* Editorial Info Tabs */}
            <div className="pt-6 border-t border-[#d9d5cc]">
              <div className="flex gap-6 border-b border-[#d9d5cc] mb-5">
                {[
                  { key: 'details' as const, label: 'Fabric & Fit' },
                  { key: 'care' as const, label: 'Care & Exchange' },
                  { key: 'shipping' as const, label: 'Shipping' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`pb-3 text-[13px] border-b transition-colors cursor-pointer ${
                      activeTab === tab.key
                        ? 'border-[#1a1a1a] text-[#1a1a1a] font-medium'
                        : 'border-transparent text-[#6a6a6a] hover:text-[#1a1a1a]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'details' && (
                <div className="divide-y divide-[#d9d5cc] text-[13px]">
                  {Object.entries(product.specifications || {}).map(([k, v]) => (
                    <div key={k} className="py-2.5 flex justify-between gap-4">
                      <span className="text-[#6a6a6a]">{k}</span>
                      <span className="text-[#1a1a1a]">{v}</span>
                    </div>
                  ))}
                  {Object.keys(product.specifications || {}).length === 0 && (
                    <p className="text-[#333333] leading-relaxed">
                      Crafted for everyday comfort and lasting shape retention.
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'care' && (
                <div className="space-y-2 text-[13px] text-[#333333] leading-relaxed">
                  <p>
                    Machine wash cold with similar colours. Do not bleach; dry in shade to preserve fabric tone.
                  </p>
                  <p className="text-[#6a6a6a]">
                    Backed by our {product.warranty || '7-Day Easy Exchange'} policy.
                  </p>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-2 text-[13px] text-[#333333] leading-relaxed">
                  <p>
                    Complimentary pan-India shipping on orders above ₹999. Standard dispatch within 24 hours on business days.
                  </p>
                  <Link href="/bulk-order" className="link-cta text-[12px] pt-1">
                    <span>Ordering in bulk for a boutique or team?</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Garments */}
      {relatedProducts.length > 0 && (
        <section className="border-b border-[#d9d5cc] py-16 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between pb-6 mb-10 border-b border-[#d9d5cc]">
              <div>
                <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
                  Complementary pieces
                </p>
                <h2 className="font-editorial text-[28px] sm:text-[34px] font-normal text-[#1a1a1a]">
                  You may also consider
                </h2>
              </div>
              <Link href={`/collections/${product.category}`} className="link-cta">
                <span>View collection</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {relatedProducts.slice(0, 4).map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.filter((p) => p.id !== product.id).length > 0 && (
        <section className="py-16 lg:py-20 bg-[#ebe7df]/40">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <h2 className="font-editorial text-[26px] text-[#1a1a1a] mb-8">
              Recently viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {recentlyViewed
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
