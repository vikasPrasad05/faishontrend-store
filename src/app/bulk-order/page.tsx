'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import {
  FileText,
  Building2,
  Send,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Percent,
  Truck,
  Paperclip,
} from 'lucide-react';

function BulkOrderContent() {
  const searchParams = useSearchParams();
  const prefillSku = searchParams.get('sku') || '';
  const prefillProduct = searchParams.get('product') || '';
  const { addToast, addBulkQuote } = useShop();

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Vikas Sharma',
    company: 'Apex Precision Engineering Pvt Ltd',
    email: 'procurement@machineworks.in',
    phone: '+91 98230 44120',
    gstin: '27AABCA1234F1Z6',
    city: 'Pune',
    productRequirement: prefillProduct || (prefillSku ? `Tool Model / SKU: ${prefillSku}` : 'Bosch Heavy Angle Grinders (100mm) & Welding Machines'),
    quantity: '25 Units',
    message: 'Looking for best wholesale commercial pricing for plant expansion with 100% GST tax credit. Require delivery to Bhosari MIDC.',
    fileName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addBulkQuote({
      id: 'RFQ-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      gstin: formData.gstin,
      city: formData.city,
      productRequirement: formData.productRequirement,
      quantity: formData.quantity,
      message: formData.message,
      fileName: formData.fileName,
      status: 'Pending',
    });
    addToast('Bulk quote request submitted! Our B2B engineering team will respond within 4 hours.', 'success');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" />
            <span>Industrial B2B Procurement Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Request Bulk Wholesale Price Quote
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Supplying Indian fabrication plants, automotive OEM suppliers, civil contractors, and MRO teams with direct factory pricing and Input Tax Credit.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-xs">
            <Percent className="w-6 h-6 text-amber-500 mx-auto mb-2" />
            <h4 className="text-xs font-bold text-slate-900">Tiered Volume Pricing</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Special wholesale slabs for 10+ and 50+ units.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-xs">
            <FileCheck2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
            <h4 className="text-xs font-bold text-slate-900">100% ITC Claimable</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Formal GST Tax Invoices reflecting in GSTR-2B.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-xs">
            <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <h4 className="text-xs font-bold text-slate-900">Direct Factory Freight</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Palletized dispatch directly to plant site.</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                RFQ Quote Request Received!
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
                Our B2B key account manager has received your bill of materials for <strong>{formData.company}</strong>. We will email the formal stamped quotation within 4 working hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company / Organization Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Precision Engineering Works Ltd"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="procurement@company.com"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98230 00000"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company GST Number (GSTIN) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={15}
                    value={formData.gstin}
                    onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                    placeholder="e.g. 27AABCA1234F1Z6"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Delivery City / Industrial Area *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Sanand GIDC, Ahmedabad"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Product Requirement / SKUs Needed *
                </label>
                <input
                  type="text"
                  required
                  value={formData.productRequirement}
                  onChange={(e) => setFormData({ ...formData, productRequirement: e.target.value })}
                  placeholder="e.g. Bosch GWS 600 (100mm Grinder), ESAB ARC 200i, Stanley Sockets"
                  className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Estimated Order Quantity *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g. 50 units or 12 sets"
                    className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Upload BOQ / RFQ Excel or PDF (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="boqFile"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setFormData({ ...formData, fileName: file.name });
                      }}
                      className="hidden"
                    />
                    <label
                      htmlFor="boqFile"
                      className="w-full h-11 px-3 text-xs bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg flex items-center justify-between cursor-pointer text-slate-600 transition"
                    >
                      <span className="truncate">{formData.fileName || 'Attach Tender / Excel BOM'}</span>
                      <Paperclip className="w-4 h-4 text-slate-400" />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Technical Specifications / Delivery Deadline
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify any voltage ratings, delivery schedule requirements, or test certificates..."
                  className="w-full p-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 px-6 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Request Bulk Wholesale Price Quote</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 text-center pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Quotes provided within 4 working hours with stamped commercial proforma.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BulkOrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading B2B Quote Desk...</div>}>
      <BulkOrderContent />
    </Suspense>
  );
}
