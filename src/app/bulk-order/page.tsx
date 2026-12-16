'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { Paperclip } from 'lucide-react';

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
    productRequirement:
      prefillProduct ||
      (prefillSku
        ? `Style / SKU: ${prefillSku}`
        : 'Jacquard Collar Polos & Linen Summer Overshirts'),
    quantity: '50 Pieces',
    message:
      'Looking for wholesale boutique pricing with assorted sizes (S to XXL) and GST tax invoice.',
    fileName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addBulkQuote({
      id: 'RFQ-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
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
    addToast(
      'Bulk quote request submitted. Our B2B desk will respond within 4 working hours.',
      'success'
    );
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-[#d9d5cc] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
            Boutique &amp; Corporate Desk
          </p>
          <h1 className="font-editorial text-[36px] sm:text-[48px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em] mb-4 max-w-[20ch]">
            Request a bulk apparel quotation
          </h1>
          <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[52ch]">
            Supplying fashion boutiques, corporate teams, and hospitality groups with custom size runs, wholesale pricing, and 100% GST Input Tax Credit.
          </p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-[#ebe7df] border-b border-[#d9d5cc] py-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-[14px] font-medium text-[#1a1a1a] mb-1">
              Tiered volume pricing
            </h2>
            <p className="text-[13px] text-[#6a6a6a] leading-relaxed">
              Dedicated commercial slabs for orders exceeding 10 and 50 units.
            </p>
          </div>
          <div>
            <h2 className="text-[14px] font-medium text-[#1a1a1a] mb-1">
              100% ITC claimable
            </h2>
            <p className="text-[13px] text-[#6a6a6a] leading-relaxed">
              Formal GST tax invoices reflecting directly in GSTR-2B.
            </p>
          </div>
          <div>
            <h2 className="text-[14px] font-medium text-[#1a1a1a] mb-1">
              Direct plant freight
            </h2>
            <p className="text-[13px] text-[#6a6a6a] leading-relaxed">
              Palletised surface dispatch scheduled directly to your workshop gate.
            </p>
          </div>
        </div>
      </section>

      {/* RFQ Form */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-12">
            {submitted ? (
              <div className="py-10 space-y-5">
                <p className="text-[12px] tracking-[0.06em] uppercase text-[#4a5a3a]">
                  Inquiry received
                </p>
                <h2 className="font-editorial text-[32px] text-[#1a1a1a] leading-[1.2]">
                  Your RFQ has been logged
                </h2>
                <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[48ch]">
                  Our B2B key account manager has received the bill of materials for{' '}
                  <span className="text-[#1a1a1a] font-medium">{formData.company}</span>. A stamped commercial proforma will be dispatched within 4 working hours.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-aesop-ghost"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="pb-4 border-b border-[#d9d5cc]">
                  <h2 className="font-editorial text-[26px] text-[#1a1a1a]">
                    Organisation &amp; consignment details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Contact person name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Company or organisation name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Precision Engineering Works Ltd"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Business email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="procurement@company.com"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Phone or mobile number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98230 00000"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Company GST number (GSTIN) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={15}
                      value={formData.gstin}
                      onChange={(e) =>
                        setFormData({ ...formData, gstin: e.target.value.toUpperCase() })
                      }
                      placeholder="e.g. 27AABCA1234F1Z6"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Delivery city / industrial estate *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Sanand GIDC, Ahmedabad"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-2">
                    Product requirement / SKUs needed *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.productRequirement}
                    onChange={(e) =>
                      setFormData({ ...formData, productRequirement: e.target.value })
                    }
                    placeholder="e.g. Bosch GWS 600, ESAB ARC 200i, Stanley Sockets"
                    className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Estimated order quantity *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      placeholder="e.g. 50 units or 12 sets"
                      className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-2">
                      Attach BOQ / RFQ spreadsheet or PDF (optional)
                    </label>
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
                      className="w-full h-12 px-3 text-[13px] border border-[#d9d5cc] hover:border-[#1a1a1a] flex items-center justify-between cursor-pointer text-[#6a6a6a] transition-colors"
                    >
                      <span className="truncate">
                        {formData.fileName || 'Attach Tender / Excel BOM'}
                      </span>
                      <Paperclip className="w-4 h-4 stroke-[1.5]" />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-2">
                    Technical specifications or delivery schedule
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify voltage ratings, delivery schedule, or calibration certificates…"
                    className="w-full p-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button type="submit" className="btn-aesop">
                    Request wholesale quotation
                  </button>
                  <span className="text-[12px] text-[#6a6a6a]">
                    Stamped proforma issued within 4 working hours.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BulkOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
          Loading B2B quotation desk…
        </div>
      }
    >
      <BulkOrderContent />
    </Suspense>
  );
}
