'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export default function CartDrawer() {
  const {
    cart,
    isDrawerOpen,
    setIsDrawerOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalGst,
    shippingCost,
    cartCount,
  } = useShop();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!isDrawerOpen) return null;

  const freeShippingThreshold = 999;
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-[#1a1a1a]/45 transition-opacity"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full bg-[#f5f3ee] border-l border-[#d9d5cc] flex flex-col">
          {/* Header */}
          <div className="px-6 h-16 flex items-center justify-between border-b border-[#d9d5cc]">
            <h2 className="font-editorial text-2xl font-normal text-[#1a1a1a]">
              Cart ({cartCount})
            </h2>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 text-[#1a1a1a] hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Shipping Note */}
          <div className="px-6 py-3 bg-[#ebe7df] border-b border-[#d9d5cc] text-[12px] text-[#333333]">
            {amountNeeded > 0 ? (
              <span>
                Add ₹{amountNeeded.toLocaleString('en-IN')} more for complimentary pan-India dispatch.
              </span>
            ) : (
              <span>Complimentary pan-India dispatch unlocked.</span>
            )}
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {cart.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <p className="font-editorial text-2xl text-[#1a1a1a]">
                  Your cart is currently empty
                </p>
                <p className="text-[13px] text-[#6a6a6a]">
                  Explore our catalogue of precision tools and workshop equipment.
                </p>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="btn-aesop-ghost mt-2"
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#d9d5cc]">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-5 flex gap-4">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="relative w-20 h-20 bg-[#ebe7df] shrink-0 overflow-hidden"
                    >
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-[#6a6a6a] uppercase tracking-[0.04em]">
                          {item.product.brand}
                        </p>
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setIsDrawerOpen(false)}
                          className="text-[14px] text-[#1a1a1a] hover:underline underline-offset-4 line-clamp-2 leading-snug mt-0.5 block"
                        >
                          {item.product.name}
                        </Link>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#d9d5cc]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1.5 text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[12px] text-[#1a1a1a]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1.5 text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-[14px] text-[#1a1a1a]">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-[#6a6a6a] hover:text-[#8b2e2e] transition-colors cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary Footer */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#ffffff] border-t border-[#d9d5cc] space-y-4">
              <div className="space-y-1.5 text-[13px]">
                <div className="flex justify-between text-[#6a6a6a]">
                  <span>Subtotal (incl. ₹{Math.round(totalGst).toLocaleString('en-IN')} GST)</span>
                  <span className="text-[#1a1a1a]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#6a6a6a]">
                  <span>Shipping</span>
                  <span className="text-[#1a1a1a]">
                    {shippingCost === 0 ? 'Complimentary' : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#d9d5cc] text-[15px] text-[#1a1a1a]">
                  <span>Total</span>
                  <span>₹{(subtotal + shippingCost).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/cart"
                  onClick={() => setIsDrawerOpen(false)}
                  className="btn-aesop-ghost text-center"
                >
                  View cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setIsDrawerOpen(false)}
                  className="btn-aesop text-center"
                >
                  Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
