'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  ChevronDown,
  User,
  ShoppingCart,
} from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import SearchBar from './SearchBar';
import CategoryNav from './CategoryNav';
import BookMyPartsLogo from './BookMyPartsLogo';
import MegaMenu from './MegaMenu';
import MobileDrawer from './MobileDrawer';
import MobileBottomBar from './MobileBottomBar';
import { useShop } from '@/context/ShopContext';
import { usePathname } from 'next/navigation';

export default function MainHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const { cartCount, user, logout, setIsDrawerOpen } = useShop();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-40 bg-[#141414] shadow-md">
      {/* Top Utility Bar */}
      <TopUtilityBar />

      {/* Main Header Container */}
      <div className="bg-[#141414] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
          <div className="flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
            {/* Left: Mobile Menu Trigger, Logo, & All Categories Button */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-1.5 text-gray-200 hover:text-white rounded-lg focus:outline-none"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Book My Parts Brand Logo */}
              <BookMyPartsLogo />

              {/* Red Pill Button: All Categories */}
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className="bg-[#E50914] hover:bg-[#CC0812] text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full flex items-center gap-1.5 transition-all shadow-sm cursor-pointer select-none active:scale-95"
                  aria-expanded={isMegaMenuOpen}
                  aria-label="Toggle All Categories"
                >
                  <span>All Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isMegaMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Center: Search Bar */}
            <div className="hidden md:flex flex-1 justify-center max-w-xl lg:max-w-2xl px-2">
              <SearchBar />
            </div>

            {/* Right Action Icons: User Account & Cart */}
            <div className="flex items-center gap-4 sm:gap-6 shrink-0">
              {/* Account / User Icon */}
              <div
                className="relative"
                onMouseLeave={() => setIsAccountOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsAccountOpen(!isAccountOpen)}
                  onMouseEnter={() => setIsAccountOpen(true)}
                  className="text-white hover:text-gray-300 transition p-1 flex items-center justify-center cursor-pointer"
                  aria-label="User Account"
                >
                  <User className="w-6 h-6 stroke-[1.8]" />
                </button>

                {/* Account Dropdown */}
                {isAccountOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-lg shadow-2xl z-50 p-2 text-sm divide-y divide-slate-100 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="p-2">
                      <p className="text-xs text-slate-500">Welcome</p>
                      <p className="font-semibold text-slate-900 truncate">
                        {user ? user.name : 'Guest User'}
                      </p>
                    </div>
                    <div className="py-1">
                      <Link
                        href="/account?tab=profile"
                        onClick={() => setIsAccountOpen(false)}
                        className="block px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#E50914] rounded"
                      >
                        My Profile
                      </Link>
                      <Link
                        href="/account?tab=orders"
                        onClick={() => setIsAccountOpen(false)}
                        className="block px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#E50914] rounded"
                      >
                        Track Orders
                      </Link>
                      <Link
                        href="/bulk-order"
                        onClick={() => setIsAccountOpen(false)}
                        className="block px-3 py-1.5 text-xs font-semibold text-[#E50914] hover:bg-red-50 rounded"
                      >
                        Bulk Order / B2B Quotes
                      </Link>
                    </div>
                    <div className="pt-1">
                      {user ? (
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setIsAccountOpen(false);
                          }}
                          className="w-full text-left px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded font-medium"
                        >
                          Sign Out
                        </button>
                      ) : (
                        <Link
                          href="/account"
                          onClick={() => setIsAccountOpen(false)}
                          className="block w-full text-center px-3 py-1.5 text-xs bg-[#E50914] hover:bg-[#CC0812] text-white font-bold rounded transition"
                        >
                          Login / Register
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Shopping Cart Icon */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative text-white hover:text-gray-300 transition p-1 flex items-center justify-center cursor-pointer"
                aria-label={`Shopping Cart with ${cartCount} items`}
              >
                <ShoppingCart className="w-6 h-6 stroke-[1.8]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#E50914] text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar in 2nd row on mobile screens */}
          <div className="mt-3 md:hidden">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <CategoryNav />

      {/* MegaMenu Dropdown when 'All Categories' is active */}
      <div className="relative">
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Sticky Bottom Bar */}
      <MobileBottomBar onOpenCategories={() => setMobileMenuOpen(true)} />
    </header>
  );
}
