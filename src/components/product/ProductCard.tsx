'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { PRODUCTS as STATIC_PRODUCTS } from '@/data/products';
import { useShop } from '@/context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, setIsDrawerOpen } = useShop();
  const [adding, setAdding] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const secondImage = product.images[1] || product.images[0];
  const productHref = STATIC_PRODUCTS.some((p) => p.slug === product.slug)
    ? `/product/${product.slug}`
    : `/product/custom?slug=${encodeURIComponent(product.slug)}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => {
      setAdding(false);
      setIsDrawerOpen(true);
    }, 150);
  };

  return (
    <article className="group flex flex-col justify-between bg-transparent rounded-none">
      {/* Portrait Image Container (3:4, --color-bg-alt, object-top so tall garments align cleanly) */}
      <div>
        <div className="relative aspect-[3/4] w-full bg-[#ebe7df] overflow-hidden mb-4">
          <Link href={productHref} className="block w-full h-full">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className={`object-cover object-top transition-opacity duration-300 ${
                product.images[1] ? 'group-hover:opacity-0' : 'group-hover:scale-[1.02] transition-transform duration-500'
              }`}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            {product.images[1] && (
              <Image
                src={secondImage}
                alt={`${product.name} alternate view`}
                fill
                className="object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            )}
          </Link>

          {/* Subtle Action Triggers on Hover */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(product);
              }}
              className="w-8 h-8 bg-[#f5f3ee]/90 border border-[#d9d5cc] flex items-center justify-center text-[#1a1a1a] hover:bg-[#ffffff] transition-colors cursor-pointer"
              aria-label={inWishlist ? 'Remove from saved' : 'Save item'}
            >
              <Heart className={`w-3.5 h-3.5 stroke-[1.5] ${inWishlist ? 'fill-[#1a1a1a]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewProduct(product);
              }}
              className="w-8 h-8 bg-[#f5f3ee]/90 border border-[#d9d5cc] flex items-center justify-center text-[#1a1a1a] hover:bg-[#ffffff] transition-colors cursor-pointer"
              aria-label="Quick view"
            >
              <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </div>

          {isOutOfStock && (
            <div className="absolute inset-0 bg-[#f5f3ee]/75 flex items-center justify-center">
              <span className="text-[12px] tracking-[0.04em] text-[#1a1a1a] border border-[#1a1a1a] px-3 py-1.5 bg-[#f5f3ee]">
                Currently unavailable
              </span>
            </div>
          )}
        </div>

        {/* Muted Tag / Brand */}
        <p className="text-[12px] text-[#6a6a6a] tracking-[0.02em] mb-1">
          {product.brand} · {product.sku}
        </p>

        {/* Product Name (H3) */}
        <h3 className="text-[15px] sm:text-[16px] font-normal text-[#1a1a1a] leading-[1.35] mb-1.5">
          <Link
            href={productHref}
            className="hover:underline underline-offset-4 decoration-1 line-clamp-2"
          >
            {product.name}
          </Link>
        </h3>

        {/* One-line description */}
        <p className="text-[13px] text-[#6a6a6a] line-clamp-1 mb-3">
          {product.description || product.subcategory}
        </p>
      </div>

      {/* Price + Add to Cart */}
      <div className="pt-3 border-t border-[#d9d5cc] space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-[14px] text-[#1a1a1a]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[12px] text-[#6a6a6a]">
            Incl. {product.gstPercentage}% GST
          </span>
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={isOutOfStock || adding}
          className="btn-aesop w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isOutOfStock ? 'Unavailable' : adding ? 'Adding…' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
