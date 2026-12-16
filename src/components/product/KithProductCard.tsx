'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { PRODUCTS as STATIC_PRODUCTS } from '@/data/products';
import { useShop } from '@/context/ShopContext';

interface KithProductCardProps {
  product: Product;
}

export default function KithProductCard({ product }: KithProductCardProps) {
  const { addToCart, setQuickViewProduct, setIsDrawerOpen } = useShop();
  const [added, setAdded] = useState(false);
  const isOutOfStock = product.stock === 0;
  const secondImage = product.images[1] || product.images[0];
  const productHref = STATIC_PRODUCTS.some((p) => p.slug === product.slug)
    ? `/product/${product.slug}`
    : `/product/custom?slug=${encodeURIComponent(product.slug)}`;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setIsDrawerOpen(true);
    }, 300);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <article className="group relative flex flex-col font-sans">
      {/* 3:4 Portrait Image Container on #f4f4f4 with object-top for aligned full-garment framing */}
      <div className="relative aspect-[3/4] w-full bg-[#f4f4f4] overflow-hidden">
        <Link href={productHref} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover object-top transition-opacity duration-250 ${
              isOutOfStock ? 'opacity-60' : ''
            } ${product.images[1] ? 'group-hover:opacity-0' : ''}`}
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1440px) 25vw, 20vw"
          />
          {product.images[1] && (
            <Image
              src={secondImage}
              alt={`${product.name} alternate view`}
              fill
              className={`object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-250 ${
                isOutOfStock ? 'opacity-60' : ''
              }`}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1440px) 25vw, 20vw"
            />
          )}
        </Link>

        {/* Top-Left Status Label (Sold Out) */}
        {isOutOfStock && (
          <span className="absolute left-2 top-2 bg-[#ffffff] text-[#000000] text-[10px] font-medium uppercase tracking-[0.06em] px-2 py-1 z-10">
            Sold Out
          </span>
        )}

        {/* Top-Right Quick View Trigger */}
        <button
          type="button"
          onClick={handleQuickView}
          className="absolute right-2 top-2 bg-[#ffffff] text-[#000000] border border-[#e5e5e5] text-[10px] font-medium uppercase tracking-[0.06em] px-2.5 py-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-150 z-10 cursor-pointer hover:border-[#000000]"
        >
          Quick View
        </button>

        {/* Desktop Hover Add to Cart Bar */}
        {!isOutOfStock && (
          <div className="hidden lg:block absolute inset-x-0 bottom-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full h-10 bg-[#000000] text-[#ffffff] border border-[#000000] hover:bg-[#ffffff] hover:text-[#000000] text-[11px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              {added ? 'Added' : 'Add to cart'}
            </button>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="pt-2.5 space-y-1">
        <p className="text-[11px] text-[#6b6b6b] uppercase tracking-[0.04em] truncate">
          {product.brand}
        </p>
        <h3
          className={`text-[12px] sm:text-[13px] font-normal leading-[1.35] line-clamp-2 ${
            isOutOfStock ? 'text-[#a8a8a8]' : 'text-[#000000]'
          }`}
        >
          <Link
            href={productHref}
            className="hover:underline underline-offset-2"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-[12px] sm:text-[13px] font-normal text-[#000000]">
          ₹{product.price.toLocaleString('en-IN')}.00
        </p>

        {/* Mobile Add to Cart */}
        {!isOutOfStock && (
          <button
            type="button"
            onClick={handleAddToCart}
            className="lg:hidden w-full h-9 mt-2 bg-[#000000] text-[#ffffff] border border-[#000000] text-[11px] font-medium uppercase tracking-[0.06em] cursor-pointer"
          >
            {added ? 'Added' : 'Add to cart'}
          </button>
        )}
      </div>
    </article>
  );
}

