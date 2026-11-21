import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    id: 'power-tools',
    name: 'Power Tools',
    slug: 'power-tools',
    description: 'Heavy-duty industrial electric and cordless power tools designed for precision and durability.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    subcategories: [
      // Cutting Group
      { id: 'saws', name: 'Saws', slug: 'saws', group: 'Cutting' },
      { id: 'grinders', name: 'Grinders', slug: 'grinders', group: 'Cutting' },
      { id: 'marble-cutters', name: 'Marble Cutters', slug: 'marble-cutters', group: 'Cutting' },
      { id: 'core-cutters', name: 'Core Cutters', slug: 'core-cutters', group: 'Cutting' },
      // Drill & Fastening Group
      { id: 'drills', name: 'Drills', slug: 'drills', group: 'Drill & Fastening' },
      { id: 'rotary-hammers', name: 'Rotary Hammers', slug: 'rotary-hammers', group: 'Drill & Fastening' },
      { id: 'impact-wrenches', name: 'Impact Wrenches', slug: 'impact-wrenches', group: 'Drill & Fastening' },
      { id: 'demolition-hammers', name: 'Demolition Hammers', slug: 'demolition-hammers', group: 'Drill & Fastening' },
      // Finishing & Shaping Group
      { id: 'polishers', name: 'Polishers', slug: 'polishers', group: 'Finishing & Shaping' },
      { id: 'trimmers', name: 'Trimmers', slug: 'trimmers', group: 'Finishing & Shaping' },
      { id: 'routers', name: 'Routers', slug: 'routers', group: 'Finishing & Shaping' },
      { id: 'sanders', name: 'Sanders', slug: 'sanders', group: 'Finishing & Shaping' },
      { id: 'heat-guns', name: 'Heat Guns', slug: 'heat-guns', group: 'Finishing & Shaping' },
      // More Power Tools Group
      { id: 'welding-machines', name: 'Welding Machines', slug: 'welding-machines', group: 'More Power Tools' },
    ],
  },
  {
    id: 'air-tools-compressors',
    name: 'Air Tools / Compressors',
    slug: 'air-tools-compressors',
    description: 'Pneumatic equipment, silent industrial compressors, and high-precision spray and inflation systems.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    subcategories: [
      { id: 'air-spray-guns', name: 'Air Spray Guns', slug: 'air-spray-guns', group: 'Pneumatic Applicators' },
      { id: 'air-tire-inflating-guns', name: 'Air Tire Inflating Guns', slug: 'air-tire-inflating-guns', group: 'Pneumatic Applicators' },
      { id: 'air-washing-guns', name: 'Air Washing Guns', slug: 'air-washing-guns', group: 'Pneumatic Applicators' },
      { id: 'air-compressors', name: 'Air Compressors', slug: 'air-compressors', group: 'Compressed Air Systems' },
    ],
  },
  {
    id: 'outdoor-tools',
    name: 'Outdoor Tools',
    slug: 'outdoor-tools',
    description: 'Site cleanup equipment, industrial blowers, high-pressure washers, and heavy-duty dust extractors.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    subcategories: [
      { id: 'air-blowers', name: 'Air Blowers', slug: 'air-blowers', group: 'Site Maintenance' },
      { id: 'pressure-washers', name: 'Pressure Washers', slug: 'pressure-washers', group: 'Cleaning Equipment' },
      { id: 'vacuum-cleaners', name: 'Vacuum Cleaners', slug: 'vacuum-cleaners', group: 'Dust & Extraction' },
    ],
  },
  {
    id: 'hand-tools',
    name: 'Hand Tools',
    slug: 'hand-tools',
    description: 'Precision forged chrome-vanadium spanners, socket sets, heavy striking hammers, and industrial pliers.',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80',
    subcategories: [
      { id: 'wrenches', name: 'Wrenches & Spanners', slug: 'wrenches', group: 'Fastening Hand Tools' },
      { id: 'hammers', name: 'Hammers & Mallets', slug: 'hammers', group: 'Striking Tools' },
      { id: 'pliers', name: 'Pliers & Grips', slug: 'pliers', group: 'Gripping Tools' },
      { id: 'hand-cutting-tools', name: 'Hand Cutting Tools', slug: 'hand-cutting-tools', group: 'Manual Cutters' },
    ],
  },
  {
    id: 'safety',
    name: 'Safety & PPE',
    slug: 'safety',
    description: 'ISI and CE certified personal protective equipment, steel-toe shoes, safety helmets, and cut-resistant gloves.',
    image: 'https://images.unsplash.com/photo-1578873375969-d7037741e410?auto=format&fit=crop&w=800&q=80',
    subcategories: [
      { id: 'safety-shoes', name: 'Safety Shoes', slug: 'safety-shoes', group: 'Foot Protection' },
      { id: 'helmets-face-protection', name: 'Helmets & Face Shields', slug: 'helmets-face-protection', group: 'Head & Face' },
      { id: 'cut-resistant-gloves', name: 'Cut-Resistant Gloves', slug: 'cut-resistant-gloves', group: 'Hand Safety' },
      { id: 'fall-protection', name: 'Fall Protection & Harnesses', slug: 'fall-protection', group: 'Site Safety' },
    ],
  },
];

