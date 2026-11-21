'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Search, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

interface MobileBottomBarProps {
  onOpenCategories: () => void;
}

export default function MobileBottomBar({ onOpenCategories }: MobileBottomBarProps) {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsDrawerOpen } = useShop();

  // Don't render on checkout page or admin to avoid distractions
  if (pathname === '/checkout' || pathname?.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg md:hidden">
      <div className="grid grid-cols-5 h-14 items-center">
        {/* Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium transition ${
            pathname === '/' ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </Link>

        {/* Categories */}
        <button
          type="button"
          onClick={onOpenCategories}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-slate-600 hover:text-slate-900 transition"
        >
          <Grid className="w-5 h-5 mb-0.5" />
          <span>Categories</span>
        </button>

        {/* Search */}
        <Link
          href="/search"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium transition ${
            pathname === '/search' ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Search</span>
        </Link>

        {/* Wishlist */}
        <Link
          href="/account?tab=wishlist"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium relative transition ${
            pathname.includes('wishlist') ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Heart className="w-5 h-5 mb-0.5" />
          <span>Wishlist</span>
          {wishlist.length > 0 && (
            <span className="absolute top-1 right-5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </Link>

        {/* Cart */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-slate-600 hover:text-slate-900 relative transition"
        >
          <ShoppingBag className="w-5 h-5 mb-0.5" />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="absolute top-1 right-5 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[9px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
