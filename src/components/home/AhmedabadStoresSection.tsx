'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const AHMEDABAD_STORES = [
  {
    area: 'Kathwada',
    lines: [
      '15–16, Road Number 5',
      'Kathwada GIDC, Odhav Industrial Estate',
      'Ahmedabad, Gujarat 382350',
    ],
    phone: '+91 98250 43422',
    mapUrl: 'https://maps.google.com/?q=Kathwada+GIDC+Ahmedabad',
  },
  {
    area: 'Vatva',
    lines: [
      '42–43, Maruti Shopping Centre',
      'Ramol Chokdi, Phase IV, Vatva GIDC',
      'Ahmedabad, Gujarat 382445',
    ],
    phone: '+91 81540 11884',
    mapUrl: 'https://maps.google.com/?q=Vatva+GIDC+Phase+IV+Ahmedabad',
  },
  {
    area: 'Changodar',
    lines: [
      '23, Shree Sharan Business Park',
      'Sarkhej Bavla Rd, opp. Satyam Mall',
      'Changodar, Ahmedabad, Gujarat 382213',
    ],
    phone: '+91 81540 11883',
    mapUrl: 'https://maps.google.com/?q=Changodar+Industrial+Ahmedabad',
  },
];

export default function AhmedabadStoresSection() {
  return (
    <section className="bg-[#ebe7df] border-b border-[#d9d5cc] py-16 lg:py-24 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-12 pb-10 border-b border-[#d9d5cc]">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
              Our stores
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
              A tactile experience in Ahmedabad
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[52ch] mb-5">
              Visit our showrooms in Ahmedabad to experience seasonal fabrics in person, consult our styling team, and arrange immediate dispatch.
            </p>
            <div>
              <Link href="/contact" className="link-cta">
                <span>Contact our showrooms</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Store Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {AHMEDABAD_STORES.map((store) => (
            <div key={store.area} className="space-y-3">
              <h3 className="font-editorial text-[22px] text-[#1a1a1a]">
                {store.area}
              </h3>
              <div className="text-[13px] text-[#333333] leading-[1.65]">
                {store.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="text-[13px] text-[#6a6a6a] pt-1">{store.phone}</p>
              <a
                href={store.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-cta text-[13px] pt-1"
              >
                <span>View on map</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
