'use client';

import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'discount';

interface ProductSortProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function ProductSort({ currentSort, onSortChange }: ProductSortProps) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-slate-500 font-medium hidden sm:inline flex items-center gap-1">
        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
        <span>Sort By:</span>
      </span>
      <select
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 cursor-pointer transition"
      >
        <option value="featured">Featured / Best Match</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Customer Rating</option>
        <option value="discount">Biggest Discount (%)</option>
      </select>
    </div>
  );
}
