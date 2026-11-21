'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface CategoryItem {
  id: string;
  name: string;
  image: string;
  href: string;
  badge?: 'NEW ARRIVAL' | 'NEW LOOK';
}

const CATEGORIES: CategoryItem[] = [
  // Row 1
  {
    id: 'saws',
    name: 'Saws',
    image: '/categories/power-tools/saws.jpg',
    href: '/collections/saws',
    badge: 'NEW ARRIVAL',
  },
  {
    id: 'grinders',
    name: 'Grinders',
    image: '/categories/power-tools/grinders.jpg',
    href: '/collections/grinders',
    badge: 'NEW ARRIVAL',
  },
  {
    id: 'marble-cutters',
    name: 'Marble Cutters',
    image: '/categories/power-tools/marble-cutters.jpg',
    href: '/collections/marble-cutters',
  },
  {
    id: 'core-cutters',
    name: 'Core Cutters',
    image: '/categories/power-tools/core-cutters.jpg',
    href: '/collections/core-cutters',
  },
  {
    id: 'rotary-hammers',
    name: 'Rotary Hammers',
    image: '/categories/power-tools/rotary-hammers.jpg',
    href: '/collections/rotary-hammers',
  },
  {
    id: 'impact-wrenches',
    name: 'Impact Wrenches',
    image: '/categories/power-tools/impact-wrenches.jpg',
    href: '/collections/impact-wrenches',
  },

  // Row 2
  {
    id: 'demolition-hammers',
    name: 'Demolition Hammers',
    image: '/categories/power-tools/demolition-hammers.jpg',
    href: '/collections/demolition-hammers',
    badge: 'NEW LOOK',
  },
  {
    id: 'polishers',
    name: 'Polishers',
    image: '/categories/power-tools/polishers.jpg',
    href: '/collections/polishers',
    badge: 'NEW LOOK',
  },
  {
    id: 'trimmers',
    name: 'Trimmers',
    image: '/categories/power-tools/trimmers.jpg',
    href: '/collections/trimmers',
  },
  {
    id: 'routers',
    name: 'Routers',
    image: '/categories/power-tools/routers.jpg',
    href: '/collections/routers',
  },
  {
    id: 'sanders',
    name: 'Sanders',
    image: '/categories/power-tools/sanders.jpg',
    href: '/collections/sanders',
  },
  {
    id: 'heat-guns',
    name: 'Heat Guns',
    image: '/categories/power-tools/heat-guns.jpg',
    href: '/collections/heat-guns',
  },

  // Row 3
  {
    id: 'welding-machines',
    name: 'Welding Machines',
    image: '/categories/power-tools/welding-machines.jpg',
    href: '/collections/welding-machines',
  },
  {
    id: 'drill-press',
    name: 'Drill Press',
    image: '/categories/power-tools/drill-press.jpg',
    href: '/collections/drills',
  },
];

export default function CategoriesGridSection() {
  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-slate-200 pb-3 mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Categories
            </h2>
          </div>

          {/* Active Tab / Category Link */}
          <div className="relative pb-1">
            {/* Top decorative arch/accent */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#E50914] rounded-full" />
            <span className="text-xs sm:text-sm font-bold text-[#E50914] tracking-wide cursor-pointer hover:underline">
              Power Tools
            </span>
          </div>
        </div>

        {/* 6-Column Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="relative bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-between p-3 group"
            >
              {/* Badge Ribbon */}
              {category.badge && (
                <div className="absolute top-2 left-2 z-10 pointer-events-none">
                  <span className="bg-[#E50914] text-white text-[8px] sm:text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 shadow-xs -rotate-12 transform origin-top-left inline-block">
                    {category.badge}
                  </span>
                </div>
              )}

              {/* Category Image */}
              <div className="relative w-full aspect-square flex items-center justify-center p-2 mb-2">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                />
              </div>

              {/* Category Name */}
              <span className="text-center text-xs sm:text-[12.5px] font-medium text-slate-800 group-hover:text-[#E50914] transition-colors leading-tight line-clamp-1">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
