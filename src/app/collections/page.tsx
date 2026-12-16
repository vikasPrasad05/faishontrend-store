import React from 'react';
import { PRODUCTS } from '@/data/products';
import ProductListingView from '@/components/product/ProductListingView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Collections | FaishonTrend',
  description:
    'Explore our curated collection of cotton polos, casual shirts, linen overshirts, outerwear, and denim jeans.',
};

export default function CollectionsPage() {
  return (
    <ProductListingView
      initialProducts={PRODUCTS}
      categoryTitle="All Collections"
      categoryDescription="Explore our complete wardrobe of breathable cotton polos, checked and textured shirts, outerwear jackets, and straight-cut denim jeans."
    />
  );
}
