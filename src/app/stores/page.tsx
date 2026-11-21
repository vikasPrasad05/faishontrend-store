'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { STORES } from '@/data/stores';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Mail,
  Building,
  Navigation,
  CheckCircle2,
} from 'lucide-react';

function StoresContent() {
  const searchParams = useSearchParams();
  const selectedId = searchParams.get('id');
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const filteredStores =
    selectedCity === 'All'
      ? STORES
      : STORES.filter((s) => s.city.toLowerCase() === selectedCity.toLowerCase());

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
            <Building className="w-4 h-4" />
            <span>Industrial Experience Centers</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Our Store Locations &amp; Warehouses
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Visit our regional hubs to experience power tools live, get technical guidance from certified tool engineers, or pick up emergency MRO spares.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['All', 'Pune', 'Ahmedabad', 'Chennai', 'Bengaluru', 'New Delhi'].map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`text-xs px-4 py-2 rounded-xl border font-bold transition ${
                selectedCity === city
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Store Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => {
            const isHighlight = selectedId === store.id;
            return (
              <div
                key={store.id}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between shadow-xs transition ${
                  isHighlight ? 'ring-2 ring-amber-500 border-amber-500' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded-md">
                      {store.city}, {store.state}
                    </span>
                    {store.isWarehouse && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        Regional Depot &amp; Warehouse
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-black text-slate-900 mb-3 leading-snug">
                    {store.name}
                  </h3>

                  <div className="space-y-3 text-xs text-slate-600 mb-6">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{store.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                      <a href={`tel:${store.phone}`} className="font-semibold text-slate-900 hover:text-amber-600">
                        {store.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <a href={`mailto:${store.email}`} className="text-slate-600 hover:text-amber-600 font-mono">
                        {store.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{store.timing}</span>
                    </div>
                  </div>
                </div>

                {/* Map Directions Button */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(store.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Navigation className="w-4 h-4 text-amber-400" />
                    <span>Get Directions &amp; View on Map</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Live Product Demos &amp; Testing Bench Available</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function StoresPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading store directory...</div>}>
      <StoresContent />
    </Suspense>
  );
}
