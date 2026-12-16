interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

interface ProductRow {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  brand: string;
  description: string;
  specifications_json: string;
  images_json: string;
  price: number;
  compare_at_price: number | null;
  gst_percentage: number;
  stock: number;
  rating: number;
  review_count: number;
  warranty: string;
  tags_json: string;
  is_featured: number;
  is_best_seller: number;
}

interface OrderRow {
  id: string;
  date: string;
  status: string;
  items_json: string;
  total: number;
  shipping_address_json: string;
  payment_method: string;
  tracking_number: string | null;
  carrier: string | null;
}

interface CustomerRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  gstin: string | null;
  city: string | null;
  last_login: string;
  status: string;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function mapProduct(row: ProductRow) {
  return {
    id: row.id,
    sku: row.sku,
    name: row.name,
    slug: row.slug,
    category: row.category,
    subcategory: row.subcategory,
    brand: row.brand,
    description: row.description,
    specifications: JSON.parse(row.specifications_json || '{}'),
    images: JSON.parse(row.images_json || '[]'),
    price: row.price,
    ...(row.compare_at_price ? { compareAtPrice: row.compare_at_price } : {}),
    gstPercentage: row.gst_percentage,
    stock: row.stock,
    rating: row.rating,
    reviewCount: row.review_count,
    warranty: row.warranty,
    tags: JSON.parse(row.tags_json || '[]'),
    isFeatured: Boolean(row.is_featured),
    isBestSeller: Boolean(row.is_best_seller),
  };
}

function mapOrder(row: OrderRow) {
  const shippingAddress = JSON.parse(row.shipping_address_json || '{}') as Record<string, unknown>;
  const customerEmail =
    typeof shippingAddress.customerEmail === 'string'
      ? shippingAddress.customerEmail
      : undefined;
  return {
    id: row.id,
    customerEmail,
    date: row.date,
    status: row.status,
    items: JSON.parse(row.items_json || '[]'),
    total: row.total,
    shippingAddress,
    paymentMethod: row.payment_method,
    trackingNumber: row.tracking_number || undefined,
    carrier: row.carrier || undefined,
  };
}

