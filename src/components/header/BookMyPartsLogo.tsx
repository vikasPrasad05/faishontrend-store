'use client';

import React from 'react';
import Link from 'next/link';

interface BookMyPartsLogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export default function BookMyPartsLogo({
  className = '',
  variant = 'dark',
}: BookMyPartsLogoProps) {
  const textColor = variant === 'light' ? 'text-[#f5f3ee]' : 'text-[#1a1a1a]';

  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-1.5 group select-none ${className}`}
      aria-label="FaishonTrend Homepage"
    >
      <span
        className={`font-editorial text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] leading-none ${textColor}`}
      >
        FaishonTrend
      </span>
      <span
        className={`text-[10px] tracking-[0.14em] uppercase opacity-60 leading-none ${textColor}`}
      >
        India
      </span>
    </Link>
  );
}
