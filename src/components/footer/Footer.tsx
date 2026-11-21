'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useShop } from '@/context/ShopContext';

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const { addToast } = useShop();

  if (pathname?.startsWith('/admin')) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    addToast('Thank you for subscribing to our newsletter!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#181818] text-[#b3b3b3] text-xs select-none relative">
      {/* Main Footer Content */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: About Us */}
          <div className="space-y-4">
            <h3 className="text-white text-[13px] sm:text-sm font-bold tracking-tight">
              About Us
            </h3>

            {/* BookMyParts Logo */}
            <Link href="/" className="inline-block group" aria-label="BookMyParts Home">
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  {/* BOOK */}
                  <span className="text-[#FFB800] font-black tracking-tight text-2xl font-sans uppercase leading-none">
                    BOOK
                  </span>
                  <span className="text-[#FFB800] text-[10px] font-bold align-top ml-0.5 leading-none">
                    ®
                  </span>

                  {/* my */}
                  <span
                    className="text-[#FFB800] text-xl font-bold italic lowercase -ml-0.5 mr-1 font-serif leading-none"
                    style={{ fontFamily: 'Georgia, "Brush Script MT", cursive, serif', transform: 'rotate(-6deg)' }}
                  >
                    my
                  </span>

                  {/* PARTS */}
                  <span className="text-[#FFB800] font-black tracking-tighter text-2xl font-sans uppercase leading-none">
                    PARTS
                  </span>
                  <span className="text-[#FFB800] text-[9px] font-bold align-top ml-0.5 leading-none">
                    .com
                  </span>
                </div>

                {/* Tagline */}
                <div className="flex items-center justify-end -mt-0.5">
                  <span
                    className="text-[#FFB800] text-[10px] italic font-medium tracking-normal leading-tight opacity-95"
                    style={{ fontFamily: 'Georgia, "Brush Script MT", cursive, serif' }}
                  >
                    just a click away
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-xs text-[#8f8f8f] leading-relaxed pt-1">
              Your online store for wide range to tools!
            </p>
          </div>

          {/* Column 2: Quick Help */}
          <div className="space-y-4">
            <h3 className="text-white text-[13px] sm:text-sm font-bold tracking-tight">
              Quick Help
            </h3>
            <ul className="space-y-2 text-xs text-[#a0a0a0]">
              <li>
                <Link href="/search" className="hover:text-white transition-colors">
                  Search
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-white transition-colors">
                  Return & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white transition-colors">
                  Shipping & Delivery Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div className="space-y-4">
            <h3 className="text-white text-[13px] sm:text-sm font-bold tracking-tight">
              Customer Support
            </h3>
            <ul className="space-y-2 text-xs text-[#a0a0a0]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white text-[13px] sm:text-sm font-bold tracking-tight">
              Newsletter
            </h3>
            <p className="text-xs text-[#8f8f8f] leading-relaxed">
              Subscribe to our newsletter and receive special offers
            </p>

            <form onSubmit={handleSubscribe} className="flex w-full pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full h-10 px-3.5 text-xs bg-[#242424] border border-[#383838] focus:border-slate-500 text-white rounded-l-xs focus:outline-none placeholder-[#6b6b6b]"
              />
              <button
                type="submit"
                className="h-10 px-5 bg-[#E50914] hover:bg-[#d00812] text-white font-bold text-xs rounded-r-xs transition-colors shrink-0 cursor-pointer active:scale-98"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Sub-footer / Copyright & Social Links */}
      <div className="border-t border-[#262626] py-5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-end gap-5 text-xs text-[#808080]">
          {/* Social Icons */}
          <div className="flex items-center gap-4 text-[#9c9c9c]">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>

          {/* Copyright Notice */}
          <div className="text-[11.5px] text-[#7a7a7a]">
            © 2026, BookMyParts - Your tool shop
          </div>
        </div>
      </div>
    </footer>
  );
}
