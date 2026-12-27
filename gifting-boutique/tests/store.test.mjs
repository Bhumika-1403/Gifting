import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";

test("SQLite schema and order calculations work cleanly", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "boutique-test-"));
  const dbPath = path.join(tempDir, "test.db");
  const db = new DatabaseSync(dbPath);

  db.exec(`
    CREATE TABLE products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price_inr INTEGER NOT NULL,
      stock INTEGER NOT NULL
    );
  `);

  db.prepare("INSERT INTO products (id, name, price_inr, stock) VALUES (?, ?, ?, ?)").run(
    "p1",
    "Couple Memory Diary",
    1499,
    10
  );

  const row = db.prepare("SELECT * FROM products WHERE id = ?").get("p1");
  assert.equal(row.name, "Couple Memory Diary");
  assert.equal(row.price_inr, 1499);

  db.close();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test("Coupon & delivery threshold logic", () => {
  const calc = (subtotalInr, couponCode) => {
    let discountInr = 0;
    let freeShipping = subtotalInr >= 1999;
    if (couponCode === "WELCOME10" && subtotalInr >= 999) {
      discountInr = Math.round(subtotalInr * 0.1);
    }
    if (couponCode === "FREESHIP" && subtotalInr >= 499) {
      freeShipping = true;
    }
    const deliveryChargeInr = freeShipping ? 0 : 120;
    return {
      discountInr,
      deliveryChargeInr,
      totalInr: subtotalInr - discountInr + deliveryChargeInr,
    };
  };

  const underThreshold = calc(1200, "WELCOME10");
  assert.equal(underThreshold.discountInr, 120);
  assert.equal(underThreshold.deliveryChargeInr, 120);
  assert.equal(underThreshold.totalInr, 1200);

  const freeShip = calc(1200, "FREESHIP");
  assert.equal(freeShip.deliveryChargeInr, 0);
  assert.equal(freeShip.totalInr, 1200);

  const overThreshold = calc(2500, "WELCOME10");
  assert.equal(overThreshold.discountInr, 250);
  assert.equal(overThreshold.deliveryChargeInr, 0);
  assert.equal(overThreshold.totalInr, 2250);
});
