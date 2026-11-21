'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BrandItem {
  name: string;
  logo: string;
  href: string;
}

const BRANDS_LIST: BrandItem[] = [
  {
    name: 'KP Tech',
    logo: '/brands/kp-tech.svg',
    href: '/collections?brand=KP+Tech',
  },
  {
    name: 'Bosch',
    logo: '/brands/bosch.svg',
    href: '/collections?brand=Bosch',
  },
  {
    name: 'Agarson',
    logo: '/brands/agarson.svg',
    href: '/collections?brand=Agarson',
  },
];

export default function BrandShowcase() {
  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-slate-200 pb-3 mb-6 sm:mb-8">
          <div className="w-12 h-[3px] bg-[#E50914] mb-2.5" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Brands
          </h2>
        </div>

        {/* Brand Cards Grid */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {BRANDS_LIST.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="bg-white border border-slate-200/90 rounded-none hover:border-slate-300 hover:shadow-sm transition-all duration-200 w-[155px] sm:w-[190px] md:w-[205px] aspect-square flex items-center justify-center p-5 sm:p-6 group"
            >
              <div className="relative w-full h-14 sm:h-16 flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 155px, 205px"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
