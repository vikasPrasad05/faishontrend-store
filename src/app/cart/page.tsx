'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/types';
import { PRODUCTS as STATIC_PRODUCTS } from '@/data/products';
import { Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    subtotal,
    totalGst,
    shippingCost,
    appliedCoupon,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    finalTotal,
    cartCount,
    addToast,
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponCode.trim()) return;

    const res = applyCoupon(couponCode);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponCode('');
    }
  };

  const handleSaveForLater = (product: Product) => {
    toggleWishlist(product);
    removeFromCart(product.id);
    addToast(`Saved "${product.name.slice(0, 24)}..." for later`, 'info');
  };

  const getProductHref = (p: Product) =>
    STATIC_PRODUCTS.some((sp) => sp.slug === p.slug)
      ? `/product/${p.slug}`
      : `/product/custom?slug=${encodeURIComponent(p.slug)}`;

  if (cart.length === 0) {
    return (
      <div className="bg-[#f5f3ee] min-h-[70vh] flex items-center justify-center py-16 px-6">
        <div className="max-w-md w-full text-center space-y-5">
          <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
            Shopping Bag
          </p>
          <h1 className="font-editorial text-[36px] text-[#1a1a1a] leading-[1.15]">
            Your cart is currently empty
          </h1>
          <p className="text-[14px] text-[#6a6a6a] leading-relaxed">
            Explore our collection of cotton polos, casual shirts, outerwear, and denim jeans.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/collections" className="btn-aesop">
              Browse collection
            </Link>
            <Link href="/" className="btn-aesop-ghost">
              Return home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-[#d9d5cc] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
              Shopping Bag
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[48px] font-normal text-[#1a1a1a] leading-[1.1]">
              Your Cart ({cartCount})
            </h1>
          </div>

          <Link href="/collections" className="link-cta">
            <span>Continue shopping</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 bg-[#ffffff] border border-[#d9d5cc] divide-y divide-[#d9d5cc]">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6"
              >
                <Link
                  href={getProductHref(item.product)}
                  className="relative w-24 h-32 bg-[#ebe7df] shrink-0 overflow-hidden"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.04em] text-[#6a6a6a] mb-1">
                        {item.product.brand} · {item.product.sku}
                      </p>
                      <Link
                        href={getProductHref(item.product)}
                        className="text-[16px] text-[#1a1a1a] hover:underline underline-offset-4 leading-snug block"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-[12px] text-[#6a6a6a] mt-1">
                        Incl. {item.product.gstPercentage}% GST · {item.product.warranty}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[16px] text-[#1a1a1a]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                      <p className="text-[12px] text-[#6a6a6a]">
                        ₹{item.product.price.toLocaleString('en-IN')} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#d9d5cc] flex-wrap gap-3">
                    <div className="flex items-center border border-[#d9d5cc] h-9">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-[13px] text-[#1a1a1a]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-5 text-[12px]">
                      <button
                        type="button"
                        onClick={() => handleSaveForLater(item.product)}
                        className="text-[#333333] hover:text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
                      >
                        Save for later
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#6a6a6a] hover:text-[#8b2e2e] underline underline-offset-4 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Summary & Coupon */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Coupon */}
            <div className="bg-[#ffffff] border border-[#d9d5cc] p-6 space-y-4">
              <p className="text-[12px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                Promotional code
              </p>

              {appliedCoupon ? (
                <div className="p-3 bg-[#ebe7df] border border-[#d9d5cc] flex items-center justify-between text-[13px]">
                  <div>
                    <p className="font-medium text-[#1a1a1a]">{appliedCoupon.code}</p>
                    <p className="text-[12px] text-[#6a6a6a]">{appliedCoupon.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-[12px] text-[#8b2e2e] underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter code (e.g. INDUS10)"
                      className="flex-1 h-11 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none uppercase"
                    />
                    <button type="submit" className="btn-aesop-ghost h-11 px-5">
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-[12px] text-[#8b2e2e]">{couponError}</p>
                  )}
                </form>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-8 space-y-5">
              <h2 className="font-editorial text-[26px] font-normal text-[#1a1a1a] pb-3 border-b border-[#d9d5cc]">
                Order summary
              </h2>

              <div className="space-y-3 text-[13px]">
                <div className="flex justify-between text-[#333333]">
                  <span>Subtotal (incl. ₹{totalGst.toLocaleString('en-IN')} GST)</span>
                  <span className="text-[#1a1a1a]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#4a5a3a]">
                    <span>Discount</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#333333]">
                  <span>Shipping</span>
                  <span className="text-[#1a1a1a]">
                    {shippingCost === 0 ? 'Complimentary' : `₹${shippingCost}`}
                  </span>
                </div>

                <div className="border-t border-[#d9d5cc] pt-4 flex justify-between items-baseline text-[#1a1a1a]">
                  <span className="text-[15px] font-medium">Total</span>
                  <span className="font-editorial text-[28px]">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <Link href="/checkout" className="btn-aesop w-full h-12 text-center">
                Proceed to checkout
              </Link>

              <p className="text-[12px] text-[#6a6a6a] text-center">
                256-bit encrypted checkout · Cash on Delivery available
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
