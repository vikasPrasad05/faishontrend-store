'use client';

import React from 'react';
import { Truck, Tag, ShieldCheck, CreditCard } from 'lucide-react';

export default function BenefitsStrip() {
  const benefits = [
    {
      icon: Truck,
      title: 'Free Delivery Pan-India',
      description: 'Zero shipping fees on all qualifying orders above ₹999 with express tracking.',
      badge: 'On ₹999+',
    },
    {
      icon: Tag,
      title: 'Best Market Price',
      description: 'Direct OEM procurement pricing with 100% genuine GST tax invoices for ITC.',
      badge: 'Direct OEM',
    },
    {
      icon: ShieldCheck,
      title: '100% Brand Warranty',
      description: 'Authorized warranty honored across 1,200+ service centers nationwide.',
      badge: 'Authorized',
    },
    {
      icon: CreditCard,
      title: 'Secure Payment & COD',
      description: 'Pay safely via UPI, NetBanking, Corporate Cards, or Cash on Delivery.',
      badge: 'COD Available',
    },
  ];

  return (
    <div className="bg-white border-b border-slate-200 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 transition"
              >
                <div className="w-11 h-11 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {b.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
