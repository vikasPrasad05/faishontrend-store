'use client';

import React from 'react';
import Link from 'next/link';
import { STORES } from '@/data/stores';
import { MapPin, Phone, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export default function StoreLocationsPreview() {
  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Pan-India Regional Centers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Experience Centers & Warehouses
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Visit our factory demonstration centers or pick up urgent MRO spare supplies directly.
            </p>
          </div>
          <Link
            href="/stores"
            className="text-xs sm:text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 self-start sm:self-auto transition"
          >
            <span>View All Store Hubs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORES.slice(0, 3).map((store) => (
            <div
              key={store.id}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-950 uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-slate-200">
                    {store.city}, {store.state}
                  </span>
                  {store.isWarehouse && (
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Regional Warehouse
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                  {store.name}
                </h3>

                <div className="space-y-2.5 text-xs text-slate-600 mb-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <a href={`tel:${store.phone}`} className="hover:text-amber-600 font-medium">
                      {store.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{store.timing}</span>
                  </div>
                </div>
              </div>

              {/* Map Placeholder & Direction Link */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View on Google Maps</span>
                </a>
                <Link
                  href={`/stores?id=${store.id}`}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-950 underline"
                >
                  Store Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
