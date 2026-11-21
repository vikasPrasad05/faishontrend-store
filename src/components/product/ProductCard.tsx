'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { Product } from '@/types';
import { useShop } from '@/context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, setIsDrawerOpen } = useShop();
  const [quantity, setQuantity] = useState(1);
  const inWishlist = isInWishlist(product.id);

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setIsDrawerOpen(true);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div className="group relative bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden">
      {/* Top Media Container */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden border-b border-slate-100">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          <span className="bg-[#E50914] text-white font-extrabold text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow-xs">
            SALE
          </span>
          {discountPercent > 0 && (
            <span className="bg-slate-900/90 text-white font-bold text-[9px] px-1.5 py-0.5 rounded">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Action icons (Wishlist & Quick View) */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={handleWishlistClick}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition shadow-sm ${
              inWishlist
                ? 'bg-rose-50 text-rose-600 border border-rose-200'
                : 'bg-white/90 hover:bg-white text-slate-600 hover:text-rose-600 border border-slate-200'
            }`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleQuickViewClick}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-600 hover:text-amber-600 border border-slate-200 flex items-center justify-center transition shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] flex items-center justify-center z-20">
            <span className="bg-slate-900 text-white font-bold text-xs px-3 py-1.5 rounded-md uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Body Content */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & SKU info */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-semibold text-amber-700 truncate max-w-[120px]">
              {product.brand}
            </span>
            <span className="font-mono text-slate-400 bg-slate-100 px-1 rounded text-[10px]">
              {product.sku}
            </span>
          </div>

          {/* Product Title */}
          <Link
            href={`/product/${product.slug}`}
            className="block text-xs sm:text-sm font-bold text-slate-900 hover:text-amber-600 transition line-clamp-2 leading-snug mb-1.5"
            title={product.name}
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-800">{product.rating}</span>
            <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        <div>
          {/* Price & GST */}
          <div className="pt-2 border-t border-slate-100 mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-black text-slate-950">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between mt-0.5">
              <span className="text-[10px] sm:text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                Incl. {product.gstPercentage}% GST
              </span>
              {isLowStock ? (
                <span className="text-[10px] text-amber-600 font-medium flex items-center gap-0.5">
                  <AlertTriangle className="w-3 h-3" /> Only {product.stock} left
                </span>
              ) : !isOutOfStock ? (
                <span className="text-[10px] text-slate-500 flex items-center gap-0.5">
                  <Check className="w-3 h-3 text-emerald-600" /> In Stock
                </span>
              ) : null}
            </div>
          </div>

          {/* Quantity Controls & Add to Cart button */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={isOutOfStock}
                className="p-1.5 hover:bg-slate-200 text-slate-600 disabled:opacity-40 transition"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-slate-800">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                disabled={isOutOfStock}
                className="p-1.5 hover:bg-slate-200 text-slate-600 disabled:opacity-40 transition"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={isOutOfStock}
              className="flex-1 h-9 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
