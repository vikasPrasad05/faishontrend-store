'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CATEGORIES } from '@/data/categories';
import ProductCard from '@/components/product/ProductCard';
import { useShop } from '@/context/ShopContext';
import { ArrowRight, Search } from 'lucide-react';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, recentlyViewed } = useShop();

  const [inputQuery, setInputQuery] = useState(query);
  const [sortOption, setSortOption] = useState<SortKey>('featured');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    let results = products.filter((p) => {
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
      default:
        break;
    }

    return results;
  }, [products, query, selectedBrand, sortOption]);

  const matchedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.name.toLowerCase().includes(q))
    );
  }, [query]);

  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    searchResults.forEach((p) => brandsSet.add(p.brand));
    return Array.from(brandsSet);
  }, [searchResults]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(inputQuery.trim())}`);
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Header & Search Input */}
      <section className="border-b border-[#d9d5cc] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
              Catalogue search
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[48px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em]">
              {query ? `Results for ‘${query}’` : 'Search the collection'}
            </h1>
            {query && (
              <p className="text-[14px] text-[#6a6a6a] mt-3">
                {searchResults.length} garment{searchResults.length === 1 ? '' : 's'} found.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="max-w-xl flex items-center gap-3">
            <div className="flex-1 flex items-center border-b border-[#1a1a1a] h-11">
              <Search className="w-4 h-4 text-[#6a6a6a] mr-2.5 stroke-[1.5]" />
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Search shirts, polos, jeans, jackets…"
                className="w-full bg-transparent text-[14px] text-[#1a1a1a] placeholder-[#6a6a6a] focus:outline-none focus-visible:outline-none"
              />
            </div>
            <button type="submit" className="btn-aesop h-11 px-6">
              Search
            </button>
          </form>

          {/* Matching Categories */}
          {matchedCategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#d9d5cc]">
              <span className="text-[12px] text-[#6a6a6a]">Matching categories:</span>
              {matchedCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/collections/${c.slug}`}
                  className="text-[12px] text-[#1a1a1a] border border-[#d9d5cc] bg-[#ffffff] px-3 py-1.5 hover:border-[#1a1a1a] transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}

          {/* Toolbar: Brand Filters & Sort */}
          {searchResults.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#d9d5cc]">
              <div className="flex flex-wrap items-center gap-2">
                {availableBrands.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSelectedBrand(null)}
                      className={`text-[12px] px-3 py-1.5 border transition-colors cursor-pointer ${
                        selectedBrand === null
                          ? 'bg-[#1a1a1a] text-[#f5f3ee] border-[#1a1a1a]'
                          : 'bg-transparent text-[#333333] border-[#d9d5cc] hover:border-[#1a1a1a]'
                      }`}
                    >
                      All labels
                    </button>
                    {availableBrands.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBrand(selectedBrand === b ? null : b)}
                        className={`text-[12px] px-3 py-1.5 border transition-colors cursor-pointer ${
                          selectedBrand === b
                            ? 'bg-[#1a1a1a] text-[#f5f3ee] border-[#1a1a1a]'
                            : 'bg-transparent text-[#333333] border-[#d9d5cc] hover:border-[#1a1a1a]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 text-[12px]">
                <span className="text-[#6a6a6a]">Sort by:</span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortKey)}
                  className="h-9 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results / Empty State */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-[#ffffff] border border-[#d9d5cc] p-10 sm:p-16 text-center space-y-6">
              <h2 className="font-editorial text-[28px] text-[#1a1a1a]">
                {query
                  ? `No garments found for ‘${query}’`
                  : 'Enter a keyword to explore the collection'}
              </h2>
              <p className="text-[14px] text-[#6a6a6a] max-w-[46ch] mx-auto leading-relaxed">
                Try searching by garment type, fabric, or label—or select from our popular categories below.
              </p>

              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                {[
                  'Polo Shirt',
                  'Checked Shirt',
                  'Jeans',
                  'Overshirt',
                  'Jacket',
                  'Formal Shirt',
                ].map((k) => (
                  <Link
                    key={k}
                    href={`/search?q=${encodeURIComponent(k)}`}
                    className="text-[13px] text-[#333333] border border-[#d9d5cc] px-4 py-2 hover:border-[#1a1a1a] hover:text-[#1a1a1a] transition-colors"
                  >
                    {k}
                  </Link>
                ))}
              </div>

              <div className="pt-4">
                <Link href="/collections" className="link-cta">
                  <span>Browse all collections</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>
              </div>
            </div>
          )}

          {/* Recently Viewed */}
          {recentlyViewed.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#d9d5cc]">
              <h2 className="font-editorial text-[28px] text-[#1a1a1a] mb-8">
                Recently viewed
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {recentlyViewed.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
          Searching collection…
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
