'use client';

import React from 'react';
import { Globe, CreditCard, Monitor } from 'lucide-react';

const TICKER_ITEMS = [
  {
    icon: Globe,
    text: 'Free Delivery!',
  },
  {
    icon: CreditCard,
    text: 'Best Market Price',
  },
  {
    icon: Monitor,
    text: '6 months warranty',
  },
];

export default function TrustTickerStrip() {
  return (
    <div className="bg-white py-2.5 sm:py-3 border-y border-slate-100 overflow-hidden select-none">
      <div className="relative w-full overflow-hidden">
        {/* Infinite marquee ticker */}
        <div className="animate-marquee flex items-center gap-10 sm:gap-14 whitespace-nowrap text-[#15803d] font-semibold text-xs sm:text-[13px]">
          {/* Repeat multiple times for smooth continuous looping */}
          {[...Array(8)].map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              {TICKER_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${loopIdx}-${idx}`}
                    className="inline-flex items-center gap-2 hover:opacity-85 transition cursor-default"
                  >
                    <Icon className="w-4 h-4 stroke-[2] shrink-0 text-[#15803d]" />
                    <span className="tracking-wide font-medium sm:font-semibold">{item.text}</span>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
