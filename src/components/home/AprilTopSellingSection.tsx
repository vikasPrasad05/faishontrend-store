'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/product/ProductCard';

export default function AprilTopSellingSection() {
  const { products } = useShop();
  const featured = products.slice(0, 4);

  return (
    <section className="bg-[#f5f3ee] border-b border-[#d9d5cc] py-16 lg:py-24 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#d9d5cc]">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
              New releases
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
              Latest arrivals
            </h2>
          </div>
          <Link href="/collections" className="link-cta">
            <span>Discover all</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
