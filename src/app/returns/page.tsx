import React from 'react';
import Link from 'next/link';
import { RotateCcw, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ReturnsPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              Satisfaction Assurance
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              7-Day Industrial Return &amp; Replacement Policy
            </h1>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Eligibility for Replacement</h2>
            <p>
              We want you to procure tools with 100% peace of mind. If any product arrives damaged in transit, with defective parts, or differs from the ordered SKU, you are entitled to a free doorstep replacement within <strong>7 days of delivery</strong>.
            </p>

            <h2 className="text-base font-bold text-slate-900">2. Replacement Conditions</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Product must be in original condition with manufacturer serial number intact.</li>
              <li>Include all original accessories, collets, chuck keys, guards, and instruction booklets.</li>
              <li>Report transit damages within 48 hours of delivery with photographic evidence.</li>
            </ul>

            <h2 className="text-base font-bold text-slate-900">3. How to Initiate a Claim</h2>
            <p>
              Contact our national support desk at <a href="tel:18004197890" className="font-bold text-slate-900">1800-419-7890</a> or email <a href="mailto:support@induspro.in" className="font-mono text-amber-600 font-bold">support@induspro.in</a> with your Order ID. A reverse logistics pickup will be arranged at our cost.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
