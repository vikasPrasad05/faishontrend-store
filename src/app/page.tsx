import React from 'react';
import HeroCategoryBanners from '@/components/home/HeroCategoryBanners';
import TrustTickerStrip from '@/components/home/TrustTickerStrip';
import AprilTopSellingSection from '@/components/home/AprilTopSellingSection';
import CategoriesGridSection from '@/components/home/CategoriesGridSection';
import BrandShowcase from '@/components/home/BrandShowcase';
import FeaturedProductsCategorySection from '@/components/home/FeaturedProductsCategorySection';
import AhmedabadStoresSection from '@/components/home/AhmedabadStoresSection';
import RedTrustBannerStrip from '@/components/home/RedTrustBannerStrip';

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Category Banners Grid (Cordless, Power, Hand, Garden, Safety) */}
      <HeroCategoryBanners />

      {/* 2. Trust Ticker Strip (Free Delivery, Best Market Price, 6 months warranty) */}
      <TrustTickerStrip />

      {/* 3. April's Top Selling Products Section */}
      <AprilTopSellingSection />

      {/* 4. Categories Grid Section (Power Tools) */}
      <CategoriesGridSection />

      {/* 5. Brands */}
      <BrandShowcase />

      {/* 6. Featured Products by Category */}
      <FeaturedProductsCategorySection />

      {/* 7. Our Stores in Ahmedabad */}
      <AhmedabadStoresSection />

      {/* 8. 100% Genuine Red Trust Guarantee Banner */}
      <RedTrustBannerStrip />
    </div>
  );
}
