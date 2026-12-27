import crypto from "node:crypto";
import { getDb } from "../sqlite";
import type { OccasionTag, Product, ProductCategory, RelationshipTag } from "../../types";

function mapRowToProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    subtitle: String(row.subtitle),
    description: String(row.description),
    priceInr: Number(row.price_inr),
    compareAtInr: row.compare_at_inr ? Number(row.compare_at_inr) : undefined,
    images: JSON.parse(String(row.images_json)),
    category: String(row.category) as ProductCategory,
    relationships: JSON.parse(String(row.relationships_json)) as RelationshipTag[],
    occasions: JSON.parse(String(row.occasions_json)) as OccasionTag[],
    isPersonalisable: Boolean(row.is_personalisable),
    personalisationHint: row.personalisation_hint
      ? String(row.personalisation_hint)
      : undefined,
    hamperEligible: Boolean(row.hamper_eligible),
    hamperCategory: row.hamper_category
      ? (String(row.hamper_category) as Product["hamperCategory"])
      : undefined,
    variants: JSON.parse(String(row.variants_json)),
    stock: Number(row.stock),
    isBestseller: Boolean(row.is_bestseller),
    badge: row.badge ? String(row.badge) : undefined,
    createdAt: String(row.created_at),
  };
}

export interface ProductQueryFilters {
  category?: string;
  relationship?: string;
  occasion?: string;
  search?: string;
  personalisable?: boolean;
  hamperEligible?: boolean;
  bestsellers?: boolean;
  sort?: "featured" | "price-asc" | "price-desc" | "newest";
}

export function listProducts(filters: ProductQueryFilters = {}): Product[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM products ORDER BY created_at ASC").all();
  let products = rows.map(mapRowToProduct);

  if (filters.category && filters.category !== "all") {
    products = products.filter((p) => p.category === filters.category);
  }
  if (filters.relationship && filters.relationship !== "all") {
    products = products.filter((p) =>
      p.relationships.includes(filters.relationship as RelationshipTag)
    );
  }
  if (filters.occasion && filters.occasion !== "all") {
    products = products.filter((p) =>
      p.occasions.includes(filters.occasion as OccasionTag)
    );
  }
  if (filters.personalisable) {
    products = products.filter((p) => p.isPersonalisable);
  }
  if (filters.hamperEligible) {
    products = products.filter((p) => p.hamperEligible);
  }
  if (filters.bestsellers) {
    products = products.filter((p) => p.isBestseller);
  }
  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.occasions.some((o) => o.toLowerCase().includes(q)) ||
        p.relationships.some((r) => r.toLowerCase().includes(q))
    );
  }

  switch (filters.sort) {
    case "price-asc":
      products.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case "price-desc":
      products.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case "newest":
      products.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    default:
      products.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
  }

  return products;
}

export function getProductBySlug(slug: string): Product | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug);
  return row ? mapRowToProduct(row) : null;
}

export function updateProductAdmin(
  id: string,
  patch: Partial<Pick<Product, "priceInr" | "stock" | "isBestseller" | "badge">>
): Product | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) return null;

  const current = mapRowToProduct(existing);
  const nextPrice = patch.priceInr ?? current.priceInr;
  const nextStock = patch.stock ?? current.stock;
  const nextBestseller = patch.isBestseller ?? current.isBestseller;
  const nextBadge = patch.badge !== undefined ? patch.badge : current.badge;

  db.prepare(
    `UPDATE products SET price_inr = ?, stock = ?, is_bestseller = ?, badge = ? WHERE id = ?`
  ).run(nextPrice, nextStock, nextBestseller ? 1 : 0, nextBadge ?? null, id);

  const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  return updated ? mapRowToProduct(updated) : null;
}

export function createProductAdmin(input: {
  name: string;
  subtitle: string;
  description: string;
  priceInr: number;
  category: ProductCategory;
  stock: number;
  isPersonalisable?: boolean;
  hamperEligible?: boolean;
  image?: string;
}): Product {
  const db = getDb();
  const id = `prod-${crypto.randomUUID().slice(0, 8)}`;
  const slugBase = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const slug = `${slugBase}-${id.slice(-4)}`;
  const now = new Date().toISOString();

  const product: Product = {
    id,
    slug,
    name: input.name,
    subtitle: input.subtitle,
    description: input.description,
    priceInr: input.priceInr,
    images: [input.image || "/images/hero-gifting.jpg"],
    category: input.category,
    relationships: ["everyone-special"],
    occasions: ["just-because", "birthdays"],
    isPersonalisable: Boolean(input.isPersonalisable),
    hamperEligible: Boolean(input.hamperEligible),
    variants: [{ id: "v-std", label: "Standard Edition", priceDeltaInr: 0, stock: input.stock }],
    stock: input.stock,
    isBestseller: false,
    badge: "New Arrival",
    createdAt: now,
  };

  db.prepare(`
    INSERT INTO products (
      id, slug, name, subtitle, description, price_inr, compare_at_inr,
      images_json, category, relationships_json, occasions_json,
      is_personalisable, personalisation_hint, hamper_eligible, hamper_category,
      variants_json, stock, is_bestseller, badge, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    product.id,
    product.slug,
    product.name,
    product.subtitle,
    product.description,
    product.priceInr,
    null,
    JSON.stringify(product.images),
    product.category,
    JSON.stringify(product.relationships),
    JSON.stringify(product.occasions),
    product.isPersonalisable ? 1 : 0,
    null,
    product.hamperEligible ? 1 : 0,
    null,
    JSON.stringify(product.variants),
    product.stock,
    0,
    product.badge ?? null,
    product.createdAt
  );

  return product;
}
