'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { Product } from '@/types';

type TabKey = 'polos' | 'shirts' | 'jackets' | 'denim';

interface FeaturedCategoryProduct {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  category: string;
  categorySlug: string;
  brand: string;
}

const PRODUCTS_BY_TAB: Record<TabKey, FeaturedCategoryProduct[]> = {
  polos: [
    {
      id: 'ft-ts-01',
      name: 'Calvornis Jacquard Collar Polo',
      slug: 'calvornis-jacquard-collar-polo',
      image: '/clothing/tshirts/tshirt-10.jpg',
      price: 1890,
      category: 'T-Shirts & Polos',
      categorySlug: 't-shirts-polos',
      brand: 'Calvornis',
    },
    {
      id: 'ft-ts-02',
      name: 'Earth Brown Ribbed Knit Polo',
      slug: 'earth-brown-ribbed-polo',
      image: '/clothing/tshirts/tshirt-20.jpg',
      price: 1650,
      category: 'T-Shirts & Polos',
      categorySlug: 't-shirts-polos',
      brand: 'FaishonTrend Studio',
    },
    {
      id: 'ft-ts-03',
      name: 'Open-Knit Short Sleeve Tee',
      slug: 'open-knit-short-sleeve-summer-tee',
      image: '/clothing/tshirts/tshirt-04.jpg',
      price: 1490,
      category: 'T-Shirts & Polos',
      categorySlug: 't-shirts-polos',
      brand: 'FaishonTrend Studio',
    },
    {
      id: 'ft-ts-04',
      name: 'Daypath Contrast Trim Minimalist Tee',
      slug: 'daypath-contrast-trim-tee',
      image: '/clothing/tshirts/tshirt-21.jpg',
      price: 1290,
      category: 'T-Shirts & Polos',
      categorySlug: 't-shirts-polos',
      brand: 'Daypath',
    },
  ],
  shirts: [
    {
      id: 'ft-sh-01',
      name: 'Cahoot Blue & Beige Checked Shirt',
      slug: 'cahoot-blue-beige-checked-shirt',
      image: '/clothing/menswear/menswear-18.jpg',
      price: 2190,
      category: 'Shirts & Overshirts',
      categorySlug: 'shirts-overshirts',
      brand: 'Cahoot',
    },
    {
      id: 'ft-sh-02',
      name: 'Teal Blue Windowpane Shirt',
      slug: 'teal-blue-windowpane-checked-shirt',
      image: '/clothing/menswear/menswear-19.jpg',
      price: 2290,
      category: 'Shirts & Overshirts',
      categorySlug: 'shirts-overshirts',
      brand: 'Cahoot',
    },
    {
      id: 'ft-sh-03',
      name: 'The Modern Summer Linen Overshirt',
      slug: 'modern-summer-linen-overshirt',
      image: '/clothing/menswear/menswear-14.jpg',
      price: 2790,
      category: 'Shirts & Overshirts',
      categorySlug: 'shirts-overshirts',
      brand: 'Vestige',
    },
    {
      id: 'ft-sh-04',
      name: 'Grey Textured Casual Shirt',
      slug: 'grey-textured-casual-shirt',
      image: '/clothing/menswear/menswear-13.jpg',
      price: 2350,
      category: 'Shirts & Overshirts',
      categorySlug: 'shirts-overshirts',
      brand: 'Vestige',
    },
  ],
  jackets: [
    {
      id: 'ft-jk-01',
      name: 'Minimalist Espresso Brown Jacket',
      slug: 'minimalist-espresso-brown-jacket',
      image: '/clothing/menswear/menswear-12.jpg',
      price: 4290,
      category: 'Jackets & Outerwear',
      categorySlug: 'jackets-outerwear',
      brand: 'FaishonTrend Studio',
    },
    {
      id: 'ft-jk-02',
      name: 'Beige Structured Utility Jacket',
      slug: 'beige-structured-utility-jacket',
      image: '/clothing/menswear/menswear-25.jpg',
      price: 3990,
      category: 'Jackets & Outerwear',
      categorySlug: 'jackets-outerwear',
      brand: 'Vestige',
    },
    {
      id: 'ft-jk-03',
      name: 'Manfinity Ombre Drop-Shoulder Kimono',
      slug: 'manfinity-ombre-kimono',
      image: '/clothing/tshirts/tshirt-18.jpg',
      price: 2150,
      category: 'Jackets & Outerwear',
      categorySlug: 'jackets-outerwear',
      brand: 'Manfinity',
    },
    {
      id: 'ft-ts-05',
      name: 'High-Neck Ribbed Knitwear Set',
      slug: 'high-neck-ribbed-knitwear-set',
      image: '/clothing/tshirts/tshirt-16.jpg',
      price: 3490,
      category: 'T-Shirts & Polos',
      categorySlug: 't-shirts-polos',
      brand: 'FaishonTrend Studio',
    },
  ],
  denim: [
    {
      id: 'ft-dn-01',
      name: 'Dark Indigo Selvedge Wide-Leg Jeans',
      slug: 'dark-indigo-selvedge-wide-leg-jeans',
      image: '/clothing/menswear/menswear-03.jpg',
      price: 2990,
      category: 'Jeans',
      categorySlug: 'denim-trousers',
      brand: 'FaishonTrend Studio',
    },
    {
      id: 'ft-dn-02',
      name: 'Stone Khaki Straight-Fit Jeans',
      slug: 'stone-khaki-straight-fit-jeans',
      image: '/clothing/menswear/menswear-06.jpg',
      price: 2790,
      category: 'Jeans',
      categorySlug: 'denim-trousers',
      brand: 'Vestige',
    },
    {
      id: 'ft-dn-03',
      name: 'Classic Blue Straight-Cut Jeans',
      slug: 'classic-blue-straight-cut-jeans',
      image: '/clothing/menswear/menswear-32.jpg',
      price: 2590,
      category: 'Jeans',
      categorySlug: 'denim-trousers',
      brand: 'FaishonTrend Studio',
    },
    {
      id: 'ft-dn-04',
      name: 'Vestige Vintage Wash Jeans',
      slug: 'vestige-vintage-wash-jeans',
      image: '/clothing/menswear/menswear-27.jpg',
      price: 2890,
      category: 'Jeans',
      categorySlug: 'denim-trousers',
      brand: 'Vestige',
    },
  ],
};

