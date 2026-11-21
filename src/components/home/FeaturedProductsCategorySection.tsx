'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AlignJustify } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/types';

type TabKey = 'hammers' | 'air-tools' | 'vacuum-cleaners' | 'saws';

interface FeaturedCategoryProduct {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  inStock: boolean;
  category: string;
  brand: string;
}

const PRODUCTS_BY_TAB: Record<TabKey, FeaturedCategoryProduct[]> = {
  hammers: [
    {
      id: 'kp-ht-mh1001',
      name: 'KP Tech Machinist Hammer HT-MH1001 | Forged Steel Head | Durable Handle | Ideal for Precision Metalworking & Shaping',
      slug: 'kp-tech-machinist-hammer-ht-mh1001',
      image: '/products/featured-category/machinist-hammer-1.jpg',
      price: 145,
      inStock: true,
      category: 'Hammers',
      brand: 'KP Tech',
    },
    {
      id: 'kp-ht-mh2001',
      name: 'KP Tech Machinist Hammer HT-MH2001 | Forged Steel Head | Durable Handle | Ideal for Precision Metalworking & Shaping',
      slug: 'kp-tech-machinist-hammer-ht-mh2001',
      image: '/products/featured-category/machinist-hammer-2.jpg',
      price: 165,
      inStock: true,
      category: 'Hammers',
      brand: 'KP Tech',
    },
    {
      id: 'kp-ht-mh5001',
      name: 'KP Tech Machinist Hammer HT-MH5001 | Forged Steel Head | Durable Handle | Ideal for Precision Metalworking & Shaping',
      slug: 'kp-tech-machinist-hammer-ht-mh5001',
      image: '/products/featured-category/machinist-hammer-3.jpg',
      price: 235,
      inStock: true,
      category: 'Hammers',
      brand: 'KP Tech',
    },
    {
      id: 'kp-ht-sh20001',
      name: 'KP Tech Stoning Hammer HT-SH20001 | Forged Steel Head | Durable Handle | Ideal for Shaping & Polishing Stone',
      slug: 'kp-tech-stoning-hammer-ht-sh20001',
      image: '/products/featured-category/stoning-hammer.jpg',
      price: 515,
      inStock: true,
      category: 'Hammers',
      brand: 'KP Tech',
    },
    {
      id: 'kp-ht-clh0801',
      name: 'KP Tech Claw Hammer HT-CLH0801 | Forged Steel Head | Comfortable Grip | Ideal for Driving Nails & General Carpentry',
      slug: 'kp-tech-claw-hammer-ht-clh0801',
      image: '/products/featured-category/claw-hammer.jpg',
      price: 215,
      inStock: true,
      category: 'Hammers',
      brand: 'KP Tech',
    },
  ],
  'air-tools': [
    {
      id: 'kp-air-impact-wrench',
      name: 'KP Tech Impact Wrench 950W | 2200 RPM | Heavy Duty Twin Hammer Mechanism | With 125mm Adaptor',
      slug: 'kp-tech-impact-wrench-950w',
      image: '/products/top-selling/impact-wrench.jpg',
      price: 4585,
      inStock: true,
      category: 'Air Tools and Compressors',
      brand: 'KP Tech',
    },
    {
      id: 'kp-air-compressor-24l',
      name: 'KP Tech Direct Drive Air Compressor 24L 2.0HP | 116 PSI | High Air Delivery & Quick Pressure Recovery',
      slug: 'kp-tech-direct-drive-air-compressor-24l',
      image: '/products/featured-category/air-compressor.jpg',
      price: 8950,
      inStock: true,
      category: 'Air Tools and Compressors',
      brand: 'KP Tech',
    },
    {
      id: 'kp-high-pressure-washer',
      name: 'KP Tech High Pressure Washer 1400W | Pressure: 110Bar (1600PSI) | With Auto Stop System & High-Pressure Hose',
      slug: 'kp-tech-high-pressure-washer-1400w',
      image: '/products/top-selling/pressure-washer.png',
      price: 5080,
      inStock: true,
      category: 'Air Tools and Compressors',
      brand: 'KP Tech',
    },
    {
      id: 'kp-air-die-grinder',
      name: 'KP Tech Angle Grinder 710W | 12000 RPM | Ergonomic Auxiliary Handle & Heavy Duty Metal Spindle',
      slug: 'kp-tech-angle-grinder-710w',
      image: '/products/top-selling/angle-grinder.jpg',
      price: 1872,
      inStock: true,
      category: 'Air Tools and Compressors',
      brand: 'KP Tech',
    },
    {
      id: 'kp-rotary-hammer',
      name: 'KP Tech Rotary Hammer 800W | SDS Plus Chuck | 3-Mode Drilling, Hammering & Chiseling with Carry Case',
      slug: 'kp-tech-rotary-hammer-800w',
      image: '/products/top-selling/rotary-hammer.jpg',
      price: 3450,
      inStock: true,
      category: 'Air Tools and Compressors',
      brand: 'KP Tech',
    },
  ],
  'vacuum-cleaners': [
    {
      id: 'kp-wet-dry-vacuum-40l',
      name: 'KP Tech Stainless Steel Industrial Vacuum Cleaner 40L | 1400W Wet & Dry Dual Function with Blower Port',
      slug: 'kp-tech-stainless-steel-industrial-vacuum-40l',
      image: '/products/featured-category/industrial-vacuum.jpg',
      price: 7890,
      inStock: true,
      category: 'Vacuum Cleaners',
      brand: 'KP Tech',
    },
    {
      id: 'kp-compact-blower-vacuum',
      name: 'KP Tech Electric Laminate Trimmer 500W | 33500 RPM | With 6mm & 1/4" Collets and Parallel Guide',
      slug: 'kp-tech-electric-laminate-trimmer-500w',
      image: '/products/top-selling/laminate-trimmer.jpg',
      price: 2657,
      inStock: true,
      category: 'Vacuum Cleaners',
      brand: 'KP Tech',
    },
    {
      id: 'kp-heat-gun-cleaner',
      name: 'KP Tech Heat Gun 2000W | Temp: 50°C/450°C/550°C | With 1pcs Scraper and 4 pcs Air Reduction Nozzles',
      slug: 'kp-tech-heat-gun-2000w',
      image: '/products/top-selling/heat-gun.jpg',
      price: 1243,
      inStock: true,
      category: 'Vacuum Cleaners',
      brand: 'KP Tech',
    },
    {
      id: 'kp-bench-grinder-cleaner',
      name: 'KP Tech Bench Grinder 150W | 2950 RPM | Heavy Cast Iron Base Including 1 Set Clear Eye Shields',
      slug: 'bench-grinder-150w-2950-rpm',
      image: '/products/top-selling/bench-grinder.jpg',
      price: 2350,
      inStock: true,
      category: 'Vacuum Cleaners',
      brand: 'KP Tech',
    },
    {
      id: 'kp-electric-drill-vacuum',
      name: 'KP Tech Electric Drill 500W | 10mm Keyless Chuck | Forward & Reverse Variable Speed for Metal & Wood',
      slug: 'kp-tech-electric-drill-500w',
      image: '/products/top-selling/electric-drill.jpg',
      price: 2030,
      inStock: true,
      category: 'Vacuum Cleaners',
      brand: 'KP Tech',
    },
  ],
  saws: [
    {
      id: 'kp-circular-saw-1400w',
      name: 'KP Tech Circular Saw 1400W | 185mm Blade Dia | 5300 RPM | Heavy Duty Steel Base Plate with Guide',
      slug: 'kp-tech-circular-saw-1400w',
      image: '/products/featured-category/circular-saw.jpg',
      price: 3850,
      inStock: true,
      category: 'Saws',
      brand: 'KP Tech',
    },
    {
      id: 'kp-cut-off-saw-2400w',
      name: 'KP Tech Heavy Cut-Off Saw 2400W | 355mm Disc | 3800 RPM Heavy Duty Metal Cutting Chopsaw',
      slug: 'kp-tech-cut-off-saw-2400w',
      image: '/products/featured-category/cut-off-saw.jpg',
      price: 6450,
      inStock: true,
      category: 'Saws',
      brand: 'KP Tech',
    },
    {
      id: 'kp-jig-saw-800w',
      name: 'KP Tech Jig Saw 800W | 4-Stage Orbital Action | Tool-Free Quick Blade Clamp with Dust Extraction Port',
      slug: 'kp-tech-jig-saw-800w',
      image: '/products/featured-category/jig-saw-800w.jpg',
      price: 2750,
      inStock: true,
      category: 'Saws',
      brand: 'KP Tech',
    },
    {
      id: 'kp-reciprocating-saw-1050w',
      name: 'KP Tech Reciprocating Saw 1050W | 2800 SPM | Quick Toolless Blade Change System for Metal & Wood',
      slug: 'kp-tech-reciprocating-saw-1050w',
      image: '/products/featured-category/reciprocating-saw.jpg',
      price: 4150,
      inStock: true,
      category: 'Saws',
      brand: 'KP Tech',
    },
    {
      id: 'kp-jig-saw-400w',
      name: 'KP Tech Compact Jig Saw 400W | 3000 RPM | Lock-On Switch & Adjustable Bevel Base 0-45 Degrees',
      slug: 'kp-tech-jig-saw-400w',
      image: '/products/top-selling/jig-saw.jpg',
      price: 1750,
      inStock: true,
      category: 'Saws',
      brand: 'KP Tech',
    },
  ],
};

