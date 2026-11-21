'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BannerItem {
  id: string;
  line1: string;
  line2: string;
  image: string;
  href: string;
  alt: string;
}

const BANNERS: BannerItem[] = [
  {
    id: 'cordless-tools',
    line1: 'CORDLESS',
    line2: 'TOOLS',
    image: '/banners/cordless-tools.jpg',
    href: '/collections/power-tools',
    alt: 'Cordless Industrial Power Tools',
  },
  {
    id: 'power-tools',
    line1: 'POWER',
    line2: 'TOOLS',
    image: '/banners/power-tools.jpg',
    href: '/collections/power-tools',
    alt: 'Heavy Duty Power Tools',
  },
  {
    id: 'hand-tools',
    line1: 'HAND',
    line2: 'TOOLS',
    image: '/banners/hand-tools.jpg',
    href: '/collections/hand-tools',
    alt: 'Mechanical Hand Tools',
  },
  {
    id: 'garden-tools',
    line1: 'GARDEN',
    line2: 'TOOLS',
    image: '/banners/garden-tools.jpg',
    href: '/collections/outdoor-tools',
    alt: 'Garden Pressure Washers and Outdoor Tools',
  },
  {
    id: 'safety-equipments',
    line1: 'SAFETY',
    line2: 'EQUIPMENTS',
    image: '/banners/safety-equipments.jpg',
    href: '/collections/safety',
    alt: 'Industrial Safety Equipment',
  },
];

export default function HeroCategoryBanners() {
  return (
    <section className="bg-white pt-3 sm:pt-4 pb-2 sm:pb-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {BANNERS.map((banner) => {
            const isLongWord = banner.line2 === 'EQUIPMENTS';
            return (
              <Link
                key={banner.id}
                href={banner.href}
                className="group relative block overflow-hidden rounded-xl shadow-xs border border-slate-200/60 aspect-[16/8.5] bg-slate-900 hover:shadow-md transition-all duration-300 select-none"
              >
                {/* Background Product Image */}
                <div className="absolute inset-0">
                  <Image
                    src={banner.image}
                    alt={banner.alt}
                    fill
                    priority
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Distressed Rugged Category Typography */}
                <div className="absolute inset-y-0 left-0 w-[55%] flex flex-col justify-center px-4 sm:px-5 lg:px-6 z-10 pointer-events-none">
                  <h3
                    className={`font-distressed text-white uppercase leading-[0.92] tracking-tight filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] ${
                      isLongWord
                        ? 'text-xl sm:text-2xl lg:text-[1.8rem] xl:text-[2.05rem]'
                        : 'text-2xl sm:text-3xl lg:text-[2.2rem] xl:text-[2.45rem]'
                    }`}
                  >
                    <span className="block">{banner.line1}</span>
                    <span className="block mt-0.5 sm:mt-1">{banner.line2}</span>
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
