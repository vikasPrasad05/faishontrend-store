'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

interface NavItem {
  id: string;
  name: string;
  href: string;
  badge?: string;
  subcategories?: { name: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'power-tools',
    name: 'POWER TOOLS',
    href: '/collections/power-tools',
    subcategories: [
      { name: 'Angle Grinders', href: '/collections/grinders' },
      { name: 'Rotary Hammers & SDS', href: '/collections/rotary-hammers' },
      { name: 'Circular & Mitre Saws', href: '/collections/saws' },
      { name: 'Impact Wrenches', href: '/collections/impact-wrenches' },
      { name: 'Demolition Breakers', href: '/collections/demolition-hammers' },
      { name: 'Marble Cutters', href: '/collections/marble-cutters' },
      { name: 'Polishers & Sanders', href: '/collections/polishers' },
      { name: 'Welding Machines', href: '/collections/welding-machines' },
    ],
  },
  {
    id: 'air-tools',
    name: 'AIR TOOLS/COMPRESSORS',
    href: '/collections/air-tools-compressors',
    subcategories: [
      { name: 'Silent Air Compressors', href: '/collections/air-compressors' },
      { name: 'Pneumatic Spray Guns', href: '/collections/air-spray-guns' },
      { name: 'Tire Inflating Guns', href: '/collections/air-tire-inflating-guns' },
      { name: 'Air Washing & Degreasing Guns', href: '/collections/air-washing-guns' },
    ],
  },
  {
    id: 'outdoor-tools',
    name: 'OUTDOOR TOOLS',
    href: '/collections/outdoor-tools',
    badge: 'TRENDING',
    subcategories: [
      { name: 'Electric Air Blowers', href: '/collections/air-blowers' },
      { name: 'High Pressure Washers', href: '/collections/pressure-washers' },
      { name: 'Wet & Dry Industrial Vacuums', href: '/collections/vacuum-cleaners' },
    ],
  },
  {
    id: 'hand-tools',
    name: 'HAND TOOLS',
    href: '/collections/hand-tools',
    subcategories: [
      { name: 'Combination Spanners & Sockets', href: '/collections/wrenches' },
      { name: 'Industrial Hammers & Sledges', href: '/collections/hammers' },
      { name: 'Circlip & Combination Pliers', href: '/collections/pliers' },
      { name: 'Bolt Cutters & Aviation Snips', href: '/collections/hand-cutting-tools' },
    ],
  },
  {
    id: 'safety',
    name: 'SAFETY',
    href: '/collections/safety',
    subcategories: [
      { name: 'Steel Toe Safety Shoes (ISI)', href: '/collections/safety-shoes' },
      { name: 'Industrial Helmets & Bump Caps', href: '/collections/safety' },
      { name: 'Heavy-Duty Cut Proof Gloves', href: '/collections/safety' },
      { name: 'Full Body Safety Harnesses', href: '/collections/safety' },
    ],
  },
];

export default function CategoryNav() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="relative bg-[#141414] text-white border-t border-[#262626] hidden md:block select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8 h-10 text-[12px] sm:text-[13px] font-bold tracking-wider">
          {NAV_ITEMS.map((item) => {
            const hasSub = item.subcategories && item.subcategories.length > 0;
            const isOpen = activeDropdown === item.id;

            return (
              <div
                key={item.id}
                className="relative flex items-center h-full group"
                onMouseEnter={() => setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* Red TRENDING Badge directly on top of OUTDOOR TOOLS */}
                {item.badge && (
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-[#E50914] text-white text-[8px] font-black uppercase px-1.5 py-0.2 rounded tracking-widest shadow-xs pointer-events-none whitespace-nowrap animate-pulse">
                    {item.badge}
                  </span>
                )}

                <Link
                  href={item.href}
                  className={`flex items-center gap-1 uppercase transition-colors py-1 ${
                    isOpen ? 'text-[#E50914]' : 'text-gray-100 hover:text-[#E50914]'
                  }`}
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 opacity-80 ${
                      isOpen ? 'rotate-180 text-[#E50914]' : ''
                    }`}
                  />
                </Link>

                {/* Subcategory Dropdown */}
                {hasSub && isOpen && (
                  <div className="absolute top-full left-0 mt-0 w-60 bg-white text-slate-900 border border-slate-200 rounded-b-lg shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="px-3 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      Popular {item.name}
                    </div>
                    {item.subcategories!.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-[#E50914] transition"
                      >
                        {sub.name}
                      </Link>
                    ))}
                    <div className="pt-1.5 px-3 border-t border-slate-100 mt-1">
                      <Link
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="text-[11px] font-bold text-[#E50914] hover:underline flex items-center justify-between"
                      >
                        <span>View All in {item.name}</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
