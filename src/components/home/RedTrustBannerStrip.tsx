'use client';

import React from 'react';
import { ShieldCheck, Truck, Award, Tag } from 'lucide-react';

export default function RedTrustBannerStrip() {
  const trustFeatures = [
    {
      icon: Award,
      title: '100% GENUINE',
      subtitle: 'Products Guarantee',
    },
    {
      icon: ShieldCheck,
      title: '100% SECURE PAYMENT',
      subtitle: '100% Secure Money',
    },
    {
      icon: Truck,
      title: 'Fast & Reliable Delivery',
      subtitle: 'Products at your doorsteps',
    },
    {
      icon: Tag,
      title: 'Regular Promotions & Special Offers',
      subtitle: 'Buy and become eligible for discounts!',
    },
  ];

  return (
    <section className="bg-[#E50914] text-white py-4 sm:py-5 select-none shadow-inner">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
          {trustFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-white/20 bg-white/10 group-hover:bg-white/20 transition-colors">
                  <Icon className="w-5 h-5 text-white stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-[13px] font-black uppercase tracking-wider leading-tight text-white">
                    {feat.title}
                  </h4>
                  <p className="text-[11px] sm:text-[11.5px] text-white/90 leading-tight mt-0.5">
                    {feat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
