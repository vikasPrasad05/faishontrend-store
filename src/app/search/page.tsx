'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import ProductCard from '@/components/product/ProductCard';
import ProductSort, { SortOption } from '@/components/product/ProductSort';
import { useShop } from '@/context/ShopContext';
import {
  Search,
  SlidersHorizontal,
  Home,
  ChevronRight,
  PackageX,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const { recentlyViewed } = useShop();

  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  // Filter products by query
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    let results = PRODUCTS.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (selectedBrand) {
      results = results.filter((p) => p.brand === selectedBrand);
    }

    switch (sortOption) {
      case 'price-asc':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        results.sort((a, b) => {
          const discA = a.compareAtPrice ? (a.compareAtPrice - a.price) / a.compareAtPrice : 0;
          const discB = b.compareAtPrice ? (b.compareAtPrice - b.price) / b.compareAtPrice : 0;
          return discB - discA;
        });
        break;
      default:
        break;
    }

    return results;
  }, [query, selectedBrand, sortOption]);

  // Matching categories
  const matchedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.name.toLowerCase().includes(q))
    );
  }, [query]);

  // Brands present in the results
  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    searchResults.forEach((p) => brandsSet.add(p.brand));
    return Array.from(brandsSet);
  }, [searchResults]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-amber-600 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-800 font-semibold">Search Results</span>
          {query && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-amber-700 font-bold">&ldquo;{query}&rdquo;</span>
            </>
          )}
        </nav>

        {/* Search Query Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Search Results for &ldquo;{query}&rdquo;
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Found <strong className="text-slate-900">{searchResults.length} industrial products</strong> matching your search query.
              </p>
            </div>

            {searchResults.length > 0 && (
              <ProductSort currentSort={sortOption} onSortChange={setSortOption} />
            )}
          </div>

          {/* Matched Categories Suggestions */}
          {matchedCategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400 mr-1">Matching Categories:</span>
              {matchedCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/collections/${c.slug}`}
                  className="text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 px-3 py-1.5 rounded-lg border border-amber-200 transition"
                >
                  {c.name} →
                </Link>
              ))}
            </div>
          )}

          {/* Brand Filter Pills */}
          {availableBrands.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400 mr-1">Filter Brand:</span>
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className={`text-xs px-2.5 py-1 rounded-md border font-semibold transition ${
                  selectedBrand === null
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                All Brands
              </button>
              {availableBrands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedBrand(selectedBrand === b ? null : b)}
                  className={`text-xs px-2.5 py-1 rounded-md border font-semibold transition ${
                    selectedBrand === b
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results Grid or Empty State */}
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
            <PackageX className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              No matching products found for &ldquo;{query}&rdquo;
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
              We couldn&apos;t find any items matching your exact search term. Try checking for spelling errors, using general keywords like &ldquo;grinder&rdquo; or browsing our categories below.
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {['Angle Grinder', 'Rotary Hammer', 'Air Compressor', 'ESAB Welder', 'Safety Shoes', 'Stanley Spanners'].map((k) => (
                <Link
                  key={k}
                  href={`/search?q=${encodeURIComponent(k)}`}
                  className="text-xs bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 px-3 py-1.5 rounded-full transition"
                >
                  {k}
                </Link>
              ))}
            </div>

            <Link
              href="/collections"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 transition"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">
              Recently Viewed Products
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recentlyViewed.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Searching industrial database...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
