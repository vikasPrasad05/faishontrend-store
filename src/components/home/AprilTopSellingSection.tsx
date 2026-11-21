'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AlignJustify, Sparkles, ArrowRight } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/types';

interface TopSellingItem {
  id: string;
  sku: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  onSale: boolean;
  newLook?: boolean;
}

const TOP_SELLING_ITEMS: TopSellingItem[] = [
  {
    id: 'kp-bench-grinder-150w',
    sku: 'KP-BG150',
    name: 'Bench grinder 150W | 2950 RPM | Including 1 set eye shield',
    slug: 'bench-grinder-150w-2950-rpm',
    image: '/products/top-selling/bench-grinder.jpg',
    price: 2350,
    inStock: false,
    onSale: false,
  },
  {
    id: 'kp-angle-grinder-710w',
    sku: 'KP-G710',
    name: 'KP Tech Angle Grinder 710W | 12000rpm | With 1pcs auxiliary handle',
    slug: 'kp-tech-angle-grinder-710w',
    image: '/products/top-selling/angle-grinder.jpg',
    price: 1872,
    compareAtPrice: 3334,
    inStock: true,
    onSale: true,
  },
  {
    id: 'kp-laminate-trimmer-500w',
    sku: 'KP-LT500',
    name: 'KP Tech Electric Laminate Trimmer 500W | 33500 RPM | With 6mm and 1/4"" collets and 1set of parallel guide',
    slug: 'kp-tech-electric-laminate-trimmer-500w',
    image: '/products/top-selling/laminate-trimmer.jpg',
    price: 2657,
    compareAtPrice: 5682,
    inStock: true,
    onSale: true,
  },
  {
    id: 'kp-heat-gun-2000w',
    sku: 'KP-HT2000A',
    name: 'KP Tech Heat gun 2000W | Temp: 50°C/450°C/550°C | With 1pcs scraper and 4 pcs nozzles',
    slug: 'kp-tech-heat-gun-2000w',
    image: '/products/top-selling/heat-gun.jpg',
    price: 1243,
    compareAtPrice: 2293,
    inStock: false,
    onSale: true,
  },
  {
    id: 'kp-pressure-washer-1400w',
    sku: 'KP-PW1400',
    name: 'KP Tech High Pressure washer 1400W | Pressure:110Bar(1600PSI) | With auto stop system',
    slug: 'kp-tech-high-pressure-washer-1400w',
    image: '/products/top-selling/pressure-washer.png',
    price: 5080,
    inStock: false,
    onSale: false,
  },
  {
    id: 'kp-electric-drill-500w',
    sku: 'KP-D1050',
    name: 'KP Tech Electric Drill 500W | 10mm Chuck | Electric Drill for Wood & Metal',
    slug: 'kp-tech-electric-drill-500w',
    image: '/products/top-selling/electric-drill.jpg',
    price: 2030,
    compareAtPrice: 2500,
    inStock: true,
    onSale: true,
    newLook: true,
  },
  {
    id: 'kp-impact-wrench-950w',
    sku: 'KP-EW1290',
    name: 'KP Tech Impact wrench 950W | 2200rpm | With 1pcs 125mm adaptor',
    slug: 'kp-tech-impact-wrench-950w',
    image: '/products/top-selling/impact-wrench.jpg',
    price: 4585,
    inStock: true,
    onSale: false,
  },
  {
    id: 'kp-jig-saw-400w',
    sku: 'KP-J4001',
    name: 'KP Tech Jig Saw 400W | 3000 RPM | With 1 pcs saw blades',
    slug: 'kp-tech-jig-saw-400w',
    image: '/products/top-selling/jig-saw.jpg',
    price: 1969,
    compareAtPrice: 3542,
    inStock: false,
    onSale: true,
  },
  {
    id: 'kp-rotary-hammer-500w',
    sku: 'KP-RHD20',
    name: 'KP Tech Rotary Hammer 500W | 850 RPM | With 3 SDS-PLUS drills',
    slug: 'kp-tech-rotary-hammer-500w',
    image: '/products/top-selling/rotary-hammer.jpg',
    price: 3065,
    compareAtPrice: 5600,
    inStock: true,
    onSale: true,
  },
];
interface SlidingPromoAd {
  id: string;
  badge: string;
  badgeColor: string;
  discount: string;
  title: string;
  subtitle: string;
  image: string;
  priceText: string;
  originalPrice?: string;
  couponCode: string;
  href: string;
  buttonText: string;
  buttonClass: string;
}

