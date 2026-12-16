import React, { Suspense } from 'react';
import { PRODUCTS } from '@/data/products';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [...PRODUCTS.map((p) => ({ slug: p.slug })), { slug: 'custom' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: 'Product Not Found | FaishonTrend',
    };
  }

  return {
    title: `${product.name} | FaishonTrend`,
    description: `${product.name} - SKU: ${product.sku}. Buy online at FaishonTrend with GST invoicing and pan-India delivery.`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.images[0],
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  if (slug === 'custom') {
    return (
      <Suspense
        fallback={
          <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
            Loading garment…
          </div>
        }
      >
        <ProductDetailClient
          product={PRODUCTS[0]}
          relatedProducts={PRODUCTS.slice(1, 5)}
          isCustomLookup
        />
      </Suspense>
    );
  }

  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Related products from same category or subcategory
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.subcategory === product.subcategory || p.category === product.category)
  );

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
