import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// hiiii
const TEST_PORT = 3199;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

async function waitForServer(url) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${url}/api/checkout/razorpay`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Next.js test server did not become ready in time.");
}

test("Full-stack API integration (products, uploads, orders, custom ideas, newsletter)", async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "boutique-e2e-"));
  const dbPath = path.join(tempDir, "e2e.db");
  const uploadDir = path.join(tempDir, "uploads");

  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(TEST_PORT), "-H", "127.0.0.1"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      DATABASE_PATH: dbPath,
      UPLOAD_LOCAL_DIR: uploadDir,
      UPLOAD_STORAGE_PROVIDER: "local",
    },
    stdio: "pipe",
  });

  try {
    await waitForServer(BASE_URL);

    // 1. Products & Filters
    const prodRes = await fetch(`${BASE_URL}/api/products?relationship=partner&occasion=anniversaries`);
    assert.equal(prodRes.status, 200);
    const prodJson = await prodRes.json();
    assert.ok(prodJson.products.length >= 2);

    // 2. Upload real tiny PNG and fetch it back
    const pngBytes = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2d8AAAAASUVORK5CYII=",
      "base64"
    );
    const fd = new FormData();
    fd.append("files", new Blob([pngBytes], { type: "image/png" }), "memory.png");
    const uploadRes = await fetch(`${BASE_URL}/api/uploads`, { method: "POST", body: fd });
    assert.equal(uploadRes.status, 201);
    const uploadJson = await uploadRes.json();
    assert.equal(uploadJson.files.length, 1);
    const uploadedAsset = uploadJson.files[0];

    const fetchImg = await fetch(`${BASE_URL}${uploadedAsset.url}`);
    assert.equal(fetchImg.status, 200);
    assert.equal(fetchImg.headers.get("content-type"), "image/png");

    // 3. Create Order with coupon WELCOME10
    const orderRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: "Ananya Sharma",
        customerEmail: "ananya@example.com",
        customerPhone: "+919876543210",
        shippingAddress: {
          line1: "42 Rose Lane",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001",
        },
        giftMessage: "Happy Anniversary!",
        couponCode: "WELCOME10",
        items: [
          {
            cartItemId: "diary-1",
            type: "custom-diary",
            productId: "custom-diary-couple",
            slug: "diaries",
            name: "Couple Memory Diary",
            image: "/images/diary-couple.jpg",
            unitPriceInr: 2499,
            quantity: 1,
          },
        ],
      }),
    });
    assert.equal(orderRes.status, 201);
    const orderJson = await orderRes.json();
    assert.equal(orderJson.order.subtotalInr, 2499);
    assert.equal(orderJson.order.discountInr, 250);
    assert.equal(orderJson.order.deliveryChargeInr, 0);
    assert.equal(orderJson.order.totalInr, 2249);
    assert.equal(orderJson.order.paymentStatus, "awaiting_gateway_setup");

    const ordersListRes = await fetch(`${BASE_URL}/api/orders?email=ananya@example.com`);
    const ordersListJson = await ordersListRes.json();
    assert.equal(ordersListJson.orders.length, 1);

    // 4. Custom Gift Request ("Tell Us Your Idea")
    const ideaRes = await fetch(`${BASE_URL}/api/custom-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: "Rohan",
        email: "rohan@example.com",
        phone: "9876500000",
        recipientFor: "Best Friend",
        occasion: "Birthday",
        budgetInr: "₹2,500 – ₹5,000",
        giftDescription: "Hand-painted star jar with 30 friendship prompts",
        referenceImages: [uploadedAsset],
      }),
    });
    assert.equal(ideaRes.status, 201);
    const ideaJson = await ideaRes.json();
    assert.ok(ideaJson.request.requestNumber.startsWith("IDEA-"));

    // 5. Newsletter & Contact
    const nlRes = await fetch(`${BASE_URL}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "rohan@example.com" }),
    });
    assert.equal(nlRes.status, 200);

    const contactRes = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Rohan",
        email: "rohan@example.com",
        subject: "Bulk favours",
        message: "Looking for 25 mini hampers",
      }),
    });
    assert.equal(contactRes.status, 201);
  } finally {
    server.kill("SIGTERM");
    await new Promise((r) => setTimeout(r, 300));
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
