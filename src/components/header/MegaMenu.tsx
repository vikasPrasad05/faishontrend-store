'use client';

import React from 'react';
import Link from 'next/link';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  const columns = [
    {
      heading: 'T-Shirts & Polos',
      links: [
        { name: 'Polo Shirts', href: '/collections/polos' },
        { name: 'Knit & Summer Tees', href: '/collections/knit-tees' },
        { name: 'Oversized & Graphic Tees', href: '/collections/oversized-tees' },
        { name: 'Ribbed Knitwear', href: '/collections/turtlenecks' },
      ],
    },
    {
      heading: 'Shirts & Outerwear',
      links: [
        { name: 'Checked & Plaid Shirts', href: '/collections/checked-shirts' },
        { name: 'Textured & Linen Shirts', href: '/collections/textured-shirts' },
        { name: 'Summer Overshirts', href: '/collections/overshirts' },
        { name: 'Casual Jackets', href: '/collections/casual-jackets' },
      ],
    },
    {
      heading: 'Jeans & Tailoring',
      links: [
        { name: 'All Jeans', href: '/collections/denim-trousers' },
        { name: 'Straight & Relaxed Jeans', href: '/collections/denim-wear' },
        { name: 'Jeans & Outfit Sets', href: '/collections/casual-sets' },
        { name: 'Business & Dress Shirts', href: '/collections/business-shirts' },
      ],
    },
    {
      heading: 'Client Services',
      links: [
        { name: 'Shop all collections', href: '/collections' },
        { name: 'Bulk & Corporate Desk', href: '/bulk-order' },
        { name: 'Track your order', href: '/track-order' },
        { name: 'Contact us', href: '/contact' },
      ],
    },
  ];

  return (
    <div
      className="absolute top-full left-0 w-full bg-[#f5f3ee] border-b border-[#d9d5cc] z-50 transition-all duration-200 ease-out"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-4 gap-8">
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-[12px] text-[#6a6a6a] tracking-[0.04em] mb-4 pb-2 border-b border-[#d9d5cc]">
                {col.heading}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-[14px] text-[#333333] hover:text-[#1a1a1a] hover:underline underline-offset-[3px] decoration-1"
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
  );
}
