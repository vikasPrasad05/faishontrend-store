import React from 'react';
import Link from 'next/link';
import { Award, ShieldCheck, MapPin, Wrench } from 'lucide-react';

export default function WarrantyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              OEM Authorized Coverage
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Brand Warranty &amp; Service Network
            </h1>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Authentic Manufacturer Warranty</h2>
            <p>
              IndusPro is an authorized direct industrial distributor for Bosch Professional, Makita Industrial, DeWalt Heavy Duty, Stanley, and ESAB. Every tool sold comes with the complete official manufacturer warranty (ranging from 6 Months to 2 Years depending on tool category).
            </p>

            <h2 className="text-base font-bold text-slate-900">2. 1,200+ Service Centers Across India</h2>
            <p>
              Your IndusPro Tax Invoice serves as valid proof of purchase for warranty registration at any authorized brand service workshop across India.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs mb-1">Bosch Professional Hotline</span>
                <span className="font-mono text-xs text-slate-600">1800-425-8665</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs mb-1">Makita India Support</span>
                <span className="font-mono text-xs text-slate-600">080-6785-8000</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs mb-1">DeWalt &amp; Stanley Service</span>
                <span className="font-mono text-xs text-slate-600">1800-425-4554</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs mb-1">IndusPro Assisted Warranty Help</span>
                <span className="font-mono text-xs text-amber-600 font-bold">1800-419-7890</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
