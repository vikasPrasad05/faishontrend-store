import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              Logistics &amp; Fulfillment
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Shipping &amp; Pan-India Dispatch Policy
            </h1>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Fast Regional Dispatch</h2>
            <p>
              IndusPro operates 5 strategic regional fulfillment hubs located in Pune (Chakan), Ahmedabad (Sanand), Chennai (Sriperumbudur), Bengaluru (Peenya), and Delhi NCR (Okhla). Orders received before 2:00 PM on business days are dispatched the same day.
            </p>

            <h2 className="text-base font-bold text-slate-900">2. Free Delivery Threshold</h2>
            <p>
              All standard surface consignments with an order value of <strong>₹999 or higher</strong> qualify for <strong>100% Free Pan-India Delivery</strong>. Orders below ₹999 incur a nominal freight charge of ₹99.
            </p>

            <h2 className="text-base font-bold text-slate-900">3. Transit Timelines</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Intra-State / Tier 1 Industrial Belts:</strong> 24 to 48 Hours.</li>
              <li><strong>Inter-State Standard Road Logistics:</strong> 2 to 4 Business Days.</li>
              <li><strong>Heavy Machinery / Palletized Freight (above 40 kg):</strong> 4 to 6 Business Days via dedicated surface line-haul.</li>
            </ul>

            <h2 className="text-base font-bold text-slate-900">4. Live Airway Bill (AWB) Tracking</h2>
            <p>
              As soon as packages are handed over to our logistics partners (BlueDart, Delhivery, V-Trans), you will receive an automated SMS and email containing your live tracking link. You can also track consignments directly on our <Link href="/track-order" className="text-amber-600 font-bold hover:underline">Track Order page</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