const TABS: { key: TabKey; label: string }[] = [
  { key: 'polos', label: 'Polos & Tees' },
  { key: 'shirts', label: 'Shirts & Overshirts' },
  { key: 'jackets', label: 'Outerwear' },
  { key: 'denim', label: 'Jeans' },
];

export default function FeaturedProductsCategorySection() {
  const [activeTab, setActiveTab] = useState<TabKey>('polos');
  const { addToCart, setIsDrawerOpen } = useShop();
  const items = PRODUCTS_BY_TAB[activeTab];

  const handleAdd = (item: FeaturedCategoryProduct) => {
    const prod: Product = {
      id: item.id,
      name: item.name,
      slug: item.slug,
      sku: item.id.toUpperCase(),
      brand: item.brand,
      category: item.categorySlug,
      subcategory: item.categorySlug,
      price: item.price,
      gstPercentage: 18,
      stock: 15,
      rating: 4.8,
      reviewCount: 22,
      description: `${item.brand} — ${item.category}`,
      images: [item.image],
      specifications: {},
      warranty: '7-Day Easy Exchange',
      tags: [item.category],
    };
    addToCart(prod, 1);
    setIsDrawerOpen(true);
  };

  return (
    <section className="bg-[#f5f3ee] border-b border-[#d9d5cc] py-16 lg:py-24 select-none">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-10 border-b border-[#d9d5cc]">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-2">
              Curated edits
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-normal text-[#1a1a1a] leading-[1.2]">
              Wardrobe by discipline
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`text-[13px] tracking-[0.02em] pb-1 transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#1a1a1a] border-b border-[#1a1a1a]'
                      : 'text-[#6a6a6a] hover:text-[#1a1a1a]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Aligned Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {items.map((item) => (
            <article key={item.id} className="group flex flex-col justify-between">
              <div>
                <div className="relative aspect-[3/4] w-full bg-[#ebe7df] overflow-hidden mb-4">
                  <Link href={`/product/${item.slug}`}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </Link>
                </div>
                <p className="text-[12px] text-[#6a6a6a] mb-1">
                  {item.brand} · {item.category}
                </p>
                <h3 className="text-[15px] font-normal text-[#1a1a1a] leading-[1.35] mb-3">
                  <Link
                    href={`/product/${item.slug}`}
                    className="hover:underline underline-offset-4 decoration-1"
                  >
                    {item.name}
                  </Link>
                </h3>
              </div>

              <div className="pt-3 border-t border-[#d9d5cc] space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[14px] text-[#1a1a1a]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[12px] text-[#6a6a6a]">Incl. GST</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(item)}
                  className="btn-aesop w-full"
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#d9d5cc] flex justify-end">
          <Link href="/collections" className="link-cta">
            <span>Discover more garments</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
