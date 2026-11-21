'use client';

import React from 'react';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  Headphones,
  Award,
  FileCheck2,
} from 'lucide-react';

export default function IndustrialTrust() {
  const trustPillars = [
    {
      icon: ShieldCheck,
      title: '100% Genuine Products',
      description: 'Zero counterfeits. Sourced directly from manufacturers with verifiable serial numbers and warranty registration cards.',
    },
    {
      icon: CreditCard,
      title: 'Secure B2B Payment & COD',
      description: 'PCI-DSS compliant checkout with support for Corporate Credit Cards, NEFT/RTGS, UPI, and Cash on Delivery.',
    },
    {
      icon: Truck,
      title: 'Fast Pan-India Dispatch',
      description: 'Regional warehouses in Pune, Ahmedabad, Chennai, Bengaluru, and Delhi ensure 24 to 48-hour delivery across industrial zones.',
    },
    {
      icon: Headphones,
      title: 'Dedicated Engineering Support',
      description: 'Our technical specialists assist with tool sizing, CFM requirements, duty cycle calculation, and MRO procurement queries.',
    },
    {
      icon: Award,
      title: 'Manufacturer Warranty',
      description: 'Full official manufacturer warranty supported by 1,200+ authorized brand service centers across India.',
    },
    {
      icon: FileCheck2,
      title: 'Automated GST Tax Invoicing',
      description: 'Get automated Tax Invoices with your company GSTIN to seamlessly claim 100% Input Tax Credit (ITC) on all orders.',
    },
  ];

  return (
    <section className="py-14 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Why Indian MSMEs & Plants Trust IndusPro
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Built for Industrial Reliability & Compliance
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Every shipment is checked, documented with GST compliance, and packed in heavy corrugated industrial cartons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