function mapCustomer(row: CustomerRow) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company || undefined,
    gstin: row.gstin || undefined,
    city: row.city || undefined,
    lastLogin: row.last_login,
    status: row.status || 'Active',
  };
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (!path.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      // PRODUCTS API
      if (path === '/api/products' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          'SELECT * FROM products ORDER BY created_at DESC'
        ).all<ProductRow>();
        return json({ products: results.map(mapProduct) });
      }

      if (path === '/api/products' && request.method === 'POST') {
        const p = (await request.json()) as Record<string, unknown>;
        await env.DB.prepare(
          `INSERT INTO products (
            id, sku, name, slug, category, subcategory, brand, description,
            specifications_json, images_json, price, compare_at_price,
            gst_percentage, stock, rating, review_count, warranty, tags_json,
            is_featured, is_best_seller
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            p.id,
            p.sku,
            p.name,
            p.slug,
            p.category,
            p.subcategory,
            p.brand,
            p.description || '',
            JSON.stringify(p.specifications || {}),
            JSON.stringify(p.images || []),
            Number(p.price) || 0,
            p.compareAtPrice ? Number(p.compareAtPrice) : null,
            Number(p.gstPercentage) || 18,
            Number(p.stock) || 0,
            Number(p.rating) || 4.8,
            Number(p.reviewCount) || 1,
            p.warranty || '7-Day Easy Exchange',
            JSON.stringify(p.tags || []),
            p.isFeatured ? 1 : 0,
            p.isBestSeller ? 1 : 0
          )
          .run();
        return json({ ok: true, id: p.id }, 201);
      }

      if (path.startsWith('/api/products/') && request.method === 'PUT') {
        const id = decodeURIComponent(path.replace('/api/products/', ''));
        const p = (await request.json()) as Record<string, unknown>;
        await env.DB.prepare(
          `UPDATE products SET
            name = COALESCE(?, name),
            sku = COALESCE(?, sku),
            brand = COALESCE(?, brand),
            category = COALESCE(?, category),
            subcategory = COALESCE(?, subcategory),
            description = COALESCE(?, description),
            images_json = COALESCE(?, images_json),
            price = COALESCE(?, price),
            stock = COALESCE(?, stock)
          WHERE id = ?`
        )
          .bind(
            p.name ?? null,
            p.sku ?? null,
            p.brand ?? null,
            p.category ?? null,
            p.subcategory ?? null,
            p.description ?? null,
            p.images ? JSON.stringify(p.images) : null,
            p.price !== undefined ? Number(p.price) : null,
            p.stock !== undefined ? Number(p.stock) : null,
            id
          )
          .run();
        return json({ ok: true });
      }

      if (path.startsWith('/api/products/') && request.method === 'DELETE') {
        const id = decodeURIComponent(path.replace('/api/products/', ''));
        await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      // ORDERS API
      if (path === '/api/orders' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          'SELECT * FROM orders ORDER BY created_at DESC'
        ).all<OrderRow>();
        return json({ orders: results.map(mapOrder) });
      }

      if (path === '/api/orders' && request.method === 'POST') {
        const o = (await request.json()) as Record<string, unknown>;
        const shippingPayload = {
          ...((o.shippingAddress as Record<string, unknown>) || {}),
          ...(o.customerEmail ? { customerEmail: String(o.customerEmail).toLowerCase() } : {}),
        };
        await env.DB.prepare(
          `INSERT INTO orders (
            id, date, status, items_json, total, shipping_address_json,
            payment_method, tracking_number, carrier
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            o.id,
            o.date,
            o.status || 'Processing',
            JSON.stringify(o.items || []),
            Number(o.total) || 0,
            JSON.stringify(shippingPayload),
            o.paymentMethod || 'UPI',
            o.trackingNumber || null,
            o.carrier || null
          )
          .run();

        // Decrement stock for ordered items
        const items = (o.items as Array<{ id: string; quantity: number }>) || [];
        for (const item of items) {
          await env.DB.prepare(
            'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?'
          )
            .bind(Number(item.quantity) || 1, item.id)
            .run();
        }
        return json({ ok: true, id: o.id }, 201);
      }

      if (path.startsWith('/api/orders/') && request.method === 'PUT') {
        const id = decodeURIComponent(path.replace('/api/orders/', ''));
        const body = (await request.json()) as Record<string, unknown>;
        await env.DB.prepare(
          `UPDATE orders SET
            status = COALESCE(?, status),
            tracking_number = COALESCE(?, tracking_number),
            carrier = COALESCE(?, carrier)
          WHERE id = ?`
        )
          .bind(
            body.status ?? null,
            body.trackingNumber ?? null,
            body.carrier ?? null,
            id
          )
          .run();
        return json({ ok: true });
      }

      if (path.startsWith('/api/orders/') && request.method === 'DELETE') {
        const id = decodeURIComponent(path.replace('/api/orders/', ''));
        await env.DB.prepare('DELETE FROM orders WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      // CUSTOMERS API
      if (path === '/api/customers' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          'SELECT * FROM customers ORDER BY created_at DESC'
        ).all<CustomerRow>();
        return json({ customers: results.map(mapCustomer) });
      }

      if (path === '/api/customers' && request.method === 'POST') {
        const c = (await request.json()) as Record<string, unknown>;
        const email = String(c.email || '').trim().toLowerCase();
        const existing = await env.DB.prepare(
          'SELECT id FROM customers WHERE LOWER(email) = ?'
        )
          .bind(email)
          .first<{ id: string }>();

        if (existing) {
          await env.DB.prepare(
            `UPDATE customers SET
              name = COALESCE(?, name),
              phone = COALESCE(?, phone),
              city = COALESCE(?, city),
              last_login = ?
            WHERE id = ?`
          )
            .bind(c.name ?? null, c.phone ?? null, c.city ?? null, c.lastLogin || 'Just now', existing.id)
            .run();
          return json({ ok: true, id: existing.id });
        }

        const newId = String(c.id || `cust-${Date.now()}`);
        await env.DB.prepare(
          `INSERT INTO customers (id, name, email, phone, company, gstin, city, last_login, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            newId,
            c.name,
            email,
            c.phone || '',
            c.company || null,
            c.gstin || null,
            c.city || null,
            c.lastLogin || 'Just now',
            c.status || 'Active'
          )
          .run();
        return json({ ok: true, id: newId }, 201);
      }

      if (path.startsWith('/api/customers/') && request.method === 'PUT') {
        const id = decodeURIComponent(path.replace('/api/customers/', ''));
        const c = (await request.json()) as Record<string, unknown>;
        await env.DB.prepare(
          `UPDATE customers SET
            name = COALESCE(?, name),
            email = COALESCE(?, email),
            phone = COALESCE(?, phone),
            city = COALESCE(?, city),
            company = COALESCE(?, company),
            gstin = COALESCE(?, gstin),
            status = COALESCE(?, status)
          WHERE id = ?`
        )
          .bind(
            c.name ?? null,
            c.email ?? null,
            c.phone ?? null,
            c.city ?? null,
            c.company ?? null,
            c.gstin ?? null,
            c.status ?? null,
            id
          )
          .run();
        return json({ ok: true });
      }

      if (path.startsWith('/api/customers/') && request.method === 'DELETE') {
        const id = decodeURIComponent(path.replace('/api/customers/', ''));
        await env.DB.prepare('DELETE FROM customers WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      return json({ error: 'Not found' }, 404);
    } catch (err) {
      return json({ error: (err as Error).message || 'Database error' }, 500);
    }
  },
};

export default worker;

