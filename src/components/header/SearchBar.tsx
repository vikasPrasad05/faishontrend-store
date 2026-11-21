'use client';

import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { X, ArrowRight, Package, Sparkles } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import { Product } from '@/types';

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const popularKeywords = [
    'Angle Grinder',
    'Rotary Hammer',
    'Air Compressor',
    'Safety Shoes',
    'Welding Machine',
    'Impact Wrench',
    'Blowers',
  ];

  const trimmed = query.trim().toLowerCase();

  const filteredProducts = useMemo<Product[]>(() => {
    if (trimmed.length < 2) return [];
    return PRODUCTS.filter((p) => {
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.sku.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
      );
    }).slice(0, 5);
  }, [trimmed]);

  const matchedCategories = useMemo<{ name: string; slug: string; parent?: string }[]>(() => {
    if (trimmed.length < 2) return [];
    const cMatches: { name: string; slug: string; parent?: string }[] = [];
    CATEGORIES.forEach((cat) => {
      if (cat.name.toLowerCase().includes(trimmed)) {
        cMatches.push({ name: cat.name, slug: cat.slug });
      }
      cat.subcategories.forEach((sub) => {
        if (sub.name.toLowerCase().includes(trimmed)) {
          cMatches.push({ name: sub.name, slug: sub.slug, parent: cat.name });
        }
      });
    });
    return cMatches.slice(0, 4);
  }, [trimmed]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl">
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <div className="relative flex items-center w-full bg-white rounded-md overflow-hidden shadow-sm">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search for products"
            className="w-full h-10 sm:h-11 pl-4 pr-10 text-sm bg-white text-slate-800 placeholder-slate-400 focus:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
              }}
              className="p-1 text-slate-400 hover:text-slate-600 mr-2 rounded"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Red Search Button with Text "Search" */}
          <button
            type="submit"
            className="h-8 sm:h-9 mr-1 px-5 sm:px-6 bg-[#E50914] hover:bg-[#CC0812] text-white font-bold text-xs sm:text-sm rounded transition shrink-0 flex items-center justify-center cursor-pointer shadow-xs"
            aria-label="Search"
          >
            Search
          </button>
        </div>
      </form>

      {/* Live Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-2xl z-50 overflow-hidden divide-y divide-slate-100 animate-in fade-in slide-in-from-top-1 duration-150">
          {query.trim().length >= 2 ? (
            <div>
              {/* Category suggestions */}
              {matchedCategories.length > 0 && (
                <div className="p-3 bg-slate-50/70">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Categories
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {matchedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/collections/${cat.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs font-medium bg-white hover:bg-red-50 text-slate-800 hover:text-red-600 px-3 py-1.5 rounded border border-slate-200 hover:border-red-200 flex items-center gap-1 transition"
                      >
                        <span>{cat.name}</span>
                        {cat.parent && <span className="text-slate-400">in {cat.parent}</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Product suggestions */}
              {filteredProducts.length > 0 ? (
                <div className="p-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2 py-1.5">
                    Matching Products ({filteredProducts.length})
                  </div>
                  <div className="space-y-1">
                    {filteredProducts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 group transition"
                      >
                        <div className="relative w-12 h-12 bg-slate-100 rounded border border-slate-200 overflow-hidden shrink-0">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            className="object-cover group-hover:scale-105 transition"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                              {p.sku}
                            </span>
                            <span className="text-xs text-red-600 font-medium">
                              {p.brand}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-900 truncate group-hover:text-red-600 transition">
                            {p.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-slate-900">
                              ₹{p.price.toLocaleString('en-IN')}
                            </span>
                            {p.compareAtPrice && (
                              <span className="text-slate-400 line-through text-[11px]">
                                ₹{p.compareAtPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-500 group-hover:translate-x-0.5 transition shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : matchedCategories.length === 0 ? (
                <div className="p-6 text-center text-slate-500">
                  <Package className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">No products matching &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-slate-400 mt-1">Try checking your spelling or searching by category like &ldquo;Grinders&rdquo; or &ldquo;Safety Shoes&rdquo;</p>
                </div>
              ) : null}

              {/* View all search results link */}
              <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">Press Enter to view all results</span>
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1"
                >
                  <span>See all results for &ldquo;{query}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-red-500" />
                <span>Popular Searches</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {popularKeywords.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item);
                      setIsOpen(true);
                    }}
                    className="text-xs bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-700 px-3 py-1.5 rounded-full transition"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