const TOP_SLIDING_ADS: SlidingPromoAd[] = [
  {
    id: 'top-drill-500w',
    badge: 'DEAL OF THE DAY',
    badgeColor: 'bg-[#E50914]',
    discount: '30% OFF',
    title: 'KP Tech Electric Drill 500W',
    subtitle: '10mm Chuck | Wood & Metal',
    image: '/products/top-selling/electric-drill.jpg',
    priceText: '₹2,030',
    originalPrice: '₹2,500',
    couponCode: 'DRILL20',
    href: '/product/kp-tech-electric-drill-500w',
    buttonText: 'Grab Deal',
    buttonClass: 'bg-[#181818] hover:bg-[#E50914]',
  },
  {
    id: 'top-rotary-hammer',
    badge: 'MEGA SAVER',
    badgeColor: 'bg-[#181818]',
    discount: 'FLAT 45% OFF',
    title: 'KP Tech Rotary Hammer 500W',
    subtitle: '850 RPM | With 3 SDS Drills',
    image: '/products/top-selling/rotary-hammer.jpg',
    priceText: '₹3,065',
    originalPrice: '₹5,600',
    couponCode: 'HAMMER45',
    href: '/product/kp-tech-rotary-hammer-500w',
    buttonText: 'Grab Deal',
    buttonClass: 'bg-[#181818] hover:bg-[#E50914]',
  },
  {
    id: 'top-laminate-trimmer',
    badge: 'TOP CHOICE',
    badgeColor: 'bg-[#FF9900]',
    discount: 'SAVE ₹3,025',
    title: 'KP Tech Laminate Trimmer 500W',
    subtitle: '33500 RPM | Parallel Guide',
    image: '/products/top-selling/laminate-trimmer.jpg',
    priceText: '₹2,657',
    originalPrice: '₹5,682',
    couponCode: 'TRIM50',
    href: '/product/kp-tech-electric-laminate-trimmer-500w',
    buttonText: 'Grab Deal',
    buttonClass: 'bg-[#181818] hover:bg-[#E50914]',
  },
];

const BOTTOM_SLIDING_ADS: SlidingPromoAd[] = [
  {
    id: 'bottom-angle-grinder',
    badge: 'FLASH DEAL',
    badgeColor: 'bg-[#E50914]',
    discount: 'FLAT 44% OFF',
    title: 'KP Tech Angle Grinder',
    subtitle: '710W Heavy Duty Motor | 12000 RPM',
    image: '/products/top-selling/angle-grinder.jpg',
    priceText: '₹1,872',
    originalPrice: '₹3,334',
    couponCode: 'SAVE44',
    href: '/product/kp-tech-angle-grinder-710w',
    buttonText: 'Claim Offer',
    buttonClass: 'bg-[#E50914] hover:bg-black',
  },
  {
    id: 'bottom-impact-wrench',
    badge: 'SPECIAL OFFER',
    badgeColor: 'bg-[#FF9900]',
    discount: 'SAVE ₹1,200',
    title: 'KP Tech Impact Wrench',
    subtitle: '950W High Torque 2200 RPM',
    image: '/products/top-selling/impact-wrench.jpg',
    priceText: '₹4,585',
    originalPrice: '₹5,785',
    couponCode: 'IMPACT12',
    href: '/product/kp-tech-impact-wrench-950w',
    buttonText: 'Claim Offer',
    buttonClass: 'bg-[#E50914] hover:bg-black',
  },
  {
    id: 'bottom-pressure-washer',
    badge: 'HOT SUMMER DEAL',
    badgeColor: 'bg-[#10B981]',
    discount: 'LIMITED TIME DEAL',
    title: 'High Pressure Washer 1400W',
    subtitle: '110 Bar | Auto Stop System',
    image: '/products/top-selling/pressure-washer.png',
    priceText: '₹5,080',
    originalPrice: '₹6,499',
    couponCode: 'WASHNOW',
    href: '/product/kp-tech-high-pressure-washer-1400w',
    buttonText: 'Claim Offer',
    buttonClass: 'bg-[#E50914] hover:bg-black',
  },
];

