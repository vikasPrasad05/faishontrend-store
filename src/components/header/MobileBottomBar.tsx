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

  if (pathname === '/checkout' || pathname?.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#f5f3ee] border-t border-[#d9d5cc] md:hidden">
      <div className="grid grid-cols-5 h-14 items-center">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center h-full text-[11px] transition-colors ${
            pathname === '/' ? 'text-[#1a1a1a] font-medium' : 'text-[#6a6a6a]'
          }`}
        >
          <Home className="w-4 h-4 mb-0.5 stroke-[1.5]" />
          <span>Home</span>
        </Link>

        <button
          type="button"
          onClick={onOpenCategories}
          className="flex flex-col items-center justify-center h-full text-[11px] text-[#6a6a6a] hover:text-[#1a1a1a] cursor-pointer"
        >
          <Grid className="w-4 h-4 mb-0.5 stroke-[1.5]" />
          <span>Catalogue</span>
        </button>

        <Link
          href="/search"
          className={`flex flex-col items-center justify-center h-full text-[11px] transition-colors ${
            pathname === '/search' ? 'text-[#1a1a1a] font-medium' : 'text-[#6a6a6a]'
          }`}
        >
          <Search className="w-4 h-4 mb-0.5 stroke-[1.5]" />
          <span>Search</span>
        </Link>

        <Link
          href="/account?tab=wishlist"
          className={`flex flex-col items-center justify-center h-full text-[11px] relative transition-colors ${
            pathname.includes('wishlist') ? 'text-[#1a1a1a] font-medium' : 'text-[#6a6a6a]'
          }`}
        >
          <Heart className="w-4 h-4 mb-0.5 stroke-[1.5]" />
          <span>Saved</span>
          {wishlist.length > 0 && (
            <span className="text-[9px] text-[#1a1a1a] ml-0.5">({wishlist.length})</span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="flex flex-col items-center justify-center h-full text-[11px] text-[#6a6a6a] hover:text-[#1a1a1a] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 mb-0.5 stroke-[1.5]" />
          <span>Cart ({cartCount})</span>
        </button>
      </div>
    </div>
  );
}
