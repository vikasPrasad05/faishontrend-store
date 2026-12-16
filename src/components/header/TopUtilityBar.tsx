'use client';

import React from 'react';
import Link from 'next/link';

export default function TopUtilityBar() {
  return (
    <div className="bg-[#ebe7df] text-[#333333] text-[12px] border-b border-[#d9d5cc] select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-9 flex items-center justify-between">
        <span className="text-[#6a6a6a] tracking-[0.02em]">
          Complimentary pan-India shipping on orders above ₹999.
        </span>

        <nav className="hidden sm:flex items-center gap-6 text-[#333333]">
          <Link
            href="/track-order"
            className="hover:underline underline-offset-4 decoration-1 transition-all"
          >
            Track order
          </Link>
          <Link
            href="/bulk-order"
            className="hover:underline underline-offset-4 decoration-1 transition-all"
          >
            Bulk &amp; B2B
          </Link>
          <Link
            href="/about"
            className="hover:underline underline-offset-4 decoration-1 transition-all"
          >
            About
          </Link>
        </nav>
      </div>
    </div>
  );
}
