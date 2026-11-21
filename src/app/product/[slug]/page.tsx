import React from 'react';
import { PRODUCTS } from '@/data/products';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: 'Product Not Found | IndusPro Tools',
    };
  }

  return {
    title: `${product.name} | IndusPro Industrial Tools`,
    description: `${product.name} - SKU: ${product.sku}. Rated ${product.rating}/5. Buy online with 100% GST input tax credit, manufacturer warranty and fast pan-India delivery.`,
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
