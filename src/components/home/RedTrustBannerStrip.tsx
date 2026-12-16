'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, FileCheck2, Truck, ArrowRight } from 'lucide-react';

const READING_ARTICLES = [
  {
    kicker: 'Five-minute read',
    title: 'Selecting breathable cotton weights for warm-weather knitwear',
    image: '/clothing/tshirts/tshirt-04.jpg',
    href: '/collections/t-shirts-polos',
  },
  {
    kicker: 'Four-minute read',
    title: 'Care and laundering notes for brushed flannel and linen overshirts',
    image: '/clothing/menswear/menswear-14.jpg',
    href: '/collections/shirts-overshirts',
  },
  {
    kicker: 'Six-minute read',
    title: 'Proportion and drape: pairing structured jackets with relaxed denim',
    image: '/clothing/menswear/menswear-12.jpg',
    href: '/collections/jackets-outerwear',
  },
];

export default function RedTrustBannerStrip() {
  return (
    <div className="bg-[#f5f3ee] select-none">
      {/* Recommended Reading */}
      <section className="border-b border-[#d9d5cc] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#d9d5cc]">
            <div>
              <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
                The Atelier Journal
              </p>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
                Recommended reading
              </h2>
            </div>
            <Link href="/about" className="link-cta">
              <span>Explore style notes</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {READING_ARTICLES.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-[#ebe7df] overflow-hidden mb-4">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="text-[12px] text-[#6a6a6a] mb-1.5">
                  {article.kicker}
                </p>
                <h3 className="text-[16px] text-[#1a1a1a] leading-[1.4] group-hover:underline underline-offset-4 decoration-1">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quote Block */}
      <section className="border-b border-[#d9d5cc] py-20 lg:py-28 bg-[#ebe7df]/40">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <blockquote className="font-editorial text-[26px] sm:text-[34px] text-[#1a1a1a] leading-[1.35] max-w-[34ch] mx-auto">
            &lsquo;Simplicity is the keynote of all true elegance.&rsquo;
          </blockquote>
          <p className="text-[13px] text-[#6a6a6a] mt-4 tracking-[0.02em]">
            Coco Chanel
          </p>
        </div>
      </section>

      {/* Service & Trust Strip */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#1a1a1a] stroke-[1.25] shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] text-[#1a1a1a]">
                  Authentic atelier garments
                </p>
                <p className="text-[12px] text-[#6a6a6a] mt-0.5">
                  Quality-checked fabrics and consistent sizing across every release.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
              <FileCheck2 className="w-5 h-5 text-[#1a1a1a] stroke-[1.25] shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] text-[#1a1a1a]">
                  7-day easy exchanges
                </p>
                <p className="text-[12px] text-[#6a6a6a] mt-0.5">
                  Hassle-free size exchanges and compliant GST invoicing.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
              <Truck className="w-5 h-5 text-[#1a1a1a] stroke-[1.25] shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] text-[#1a1a1a]">
                  Pan-India dispatch
                </p>
                <p className="text-[12px] text-[#6a6a6a] mt-0.5">
                  Complimentary shipping on orders above ₹999.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
