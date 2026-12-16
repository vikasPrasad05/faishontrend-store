import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    id: 't-shirts-polos',
    name: 'T-Shirts & Polos',
    slug: 't-shirts-polos',
    description:
      'Breathable knit polos, jacquard-collar tees, ribbed turtlenecks, and relaxed summer silhouettes crafted for everyday wear.',
    image: '/clothing/tshirts/tshirt-10.jpg',
    subcategories: [
      { id: 'polos', name: 'Polo Shirts', slug: 'polos', group: 'Tops' },
      { id: 'knit-tees', name: 'Knit & Summer Tees', slug: 'knit-tees', group: 'Tops' },
      { id: 'oversized-tees', name: 'Oversized & Graphic Tees', slug: 'oversized-tees', group: 'Tops' },
      { id: 'turtlenecks', name: 'Ribbed Knitwear', slug: 'turtlenecks', group: 'Knitwear' },
    ],
  },
  {
    id: 'shirts-overshirts',
    name: 'Shirts & Overshirts',
    slug: 'shirts-overshirts',
    description:
      'Textured cotton button-downs, plaid check shirts, breezy summer overshirts, and resort prints.',
    image: '/clothing/menswear/menswear-14.jpg',
    subcategories: [
      { id: 'checked-shirts', name: 'Checked & Plaid Shirts', slug: 'checked-shirts', group: 'Casual Shirts' },
      { id: 'textured-shirts', name: 'Textured & Linen Shirts', slug: 'textured-shirts', group: 'Casual Shirts' },
      { id: 'overshirts', name: 'Summer Overshirts', slug: 'overshirts', group: 'Layering' },
      { id: 'resort-shirts', name: 'Resort & Print Shirts', slug: 'resort-shirts', group: 'Resort' },
    ],
  },
  {
    id: 'jackets-outerwear',
    name: 'Jackets & Outerwear',
    slug: 'jackets-outerwear',
    description:
      'Minimalist streetwear jackets, tailored beige blousons, and drop-shoulder layering pieces.',
    image: '/clothing/menswear/menswear-12.jpg',
    subcategories: [
      { id: 'casual-jackets', name: 'Casual Jackets', slug: 'casual-jackets', group: 'Outerwear' },
      { id: 'kimonos', name: 'Kimonos & Wraps', slug: 'kimonos', group: 'Outerwear' },
    ],
  },
  {
    id: 'denim-trousers',
    name: 'Jeans',
    slug: 'denim-trousers',
    description:
      'Relaxed-fit jeans, straight-cut selvedge denim, washed indigo, and coordinated casual sets.',
    image: '/clothing/menswear/menswear-03.jpg',
    subcategories: [
      { id: 'jeans', name: 'All Jeans', slug: 'jeans', group: 'Jeans' },
      { id: 'casual-sets', name: 'Jeans & Outfit Sets', slug: 'casual-sets', group: 'Outfits' },
      { id: 'denim-wear', name: 'Straight & Relaxed Jeans', slug: 'denim-wear', group: 'Bottoms' },
    ],
  },
  {
    id: 'formal-tailoring',
    name: 'Formal & Smart Casual',
    slug: 'formal-tailoring',
    description:
      'Crisp tailored shirts, structured separates, and smart-casual ensembles for office and evening occasions.',
    image: '/clothing/menswear/menswear-23.jpg',
    subcategories: [
      { id: 'business-shirts', name: 'Business & Dress Shirts', slug: 'business-shirts', group: 'Tailoring' },
      { id: 'smart-casual', name: 'Smart Casual Sets', slug: 'smart-casual', group: 'Tailoring' },
    ],
  },
];

export const VISUAL_CATEGORY_TILES = [
  { name: 'Polo Shirts', slug: 'polos', categorySlug: 't-shirts-polos', count: '12+ Styles', image: '/clothing/tshirts/tshirt-20.jpg' },
  { name: 'Knit Tees', slug: 'knit-tees', categorySlug: 't-shirts-polos', count: '10+ Styles', image: '/clothing/tshirts/tshirt-04.jpg' },
  { name: 'Checked Shirts', slug: 'checked-shirts', categorySlug: 'shirts-overshirts', count: '14+ Styles', image: '/clothing/menswear/menswear-18.jpg' },
  { name: 'Overshirts', slug: 'overshirts', categorySlug: 'shirts-overshirts', count: '8+ Styles', image: '/clothing/menswear/menswear-14.jpg' },
  { name: 'Casual Jackets', slug: 'casual-jackets', categorySlug: 'jackets-outerwear', count: '6+ Styles', image: '/clothing/menswear/menswear-12.jpg' },
  { name: 'Jeans', slug: 'jeans', categorySlug: 'denim-trousers', count: '18+ Styles', image: '/clothing/menswear/menswear-03.jpg' },
  { name: 'Formal Wear', slug: 'business-shirts', categorySlug: 'formal-tailoring', count: '8+ Styles', image: '/clothing/menswear/menswear-23.jpg' },
  { name: 'Resort Prints', slug: 'resort-shirts', categorySlug: 'shirts-overshirts', count: '6+ Styles', image: '/clothing/menswear/menswear-33.jpg' },
];

export const BRANDS = [
  { name: 'FaishonTrend Studio', slug: 'faishontrend-studio' },
  { name: 'Calvornis', slug: 'calvornis' },
  { name: 'Manfinity', slug: 'manfinity' },
  { name: 'Daypath', slug: 'daypath' },
  { name: 'Cahoot', slug: 'cahoot' },
  { name: 'Vestige', slug: 'vestige' },
];
