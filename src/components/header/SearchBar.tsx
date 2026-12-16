'use client';

import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { X, Search } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { CATEGORIES } from '@/data/categories';
import { Product } from '@/types';

export default function SearchBar() {
  const router = useRouter();
  const { products } = useShop();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const popularKeywords = [
    'Polo Shirt',
    'Checked Shirt',
    'Jeans',
    'Overshirt',
    'Jacket',
    'Formal Shirt',
  ];

  const trimmed = query.trim().toLowerCase();

  const filteredProducts = useMemo<Product[]>(() => {
    if (trimmed.length < 2) return [];
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.sku.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
      );
    }).slice(0, 5);
  }, [trimmed, products]);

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
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xs lg:max-w-sm">
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <div className="relative flex items-center w-full border-b border-[#d9d5cc] focus-within:border-[#1a1a1a] transition-colors">
          <Search className="w-3.5 h-3.5 text-[#6a6a6a] shrink-0 mr-2 stroke-[1.5]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search…"
            aria-label="Search products"
            className="w-full h-9 text-[13px] bg-transparent text-[#1a1a1a] placeholder-[#6a6a6a] focus:outline-none focus-visible:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-[#6a6a6a] hover:text-[#1a1a1a] transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          )}
        </div>
      </form>

      {/* Search Overlay Dropdown */}
      {isOpen && (
        <div
          aria-live="polite"
          className="absolute right-0 top-full mt-2 w-[360px] sm:w-[440px] bg-[#ffffff] border border-[#d9d5cc] z-50 p-6"
        >
          {trimmed.length < 2 ? (
            <div>
              <p className="text-[12px] text-[#6a6a6a] tracking-[0.04em] mb-4">
                I&apos;m looking for…
              </p>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => {
                      setQuery(kw);
                      setIsOpen(false);
                      router.push(`/search?q=${encodeURIComponent(kw)}`);
                    }}
                    className="text-[13px] text-[#333333] border border-[#d9d5cc] px-3 py-1.5 hover:border-[#1a1a1a] hover:text-[#1a1a1a] transition-colors cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {matchedCategories.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
                    Categories
                  </p>
                  <div className="space-y-1.5">
                    {matchedCategories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/collections/${c.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block text-[13px] text-[#1a1a1a] hover:underline underline-offset-4"
                      >
                        {c.name}
                        {c.parent && (
                          <span className="text-[#6a6a6a] ml-1.5">in {c.parent}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-3">
                  Garments
                </p>
                {filteredProducts.length > 0 ? (
                  <div className="divide-y divide-[#d9d5cc]">
                    {filteredProducts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3.5 py-2.5 group"
                      >
                        <div className="relative w-11 h-11 bg-[#ebe7df] shrink-0 overflow-hidden">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="44px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] text-[#1a1a1a] truncate group-hover:underline underline-offset-4">
                            {p.name}
                          </p>
                          <p className="text-[12px] text-[#6a6a6a]">
                            {p.brand} · ₹{p.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-[13px] text-[#6a6a6a]">
                    No items found for &lsquo;{query}&rsquo;.
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[#d9d5cc] flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="link-cta text-[13px] cursor-pointer"
                >
                  View all results
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-[12px] text-[#6a6a6a] hover:text-[#1a1a1a] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
