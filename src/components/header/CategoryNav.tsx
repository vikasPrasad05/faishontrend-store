'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface NavItem {
  id: string;
  name: string;
  href: string;
  leadLabel?: string;
  groups?: {
    heading: string;
    links: { name: string; href: string }[];
  }[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'shop-all',
    name: 'Shop all',
    href: '/collections',
  },
  {
    id: 't-shirts-polos',
    name: 'T-Shirts & Polos',
    href: '/collections/t-shirts-polos',
    leadLabel: 'Discover T-Shirts & Polos',
    groups: [
      {
        heading: 'Tops & Polos',
        links: [
          { name: 'Polo Shirts', href: '/collections/polos' },
          { name: 'Knit & Summer Tees', href: '/collections/knit-tees' },
          { name: 'Oversized & Graphic Tees', href: '/collections/oversized-tees' },
        ],
      },
      {
        heading: 'Knitwear',
        links: [
          { name: 'Ribbed Turtlenecks', href: '/collections/turtlenecks' },
          { name: 'All T-Shirts & Polos', href: '/collections/t-shirts-polos' },
        ],
      },
    ],
  },
  {
    id: 'shirts-overshirts',
    name: 'Shirts',
    href: '/collections/shirts-overshirts',
    leadLabel: 'Discover Shirts & Overshirts',
    groups: [
      {
        heading: 'Casual & Layering',
        links: [
          { name: 'Checked & Plaid Shirts', href: '/collections/checked-shirts' },
          { name: 'Textured & Linen Shirts', href: '/collections/textured-shirts' },
          { name: 'Summer Overshirts', href: '/collections/overshirts' },
          { name: 'Resort & Print Shirts', href: '/collections/resort-shirts' },
        ],
      },
    ],
  },
  {
    id: 'jackets-outerwear',
    name: 'Outerwear',
    href: '/collections/jackets-outerwear',
    leadLabel: 'Discover Outerwear',
    groups: [
      {
        heading: 'Jackets & Wraps',
        links: [
          { name: 'Casual Jackets', href: '/collections/casual-jackets' },
          { name: 'Kimonos & Wraps', href: '/collections/kimonos' },
        ],
      },
    ],
  },
  {
    id: 'denim-trousers',
    name: 'Jeans',
    href: '/collections/denim-trousers',
    leadLabel: 'Discover Jeans & Denim',
    groups: [
      {
        heading: 'Jeans & Fits',
        links: [
          { name: 'All Jeans', href: '/collections/denim-trousers' },
          { name: 'Straight & Relaxed Jeans', href: '/collections/denim-wear' },
          { name: 'Jeans & Outfit Sets', href: '/collections/casual-sets' },
        ],
      },
    ],
  },
  {
    id: 'formal-tailoring',
    name: 'Formal',
    href: '/collections/formal-tailoring',
    leadLabel: 'Discover Formal & Tailoring',
    groups: [
      {
        heading: 'Tailoring',
        links: [
          { name: 'Business & Dress Shirts', href: '/collections/business-shirts' },
          { name: 'Smart Casual Sets', href: '/collections/smart-casual' },
        ],
      },
    ],
  },
];

export default function CategoryNav() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeItem = NAV_ITEMS.find((item) => item.id === activeId && item.groups);

  return (
    <div
      className="relative hidden lg:block"
      onMouseLeave={() => setActiveId(null)}
    >
      <nav aria-label="Primary navigation" className="flex items-center gap-6 xl:gap-7">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveId(item.groups ? item.id : null)}
            >
              <Link
                href={item.href}
                onFocus={() => setActiveId(item.groups ? item.id : null)}
                className={`text-[14px] sm:text-[15px] tracking-[0.02em] py-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#1a1a1a] underline underline-offset-4 decoration-1'
                    : 'text-[#333333] hover:text-[#1a1a1a]'
                }`}
              >
                {item.name}
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Full-width Editorial Mega Panel */}
      {activeItem && activeItem.groups && (
        <div
          className="fixed left-0 right-0 bg-[#f5f3ee] border-t border-b border-[#d9d5cc] z-50 transition-all duration-200 ease-out"
          style={{ top: 'var(--header-bottom, 108px)' }}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-3 pr-6 border-r border-[#d9d5cc]">
                <Link
                  href={activeItem.href}
                  onClick={() => setActiveId(null)}
                  className="font-editorial text-2xl text-[#1a1a1a] hover:underline underline-offset-4 decoration-1 block mb-2"
                >
                  {activeItem.leadLabel || activeItem.name}
                </Link>
                <p className="text-[13px] text-[#6a6a6a] leading-relaxed">
                  Considered silhouettes crafted in breathable cotton, linen, and fine knitwear.
                </p>
              </div>

              <div className="col-span-9 grid grid-cols-3 gap-8">
                {activeItem.groups.map((group) => (
                  <div key={group.heading}>
                    <p className="text-[12px] text-[#6a6a6a] tracking-[0.02em] mb-3">
                      {group.heading}
                    </p>
                    <ul className="space-y-2.5">
                      {group.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            onClick={() => setActiveId(null)}
                            className="text-[14px] text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-[3px] decoration-1 transition-all"
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
