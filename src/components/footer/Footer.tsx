'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import BookMyPartsLogo from '@/components/header/BookMyPartsLogo';

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const { addToast } = useShop();

  if (pathname?.startsWith('/admin')) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'warning');
      return;
    }
    if (!consent) {
      addToast('Please confirm your communication preference.', 'warning');
      return;
    }
    addToast('You have been subscribed to FaishonTrend dispatches.', 'success');
    setEmail('');
    setConsent(false);
  };

  return (
    <footer
      id="footer-navigation"
      className="bg-[#1a1a1a] text-[#f5f3ee] text-[13px] select-none"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Newsletter Column */}
          <div className="lg:col-span-5 space-y-5 lg:pr-12">
            <h3 className="text-[14px] font-medium text-[#f5f3ee] pb-3 border-b border-[#333333]">
              Subscribe to FaishonTrend communications
            </h3>
            <p className="text-[13px] text-[#b8b4ac] leading-relaxed">
              Receive occasional notes on seasonal collections, fabric care guides, and new arrivals.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address *"
                  aria-label="Email address"
                  className="flex-1 h-12 px-3 bg-transparent border border-[#555555] text-[#f5f3ee] placeholder-[#9a968e] text-[13px] focus:border-[#f5f3ee] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 px-6 bg-[#f5f3ee] text-[#1a1a1a] text-[13px] font-medium tracking-[0.04em] hover:bg-[#ebe7df] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </div>
              <label className="flex items-start gap-2.5 text-[12px] text-[#b8b4ac] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#f5f3ee] bg-transparent border border-[#555555] rounded-none"
                />
                <span>
                  Subscribe to receive technical notes and product announcements from FaishonTrend.
                </span>
              </label>
            </form>
          </div>

          {/* Orders & Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[14px] font-medium text-[#f5f3ee] pb-3 border-b border-[#333333]">
              Orders and support
            </h3>
            <ul className="space-y-2.5 text-[#b8b4ac]">
              <li>
                <Link href="/contact" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Track your order
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Shipping &amp; delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Returns &amp; cancellations
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  OEM warranty
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[14px] font-medium text-[#f5f3ee] pb-3 border-b border-[#333333]">
              About
            </h3>
            <ul className="space-y-2.5 text-[#b8b4ac]">
              <li>
                <Link href="/about" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Our story
                </Link>
              </li>
              <li>
                <Link href="/bulk-order" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Bulk &amp; B2B procurement
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Full catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Standards & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[14px] font-medium text-[#f5f3ee] pb-3 border-b border-[#333333]">
              Standards &amp; Policies
            </h3>
            <p className="text-[12px] text-[#b8b4ac] leading-relaxed">
              Every garment in our catalogue is crafted in breathable cotton, linen, and knitwear with compliant GST invoicing.
            </p>
            <ul className="space-y-2.5 text-[#b8b4ac] pt-1">
              <li>
                <Link href="/privacy" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#f5f3ee] hover:underline underline-offset-4">
                  Terms &amp; conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#333333]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <BookMyPartsLogo variant="light" />
            <span className="text-[12px] text-[#9a968e]">
              &copy; {new Date().getFullYear()} FaishonTrend India
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[12px] text-[#9a968e]">
            <span className="text-[#9a968e]">
              Ahmedabad · Pune · Chennai
            </span>
            <Link href="/search" className="hover:text-[#f5f3ee]">
              Search
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
