'use client';

import React from 'react';
import Image from 'next/image';
import { Target, MapPin } from 'lucide-react';

interface StoreInfo {
  area: string;
  lines: string[];
  phone: string;
  mapUrl: string;
}

const AHMEDABAD_STORES: StoreInfo[] = [
  {
    area: 'Kathwada',
    lines: [
      '15-16, Road Number 5',
      'Kathwada GIDC, Odhav Industrial Estate',
      'Odhav, Ahmedabad,',
      'Gujarat 382350',
    ],
    phone: '98250-43422',
    mapUrl: 'https://maps.google.com/?q=Kathwada+GIDC+Ahmedabad',
  },
  {
    area: 'Vatva',
    lines: [
      '42, 43, Maruti Shopping Centre,',
      'Ramol Chokdi, Phase IV, Vatva',
      'GIDC, Ahmedabad, Gujarat',
      '382445',
    ],
    phone: '81540-11884',
    mapUrl: 'https://maps.google.com/?q=Vatva+GIDC+Phase+IV+Ahmedabad',
  },
  {
    area: 'Changodar',
    lines: [
      '23, Shree Sharan Business Park,',
      'Sarkhej Bavla Rd, opp. Satyam',
      'Mall, Changodar, Ahmedabad,',
      'Gujarat 382213',
    ],
    phone: '81540-11883',
    mapUrl: 'https://maps.google.com/?q=Changodar+Industrial+Ahmedabad',
  },
];

export default function AhmedabadStoresSection() {
  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-slate-200 pb-3 mb-6 sm:mb-8">
          <div className="w-12 h-[3px] bg-[#E50914] mb-2.5" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Our Stores in Ahmedabad
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Visit our retail shop to explore a wide range of high-quality products tailored to meet all your needs. Discover great deals and exceptional service, all in one place
          </p>
        </div>

        {/* Content: Stores List (Left) + Visual Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3 Stores Information */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-1">
            {AHMEDABAD_STORES.map((store) => (
              <div key={store.area} className="flex flex-col justify-between">
                <div>
                  {/* Location Title */}
                  <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900 mb-2.5">
                    <span className="text-[#E50914] text-xs">
                      <Target className="w-3.5 h-3.5 text-[#E50914]" />
                    </span>
                    <span>@{store.area}</span>
                  </div>

                  {/* Address Lines */}
                  <div className="text-xs text-slate-600 leading-relaxed space-y-0.5">
                    {store.lines.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>

                  {/* Phone Number */}
                  <div className="font-bold text-xs text-slate-900 mt-3.5">
                    {store.phone}
                  </div>
                </div>

                {/* Map Link */}
                <div className="mt-3">
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E50914] hover:underline cursor-pointer"
                  >
                    <span>On the map</span>
                    <span className="text-[11px]">&gt;</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Map Graphic with BookMyParts Location Markers & Yellow Corners */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden border border-slate-200 shadow-xs bg-slate-50">
              {/* Map Base Image */}
              <Image
                src="/stores/ahmedabad-map.jpg"
                alt="Bookmyparts Ahmedabad Stores Map"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />

              {/* Top-Left Yellow Triangle Accent */}
              <div
                className="absolute top-0 left-0 w-0 h-0 z-20 pointer-events-none"
                style={{
                  borderTop: '36px solid #FFC107',
                  borderRight: '36px solid transparent',
                }}
              />

              {/* Bottom-Right Yellow Triangle Accent */}
              <div
                className="absolute bottom-0 right-0 w-0 h-0 z-20 pointer-events-none"
                style={{
                  borderBottom: '36px solid #FFC107',
                  borderLeft: '36px solid transparent',
                }}
              />

              {/* Store Map Markers Overlay */}
              {/* Marker 1: Naroda Industrial */}
              <div className="absolute top-[16%] right-[12%] z-10 flex items-center gap-1 group cursor-pointer drop-shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#E50914] border border-white flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="bg-white/95 text-[9px] font-bold text-slate-800 px-1.5 py-0.5 rounded shadow-xs border border-slate-200 line-clamp-1">
                  Bookmyparts Naroda Industrial..
                </span>
              </div>

              {/* Marker 2: Industrial Odhav */}
              <div className="absolute top-[40%] right-[6%] z-10 flex items-center gap-1 group cursor-pointer drop-shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#E50914] border border-white flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="bg-white/95 text-[9px] font-bold text-slate-800 px-1.5 py-0.5 rounded shadow-xs border border-slate-200 line-clamp-1">
                  BookMyParts Industrial..
                </span>
              </div>

              {/* Marker 3: Network Pvt. Ltd. (Central) */}
              <div className="absolute top-[35%] left-[45%] z-10 flex items-center gap-1 group cursor-pointer drop-shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#E50914] border border-white flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="bg-white/95 text-[9px] font-bold text-slate-800 px-1.5 py-0.5 rounded shadow-xs border border-slate-200 line-clamp-1">
                  Bookmyparts Network Pvt. Ltd.
                </span>
              </div>

              {/* Marker 4: Vatva Industrial */}
              <div className="absolute bottom-[28%] right-[18%] z-10 flex items-center gap-1 group cursor-pointer drop-shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#E50914] border border-white flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="bg-white/95 text-[9px] font-bold text-slate-800 px-1.5 py-0.5 rounded shadow-xs border border-slate-200 line-clamp-1">
                  Bookmyparts Vatva Industrial..
                </span>
              </div>

              {/* Marker 5: Changodar */}
              <div className="absolute bottom-[18%] left-[12%] z-10 flex items-center gap-1 group cursor-pointer drop-shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#E50914] border border-white flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="bg-white/95 text-[9px] font-bold text-slate-800 px-1.5 py-0.5 rounded shadow-xs border border-slate-200 line-clamp-1">
                  Bookmyparts Changodar..
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
