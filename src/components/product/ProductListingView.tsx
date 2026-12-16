'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Product, FilterState } from '@/types';
import { CATEGORIES, BRANDS } from '@/data/categories';
import { useShop } from '@/context/ShopContext';
import KithProductCard from '@/components/product/KithProductCard';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';

type SortOption = 'latest' | 'featured' | 'price-asc' | 'price-desc' | 'alpha-asc' | 'alpha-desc';

interface ProductListingViewProps {
  initialProducts: Product[];
  categorySlug?: string;
  categoryTitle?: string;
  categoryDescription?: string;
}

export default function ProductListingView({
  initialProducts,
  categorySlug,
  categoryTitle = 'All Collections',
  categoryDescription = 'Explore our curated wardrobe of cotton polos, casual shirts, outerwear, and denim jeans.',
}: ProductListingViewProps) {
  const { products: liveProducts } = useShop();
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('latest');
  const [visibleCount, setVisibleCount] = useState(15);

  // Accordion states inside Filter Drawer
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    sort: true,
    brand: true,
    availability: true,
    price: false,
    power: false,
  });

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

  const currentCategory = CATEGORIES.find(
    (c) =>
      c.slug === categorySlug ||
      c.subcategories.some((s) => s.slug === categorySlug)
  );

  const sourceProducts = liveProducts.length > 0 ? liveProducts : initialProducts;

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...sourceProducts];

    if (categorySlug) {
      result = result.filter(
        (p) => p.category === categorySlug || p.subcategory === categorySlug
      );
    }

    if (filters.subcategory) {
      result = result.filter((p) => p.subcategory === filters.subcategory);
    }

    if (filters.inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    result = result.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    if (filters.powerSource.length > 0) {
      result = result.filter(
        (p) => p.powerSource && filters.powerSource.includes(p.powerSource)
      );
    }

    switch (sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'alpha-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alpha-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'featured':
        result.sort(
          (a, b) =>
            (b.isFeatured || b.isBestSeller ? 1 : 0) -
            (a.isFeatured || a.isBestSeller ? 1 : 0)
        );
        break;
      case 'latest':
      default:
        // Keep natural array order so newly added products appear first at the top
        break;
    }

    return result;
  }, [sourceProducts, categorySlug, filters, sortOption]);

  const displayedProducts = filteredAndSortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedProducts.length;

  const activeFilterCount =
    filters.brands.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.maxPrice < 50000 ? 1 : 0) +
    filters.powerSource.length +
    (filters.subcategory ? 1 : 0);

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBrand = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const togglePowerSource = (ps: string) => {
    setFilters((prev) => ({
      ...prev,
      powerSource: prev.powerSource.includes(ps)
        ? prev.powerSource.filter((p) => p !== ps)
        : [...prev.powerSource, ps],
    }));
  };

  const handleReset = () => {
    setFilters(initialFilterState);
    setSortOption('latest');
  };

  return (
    <div className="bg-[#ffffff] text-[#000000] min-h-screen font-sans">
      {/* Collection Header (Kith 6.5 — Left aligned, no hero banner, Read more toggle) */}
      <section className="border-b border-[#e5e5e5]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 sm:py-8">
          {/* Small Uppercase Collection Breadcrumb Chips */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.06em] text-[#6b6b6b] mb-3">
            <Link href="/collections" className="hover:text-[#000000]">
              All Collections
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className={`hover:text-[#000000] ${
                  categorySlug === cat.slug ? 'text-[#000000] underline underline-offset-4' : ''
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <h1 className="text-[20px] sm:text-[24px] font-medium text-[#000000] tracking-normal mb-2">
            {categoryTitle}
          </h1>

          <div className="max-w-2xl">
            <p
              className={`text-[13px] sm:text-[14px] text-[#6b6b6b] leading-[1.45] ${
                descExpanded ? '' : 'line-clamp-2'
              }`}
            >
              {categoryDescription}
            </p>
            <button
              type="button"
              onClick={() => setDescExpanded(!descExpanded)}
              className="text-[12px] text-[#000000] underline underline-offset-2 mt-1 cursor-pointer"
            >
              {descExpanded ? 'Read less' : 'Read more'}
            </button>
          </div>

          {/* Subcategory Filter Chips if inside a category */}
          {currentCategory && currentCategory.subcategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#e5e5e5]">
              <Link
                href={`/collections/${currentCategory.slug}`}
                className={`text-[11px] uppercase tracking-[0.06em] px-3 py-1.5 border transition-colors ${
                  categorySlug === currentCategory.slug && !filters.subcategory
                    ? 'border-[#000000] bg-[#000000] text-[#ffffff]'
                    : 'border-[#e5e5e5] text-[#000000] hover:border-[#000000]'
                }`}
              >
                All {currentCategory.name}
              </Link>
              {currentCategory.subcategories.map((sub) => {
                const isSelected =
                  categorySlug === sub.slug || filters.subcategory === sub.slug;
                return (
                  <Link
                    key={sub.id}
                    href={`/collections/${sub.slug}`}
                    className={`text-[11px] uppercase tracking-[0.06em] px-3 py-1.5 border transition-colors ${
                      isSelected
                        ? 'border-[#000000] bg-[#000000] text-[#ffffff]'
                        : 'border-[#e5e5e5] text-[#000000] hover:border-[#000000]'
                    }`}
                  >
                    {sub.name}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Toolbar: Filter & Sort + Count */}
      <section className="border-b border-[#e5e5e5]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-12 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#000000] hover:underline underline-offset-4 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>
              Filter &amp; Sort{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </button>

          <span className="text-[12px] text-[#6b6b6b]">
            {filteredAndSortedProducts.length} Products
          </span>
        </div>
      </section>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="border-b border-[#e5e5e5]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-3 flex flex-wrap items-center gap-2">
          {filters.brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => toggleBrand(brand)}
              className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#000000] hover:border-[#000000] cursor-pointer"
            >
              <span>{brand}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          {filters.inStockOnly && (
            <button
              type="button"
              onClick={() => setFilters({ ...filters, inStockOnly: false })}
              className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#000000] hover:border-[#000000] cursor-pointer"
            >
              <span>Hide Sold Out</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {filters.powerSource.map((ps) => (
            <button
              key={ps}
              type="button"
              onClick={() => togglePowerSource(ps)}
              className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#000000] hover:border-[#000000] cursor-pointer"
            >
              <span>{ps}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="text-[11px] uppercase tracking-[0.04em] text-[#6b6b6b] underline underline-offset-2 ml-2 cursor-pointer"
          >
            Clear all
          </button>
          </div>
        </div>
      )}

      {/* Product Grid (matched to navbar container width) */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 sm:py-8">
        {displayedProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#e5e5e5]">
            <p className="text-[14px] text-[#000000] mb-2">No products found</p>
            <p className="text-[12px] text-[#6b6b6b] mb-6">
              Try adjusting or clearing your active filters.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="bg-[#000000] text-[#ffffff] px-6 h-10 text-[12px] font-medium uppercase tracking-[0.06em] cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 sm:gap-x-3 lg:gap-x-4 gap-y-8">
            {displayedProducts.map((product) => (
              <KithProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Load More (Infinite-style) */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 15)}
              className="bg-[#ffffff] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#ffffff] px-8 h-10 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              Load More ({filteredAndSortedProducts.length - visibleCount})
            </button>
          </div>
        )}
      </section>

      {/* Filter & Sort Slide-Over Drawer */}
      {filterDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="fixed inset-0 bg-[#000000]/40 transition-opacity"
            onClick={() => setFilterDrawerOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-[#ffffff] border-r border-[#e5e5e5] flex flex-col z-50">
            {/* Drawer Header */}
            <div className="px-6 h-14 border-b border-[#e5e5e5] flex items-center justify-between shrink-0">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#000000]">
                Filter &amp; Sort
              </span>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="p-1 text-[#000000] cursor-pointer"
                aria-label="Close filter drawer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Accordion Groups */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#e5e5e5]">
              {/* Sort By */}
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => toggleGroup('sort')}
                  className="w-full flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.04em] text-[#000000] cursor-pointer"
                >
                  <span>Sort By</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openGroups.sort ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openGroups.sort && (
                  <div className="mt-4 space-y-2.5 text-[13px]">
                    {[
                      { value: 'latest' as const, label: 'Latest Arrivals' },
                      { value: 'featured' as const, label: 'Featured' },
                      { value: 'price-asc' as const, label: 'Price: Low to High' },
                      { value: 'price-desc' as const, label: 'Price: High to Low' },
                      { value: 'alpha-asc' as const, label: 'Alphabetically: A–Z' },
                      { value: 'alpha-desc' as const, label: 'Alphabetically: Z–A' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className="flex items-center gap-2.5 cursor-pointer text-[#000000]"
                      >
                        <input
                          type="radio"
                          name="sort"
                          checked={sortOption === opt.value}
                          onChange={() => setSortOption(opt.value)}
                          className="accent-[#000000]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Availability */}
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => toggleGroup('availability')}
                  className="w-full flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.04em] text-[#000000] cursor-pointer"
                >
                  <span>Availability</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openGroups.availability ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openGroups.availability && (
                  <div className="mt-4">
                    <label className="flex items-center gap-2.5 text-[13px] text-[#000000] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.inStockOnly}
                        onChange={(e) =>
                          setFilters({ ...filters, inStockOnly: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#000000] rounded-none"
                      />
                      <span>Hide Sold Out Products</span>
                    </label>
                  </div>
                )}
              </div>

              {/* Brand */}
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => toggleGroup('brand')}
                  className="w-full flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.04em] text-[#000000] cursor-pointer"
                >
                  <span>Brand</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openGroups.brand ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openGroups.brand && (
                  <div className="mt-4 space-y-2.5 text-[13px]">
                    {BRANDS.map((brand) => (
                      <label
                        key={brand.name}
                        className="flex items-center gap-2.5 cursor-pointer text-[#000000]"
                      >
                        <input
                          type="checkbox"
                          checked={filters.brands.includes(brand.name)}
                          onChange={() => toggleBrand(brand.name)}
                          className="w-4 h-4 accent-[#000000] rounded-none"
                        />
                        <span>{brand.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Power Source */}
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => toggleGroup('power')}
                  className="w-full flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.04em] text-[#000000] cursor-pointer"
                >
                  <span>Fabric &amp; Fit</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openGroups.power ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openGroups.power && (
                  <div className="mt-4 space-y-2.5 text-[13px]">
                    {['Corded Electric', 'Cordless Battery', 'Pneumatic / Air', 'Manual'].map(
                      (ps) => (
                        <label
                          key={ps}
                          className="flex items-center gap-2.5 cursor-pointer text-[#000000]"
                        >
                          <input
                            type="checkbox"
                            checked={filters.powerSource.includes(ps)}
                            onChange={() => togglePowerSource(ps)}
                            className="w-4 h-4 accent-[#000000] rounded-none"
                          />
                          <span>{ps}</span>
                        </label>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Price Range */}
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => toggleGroup('price')}
                  className="w-full flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.04em] text-[#000000] cursor-pointer"
                >
                  <span>Price</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openGroups.price ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openGroups.price && (
                  <div className="mt-4 space-y-3">
                    <div className="flex justify-between text-[12px] text-[#6b6b6b]">
                      <span>₹0</span>
                      <span>Up to ₹{filters.maxPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={50000}
                      step={500}
                      value={filters.maxPrice}
                      onChange={(e) =>
                        setFilters({ ...filters, maxPrice: Number(e.target.value) })
                      }
                      className="w-full accent-[#000000]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="p-4 border-t border-[#e5e5e5] bg-[#ffffff] flex items-center justify-between gap-4 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="text-[12px] uppercase tracking-[0.04em] text-[#000000] underline underline-offset-4 cursor-pointer"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 h-10 bg-[#000000] text-[#ffffff] text-[12px] font-medium uppercase tracking-[0.06em] cursor-pointer"
              >
                Apply ({filteredAndSortedProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
