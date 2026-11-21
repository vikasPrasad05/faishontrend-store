import React from 'react';

export default function TermsOfServicePage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Commercial Terms</span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">Terms of Service &amp; B2B Sale</h1>
          </div>
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>By placing an order on IndusPro Tools &amp; Machinery, you agree to comply with our commercial terms, warranties, and returns policy.</p>
            <h2 className="text-base font-bold text-slate-900">2. GST Tax Invoices</h2>
            <p>All prices displayed on IndusPro are retail inclusive of GST (18% or 28% according to HSN code). Customers claiming Input Tax Credit must supply an active, valid GSTIN at the time of order placement.</p>
            <h2 className="text-base font-bold text-slate-900">3. Industrial Tool Safety &amp; Usage</h2>
            <p>Users must adhere to all manufacturer operating manuals, wear certified eye protection and steel-toe safety shoes, and observe electrical grounding protocols during tool operation.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