function UnifiedDualPromosCard() {
  const [activeTop, setActiveTop] = useState(0);
  const [activeBottom, setActiveBottom] = useState(0);
  const [isTopPaused, setIsTopPaused] = useState(false);
  const [isBottomPaused, setIsBottomPaused] = useState(false);

  // Top slot auto-slide timer (4000ms) - slides left independently
  useEffect(() => {
    if (isTopPaused) return;
    const timer = setInterval(() => {
      setActiveTop((prev) => (prev + 1) % TOP_SLIDING_ADS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isTopPaused]);

  // Bottom slot auto-slide timer (3200ms) - slides left independently
  useEffect(() => {
    if (isBottomPaused) return;
    const timer = setInterval(() => {
      setActiveBottom((prev) => (prev + 1) % BOTTOM_SLIDING_ADS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isBottomPaused]);

  return (
    <div className="relative h-full flex flex-col justify-between bg-gradient-to-b from-amber-50/70 via-white to-red-50/50 border-2 border-dashed border-[#E50914]/40 hover:border-[#E50914] rounded-none p-3.5 transition-all duration-300 shadow-xs hover:shadow-md select-none overflow-hidden group">
      {/* Upper Sliding Ad Slot */}
      <div
        onMouseEnter={() => setIsTopPaused(true)}
        onMouseLeave={() => setIsTopPaused(false)}
        className="flex-1 flex flex-col justify-between overflow-hidden"
      >
        <div className="overflow-hidden w-full relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeTop * 100}%)` }}
          >
            {TOP_SLIDING_ADS.map((ad) => (
              <div key={ad.id} className="w-full shrink-0 flex-none flex flex-col justify-between">
                {/* Top Badge & Discount */}
                <div className="flex items-center justify-between mb-1 z-10">
                  <span
                    className={`${ad.badgeColor} text-white text-[8px] font-black uppercase tracking-wider px-2 py-0.5 shadow-xs flex items-center gap-1`}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{ad.badge}</span>
                  </span>
                  <span className="text-[10px] font-black text-[#E50914] tracking-tight">
                    {ad.discount}
                  </span>
                </div>

                {/* Product Image */}
                <Link
                  href={ad.href}
                  className="relative w-full aspect-[4/3] max-h-[110px] flex items-center justify-center p-1 group-hover:scale-105 transition-transform duration-300"
                >
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    fill
                    className="object-contain p-1"
                    sizes="(max-width: 1024px) 33vw, 16vw"
                  />
                </Link>

                {/* Details */}
                <div className="flex flex-col text-center mt-1 z-10">
                  <Link
                    href={ad.href}
                    className="text-[11.5px] font-bold text-slate-900 hover:text-[#E50914] transition-colors leading-tight line-clamp-1"
                  >
                    {ad.title}
                  </Link>
                  <p className="text-[9.5px] text-slate-500 mt-0.5 line-clamp-1">
                    {ad.subtitle}
                  </p>

                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    {ad.originalPrice && (
                      <span className="text-[10px] text-slate-400 line-through">
                        {ad.originalPrice}
                      </span>
                    )}
                    <span className="text-xs font-black text-[#E50914]">
                      {ad.priceText}
                    </span>
                    <span className="text-[8.5px] font-mono bg-red-100 text-[#E50914] border border-red-200 px-1 rounded font-bold">
                      {ad.couponCode}
                    </span>
                  </div>

                  <Link
                    href={ad.href}
                    className={`w-full mt-2 py-1.5 px-3 rounded-full ${ad.buttonClass} text-white text-[10.5px] font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-95`}
                  >
                    <span>{ad.buttonText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Dots Indicator */}
        <div className="flex items-center justify-center gap-1.5 mt-2 pt-1 border-t border-slate-100 z-10">
          {TOP_SLIDING_ADS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTop(idx)}
              className={`transition-all duration-300 cursor-pointer ${
                activeTop === idx
                  ? 'w-4 h-1.5 bg-[#E50914] rounded-full'
                  : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400 rounded-full'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Elegant Divider inside the card */}
      <div className="relative my-3 flex items-center justify-center">
        <div className="w-full border-t border-dashed border-[#E50914]/25" />
        <span className="absolute bg-white px-2 py-0.5 text-[8.5px] font-black text-[#E50914] uppercase tracking-wider border border-red-100 rounded-full shadow-2xs">
          More Offers
        </span>
      </div>

      {/* Lower Sliding Ad Slot */}
      <div
        onMouseEnter={() => setIsBottomPaused(true)}
        onMouseLeave={() => setIsBottomPaused(false)}
        className="flex-1 flex flex-col justify-between overflow-hidden"
      >
        <div className="overflow-hidden w-full relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeBottom * 100}%)` }}
          >
            {BOTTOM_SLIDING_ADS.map((ad) => (
              <div key={ad.id} className="w-full shrink-0 flex-none flex flex-col justify-between">
                {/* Bottom Badge & Discount */}
                <div className="flex items-center justify-between mb-1 z-10">
                  <span
                    className={`${ad.badgeColor} text-white text-[8px] font-black uppercase tracking-wider px-2 py-0.5 shadow-xs flex items-center gap-1`}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{ad.badge}</span>
                  </span>
                  <span className="text-[10px] font-black text-[#E50914] tracking-tight">
                    {ad.discount}
                  </span>
                </div>

                {/* Product Image */}
                <Link
                  href={ad.href}
                  className="relative w-full aspect-[4/3] max-h-[110px] flex items-center justify-center p-1 group-hover:scale-105 transition-transform duration-300"
                >
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    fill
                    className="object-contain p-1"
                    sizes="(max-width: 1024px) 33vw, 16vw"
                  />
                </Link>

                {/* Details */}
                <div className="flex flex-col text-center mt-1 z-10">
                  <Link
                    href={ad.href}
                    className="text-[11.5px] font-bold text-slate-900 hover:text-[#E50914] transition-colors leading-tight line-clamp-1"
                  >
                    {ad.title}
                  </Link>
                  <p className="text-[9.5px] text-slate-500 mt-0.5 line-clamp-1">
                    {ad.subtitle}
                  </p>

                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    {ad.originalPrice && (
                      <span className="text-[10px] text-slate-400 line-through">
                        {ad.originalPrice}
                      </span>
                    )}
                    <span className="text-xs font-black text-[#E50914]">
                      {ad.priceText}
                    </span>
                    <span className="text-[8.5px] font-mono bg-amber-100 text-amber-900 border border-amber-300 px-1 rounded font-bold">
                      {ad.couponCode}
                    </span>
                  </div>

                  <Link
                    href={ad.href}
                    className={`w-full mt-2 py-1.5 px-3 rounded-full ${ad.buttonClass} text-white text-[10.5px] font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-95`}
                  >
                    <span>{ad.buttonText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Dots Indicator */}
        <div className="flex items-center justify-center gap-1.5 mt-2 pt-1 border-t border-slate-100 z-10">
          {BOTTOM_SLIDING_ADS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveBottom(idx)}
              className={`transition-all duration-300 cursor-pointer ${
                activeBottom === idx
                  ? 'w-4 h-1.5 bg-[#E50914] rounded-full'
                  : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400 rounded-full'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AprilTopSellingSection() {
  const { addToCart, setIsDrawerOpen } = useShop();

  const handleAdd = (item: TopSellingItem) => {
    const prod: Product = {
      id: item.id,
      sku: item.sku,
      name: item.name,
      slug: item.slug,
      category: 'power-tools',
      subcategory: 'kp-tech',
      brand: 'KP Tech',
      description: item.name,
      specifications: {},
      images: [item.image],
      price: item.price,
      compareAtPrice: item.compareAtPrice,
      gstPercentage: 18,
      stock: item.inStock ? 25 : 0,
      rating: 4.8,
      reviewCount: 38,
      warranty: '6 Months Brand Warranty',
      tags: ['KP Tech', 'Power Tools', 'Best Seller'],
      inBox: [item.name, 'Accessories', 'User Manual'],
    };

    addToCart(prod, 1);
    setIsDrawerOpen(true);
  };

  const row1Items = TOP_SELLING_ITEMS.slice(0, 5);
  const row2Items = TOP_SELLING_ITEMS.slice(5, 9);

  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large screen 6-column grid matching the exact layout */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-3 xl:gap-4 items-stretch">
          {/* Column 1: Row 1 & Row 2 Combined (row-span-2) */}
          <div className="col-start-1 row-start-1 row-span-2 flex flex-col justify-between h-full pr-1">
            {/* Title & Info Block */}
            <div className="pt-1 mb-2.5">
              <div className="w-12 h-[3px] bg-[#E50914] mb-2.5" />
              <h2 className="text-xl xl:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                April&apos;s Top Selling Products
              </h2>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Best Power Tools used by experts in carpentry, Industry, construction and more...
              </p>
            </div>

            {/* Unified Single Card containing both sliding ads */}
            <div className="flex-1 min-h-0 flex flex-col">
              <UnifiedDualPromosCard />
            </div>
          </div>

          {/* Row 1: Cards 1 - 5 */}
          {row1Items.map((item) => (
            <ProductCardItem key={item.id} item={item} onAdd={() => handleAdd(item)} />
          ))}

          {/* Row 2: Cards 6 - 9 */}
          {row2Items.map((item) => (
            <ProductCardItem key={item.id} item={item} onAdd={() => handleAdd(item)} />
          ))}

          {/* Row 2, Col 6: Empty spacer to preserve 6-column symmetry */}
          <div className="hidden lg:block" />
        </div>

        {/* Tablet & Mobile responsive layout */}
        <div className="lg:hidden space-y-6">
          {/* Title block */}
          <div>
            <div className="w-12 h-[3px] bg-[#E50914] mb-2" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              April&apos;s Top Selling Products
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-lg leading-relaxed">
              Best Power Tools used by experts in carpentry, Industry, construction and more...
            </p>
          </div>

          {/* Unified Promotional Ad Card for Mobile/Tablet */}
          <div className="max-w-md mx-auto">
            <UnifiedDualPromosCard />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {TOP_SELLING_ITEMS.map((item) => (
              <ProductCardItem key={item.id} item={item} onAdd={() => handleAdd(item)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCardItem({
  item,
  onAdd,
}: {
  item: TopSellingItem;
  onAdd: () => void;
}) {
  return (
    <div className="relative bg-white border border-slate-200/90 rounded-none hover:shadow-md transition-all duration-200 flex flex-col justify-between p-3.5 group">
      {/* Top badges */}
      <div className="absolute top-2 left-2 right-2 flex items-start justify-between z-10 pointer-events-none">
        {/* NEW LOOK diagonal ribbon */}
        {item.newLook ? (
          <span className="bg-[#E50914] text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 shadow-xs -rotate-12 transform origin-top-left">
            NEW LOOK
          </span>
        ) : (
          <span />
        )}

        {/* SALE Badge */}
        {item.onSale && (
          <span className="bg-[#E50914] text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 ml-auto shadow-xs">
            SALE
          </span>
        )}
      </div>

      {/* Product Image */}
      <Link
        href={`/product/${item.slug}`}
        className="relative w-full aspect-square flex items-center justify-center p-2 mb-2 group/img"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between text-center">
        {/* Title */}
        <Link
          href={`/product/${item.slug}`}
          className="text-center text-[11px] sm:text-[11.5px] font-bold text-slate-800 leading-snug line-clamp-3 min-h-[46px] hover:text-[#E50914] transition px-0.5"
          title={item.name}
        >
          {item.name}
        </Link>

        {/* In Stock / Out of Stock Indicator */}
        <div className="my-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold">
          <AlignJustify
            className={`w-3.5 h-3.5 stroke-[2.5] ${
              item.inStock ? 'text-[#15803d]' : 'text-[#dc2626]'
            }`}
          />
          <span className={item.inStock ? 'text-[#15803d]' : 'text-[#dc2626]'}>
            {item.inStock ? 'In stock' : 'Out of stock'}
          </span>
        </div>

        {/* Pricing */}
        <div className="min-h-[38px] flex flex-col items-center justify-center">
          {item.compareAtPrice ? (
            <div className="text-[11px] text-slate-400 line-through">
              Rs. {item.compareAtPrice.toLocaleString('en-IN')}.00
            </div>
          ) : (
            <div className="h-[16px]" />
          )}
          <div className="text-xs sm:text-[12.5px] font-extrabold text-slate-900">
            Rs. {item.price.toLocaleString('en-IN')}.00{' '}
            <span className="text-[10px] font-normal text-slate-500">inc. GST</span>
          </div>
        </div>

        {/* Action Button */}
        {item.inStock ? (
          <button
            type="button"
            onClick={onAdd}
            className="w-full mt-3 py-2 px-3 rounded-full bg-[#1c1d1d] hover:bg-black text-white text-xs font-semibold shadow-xs hover:shadow transition-all duration-200 cursor-pointer active:scale-95"
          >
            Add to cart
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="w-full mt-3 py-2 px-3 rounded-full bg-[#e2e4e7] text-[#9ca3af] text-xs font-medium cursor-not-allowed select-none"
          >
            Out of stock
          </button>
        )}
      </div>
    </div>
  );
}
