'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Factory, Wrench, ShieldAlert } from 'lucide-react';

export default function AboutIntro() {
  return (
    <section className="py-14 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
              About IndusPro Tools & Machinery
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Powering India’s Manufacturing MSMEs with Direct Industrial Procurement
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              IndusPro was established to eliminate procurement bottlenecks for Indian workshop owners, fabrication facilities, maintenance contractors, and civil engineers. We supply authentic heavy-duty electric power tools, pneumatic compressors, cutting machines, hand tools, and ISI certified safety gear with complete traceability.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              By partnering directly with globally recognized brands like Bosch, Makita, DeWalt, Stanley, and ESAB, we guarantee transparent wholesale pricing, 100% genuine warranty registration, and instant GST input tax credit on every purchase.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-medium text-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero counterfeit tolerance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>GST Tax Invoicing on all orders</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pan-India warehouse dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Dedicated MRO engineering support</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 hover:text-amber-700 transition"
              >
                <span>Read our full company story & mission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-3xl font-black text-slate-950 mb-1">50,000+</div>
              <div className="text-xs font-bold text-slate-700">Orders Delivered</div>
              <div className="text-[11px] text-slate-400 mt-1">Across 18,000+ PIN codes</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-3xl font-black text-amber-500 mb-1">10,000+</div>
              <div className="text-xs font-bold text-slate-700">Industrial SKUs</div>
              <div className="text-[11px] text-slate-400 mt-1">Ready in stock</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-3xl font-black text-emerald-600 mb-1">100%</div>
              <div className="text-xs font-bold text-slate-700">GST Compliant</div>
              <div className="text-[11px] text-slate-400 mt-1">Instant ITC Invoices</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-3xl font-black text-blue-600 mb-1">5 Hubs</div>
              <div className="text-xs font-bold text-slate-700">Regional Centers</div>
              <div className="text-[11px] text-slate-400 mt-1">Same-day pickup available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
