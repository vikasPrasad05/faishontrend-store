'use client';

import React from 'react';
import { FilterState } from '@/types';
import { BRANDS, CATEGORIES } from '@/data/categories';
import { X, RotateCcw, Check } from 'lucide-react';

interface ProductFiltersProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  totalResults: number;
}

export default function ProductFilters({
  filters,
  onFilterChange,
  onReset,
  totalResults,
}: ProductFiltersProps) {
  const handleBrandToggle = (brandName: string) => {
    const isSelected = filters.brands.includes(brandName);
    const updated = isSelected
      ? filters.brands.filter((b) => b !== brandName)
      : [...filters.brands, brandName];
    onFilterChange({ ...filters, brands: updated });
  };

  const handleGstToggle = (rate: number) => {
    const isSelected = filters.gstRates.includes(rate);
    const updated = isSelected
      ? filters.gstRates.filter((r) => r !== rate)
      : [...filters.gstRates, rate];
    onFilterChange({ ...filters, gstRates: updated });
  };

  const handlePowerSourceToggle = (ps: string) => {
    const isSelected = filters.powerSource.includes(ps);
    const updated = isSelected
      ? filters.powerSource.filter((p) => p !== ps)
      : [...filters.powerSource, ps];
    onFilterChange({ ...filters, powerSource: updated });
  };

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.inStockOnly ||
    filters.minPrice > 0 ||
    filters.maxPrice < 50000 ||
    filters.gstRates.length > 0 ||
    filters.powerSource.length > 0 ||
    filters.rating !== null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">
            Filters
          </span>
          <span className="text-xs bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full">
            {totalResults} items
          </span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Stock Availability */}
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Availability
        </h4>
        <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onFilterChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
          />
          <span className="font-medium">In Stock Only (Ready for Dispatch)</span>
        </label>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Price Range (INR)
          </h4>
          <span className="text-xs font-mono font-bold text-amber-700">
            ₹{filters.minPrice} – ₹{filters.maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="50000"
          step="500"
          value={filters.maxPrice}
          onChange={(e) =>
            onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>₹0</span>
          <span>₹25,000</span>
          <span>₹50,000+</span>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Brand / Manufacturer
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {BRANDS.map((brand) => {
            const isChecked = filters.brands.includes(brand.name);
            return (
              <label
                key={brand.slug}
                className="flex items-center justify-between text-xs text-slate-700 cursor-pointer select-none hover:text-slate-950"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleBrandToggle(brand.name)}
                    className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                  />
                  <span>{brand.name}</span>
                </div>
                {isChecked && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </label>
            );
          })}
        </div>
      </div>

      {/* GST Rates */}
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          GST Tax Bracket
        </h4>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.gstRates.includes(18)}
              onChange={() => handleGstToggle(18)}
              className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
            />
            <span className="font-medium">18% GST (Tools & PPE)</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.gstRates.includes(28)}
              onChange={() => handleGstToggle(28)}
              className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
            />
            <span className="font-medium">28% GST (Compressors)</span>
          </label>
        </div>
      </div>

      {/* Power Source */}
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Power Source
        </h4>
        <div className="space-y-1.5">
          {['Corded Electric', 'Cordless / Battery', 'Pneumatic', 'Manual'].map((ps) => {
            const isChecked = filters.powerSource.includes(ps);
            return (
              <label
                key={ps}
                className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none hover:text-slate-950"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handlePowerSourceToggle(ps)}
                  className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                />
                <span>{ps}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Customer Rating
        </h4>
        <div className="flex gap-1.5">
          {[4, 4.5, 4.8].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() =>
                onFilterChange({
                  ...filters,
                  rating: filters.rating === stars ? null : stars,
                })
              }
              className={`text-xs px-2.5 py-1 rounded-md border font-semibold transition ${
                filters.rating === stars
                  ? 'bg-amber-500 text-slate-950 border-amber-500'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              ★ {stars}+
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
