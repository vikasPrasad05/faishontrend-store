'use client';

import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  Flame,
  ShieldCheck,
  Disc,
  Hammer,
  Wind,
  Layers,
  Sparkles,
  ArrowRight,
  HardHat,
  Gauge,
} from 'lucide-react';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-b border-slate-200 z-50 animate-in fade-in slide-in-from-top-1 duration-200"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Column 1: Power Tools (Cutting & Fastening) */}
          <div className="col-span-3 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Disc className="w-4 h-4 text-amber-500" />
                <span>Cutting Tools</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/saws"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Saws (Circular, Mitre, Jigsaws)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/grinders"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Grinders (Angle & Die Grinders)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/marble-cutters"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Marble Cutters & Tile Saws
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/core-cutters"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Diamond Core Cutters
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Wrench className="w-4 h-4 text-amber-500" />
                <span>Drill & Fastening</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/drills"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Impact & Rotary Drills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/rotary-hammers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Rotary Hammers (SDS Plus / Max)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/impact-wrenches"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    High Torque Impact Wrenches
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/demolition-hammers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Demolition Breakers & Hammers
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Finishing, Shaping & Welding */}
          <div className="col-span-3 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Layers className="w-4 h-4 text-amber-500" />
                <span>Finishing & Shaping</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/polishers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Car & Metal Polishers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/trimmers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Laminate Palm Trimmers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/routers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Plunge Wood Routers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/sanders"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Random Orbital Sanders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/heat-guns"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Digital Industrial Heat Guns
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Welding Machines</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/welding-machines"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    IGBT Inverter ARC 200A
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/welding-machines"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    TIG & Argon Welding Power Sources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/welding-machines"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Gasless Flux Core MIG Welders
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Air Tools & Outdoor */}
          <div className="col-span-3 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Wind className="w-4 h-4 text-amber-500" />
                <span>Air Tools / Compressors</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/air-compressors"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Air Compressors (Direct & Belt Drive)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/air-spray-guns"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Air Spray Guns (HVLP & W-77)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/air-tire-inflating-guns"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Air Tire Inflating Guns with Gauge
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/air-washing-guns"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Air Washing & Degreasing Guns
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Gauge className="w-4 h-4 text-amber-500" />
                <span>Outdoor & Workshop</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/air-blowers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Air Blowers (620W High Airflow)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/pressure-washers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Pressure Washers (140 Bar Induction)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/vacuum-cleaners"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Wet & Dry Vacuum Cleaners
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Hand Tools, Safety & Highlight Box */}
          <div className="col-span-3 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-200 mb-3">
                <Hammer className="w-4 h-4 text-amber-500" />
                <span>Hand Tools & Safety</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/collections/wrenches"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Combination Spanner & Socket Sets
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/hammers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Hammers & Sledge Hammers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/pliers"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Industrial Pliers & Circlip Sets
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/hand-cutting-tools"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Bolt Cutters & Aviation Snips
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/safety-shoes"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition font-medium text-emerald-700"
                  >
                    Steel Toe Safety Shoes (ISI IS:15298)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/safety"
                    onClick={onClose}
                    className="text-slate-600 hover:text-amber-600 hover:translate-x-1 inline-block transition"
                  >
                    Safety Helmets, Gloves & Harnesses
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industrial B2B Promo Banner */}
            <div className="bg-slate-900 text-white p-4 rounded-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>MSME & B2B Procurement</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5 leading-snug">
                  Get Bulk Wholesale Quotes with Input GST Credit
                </h4>
                <p className="text-xs text-slate-300 mb-3">
                  Upload bill of materials for fast quote within 4 working hours.
                </p>
                <Link
                  href="/bulk-order"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 px-3 py-1.5 rounded transition"
                >
                  <span>Request RFQ</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-700">Popular Brands:</span>
            <Link href="/collections?brand=Bosch%20Professional" onClick={onClose} className="hover:text-amber-600">Bosch Professional</Link>
            <span>•</span>
            <Link href="/collections?brand=Makita%20Industrial" onClick={onClose} className="hover:text-amber-600">Makita Industrial</Link>
            <span>•</span>
            <Link href="/collections?brand=DeWalt%20Heavy%20Duty" onClick={onClose} className="hover:text-amber-600">DeWalt Heavy Duty</Link>
            <span>•</span>
            <Link href="/collections?brand=Stanley%20Industrial" onClick={onClose} className="hover:text-amber-600">Stanley</Link>
            <span>•</span>
            <Link href="/collections?brand=ESAB%20Welding" onClick={onClose} className="hover:text-amber-600">ESAB Welding</Link>
          </div>
          <Link
            href="/collections"
            onClick={onClose}
            className="font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
          >
            <span>Browse Complete Industrial Catalog (50+ Categories)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
