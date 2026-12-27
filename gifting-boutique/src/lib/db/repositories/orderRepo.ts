import crypto from "node:crypto";
import { COUPONS } from "../../catalog/constants";
import type { CartItem, OrderRecord } from "../../types";
import { getDb } from "../sqlite";

function mapRowToOrder(row: Record<string, unknown>): OrderRecord {
  return {
    id: String(row.id),
    orderNumber: String(row.order_number),
    customerName: String(row.customer_name),
    customerEmail: String(row.customer_email),
    customerPhone: String(row.customer_phone),
    shippingAddress: JSON.parse(String(row.shipping_address_json)),
    giftMessage: row.gift_message ? String(row.gift_message) : undefined,
    items: JSON.parse(String(row.items_json)),
    subtotalInr: Number(row.subtotal_inr),
    discountInr: Number(row.discount_inr),
    couponCode: row.coupon_code ? String(row.coupon_code) : undefined,
    deliveryChargeInr: Number(row.delivery_charge_inr),
    totalInr: Number(row.total_inr),
    paymentProvider: "razorpay",
    paymentStatus: String(row.payment_status) as OrderRecord["paymentStatus"],
    orderStatus: String(row.order_status) as OrderRecord["orderStatus"],
    razorpayOrderId: row.razorpay_order_id ? String(row.razorpay_order_id) : undefined,
    createdAt: String(row.created_at),
  };
}

export function calculateOrderTotals(items: CartItem[], couponCode?: string): {
  subtotalInr: number;
  discountInr: number;
  deliveryChargeInr: number;
  totalInr: number;
  appliedCoupon?: string;
} {
  const subtotalInr = items.reduce(
    (sum, item) => sum + item.unitPriceInr * item.quantity,
    0
  );

  let discountInr = 0;
  let freeShipping = subtotalInr >= 1999;
  let appliedCoupon: string | undefined;

  if (couponCode && couponCode.trim()) {
    const found = COUPONS.find(
      (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase()
    );
    if (found && subtotalInr >= found.minOrderInr) {
      appliedCoupon = found.code;
      if (found.type === "percent") {
        discountInr = Math.round((subtotalInr * found.value) / 100);
      } else if (found.type === "flat") {
        discountInr = found.value;
      } else if (found.type === "free-shipping") {
        freeShipping = true;
      }
    }
  }

  const deliveryChargeInr = items.length === 0 ? 0 : freeShipping ? 0 : 120;
  const totalInr = Math.max(0, subtotalInr - discountInr + deliveryChargeInr);

  return {
    subtotalInr,
    discountInr,
    deliveryChargeInr,
    totalInr,
    appliedCoupon,
  };
}

export function createOrder(input: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: OrderRecord["shippingAddress"];
  giftMessage?: string;
  items: CartItem[];
  couponCode?: string;
  paymentStatus: OrderRecord["paymentStatus"];
  razorpayOrderId?: string;
}): OrderRecord {
  const db = getDb();
  const id = crypto.randomUUID();
  const orderNumber = `BN-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
  const now = new Date().toISOString();

  const totals = calculateOrderTotals(input.items, input.couponCode);
  const hasPersonalisation = input.items.some(
    (item) => item.type !== "standard" || Boolean(item.personalisation)
  );

  const record: OrderRecord = {
    id,
    orderNumber,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    shippingAddress: input.shippingAddress,
    giftMessage: input.giftMessage,
    items: input.items,
    subtotalInr: totals.subtotalInr,
    discountInr: totals.discountInr,
    couponCode: totals.appliedCoupon,
    deliveryChargeInr: totals.deliveryChargeInr,
    totalInr: totals.totalInr,
    paymentProvider: "razorpay",
    paymentStatus: input.paymentStatus,
    orderStatus: hasPersonalisation ? "in_personalisation" : "received",
    razorpayOrderId: input.razorpayOrderId,
    createdAt: now,
  };

  db.prepare(`
    INSERT INTO orders (
      id, order_number, customer_name, customer_email, customer_phone,
      shipping_address_json, gift_message, items_json,
      subtotal_inr, discount_inr, coupon_code, delivery_charge_inr, total_inr,
      payment_provider, payment_status, order_status, razorpay_order_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.orderNumber,
    record.customerName,
    record.customerEmail,
    record.customerPhone,
    JSON.stringify(record.shippingAddress),
    record.giftMessage ?? null,
    JSON.stringify(record.items),
    record.subtotalInr,
    record.discountInr,
    record.couponCode ?? null,
    record.deliveryChargeInr,
    record.totalInr,
    record.paymentProvider,
    record.paymentStatus,
    record.orderStatus,
    record.razorpayOrderId ?? null,
    record.createdAt
  );

  return record;
}

export function listOrders(emailFilter?: string): OrderRecord[] {
  const db = getDb();
  if (emailFilter && emailFilter.trim()) {
    const rows = db
      .prepare(
        "SELECT * FROM orders WHERE LOWER(customer_email) = LOWER(?) ORDER BY created_at DESC"
      )
      .all(emailFilter.trim());
    return rows.map(mapRowToOrder);
  }
  const rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  return rows.map(mapRowToOrder);
}

export function updateOrderStatus(
  id: string,
  orderStatus: OrderRecord["orderStatus"]
): OrderRecord | null {
  const db = getDb();
  db.prepare("UPDATE orders SET order_status = ? WHERE id = ?").run(orderStatus, id);
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  return row ? mapRowToOrder(row) : null;
}
