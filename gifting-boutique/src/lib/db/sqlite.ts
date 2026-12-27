import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SEED_PRODUCTS } from "../catalog/seedData";

let dbInstance: DatabaseSync | null = null;

function resolveDatabasePath(): string {
  const configured = process.env.DATABASE_PATH || "./data/boutique.db";
  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

export function getDb(): DatabaseSync {
  if (dbInstance) {
    return dbInstance;
  }

  const dbPath = resolveDatabasePath();
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      price_inr INTEGER NOT NULL,
      compare_at_inr INTEGER,
      images_json TEXT NOT NULL,
      category TEXT NOT NULL,
      relationships_json TEXT NOT NULL,
      occasions_json TEXT NOT NULL,
      is_personalisable INTEGER NOT NULL DEFAULT 0,
      personalisation_hint TEXT,
      hamper_eligible INTEGER NOT NULL DEFAULT 0,
      hamper_category TEXT,
      variants_json TEXT NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      is_bestseller INTEGER NOT NULL DEFAULT 0,
      badge TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      shipping_address_json TEXT NOT NULL,
      gift_message TEXT,
      items_json TEXT NOT NULL,
      subtotal_inr INTEGER NOT NULL,
      discount_inr INTEGER NOT NULL DEFAULT 0,
      coupon_code TEXT,
      delivery_charge_inr INTEGER NOT NULL DEFAULT 0,
      total_inr INTEGER NOT NULL,
      payment_provider TEXT NOT NULL DEFAULT 'razorpay',
      payment_status TEXT NOT NULL,
      order_status TEXT NOT NULL,
      razorpay_order_id TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_gift_requests (
      id TEXT PRIMARY KEY,
      request_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      recipient_for TEXT NOT NULL,
      occasion TEXT NOT NULL,
      budget_inr TEXT NOT NULL,
      gift_description TEXT NOT NULL,
      preferred_delivery_date TEXT,
      reference_images_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  const countRow = db.prepare("SELECT COUNT(*) as cnt FROM products").get() as { cnt: number };
  if (!countRow || Number(countRow.cnt) === 0) {
    const insert = db.prepare(`
      INSERT INTO products (
        id, slug, name, subtitle, description, price_inr, compare_at_inr,
        images_json, category, relationships_json, occasions_json,
        is_personalisable, personalisation_hint, hamper_eligible, hamper_category,
        variants_json, stock, is_bestseller, badge, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of SEED_PRODUCTS) {
      insert.run(
        p.id,
        p.slug,
        p.name,
        p.subtitle,
        p.description,
        p.priceInr,
        p.compareAtInr ?? null,
        JSON.stringify(p.images),
        p.category,
        JSON.stringify(p.relationships),
        JSON.stringify(p.occasions),
        p.isPersonalisable ? 1 : 0,
        p.personalisationHint ?? null,
        p.hamperEligible ? 1 : 0,
        p.hamperCategory ?? null,
        JSON.stringify(p.variants),
        p.stock,
        p.isBestseller ? 1 : 0,
        p.badge ?? null,
        p.createdAt
      );
    }
  }

  dbInstance = db;
  return db;
}
