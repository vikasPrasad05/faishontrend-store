'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  X,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Truck,
  Phone,
  MapPin,
  FileText,
  User,
  Heart,
  ShoppingBag,
} from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { useShop } from '@/context/ShopContext';
import BookMyPartsLogo from './BookMyPartsLogo';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const { wishlist, cartCount, user } = useShop();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <BookMyPartsLogo />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User preview banner */}
        <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <User className="w-4 h-4 text-slate-500 shrink-0" />
            <span className="font-medium text-slate-800 truncate">
              {user ? user.name : 'Welcome, Industrial Guest'}
            </span>
          </div>
          <Link
            href="/account"
            onClick={onClose}
            className="text-amber-700 font-bold hover:underline shrink-0"
          >
            {user ? 'My Account' : 'Login'}
          </Link>
        </div>

        {/* Navigation Categories */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2">
          <div className="py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3">
            Product Categories
          </div>

          {CATEGORIES.map((cat) => {
            const isExpanded = expandedCategory === cat.id;
            return (
              <div key={cat.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-lg transition"
                >
                  <span>{cat.name}</span>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-amber-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-lg my-1">
                    <Link
                      href={`/collections/${cat.slug}`}
                      onClick={onClose}
                      className="block px-3 py-1.5 text-xs font-bold text-amber-600 hover:underline"
                    >
                      View All {cat.name} →
                    </Link>
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/collections/${sub.slug}`}
                        onClick={onClose}
                        className="block px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-white rounded transition"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Quick Services */}
          <div className="pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3">
            Quick Services
          </div>

          <div className="space-y-1">
            <Link
              href="/track-order"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition"
            >
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Track Your Order</span>
            </Link>
            <Link
              href="/bulk-order"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-amber-600 hover:bg-amber-50 rounded-lg transition"
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>Request Bulk RFQ Quote</span>
            </Link>
            <Link
              href="/stores"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition"
            >
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Experience Centers & Stores</span>
            </Link>
            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition"
            >
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>My Wishlist</span>
              </div>
              {wishlist.length > 0 && (
                <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition"
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-amber-600" />
                <span>Shopping Cart</span>
              </div>
              {cartCount > 0 && (
                <span className="text-xs bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Footer in Drawer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 text-slate-800 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Genuine GST Verified Tools</span>
          </div>
          <a
            href="tel:18004197890"
            className="flex items-center gap-2 text-slate-700 hover:text-amber-600"
          >
            <Phone className="w-3.5 h-3.5 text-amber-600" />
            <span>Toll-Free Helpline: 1800-419-7890</span>
          </a>
        </div>
      </div>
    </div>
  );
}