const TABS: { id: TabKey; label: string }[] = [
  { id: 'hammers', label: 'Hammers' },
  { id: 'air-tools', label: 'Air Tools and Compressors' },
  { id: 'vacuum-cleaners', label: 'Vacuum Cleaners' },
  { id: 'saws', label: 'Saws' },
];

export default function FeaturedProductsCategorySection() {
  const [activeTab, setActiveTab] = useState<TabKey>('hammers');
  const { addToCart, addToast } = useShop();

  const currentProducts = PRODUCTS_BY_TAB[activeTab] || PRODUCTS_BY_TAB.hammers;

  const handleAddToCart = (item: FeaturedCategoryProduct) => {
    const productItem: Product = {
      id: item.id,
      sku: item.id.toUpperCase(),
      name: item.name,
      slug: item.slug,
      category: item.category,
      subcategory: activeTab,
      brand: item.brand,
      description: item.name,
      specifications: { Brand: item.brand, Category: item.category },
      images: [item.image],
      price: item.price,
      gstPercentage: 18,
      stock: item.inStock ? 25 : 0,
      rating: 4.8,
      reviewCount: 14,
      warranty: '6 Months Manufacturer Warranty',
      tags: [item.category, item.brand],
    };
    addToCart(productItem, 1);
    addToast(`${item.name.slice(0, 32)}... added to cart!`, 'success');
  };

  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-3 mb-6 sm:mb-8 gap-4">
          {/* Left Title with Red Accent Bar */}
          <div>
            <div className="w-12 h-[3px] bg-[#E50914] mb-2.5" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Featured products by category
            </h2>
          </div>

          {/* Right Tabs Navigation */}
          <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none pb-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="relative pb-1 group cursor-pointer transition-colors shrink-0"
                >
                  {/* Top red accent line indicator when active */}
                  {isActive && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#E50914] rounded-full" />
                  )}
                  <span
                    className={`text-xs sm:text-[13px] tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#E50914] font-bold'
                        : 'text-slate-800 font-medium group-hover:text-[#E50914]'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-Column Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {currentProducts.map((item) => (
            <div
              key={item.id}
              className="relative bg-white border border-slate-200/90 rounded-none hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between p-3.5 group"
            >
              {/* Product Image */}
              <Link
                href={`/product/${item.slug}`}
                className="relative w-full aspect-square flex items-center justify-center p-2 mb-2 group/img"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                />
              </Link>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between text-center">
                {/* Title */}
                <Link
                  href={`/product/${item.slug}`}
                  className="text-center text-[11px] sm:text-[11.5px] font-bold text-slate-800 leading-snug line-clamp-3 min-h-[46px] hover:text-[#E50914] transition px-0.5"
                  title={item.name}
                >
                  {item.name}
                </Link>

                {/* In Stock Indicator */}
                <div className="my-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold">
                  <AlignJustify className="w-3.5 h-3.5 stroke-[2.5] text-[#15803d]" />
                  <span className="text-[#15803d]">In stock</span>
                </div>

                {/* Pricing */}
                <div className="min-h-[28px] flex items-center justify-center gap-1">
                  <span className="text-xs sm:text-[12.5px] font-extrabold text-slate-900">
                    Rs. {item.price.toLocaleString('en-IN')}.00
                  </span>
                  <span className="text-[10px] font-normal text-slate-500">
                    inc. GST
                  </span>
                </div>

                {/* Add to Cart Action Button */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="w-full mt-3 py-2 px-3 rounded-full bg-[#1c1d1d] hover:bg-black text-white text-xs font-semibold shadow-xs hover:shadow transition-all duration-200 cursor-pointer active:scale-95"
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
