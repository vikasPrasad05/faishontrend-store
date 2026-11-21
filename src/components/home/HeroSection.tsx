'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  FileCheck,
  Zap,
} from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800">
      {/* Background Industrial Overlay */}
      <div className="absolute inset-0 opacity-25">
        <Image
          src="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80"
          alt="Industrial Tooling Machinery Workshop"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs">
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>India&apos;s Leading Industrial Tools & MRO Machinery Superstore</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Engineered for Indian <br />
              <span className="text-amber-500">Heavy Industry</span> & Workshop Precision.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Direct OEM procurement of high-durability power tools, silent air compressors, IGBT inverter welding equipment, and ISI-certified safety gear. Guaranteed 100% GST input tax invoice with pan-India warehouse dispatch.
            </p>

            {/* Quick Benefits Bullet Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-200">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Genuine OEM Warranty</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <FileCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Instant B2B GST Tax Credit</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <Truck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Cash on Delivery Available</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <Link
                href="/collections"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/20 flex items-center gap-2 transition"
              >
                <span>Shop All Industrial Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bulk-order"
                className="bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 flex items-center gap-2 transition"
              >
                <span>Request B2B Volume Quote</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Featured Heavy Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xs relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Factory Spotlight Deal
                  </span>
                </div>
                <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded font-bold">
                  25% OFF
                </span>
              </div>

              <div className="relative aspect-4/3 rounded-xl overflow-hidden mb-4 border border-slate-800 bg-slate-950">
                <Image
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
                  alt="Bosch Heavy Angle Grinder Industrial"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-1 rounded text-[11px] font-mono text-slate-300">
                  SKU: BOS-GWS-600
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-base font-bold text-white line-clamp-1">
                  Bosch GWS 600 Professional 100mm Angle Grinder (670W)
                </h2>
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-black text-amber-400">₹2,449</span>
                  <span className="text-sm text-slate-500 line-through">₹3,250</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                    Incl. 18% GST
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Armored copper armature, dust-sealed bearings, designed for heavy continuous steel deburring.
                </p>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    1 Year Bosch Warranty
                  </span>
                  <Link
                    href="/product/bosch-gws-600-angle-grinder"
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
