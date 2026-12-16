'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function OrderSuccessContent() {
  const [orderId, setOrderId] = useState('FT-89412');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const id = new URLSearchParams(window.location.search).get('orderId');
      if (id) setOrderId(id);
    }
  }, []);

  return (
    <div className="bg-[#f5f3ee] min-h-screen py-16 lg:py-24">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-[#ffffff] border border-[#d9d5cc] p-8 sm:p-12 space-y-8">
          <div className="pb-6 border-b border-[#d9d5cc]">
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#4a5a3a] mb-3">
              Order confirmed
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-normal text-[#1a1a1a] leading-[1.15]">
              Thank you for your order
            </h1>
            <p className="text-[14px] text-[#333333] leading-[1.6] mt-3">
              Your garments are being prepared for dispatch. A formal GST tax invoice and tracking details have been generated.
            </p>
          </div>

          <div className="bg-[#ebe7df]/60 border border-[#d9d5cc] p-6 space-y-3 text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#6a6a6a]">Order ID</span>
              <span className="font-medium text-[#1a1a1a]">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6a6a6a]">Status</span>
              <span className="text-[#4a5a3a]">Processing for dispatch</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6a6a6a]">Logistics Partner</span>
              <span className="text-[#1a1a1a]">Delhivery Express</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6a6a6a]">Estimated Delivery</span>
              <span className="text-[#1a1a1a]">2–3 business days</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={`/track-order?orderId=${orderId}`}
              className="btn-aesop flex-1 text-center"
            >
              Track order
            </Link>
            <button
              type="button"
              onClick={() => alert(`Downloading GST Tax Invoice for ${orderId}...`)}
              className="btn-aesop-ghost flex-1"
            >
              Download GST invoice
            </button>
          </div>

          <div className="pt-6 border-t border-[#d9d5cc] flex items-center justify-between">
            <Link href="/collections" className="link-cta text-[13px]">
              <span>Continue browsing</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
            <span className="text-[12px] text-[#6a6a6a]">
              7-day easy exchanges
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
          Loading order confirmation…
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
