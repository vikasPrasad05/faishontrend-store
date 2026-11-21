'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import { ChevronLeft, ChevronRight, Flame, ArrowRight } from 'lucide-react';

export default function TopSellingScroll() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller || p.isFeatured).slice(0, 10);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-6 sm:py-8 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Red Active Tab Underline & Navigation arrows */}
        <div className="flex items-center justify-between border-b border-slate-200 mb-6">
          <div className="flex items-center gap-6">
            <div className="relative pb-2.5 text-xs sm:text-sm font-black uppercase tracking-wider text-slate-900 select-none">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 fill-[#E50914] text-[#E50914]" />
                Top Deals & Best Sellers
              </span>
              <div className="absolute -bottom-[1px] left-0 right-0 h-[3px] bg-[#E50914]" />
            </div>
          </div>

          <div className="flex items-center gap-3 pb-2">
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scroll('left')}
                className="w-8 h-8 rounded border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 hover:text-slate-950 transition cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                className="w-8 h-8 rounded border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 hover:text-slate-950 transition cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <Link
              href="/collections?bestsellers=true"
              className="text-xs font-bold text-slate-700 hover:text-[#E50914] flex items-center gap-1 transition"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Scrollable container / Flex row */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bestSellers.map((product) => (
            <div
              key={product.id}
              className="w-[260px] sm:w-[280px] shrink-0 snap-start flex flex-col"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
