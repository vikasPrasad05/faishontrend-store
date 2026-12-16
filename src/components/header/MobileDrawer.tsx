'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, ChevronDown } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1a1a1a]/40 transition-opacity"
        onClick={onClose}
      />

      {/* Full-height Bone Panel */}
      <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-[#f5f3ee] border-r border-[#d9d5cc] flex flex-col z-50 overflow-y-auto">
        {/* Top bar */}
        <div className="px-6 h-14 border-b border-[#d9d5cc] flex items-center justify-between shrink-0">
          <BookMyPartsLogo />
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#1a1a1a] hover:opacity-70 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Navigation Accordion */}
        <div className="flex-1 px-6 py-6 divide-y divide-[#d9d5cc]">
          <Link
            href="/collections"
            onClick={onClose}
            className="block py-4 text-[15px] text-[#1a1a1a]"
          >
            Shop all equipment
          </Link>

          {CATEGORIES.map((cat) => {
            const isExpanded = expandedCategory === cat.id;
            return (
              <div key={cat.id} className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategory(isExpanded ? null : cat.id)
                  }
                  className="w-full py-3.5 flex items-center justify-between text-left text-[15px] text-[#1a1a1a] cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <span>{cat.name}</span>
                  <ChevronDown
                    className={`w-4 h-4 stroke-[1.5] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="pb-4 pl-3 space-y-2.5">
                    <Link
                      href={`/collections/${cat.slug}`}
                      onClick={onClose}
                      className="block text-[13px] text-[#1a1a1a] underline underline-offset-4"
                    >
                      View all {cat.name}
                    </Link>
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/collections/${sub.slug}`}
                        onClick={onClose}
                        className="block text-[13px] text-[#6a6a6a] hover:text-[#1a1a1a]"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-6 space-y-3.5">
            <Link
              href="/bulk-order"
              onClick={onClose}
              className="block text-[14px] text-[#333333] hover:text-[#1a1a1a]"
            >
              Bulk &amp; B2B consultation
            </Link>
            <Link
              href="/track-order"
              onClick={onClose}
              className="block text-[14px] text-[#333333] hover:text-[#1a1a1a]"
            >
              Track order
            </Link>
            <Link
              href="/account"
              onClick={onClose}
              className="block text-[14px] text-[#333333] hover:text-[#1a1a1a]"
            >
              {user ? `Account (${user.name.split(' ')[0]})` : 'Account'} · Saved ({wishlist.length}) · Cart ({cartCount})
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
