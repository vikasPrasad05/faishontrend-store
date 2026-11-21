import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Legal &amp; Data Security</span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">Privacy Policy</h1>
          </div>
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
            <p>We collect essential commercial information including company name, GSTIN, registered billing address, delivery contact details, and order history strictly to fulfill industrial tool orders and comply with Indian GST laws.</p>
            <h2 className="text-base font-bold text-slate-900">2. Data Security &amp; Encryption</h2>
            <p>All sensitive checkout transmissions are protected with industry-standard 256-bit SSL encryption. We never store raw credit card numbers or UPI PINs on our servers.</p>
            <h2 className="text-base font-bold text-slate-900">3. Non-Disclosure</h2>
            <p>Your technical bills of materials (BOMs), RFQ quotes, and corporate purchase orders are strictly confidential and will never be shared with unauthorized third parties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
