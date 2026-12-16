'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, setIsDrawerOpen } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setQuickViewProduct(null);
    setIsDrawerOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#1a1a1a]/50 transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div className="relative w-full max-w-3xl bg-[#f5f3ee] border border-[#d9d5cc] z-10">
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 p-2 text-[#1a1a1a] hover:opacity-60 z-10 cursor-pointer"
            aria-label="Close quick view"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Images */}
            <div className="p-6 sm:p-8 bg-[#ebe7df] flex flex-col justify-between">
              <div className="relative aspect-square w-full bg-[#f5f3ee] overflow-hidden">
                <Image
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-14 h-14 border overflow-hidden cursor-pointer ${
                        activeImageIndex === idx ? 'border-[#1a1a1a]' : 'border-[#d9d5cc]'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="56px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-[12px] tracking-[0.04em] uppercase text-[#6a6a6a] mb-2">
                  {product.brand} · {product.sku}
                </p>
                <h2 className="font-editorial text-[26px] text-[#1a1a1a] leading-[1.2] mb-3">
                  {product.name}
                </h2>
                <p className="text-[14px] text-[#333333] leading-[1.6] mb-5">
                  {product.description}
                </p>

                <div className="pt-4 border-t border-[#d9d5cc] flex items-baseline justify-between">
                  <span className="text-[18px] text-[#1a1a1a]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[12px] text-[#6a6a6a]">
                    Incl. {product.gstPercentage}% GST
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#d9d5cc] h-11">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={isOutOfStock}
                      className="px-3 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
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
                      className="px-3 h-full text-[#333333] hover:text-[#1a1a1a] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className="btn-aesop flex-1 h-11 disabled:opacity-40"
                  >
                    {isOutOfStock ? 'Currently unavailable' : 'Add to cart'}
                  </button>
                </div>

                <Link
                  href={`/product/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="link-cta text-[13px]"
                >
                  View full specifications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
