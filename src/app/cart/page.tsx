'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/types';
import {
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Truck,
  AlertCircle,
  FileCheck2,
} from 'lucide-react';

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
    addToast(`Saved "${product.name.slice(0, 24)}..." for later!`, 'info');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-slate-50 min-h-[70vh] flex items-center justify-center py-12">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-amber-500" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
            Your Industrial Cart is Empty
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            Looks like you haven&apos;t added any power tools, air compressors, or safety gear yet. Check out our latest industrial deals with instant GST tax invoices.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/collections"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition shadow-sm"
            >
              Browse Catalog
            </Link>
            <Link
              href="/collections?featured=true"
              className="bg-white hover:bg-slate-100 text-slate-800 font-bold border border-slate-300 px-6 py-3 rounded-xl text-xs transition"
            >
              Explore Top Sellers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Industrial Shopping Cart
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              You have <strong className="text-slate-900">{cartCount} items</strong> in your consignment basket.
            </p>
          </div>

          <Link
            href="/collections"
            className="text-xs sm:text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Cart Items Table / List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs divide-y divide-slate-100">
              {cart.map((item) => (
                <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Image */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="112px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              {item.product.brand}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                              {item.product.sku}
                            </span>
                          </div>
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="text-sm font-bold text-slate-900 hover:text-amber-600 transition line-clamp-2"
                          >
                            {item.product.name}
                          </Link>
                        </div>

                        {/* Price */}
                        <div className="text-right shrink-0">
                          <span className="text-base sm:text-lg font-black text-slate-950">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="block text-[11px] text-slate-400">
                            ₹{item.product.price.toLocaleString('en-IN')} / unit
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-100">
                          Incl. {item.product.gstPercentage}% GST
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Warranty: {item.product.warranty}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 flex-wrap gap-2">
                      {/* Quantity Controller */}
                      <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 sm:p-2 hover:bg-slate-200 text-slate-600 transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-xs font-bold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 sm:p-2 hover:bg-slate-200 text-slate-600 transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Remove & Save for Later */}
                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => handleSaveForLater(item.product)}
                          className="text-slate-600 hover:text-amber-600 font-medium flex items-center gap-1 transition"
                        >
                          <Heart className="w-3.5 h-3.5" />
                          <span>Save for Later</span>
                        </button>
                        <span className="text-slate-300">|</span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-500 hover:text-rose-600 font-medium flex items-center gap-1 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* B2B Invoicing Reminder */}
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-start gap-3">
              <FileCheck2 className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900">
                <span className="font-bold">Need a Tax Invoice for Input Tax Credit (ITC)?</span>
                <p className="mt-0.5 text-amber-800">
                  Enter your company GSTIN during checkout on the next screen. An official GST-compliant tax invoice will be generated and dispatched with your order.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-4 space-y-5 sticky top-24">
            {/* Coupon Box */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                <Tag className="w-4 h-4 text-amber-600" />
                <span>Apply Industrial Coupon</span>
              </div>

              {appliedCoupon ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-xs text-emerald-800 font-mono">
                      {appliedCoupon.code}
                    </span>
                    <span className="text-[11px] text-emerald-700 block">
                      {appliedCoupon.description}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="e.g. INDUS10 or FIRST500"
                      className="flex-1 h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono uppercase"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <div className="text-[11px] text-rose-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{couponError}</span>
                    </div>
                  )}
                  <div className="text-[11px] text-slate-400">
                    Use code <strong className="text-slate-600 font-mono">INDUS10</strong> for 10% off (min ₹2,000) or{' '}
                    <strong className="text-slate-600 font-mono">FIRST500</strong> for flat ₹500 off (min ₹3,000).
                  </div>
                </form>
              )}
            </div>

            {/* Summary Box */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
              <h2 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Gross Total (Incl. GST)</span>
                  <span className="font-semibold text-slate-900">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Approx. Included GST (Claimable)</span>
                  <span className="font-mono">₹{totalGst.toLocaleString('en-IN')}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Savings</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                    <span>Shipping Charges</span>
                  </span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                        FREE DELIVERY
                      </span>
                    ) : (
                      `₹${shippingCost}`
                    )}
                  </span>
                </div>

                <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-black text-slate-950 block">Payable Total</span>
                    <span className="text-[10px] text-slate-400">All Indian taxes included</span>
                  </div>
                  <span className="text-xl sm:text-2xl font-black text-slate-950">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 px-6 rounded-xl text-center flex items-center justify-center gap-2 transition shadow-md"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>256-bit Encrypted Checkout • COD Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
