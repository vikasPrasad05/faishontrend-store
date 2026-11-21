'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Product, FilterState } from '@/types';
import { CATEGORIES } from '@/data/categories';
import ProductGrid from '@/components/product/ProductGrid';
import ProductFilters from '@/components/product/ProductFilters';
import ProductSort, { SortOption } from '@/components/product/ProductSort';
import {
  SlidersHorizontal,
  ChevronRight,
  Home,
  X,
  Layers,
} from 'lucide-react';

interface ProductListingViewProps {
  initialProducts: Product[];
  categorySlug?: string;
  categoryTitle?: string;
  categoryDescription?: string;
}

export default function ProductListingView({
  initialProducts,
  categorySlug,
  categoryTitle = 'All Industrial Tools & Machinery',
  categoryDescription = 'Browse India’s widest selection of authentic industrial tools, machines, accessories and workshop equipment.',
}: ProductListingViewProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(12);

  const initialFilterState: FilterState = {
    category: categorySlug,
    subcategory: undefined,
    brands: [],
    minPrice: 0,
    maxPrice: 50000,
    inStockOnly: false,
    gstRates: [],
    rating: null,
    powerSource: [],
  };

  const [filters, setFilters] = useState<FilterState>(initialFilterState);

  // Subcategories in this category if available
  const currentCategory = CATEGORIES.find(
    (c) => c.slug === categorySlug || c.subcategories.some((s) => s.slug === categorySlug)
  );

  // Filter & sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...initialProducts];

    // Filter by category or subcategory
    if (categorySlug) {
      result = result.filter(
        (p) =>
          p.category === categorySlug ||
          p.subcategory === categorySlug
      );
    }

    // Filter by subcategory filter state
    if (filters.subcategory) {
      result = result.filter((p) => p.subcategory === filters.subcategory);
    }

    // In Stock Only
    if (filters.inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    // Price Range
    result = result.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    // Brands
    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    // GST Rates
    if (filters.gstRates.length > 0) {
      result = result.filter((p) => filters.gstRates.includes(p.gstPercentage));
    }

    // Power Source
    if (filters.powerSource.length > 0) {
      result = result.filter((p) => p.powerSource && filters.powerSource.includes(p.powerSource));
    }

    // Minimum Rating
    if (filters.rating !== null) {
      result = result.filter((p) => p.rating >= (filters.rating || 0));
    }

    // Sorting
    switch (sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        result.sort((a, b) => {
          const discA = a.compareAtPrice ? (a.compareAtPrice - a.price) / a.compareAtPrice : 0;
          const discB = b.compareAtPrice ? (b.compareAtPrice - b.price) / b.compareAtPrice : 0;
          return discB - discA;
        });
        break;
      case 'featured':
      default:
        result.sort((a, b) => ((b.isFeatured || b.isBestSeller) ? 1 : 0) - ((a.isFeatured || a.isBestSeller) ? 1 : 0));
        break;
    }

    return result;
  }, [initialProducts, categorySlug, filters, sortOption]);

  const displayedProducts = filteredAndSortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedProducts.length;

  return (
    <div className="bg-slate-50 min-h-screen py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 sm:mb-6 flex-wrap">
          <Link href="/" className="hover:text-amber-600 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <Link href="/collections" className="hover:text-amber-600">
            Catalog
          </Link>
          {categorySlug && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-800 font-semibold capitalize">
                {categoryTitle}
              </span>
            </>
          )}
        </nav>

        {/* Category Header Banner */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-6 shadow-xs">
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
            {categoryTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
            {categoryDescription}
          </p>

          {/* Quick Subcategory Pills */}
          {currentCategory && currentCategory.subcategories.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400 self-center mr-1">
                Subcategories:
              </span>
              {currentCategory.subcategories.map((sub) => {
                const isSelected = filters.subcategory === sub.slug || categorySlug === sub.slug;
                return (
                  <Link
                    key={sub.id}
                    href={`/collections/${sub.slug}`}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {sub.name}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile Filter & Sort Control Bar */}
        <div className="lg:hidden flex items-center justify-between gap-3 mb-4 bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <SlidersHorizontal className="w-4 h-4 text-amber-600" />
            <span>Filters ({filteredAndSortedProducts.length})</span>
          </button>
          <div className="flex-1">
            <ProductSort currentSort={sortOption} onSortChange={setSortOption} />
          </div>
        </div>

        {/* Main Grid: Sidebar Filters on Left + Products on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Left Sidebar */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24">
            <ProductFilters
              filters={filters}
              onFilterChange={setFilters}
              onReset={() => setFilters(initialFilterState)}
              totalResults={filteredAndSortedProducts.length}
            />
          </div>

          {/* Right Product Section */}
          <div className="lg:col-span-9 space-y-4">
            {/* Desktop Sort & Result Count Bar */}
            <div className="hidden lg:flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-xs">
              <span className="text-xs font-semibold text-slate-600">
                Showing <strong className="text-slate-900">{displayedProducts.length}</strong> of{' '}
                <strong className="text-slate-900">{filteredAndSortedProducts.length}</strong> industrial tools
              </span>
              <ProductSort currentSort={sortOption} onSortChange={setSortOption} />
            </div>

            {/* Product Grid */}
            <ProductGrid products={displayedProducts} />

            {/* Load More Button */}
            {hasMore && (
              <div className="text-center pt-8 pb-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="bg-white hover:bg-slate-50 text-slate-900 font-bold border border-slate-300 hover:border-slate-800 px-8 py-3 rounded-xl text-xs transition shadow-xs inline-flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-amber-500" />
                  <span>Load More Tools ({filteredAndSortedProducts.length - displayedProducts.length} remaining)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Slide-over Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-y-auto">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">Filter Products</h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <ProductFilters
                filters={filters}
                onFilterChange={setFilters}
                onReset={() => setFilters(initialFilterState)}
                totalResults={filteredAndSortedProducts.length}
              />
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs transition"
              >
                Apply Filters ({filteredAndSortedProducts.length} items)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
