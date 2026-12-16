-- FaishonTrend Cloudflare D1 Schema

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT NOT NULL,
  brand TEXT NOT NULL,
  description TEXT NOT NULL,
  specifications_json TEXT NOT NULL DEFAULT '{}',
  images_json TEXT NOT NULL DEFAULT '[]',
  price INTEGER NOT NULL,
  compare_at_price INTEGER,
  gst_percentage INTEGER NOT NULL DEFAULT 18,
  stock INTEGER NOT NULL DEFAULT 0,
  rating REAL NOT NULL DEFAULT 4.8,
  review_count INTEGER NOT NULL DEFAULT 1,
  warranty TEXT NOT NULL DEFAULT '7-Day Easy Exchange',
  tags_json TEXT NOT NULL DEFAULT '[]',
  is_featured INTEGER NOT NULL DEFAULT 0,
  is_best_seller INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Processing',
  items_json TEXT NOT NULL DEFAULT '[]',
  total INTEGER NOT NULL,
  shipping_address_json TEXT NOT NULL DEFAULT '{}',
  payment_method TEXT NOT NULL,
  tracking_number TEXT,
  carrier TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  company TEXT,
  gstin TEXT,
  city TEXT,
  last_login TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Active',
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

