import React from 'react';
import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import ProductListingView from '@/components/product/ProductListingView';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  const slugs = new Set<string>();
  CATEGORIES.forEach((cat) => {
    slugs.add(cat.slug);
    cat.subcategories.forEach((sub) => slugs.add(sub.slug));
  });
  return Array.from(slugs).map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;

  // Check category or subcategory
  const matchedCategory = CATEGORIES.find(
    (c) => c.slug === category || c.subcategories.some((s) => s.slug === category)
  );

  const sub = matchedCategory?.subcategories.find((s) => s.slug === category);
  const title = sub ? sub.name : matchedCategory?.name || category.replace(/-/g, ' ');

  return {
    title: `${title} | FaishonTrend`,
    description: `Shop authentic ${title} with GST invoice and official warranty at FaishonTrend.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  // Find category or subcategory details
  let categoryTitle = category.replace(/-/g, ' ').toUpperCase();
  let categoryDescription = 'Shop heavy-duty industrial equipment with genuine manufacturer warranty and automated GST tax invoicing.';

  const parentCat = CATEGORIES.find((c) => c.slug === category);
  if (parentCat) {
    categoryTitle = parentCat.name;
    categoryDescription = parentCat.description;
  } else {
    // Check if it is a subcategory
    for (const c of CATEGORIES) {
      const sub = c.subcategories.find((s) => s.slug === category);
      if (sub) {
        categoryTitle = `${sub.name} (${c.name})`;
        categoryDescription = `Explore precision-engineered ${sub.name} designed for continuous workshop and job-site performance.`;
        break;
      }
    }
  }

  // Filter products for this category or subcategory
  const categoryProducts = PRODUCTS.filter(
    (p) => p.category === category || p.subcategory === category
  );

  // If no products and not found anywhere, we still render nicely or return notFound
  const isKnown = CATEGORIES.some(
    (c) => c.slug === category || c.subcategories.some((s) => s.slug === category)
  );

  if (!isKnown && categoryProducts.length === 0) {
    notFound();
  }

  return (
    <ProductListingView
      initialProducts={PRODUCTS}
      categorySlug={category}
      categoryTitle={categoryTitle}
      categoryDescription={categoryDescription}
    />
  );
}