export const VISUAL_CATEGORY_TILES = [
  { name: 'Saws', slug: 'saws', categorySlug: 'power-tools', count: '42+ Models', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80' },
  { name: 'Grinders', slug: 'grinders', categorySlug: 'power-tools', count: '65+ Models', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80' },
  { name: 'Marble Cutters', slug: 'marble-cutters', categorySlug: 'power-tools', count: '28+ Models', image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=400&q=80' },
  { name: 'Core Cutters', slug: 'core-cutters', categorySlug: 'power-tools', count: '16+ Models', image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80' },
  { name: 'Rotary Hammers', slug: 'rotary-hammers', categorySlug: 'power-tools', count: '34+ Models', image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=400&q=80' },
  { name: 'Impact Wrenches', slug: 'impact-wrenches', categorySlug: 'power-tools', count: '22+ Models', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80' },
  { name: 'Demolition Hammers', slug: 'demolition-hammers', categorySlug: 'power-tools', count: '18+ Models', image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=400&q=80' },
  { name: 'Polishers', slug: 'polishers', categorySlug: 'power-tools', count: '25+ Models', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Trimmers', slug: 'trimmers', categorySlug: 'power-tools', count: '19+ Models', image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=400&q=80' },
  { name: 'Routers', slug: 'routers', categorySlug: 'power-tools', count: '14+ Models', image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sanders', slug: 'sanders', categorySlug: 'power-tools', count: '30+ Models', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80' },
  { name: 'Heat Guns', slug: 'heat-guns', categorySlug: 'power-tools', count: '12+ Models', image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=400&q=80' },
  { name: 'Welding Machines', slug: 'welding-machines', categorySlug: 'power-tools', count: '38+ Models', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80' },
  { name: 'Drills', slug: 'drills', categorySlug: 'power-tools', count: '55+ Models', image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=400&q=80' },
  { name: 'Air Compressors', slug: 'air-compressors', categorySlug: 'air-tools-compressors', count: '24+ Models', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80' },
  { name: 'Safety Shoes', slug: 'safety-shoes', categorySlug: 'safety', count: '48+ Models', image: 'https://images.unsplash.com/photo-1578873375969-d7037741e410?auto=format&fit=crop&w=400&q=80' },
];

export const BRANDS = [
  { name: 'Bosch Professional', slug: 'bosch', logoText: 'BOSCH', badge: 'Authorized Partner' },
  { name: 'Makita Industrial', slug: 'makita', logoText: 'makita', badge: 'Direct OEM' },
  { name: 'DeWalt Heavy Duty', slug: 'dewalt', logoText: 'DEWALT', badge: 'Guaranteed Tough' },
  { name: 'Stanley Industrial', slug: 'stanley', logoText: 'STANLEY', badge: 'Pro Line' },
  { name: 'IndusPro ProLine', slug: 'induspro', logoText: 'INDUSPRO', badge: 'Exclusive Brand' },
  { name: 'Hikoki Powertools', slug: 'hikoki', logoText: 'HIKOKI', badge: 'Japanese Precision' },
  { name: 'KPT Shakti', slug: 'kpt', logoText: 'KPT SHAKTI', badge: 'Made In India' },
  { name: 'ESAB Welding', slug: 'esab', logoText: 'ESAB', badge: 'Welding Excellence' },
];
