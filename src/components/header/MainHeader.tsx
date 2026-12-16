'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, User, ShoppingCart } from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import SearchBar from './SearchBar';
import CategoryNav from './CategoryNav';
import BookMyPartsLogo from './BookMyPartsLogo';
import MobileDrawer from './MobileDrawer';
import MobileBottomBar from './MobileBottomBar';
import { useShop } from '@/context/ShopContext';
import { usePathname } from 'next/navigation';

export default function MainHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, user, logout, setIsDrawerOpen } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled ? 'bg-[#ffffff]' : 'bg-[#f5f3ee]'
      }`}
    >
      {/* Top Utility Bar */}
      <TopUtilityBar />

      {/* Main Header Container */}
      <div className="border-b border-[#d9d5cc]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-14 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Left: Mobile Trigger, Logo, Primary Nav */}
          <div className="flex items-center gap-5 lg:gap-10 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1 text-[#1a1a1a] hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            <BookMyPartsLogo />

            <CategoryNav />
          </div>

          {/* Right: Inline Search, Account, Cart */}
          <div className="flex items-center gap-6 shrink-0">
            <div className="hidden md:block w-48 lg:w-64">
              <SearchBar />
            </div>

            {/* Account Dropdown */}
            <div
              className="relative"
              onMouseLeave={() => setIsAccountOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                onMouseEnter={() => setIsAccountOpen(true)}
                className="text-[#1a1a1a] hover:opacity-70 transition-opacity cursor-pointer p-1.5 flex items-center justify-center"
                aria-expanded={isAccountOpen}
                aria-label="Account profile"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
              </button>

              {isAccountOpen && (
                <div className="absolute right-0 top-full mt-1 w-56 bg-[#ffffff] border border-[#d9d5cc] z-50 p-4 text-[13px]">
                  <div className="pb-3 mb-3 border-b border-[#d9d5cc]">
                    <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
                      Account
                    </p>
                    <p className="text-[#1a1a1a] mt-0.5 truncate">
                      {user ? user.name : 'Guest'}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Link
                      href="/account?tab=profile"
                      onClick={() => setIsAccountOpen(false)}
                      className="block text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-4"
                    >
                      Profile &amp; addresses
                    </Link>
                    <Link
                      href="/account?tab=orders"
                      onClick={() => setIsAccountOpen(false)}
                      className="block text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-4"
                    >
                      Orders &amp; tracking
                    </Link>
                    <Link
                      href="/account?tab=wishlist"
                      onClick={() => setIsAccountOpen(false)}
                      className="block text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-4"
                    >
                      Saved items
                    </Link>
                    <Link
                      href="/bulk-order"
                      onClick={() => setIsAccountOpen(false)}
                      className="block text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-4"
                    >
                      Bulk &amp; B2B desk
                    </Link>
                  </div>
                  {user ? (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setIsAccountOpen(false);
                      }}
                      className="mt-3 pt-3 border-t border-[#d9d5cc] w-full text-left text-[12px] text-[#8b2e2e] hover:underline cursor-pointer"
                    >
                      Sign out
                    </button>
                  ) : (
                    <Link
                      href="/account"
                      onClick={() => setIsAccountOpen(false)}
                      className="mt-3 pt-3 border-t border-[#d9d5cc] block text-[12px] text-[#1a1a1a] underline underline-offset-4"
                    >
                      Sign in / Register
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-live="polite"
              aria-label={`Cart with ${cartCount} items`}
              className="relative p-1.5 text-[#1a1a1a] hover:opacity-70 transition-opacity cursor-pointer flex items-center justify-center"
            >
              <ShoppingCart className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 text-[11px] font-medium leading-none text-[#8a5a1f]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Bottom Navigation */}
      <MobileBottomBar onOpenCategories={() => setMobileMenuOpen(true)} />
    </header>
  );
}
