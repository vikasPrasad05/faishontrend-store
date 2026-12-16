'use client';

import React from 'react';

export default function TrustTickerStrip() {
  const items = [
    'Pan-India Industrial Dispatch',
    '100% GST Input Tax Credit',
    'Authorised OEM Procurement',
    '6-Month Standard Warranty',
  ];

  return (
    <div className="bg-[#ebe7df] border-b border-[#d9d5cc] py-3.5 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4 text-[12px] tracking-[0.04em] text-[#333333]">
        {items.map((item) => (
          <span key={item} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
