import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | FaishonTrend India',
  description:
    'Learn about FaishonTrend, India’s considered menswear destination for breathable knitwear, tailored shirts, outerwear, and denim.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Hero */}
      <section className="border-b border-[#d9d5cc] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
            Our mission &amp; heritage
          </p>
          <h1 className="font-editorial text-[36px] sm:text-[48px] lg:text-[56px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em] max-w-[22ch] mb-6">
            Garments shaped for quiet, everyday confidence
          </h1>
          <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[54ch]">
            FaishonTrend was established to bring thoughtful proportion, natural fabrics, and calm minimal design to everyday menswear—from combed cotton polos and linen overshirts to straight-cut denim.
          </p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-[#ebe7df] border-b border-[#d9d5cc] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          <div className="space-y-3">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
              01 · MSME Focus
            </p>
            <h2 className="font-editorial text-[24px] font-normal text-[#1a1a1a]">
              Built for Indian industry
            </h2>
            <p className="text-[14px] text-[#333333] leading-[1.65]">
              Supporting boutiques, corporate teams, and individual wardrobes across India with consistent sizing and transparent pricing.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
              02 · Provenance
            </p>
            <h2 className="font-editorial text-[24px] font-normal text-[#1a1a1a]">
              Authentic atelier fabrics
            </h2>
            <p className="text-[14px] text-[#333333] leading-[1.65]">
              Every polo, shirt, jacket, and pair of jeans is crafted from quality-checked cotton, linen, and denim with 7-day easy exchanges.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
              03 · Fulfilment
            </p>
            <h2 className="font-editorial text-[24px] font-normal text-[#1a1a1a]">
              Pan-India dispatch
            </h2>
            <p className="text-[14px] text-[#333333] leading-[1.65]">
              With regional centres in Ahmedabad, Pune, Chennai, Bengaluru, and Delhi NCR, most garment orders arrive within 24 to 48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Story Row */}
      <section className="border-b border-[#d9d5cc] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
              The catalogue philosophy
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
              Crafted for everyday versatility
            </h2>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[48ch]">
              We believe getting dressed should feel calm and effortless. Instead of loud logos or fleeting trends, our collections focus on breathable weaves, clean tailoring, and versatile earth tones.
            </p>
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[48ch]">
              FaishonTrend brings together curated knitwear, casual shirting, outerwear, and denim—delivered directly to your doorstep with transparent GST invoicing.
            </p>
            <div className="pt-3">
              <Link href="/bulk-order" className="link-cta">
                <span>Partner with us for B2B supply</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] bg-[#ebe7df] overflow-hidden">
            <Image
              src="/clothing/menswear/menswear-12.jpg"
              alt="FaishonTrend seasonal menswear atelier"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Quiet Figures Bar */}
      <section className="py-16 lg:py-20 bg-[#ebe7df]/40">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="border-t border-[#d9d5cc] pt-5">
            <div className="font-editorial text-[36px] sm:text-[42px] text-[#1a1a1a] leading-none mb-2">
              50,000+
            </div>
            <div className="text-[12px] text-[#6a6a6a] tracking-[0.02em]">
              Deliveries completed
            </div>
          </div>
          <div className="border-t border-[#d9d5cc] pt-5">
            <div className="font-editorial text-[36px] sm:text-[42px] text-[#1a1a1a] leading-none mb-2">
              10,000+
            </div>
            <div className="text-[12px] text-[#6a6a6a] tracking-[0.02em]">
              Curated Styles
            </div>
          </div>
          <div className="border-t border-[#d9d5cc] pt-5">
            <div className="font-editorial text-[36px] sm:text-[42px] text-[#1a1a1a] leading-none mb-2">
              100%
            </div>
            <div className="text-[12px] text-[#6a6a6a] tracking-[0.02em]">
              GST compliant invoicing
            </div>
          </div>
          <div className="border-t border-[#d9d5cc] pt-5">
            <div className="font-editorial text-[36px] sm:text-[42px] text-[#1a1a1a] leading-none mb-2">
              5 Hubs
            </div>
            <div className="text-[12px] text-[#6a6a6a] tracking-[0.02em]">
              Regional supply centres
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
