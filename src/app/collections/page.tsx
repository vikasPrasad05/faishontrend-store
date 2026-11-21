import React from 'react';
import { PRODUCTS } from '@/data/products';
import ProductListingView from '@/components/product/ProductListingView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Industrial Tools & Machinery Catalog | IndusPro',
  description:
    'Browse our comprehensive inventory of heavy-duty power tools, pneumatic compressors, cutting machines, hand tools and ISI safety equipment with GST input credit.',
};

export default function CollectionsPage() {
  return (
    <ProductListingView
      initialProducts={PRODUCTS}
      categoryTitle="All Industrial Tools & Machinery"
      categoryDescription="Explore India's leading catalog of certified power tools, air compressors, inverter welding machines, hand tools, and safety gear with full manufacturer warranty and GST tax invoicing."
    />
  );
}
