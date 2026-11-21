import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Wrench,
  ShieldCheck,
  Truck,
  Building2,
  Users,
  Award,
  ArrowRight,
  Factory,
  FileCheck2,
} from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | IndusPro Tools & Machinery India',
  description:
    'Learn about IndusPro, India’s premier digital procurement platform for industrial machinery, heavy power tools, and workshop consumables.',
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Our Mission &amp; Heritage
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Powering India&apos;s Industrial Growth with Authentic MRO Tooling
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            IndusPro Tools &amp; Machinery was established to solve the chronic supply-chain challenges faced by Indian manufacturing plants, fabrication workshops, and engineering contractors. We deliver genuine industrial machinery, accessories, and PPE with 100% compliance.
          </p>
        </div>

        {/* Visual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <Factory className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Built for Indian MSMEs
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We empower over 45,000 small and medium manufacturing enterprises across automotive, aerospace, structural steel, and civil infrastructure with transparent bulk pricing.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Zero Counterfeit Guarantee
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every power tool, air compressor, and welding machine is sourced directly from OEM authorized channels with verifiable serial numbers and manufacturer warranty certificates.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Pan-India Hub Network
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              With 5 regional fulfillment warehouses in Pune, Ahmedabad, Chennai, Bengaluru, and Delhi NCR, 85% of industrial orders reach customers within 24 to 48 hours.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Solving the MRO Procurement Puzzle
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For decades, plant maintenance managers struggled with fragmented hardware markets, spurious duplicate spare parts, delayed logistics, and invoices lacking proper GST documentation.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              IndusPro built an end-to-end digital procurement platform specifically tailored for Indian industrial tax structures. Customers can seamlessly browse 10,000+ certified tools, verify technical specifications, check stock across regional hubs, and download GST tax invoices to claim 100% Input Tax Credit (ITC).
            </p>

            <div className="pt-2">
              <Link
                href="/bulk-order"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs inline-flex items-center gap-2 transition shadow-sm"
              >
                <span>Partner with IndusPro for B2B Supply</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-4/3 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <Image
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
              alt="Industrial Assembly and Tooling"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 450px"
            />
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-amber-400 mb-1">50,000+</div>
            <div className="text-xs font-bold text-slate-300">Deliveries Completed</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-white mb-1">10,000+</div>
            <div className="text-xs font-bold text-slate-300">Industrial SKUs</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">100%</div>
            <div className="text-xs font-bold text-slate-300">GST Compliant Invoicing</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-blue-400 mb-1">5 Hubs</div>
            <div className="text-xs font-bold text-slate-300">Experience Centers</div>
          </div>
        </div>
      </div>
    </div>
  );
}
