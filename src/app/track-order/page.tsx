'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { Order } from '@/types';
import { AlertCircle } from 'lucide-react';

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
      setSearchedOrder({
        id: orderId.toUpperCase(),
        date: '02 Oct 2026',
        status: 'Dispatched',
        items: [
          {
            id: 'ft-ts-01',
            name: 'Calvornis Jacquard Collar Embroidered Polo Shirt',
            price: 1890,
            quantity: 1,
            image: '/clothing/tshirts/tshirt-10.jpg',
            sku: 'FT-POL-101',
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
    { title: 'Order placed', time: '28 Sep 2026, 10:14 AM', done: true },
    { title: 'GST verified & invoiced', time: '28 Sep 2026, 11:30 AM', done: true },
    { title: 'Packed at regional depot', time: '28 Sep 2026, 03:45 PM', done: true },
    { title: 'Dispatched with Delhivery', time: '29 Sep 2026, 08:20 AM', done: true },
    { title: 'Out for delivery', time: '30 Sep 2026, 09:10 AM', done: true },
    { title: 'Delivered to destination', time: '30 Sep 2026, 02:40 PM', done: true },
  ];

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-[#d9d5cc] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
            Consignment logistics
          </p>
          <h1 className="font-editorial text-[36px] sm:text-[48px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em] mb-4">
            Track your order
          </h1>
          <p className="text-[15px] text-[#333333] leading-[1.6] max-w-[48ch]">
            Enter your FaishonTrend Order ID and registered mobile number or email to inspect real-time dispatch milestones.
          </p>
        </div>
      </section>

      {/* Search Form & Tracking Result */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          {/* Lookup Form */}
          <div className="bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-10">
            <form onSubmit={handleTrackSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-5">
                <label className="block text-[12px] text-[#6a6a6a] mb-2">
                  Order ID *
                </label>
                <input
                  type="text"
                  required
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                  placeholder="e.g. IND-89412"
                  className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] placeholder-[#6a6a6a] focus:border-[#1a1a1a] focus:outline-none uppercase tracking-[0.04em]"
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-[12px] text-[#6a6a6a] mb-2">
                  Mobile number or email *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98230..."
                  className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] placeholder-[#6a6a6a] focus:border-[#1a1a1a] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <button type="submit" className="btn-aesop w-full h-12">
                  Track status
                </button>
              </div>
            </form>

            {error && (
              <div className="mt-4 text-[12px] text-[#8b2e2e] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 stroke-[1.5]" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Tracking Details */}
          {searchedOrder && (
            <div className="bg-[#ffffff] border border-[#d9d5cc]">
              {/* Top Status Summary */}
              <div className="p-6 sm:p-10 bg-[#ebe7df] border-b border-[#d9d5cc] flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[12px] tracking-[0.04em] uppercase text-[#6a6a6a]">
                      Order {searchedOrder.id}
                    </span>
                    <span className="text-[11px] tracking-[0.04em] uppercase border border-[#1a1a1a] px-2.5 py-0.5 text-[#1a1a1a]">
                      {searchedOrder.status}
                    </span>
                  </div>
                  <h2 className="font-editorial text-[28px] sm:text-[32px] font-normal text-[#1a1a1a] leading-[1.2]">
                    Airway Bill: {searchedOrder.trackingNumber || 'DEL-88291039'}
                  </h2>
                  <p className="text-[13px] text-[#6a6a6a] mt-1">
                    Carrier: {searchedOrder.carrier || 'Delhivery Industrial Surface'}
                  </p>
                </div>

                <div className="md:text-right">
                  <p className="text-[12px] text-[#6a6a6a]">Total amount</p>
                  <p className="font-editorial text-[28px] text-[#1a1a1a] leading-tight">
                    ₹{searchedOrder.total.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[12px] text-[#6a6a6a] mt-0.5">
                    {searchedOrder.paymentMethod}
                  </p>
                </div>
              </div>

              {/* Milestones & Contents Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Shipment Milestones */}
                <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#d9d5cc]">
                  <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-8">
                    Shipment milestones
                  </p>
                  <div className="relative pl-6 space-y-7 border-l border-[#1a1a1a]">
                    {trackingSteps.map((step, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-[29px] top-1 w-2.5 h-2.5 bg-[#1a1a1a]" />
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-[14px] text-[#1a1a1a]">
                            {step.title}
                          </span>
                          <span className="text-[12px] text-[#6a6a6a]">
                            {step.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Consignment Contents & Destination */}
                <div className="lg:col-span-6 p-6 sm:p-10 space-y-10">
                  <div>
                    <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-4">
                      Consignment contents ({searchedOrder.items.length})
                    </p>
                    <div className="divide-y divide-[#d9d5cc] border-t border-b border-[#d9d5cc]">
                      {searchedOrder.items.map((item) => (
                        <div key={item.id} className="py-4 flex items-center gap-4">
                          <div className="relative w-14 h-14 bg-[#ebe7df] shrink-0 overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[14px] text-[#1a1a1a] truncate">
                              {item.name}
                            </p>
                            <div className="flex justify-between text-[12px] text-[#6a6a6a] mt-1">
                              <span>Quantity: {item.quantity}</span>
                              <span className="text-[#1a1a1a]">
                                ₹{item.price.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
                      Delivery destination
                    </p>
                    <div className="text-[13px] text-[#333333] leading-[1.65] space-y-1">
                      <p className="text-[#1a1a1a] font-medium">
                        {searchedOrder.shippingAddress.name}
                      </p>
                      <p>{searchedOrder.shippingAddress.address}</p>
                      <p>
                        {searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} — {searchedOrder.shippingAddress.pincode}
                      </p>
                      <p className="text-[#6a6a6a] pt-1">
                        Contact: {searchedOrder.shippingAddress.phone}
                      </p>
                      {searchedOrder.shippingAddress.gstin && (
                        <p className="text-[12px] text-[#6a6a6a] pt-2 border-t border-[#d9d5cc] mt-2">
                          GSTIN on Invoice: {searchedOrder.shippingAddress.gstin}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
          Loading consignment tracker…
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
