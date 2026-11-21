'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  FileText,
  Truck,
  ArrowRight,
  ShieldCheck,
  Package,
} from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'IND-89412';

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center shadow-xs">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs uppercase font-extrabold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200">
            Order Confirmed &amp; Invoiced
          </span>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 mb-2">
            Thank You for Your Order!
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            Your consignment has been allocated to our regional fulfillment center. A formal GST Tax Invoice and tracking airway bill have been generated.
          </p>

          {/* Order Details Box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-left text-xs space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-slate-500">Order ID:</span>
              <span className="font-mono font-bold text-slate-900">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Status:</span>
              <span className="font-bold text-emerald-600">Processing for Warehouse Dispatch</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Logistics Carrier:</span>
              <span className="font-medium text-slate-800">Delhivery Industrial Surface</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Estimated Delivery:</span>
              <span className="font-bold text-slate-800">Within 2 to 3 Business Days</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Link
              href={`/track-order?orderId=${orderId}`}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <Truck className="w-4 h-4" />
              <span>Track Consignment Live</span>
            </Link>
            <button
              type="button"
              onClick={() => alert(`Downloading GST Tax Invoice for ${orderId}... (PDF)`)}
              className="bg-white hover:bg-slate-50 text-slate-800 font-bold border border-slate-300 px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              <span>Download GST Tax Invoice</span>
            </button>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Genuine OEM Serial Numbers Registered for Warranty</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading order status...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
