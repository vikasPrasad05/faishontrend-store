'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { Order } from '@/types';
import {
  Truck,
  CheckCircle2,
  PackageCheck,
  Clock,
  MapPin,
  Search,
  AlertCircle,
  FileText,
  Phone,
} from 'lucide-react';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('orderId') || '';
  const { orders } = useShop();

  const [orderId, setOrderId] = useState(initialOrderId || 'IND-89412');
  const [contact, setContact] = useState('+91 98230 44120');
  const [searchedOrder, setSearchedOrder] = useState<Order | undefined>(
    orders.find((o) => o.id === (initialOrderId || 'IND-89412')) || orders[0]
  );
  const [error, setError] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const found = orders.find(
      (o) => o.id.toLowerCase() === orderId.trim().toLowerCase()
    );

    if (found) {
      setSearchedOrder(found);
    } else {
      // Simulate realistic generated tracking result if not in local array
      setSearchedOrder({
        id: orderId.toUpperCase(),
        date: '02 Oct 2026',
        status: 'Dispatched',
        items: [
          {
            id: 'prod-001',
            name: 'Industrial Heavy Duty Tools Consignment',
            price: 5490,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80',
            sku: 'MRO-DISPATCH-99',
          },
        ],
        total: 5490,
        shippingAddress: {
          name: 'Authorized Plant Engineer',
          phone: contact,
          address: 'Plot 12, Industrial Area Phase II',
          city: 'Pune',
          state: 'Maharashtra',
          pincode: '411026',
        },
        paymentMethod: 'Prepaid (UPI / Corporate Net Banking)',
        trackingNumber: 'DEL-' + Math.floor(1000000 + Math.random() * 9000000),
        carrier: 'Delhivery Industrial Surface',
      });
    }
  };

  const trackingSteps = [
    { title: 'Order Placed', time: '28 Sep 2026, 10:14 AM', done: true },
    { title: 'GST Verified & Invoiced', time: '28 Sep 2026, 11:30 AM', done: true },
    { title: 'Packed at Regional Depot', time: '28 Sep 2026, 03:45 PM', done: true },
    { title: 'Dispatched with Delhivery', time: '29 Sep 2026, 08:20 AM', done: true },
    { title: 'Out for Delivery', time: '30 Sep 2026, 09:10 AM', done: true },
    { title: 'Delivered to Workshop', time: '30 Sep 2026, 02:40 PM', done: true },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
            <Truck className="w-4 h-4" />
            <span>Consignment Logistics Tracker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Track Your Industrial Order
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-lg mx-auto">
            Enter your IndusPro Order ID (e.g. IND-89412) and registered mobile/email to check real-time courier dispatch status.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8 shadow-xs">
          <form onSubmit={handleTrackSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Order ID *
              </label>
              <input
                type="text"
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                placeholder="e.g. IND-89412"
                className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono uppercase"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number or Email *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98230..."
                className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-11 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>Track Status</span>
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-3 text-xs text-rose-600 flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Tracking Details View */}
        {searchedOrder && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs space-y-6">
            {/* Top Status Bar */}
            <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                    Order {searchedOrder.id}
                  </span>
                  <span className="text-xs font-bold bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full">
                    {searchedOrder.status}
                  </span>
                </div>
                <h3 className="text-lg font-black text-white mt-1">
                  Airway Bill: {searchedOrder.trackingNumber || 'DEL-88291039'}
                </h3>
                <span className="text-xs text-slate-300">
                  Carrier: {searchedOrder.carrier || 'Delhivery Industrial Surface'}
                </span>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-400 block">Total Amount</span>
                <span className="text-xl font-black text-amber-400">
                  ₹{searchedOrder.total.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Paid via {searchedOrder.paymentMethod}
                </span>
              </div>
            </div>

            {/* Timeline Steps */}
            <div className="p-6 sm:p-8 border-b border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-6">
                Shipment Milestones
              </h4>
              <div className="relative pl-6 sm:pl-8 space-y-6 border-l-2 border-amber-500">
                {trackingSteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs ring-4 ring-white">
                      ✓
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900">
                        {step.title}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {step.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ordered Products & Destination */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Products list */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  Consignment Contents ({searchedOrder.items.length} items)
                </h4>
                <div className="space-y-3">
                  {searchedOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="relative w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-slate-900 truncate">{item.name}</h5>
                        <div className="flex justify-between text-[11px] text-slate-500 mt-0.5">
                          <span>Qty: {item.quantity}</span>
                          <span className="font-bold text-slate-800">₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  Delivery Destination
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 text-slate-700">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span>{searchedOrder.shippingAddress.name}</span>
                  </div>
                  <p>{searchedOrder.shippingAddress.address}</p>
                  <p>{searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} - {searchedOrder.shippingAddress.pincode}</p>
                  <div className="flex items-center gap-1 pt-1 text-slate-500">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>Contact: {searchedOrder.shippingAddress.phone}</span>
                  </div>
                  {searchedOrder.shippingAddress.gstin && (
                    <div className="pt-2 border-t border-slate-200 text-slate-600 font-mono text-[11px]">
                      GSTIN on Invoice: {searchedOrder.shippingAddress.gstin}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading tracking system...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
