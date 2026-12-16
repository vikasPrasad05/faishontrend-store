'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const LABELS_LIST = [
  {
    name: 'FaishonTrend Studio',
    note: 'Core cotton knitwear, tees, and tailored everyday essentials.',
    href: '/collections/t-shirts-polos',
  },
  {
    name: 'Calvornis',
    note: 'Structured jacquard-collar polos and smart casual silhouettes.',
    href: '/collections/polos',
  },
  {
    name: 'Vestige & Cahoot',
    note: 'Brushed cotton checks, linen overshirts, and utility outerwear.',
    href: '/collections/shirts-overshirts',
  },
];

export default function BrandShowcase() {
  return (
    <section className="bg-[#f5f3ee] border-b border-[#d9d5cc] py-16 lg:py-24 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
              Wholesale &amp; Boutique Desk
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2] mb-4">
              An end to aimless sourcing
            </h2>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[42ch] mb-6">
              For boutiques, stylists, and corporate teams seeking bulk garment quantities, custom sizing runs, and GST-compliant invoicing.
            </p>
            <Link href="/bulk-order" className="link-cta">
              <span>Consult our Bulk Desk</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-6 pb-3 border-b border-[#d9d5cc]">
              Curated Labels
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {LABELS_LIST.map((label) => (
                <Link
                  key={label.name}
                  href={label.href}
                  className="group border border-[#d9d5cc] bg-[#ffffff] p-6 flex flex-col justify-between min-h-[160px] hover:border-[#1a1a1a] transition-colors"
                >
                  <p className="font-editorial text-[22px] text-[#1a1a1a] group-hover:underline underline-offset-4">
                    {label.name}
                  </p>
                  <p className="text-[12px] text-[#6a6a6a] mt-4 leading-relaxed">
                    {label.note}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
