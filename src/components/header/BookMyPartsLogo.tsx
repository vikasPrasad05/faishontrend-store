'use client';

import React from 'react';
import Link from 'next/link';

export default function BookMyPartsLogo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center group select-none ${className}`} aria-label="Book My Parts Homepage">
      <div className="flex flex-col">
        <div className="flex items-baseline">
          {/* BOOK */}
          <span className="text-[#FFB800] font-black tracking-tight text-xl sm:text-2xl font-sans uppercase leading-none drop-shadow-xs">
            BOOK
          </span>
          <span className="text-[#FFB800] text-[10px] font-bold align-top ml-0.5 leading-none">
            ®
          </span>

          {/* my */}
          <span
            className="text-[#FFB800] text-lg sm:text-xl font-bold italic lowercase -ml-0.5 mr-0.5 font-serif leading-none"
            style={{ fontFamily: 'Georgia, "Brush Script MT", cursive, serif', transform: 'rotate(-6deg)' }}
          >
            my
          </span>

          {/* PARTS */}
          <span className="text-[#FFB800] font-black tracking-tighter text-xl sm:text-2xl font-sans uppercase leading-none drop-shadow-xs">
            PARTS
          </span>
        </div>

        {/* Tagline: just a click away */}
        <div className="flex items-center justify-end -mt-0.5">
          <span
            className="text-[#FFB800] text-[9px] sm:text-[10px] italic font-medium tracking-normal leading-tight opacity-95"
            style={{ fontFamily: 'Georgia, "Brush Script MT", cursive, serif' }}
          >
            just a click away
          </span>
        </div>
      </div>
    </Link>
  );
}
