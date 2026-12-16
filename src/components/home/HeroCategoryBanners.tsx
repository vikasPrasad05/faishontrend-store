'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HeroCategoryBanners() {
  return (
    <div className="bg-[#f5f3ee]">
      {/* 1. Primary Hero Block (2-column editorial) */}
      <section className="border-b border-[#d9d5cc]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 px-6 lg:px-12 py-14 lg:py-24 flex flex-col justify-center">
            <p className="inline-block w-fit bg-[#1a1a1a] text-[#f5f3ee] px-2.5 py-1 text-[11px] tracking-[0.06em] uppercase mb-3">
              Seasonal wardrobe
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[48px] lg:text-[56px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em] mb-5">
              Garments shaped for quiet ease
            </h1>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[44ch] mb-8">
              A considered edit of breathable cotton polos, textured overshirts, and tailored menswear silhouettes—designed for enduring everyday wear.
            </p>
            <div>
              <Link href="/collections" className="link-cta">
                <span>Discover the collection</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>
          </div>

          {/* Right Editorial Photography (3:4 portrait frame so full jacket is visible) */}
          <div className="lg:col-span-6 bg-[#ebe7df] px-6 sm:px-12 py-10 lg:py-14 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-[3/4] bg-[#ebe7df] overflow-hidden">
              <Image
                src="/clothing/hero-editorial.jpg"
                alt="Olive corduroy overshirt with white tee and light blue denim"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Alternating Feature Row 1 (Image Left / Text Right) */}
      <section className="border-b border-[#d9d5cc]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 bg-[#ebe7df] px-6 sm:px-12 py-10 lg:py-14 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-[3/4] bg-[#ebe7df] overflow-hidden">
              <Image
                src="/clothing/tshirts/tshirt-10.jpg"
                alt="Jacquard collar embroidered polo shirt"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </div>
          <div className="lg:col-span-6 px-6 lg:px-12 py-14 lg:py-24">
            <p className="inline-block w-fit bg-[#1a1a1a] text-[#f5f3ee] px-2.5 py-1 text-[11px] tracking-[0.06em] uppercase mb-3">
              A curated selection
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2] mb-4">
              Knit Polos &amp; Summer Tees
            </h2>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[42ch] mb-6">
              Fine-gauge combed cotton polos, open-knit summer tees, and ribbed knitwear in calm earth and stone tones.
            </p>
            <Link href="/collections/t-shirts-polos" className="link-cta">
              <span>Discover T-Shirts &amp; Polos</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Alternating Feature Row 2 (Text Left / Image Right) */}
      <section className="border-b border-[#d9d5cc] bg-[#ebe7df]/30">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 px-6 lg:px-12 py-14 lg:py-24">
            <p className="inline-block w-fit bg-[#1a1a1a] text-[#f5f3ee] px-2.5 py-1 text-[11px] tracking-[0.06em] uppercase mb-3">
              Wardrobe essentials
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2] mb-4">
              Shirts, Overshirts &amp; Jeans
            </h2>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[42ch] mb-6">
              Soft-washed checked shirts, breathable linen overshirts, and straight-cut denim tailored for effortless proportion.
            </p>
            <Link href="/collections/shirts-overshirts" className="link-cta">
              <span>Explore Shirts &amp; Jeans</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 bg-[#ebe7df] px-6 sm:px-12 py-10 lg:py-14 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/5] bg-[#ebe7df] overflow-hidden">
              <Image
                src="/clothing/menswear/menswear-14.jpg"
                alt="Summer linen overshirt menswear look"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
