'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { VISUAL_CATEGORY_TILES } from '@/data/categories';
import { ArrowRight, Grid } from 'lucide-react';

export default function VisualCategoryTiles() {
  return (
    <section className="py-12 bg-slate-50/60 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <Grid className="w-3.5 h-3.5" />
              <span>Explore by Category</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Industrial Tool Categories
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs sm:text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5 transition"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
          {VISUAL_CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.slug}
              href={`/collections/${tile.slug}`}
              className="group bg-white rounded-xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 p-3 flex flex-col items-center text-center overflow-hidden"
            >
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-slate-50 overflow-hidden mb-2.5">
                <Image
                  src={tile.image}
                  alt={tile.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="80px"
                />
              </div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition leading-tight line-clamp-2">
                {tile.name}
              </h3>
              <span className="text-[10px] text-slate-400 mt-1 font-medium">
                {tile.count}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
