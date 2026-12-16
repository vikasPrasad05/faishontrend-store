'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CATEGORY_TILES = [
  {
    name: 'T-Shirts & Polos',
    subtitle: 'Knit polos & summer tees',
    image: '/clothing/tshirts/tshirt-20.jpg',
    href: '/collections/t-shirts-polos',
  },
  {
    name: 'Shirts & Overshirts',
    subtitle: 'Checks, linen & weaves',
    image: '/clothing/menswear/menswear-18.jpg',
    href: '/collections/shirts-overshirts',
  },
  {
    name: 'Jackets & Outerwear',
    subtitle: 'Blousons & kimonos',
    image: '/clothing/menswear/menswear-25.jpg',
    href: '/collections/jackets-outerwear',
  },
  {
    name: 'Jeans',
    subtitle: 'Straight, wide & relaxed',
    image: '/clothing/menswear/menswear-03.jpg',
    href: '/collections/denim-trousers',
  },
  {
    name: 'Formal & Tailoring',
    subtitle: 'Poplin & smart casual',
    image: '/clothing/menswear/menswear-23.jpg',
    href: '/collections/formal-tailoring',
  },
  {
    name: 'Resort & Prints',
    subtitle: 'Camp-collar summer wear',
    image: '/clothing/menswear/menswear-33.jpg',
    href: '/collections/resort-shirts',
  },
];

export default function CategoriesGridSection() {
  return (
    <section className="bg-[#ebe7df] border-b border-[#d9d5cc] py-16 lg:py-24 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#d9d5cc]">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
              Catalogue index
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
              Discover by category
            </h2>
          </div>
          <Link href="/collections" className="link-cta">
            <span>View all categories</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>

        {/* Clean Portrait Category Tiles (all aligned in one line) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORY_TILES.map((cat) => (
            <Link key={cat.name} href={cat.href} className="group block">
              <div className="relative aspect-[3/4] w-full bg-[#f5f3ee] overflow-hidden mb-3">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
              <h3 className="text-[14px] text-[#1a1a1a] group-hover:underline underline-offset-4 decoration-1">
                {cat.name}
              </h3>
              <p className="text-[12px] text-[#6a6a6a] mt-0.5">{cat.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
