'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import ProductGrid from '@/components/product/ProductGrid';
import { ArrowRight, Wrench, Wind, ShieldCheck, Hammer } from 'lucide-react';

export default function CategoryShowcase() {
  const [activeTab, setActiveTab] = useState<'power-tools' | 'air-tools-compressors' | 'hand-tools' | 'safety'>('power-tools');

  const tabs = [
    { id: 'power-tools' as const, name: 'Power Tools', icon: Wrench, count: '30+ Models' },
    { id: 'air-tools-compressors' as const, name: 'Air Compressors & Pneumatics', icon: Wind, count: '10+ Models' },
    { id: 'hand-tools' as const, name: 'Hand Tools', icon: Hammer, count: '8+ Models' },
    { id: 'safety' as const, name: 'Safety & PPE', icon: ShieldCheck, count: '12+ Models' },
  ];

  const filteredProducts = PRODUCTS.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <section className="py-12 bg-slate-50/50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              Curated Industrial Catalog
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Products by Category
            </h2>
          </div>

          <Link
            href={`/collections/${activeTab}`}
            className="text-xs sm:text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5 self-start sm:self-auto transition"
          >
            <span>Explore All in {tabs.find((t) => t.id === activeTab)?.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shrink-0 border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{tab.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} />
      </div>
    </section>
  );
}
