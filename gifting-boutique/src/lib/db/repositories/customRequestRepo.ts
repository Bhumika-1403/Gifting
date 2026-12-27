import crypto from "node:crypto";
import type { CustomGiftRequestRecord, UploadedAsset } from "../../types";
import { getDb } from "../sqlite";

function mapRowToRequest(row: Record<string, unknown>): CustomGiftRequestRecord {
  return {
    id: String(row.id),
    requestNumber: String(row.request_number),
    customerName: String(row.customer_name),
    email: String(row.email),
    phone: String(row.phone),
    recipientFor: String(row.recipient_for),
    occasion: String(row.occasion),
    budgetInr: String(row.budget_inr),
    giftDescription: String(row.gift_description),
    preferredDeliveryDate: String(row.preferred_delivery_date || ""),
    referenceImages: JSON.parse(String(row.reference_images_json)),
    status: String(row.status) as CustomGiftRequestRecord["status"],
    createdAt: String(row.created_at),
  };
}

export function createCustomGiftRequest(input: {
  customerName: string;
  email: string;
  phone: string;
  recipientFor: string;
  occasion: string;
  budgetInr: string;
  giftDescription: string;
  preferredDeliveryDate?: string;
  referenceImages?: UploadedAsset[];
}): CustomGiftRequestRecord {
  const db = getDb();
  const id = crypto.randomUUID();
  const requestNumber = `IDEA-${Date.now().toString().slice(-5)}-${Math.floor(10 + Math.random() * 90)}`;
  const now = new Date().toISOString();

  const record: CustomGiftRequestRecord = {
    id,
    requestNumber,
    customerName: input.customerName,
    email: input.email,
    phone: input.phone,
    recipientFor: input.recipientFor,
    occasion: input.occasion,
    budgetInr: input.budgetInr,
    giftDescription: input.giftDescription,
    preferredDeliveryDate: input.preferredDeliveryDate ?? "",
    referenceImages: input.referenceImages ?? [],
    status: "new",
    createdAt: now,
  };

  db.prepare(`
    INSERT INTO custom_gift_requests (
      id, request_number, customer_name, email, phone,
      recipient_for, occasion, budget_inr, gift_description,
      preferred_delivery_date, reference_images_json, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.requestNumber,
    record.customerName,
    record.email,
    record.phone,
    record.recipientFor,
    record.occasion,
    record.budgetInr,
    record.giftDescription,
    record.preferredDeliveryDate,
    JSON.stringify(record.referenceImages),
    record.status,
    record.createdAt
  );

  return record;
}

export function listCustomGiftRequests(): CustomGiftRequestRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM custom_gift_requests ORDER BY created_at DESC")
    .all();
  return rows.map(mapRowToRequest);
}

export function updateCustomGiftRequestStatus(
  id: string,
  status: CustomGiftRequestRecord["status"]
): CustomGiftRequestRecord | null {
  const db = getDb();
  db.prepare("UPDATE custom_gift_requests SET status = ? WHERE id = ?").run(status, id);
  const row = db
    .prepare("SELECT * FROM custom_gift_requests WHERE id = ?")
    .get(id);
  return row ? mapRowToRequest(row) : null;
}

export function subscribeNewsletter(email: string): { subscribed: boolean; alreadyExists: boolean } {
  const db = getDb();
  const cleanEmail = email.trim().toLowerCase();
  const existing = db
    .prepare("SELECT id FROM newsletter_subscribers WHERE email = ?")
    .get(cleanEmail);
  if (existing) {
    return { subscribed: true, alreadyExists: true };
  }
  db.prepare(
    "INSERT INTO newsletter_subscribers (id, email, created_at) VALUES (?, ?, ?)"
  ).run(crypto.randomUUID(), cleanEmail, new Date().toISOString());
  return { subscribed: true, alreadyExists: false };
}

export function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): { id: string } {
  const db = getDb();
  const id = crypto.randomUUID();
  db.prepare(
    "INSERT INTO contact_messages (id, name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(id, input.name, input.email, input.subject, input.message, new Date().toISOString());
  return { id };
}

export function listNewsletterSubscribers(): { id: string; email: string; createdAt: string }[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM newsletter_subscribers ORDER BY created_at DESC")
    .all();
  return rows.map((r) => ({
    id: String(r.id),
    email: String(r.email),
    createdAt: String(r.created_at),
  }));
}
