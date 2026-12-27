# BRAND NAME — Personalised & Curated Gifting Atelier

A modern, warm, Pinterest-inspired full-stack e-commerce website built with **Next.js (App Router) + TypeScript + Tailwind CSS + SQLite (`node:sqlite`)**, designed around thoughtful personalised gifting.

## Key Features Implemented

- **Editorial Boutique Aesthetic:** Warm ivory, cream, soft blush pink, muted rose, champagne beige, and subtle espresso brown palette paired with *Cormorant Garamond* headings and *Plus Jakarta Sans* body typography.
- **Complete 12-Section Homepage:** Announcement Bar, Responsive Sticky Navigation (with Search, Account, Bag Drawer), Hero Section, Shop by Relationship (7 cards), Shop by Occasion (9 cards), Personalise Your Gift, Build Your Own Hamper Spotlight, Bestsellers Grid (INR ₹), Tell Us Your Idea, Demo Testimonials Carousel, Instagram Gallery, and Footer with Newsletter subscription.
- **Flexible Product Catalogue (`/shop`, `/products/[slug]`):** Filter by category, relationship, occasion, personalisability, search query, and price sort; product detail gallery with variants, stock levels, and inline personalisation/photo uploads.
- **Customised Diary Studio (`/diaries`):** Birthday, Anniversary, Couple, Best Friend, Travel, and Custom Memory editions; Cover Personalisation vs Full Custom Memory Diary; multi-photo uploads with instant previews; live cover preview; designer craftsmanship note.
- **Interactive Build Your Own Hamper (`/hamper-builder`):** Choose keepsake box size, mix & match chocolates, flowers, customised diaries, hand-painted jars, greeting cards, and keepsakes from the live catalogue, remove/replace items, choose packaging & ribbon, write a gift note, and see live INR totals.
- **Shopping Cart, Checkout & Razorpay-Ready Architecture (`/checkout`):** Persistent gift bag drawer, coupon validation (`WELCOME10`, `PERSONAL15`, `FREESHIP`), shipping charges (`₹120` or free above `₹1,999`), PIN code validation, and server-side Razorpay readiness (transparently records orders as `awaiting_gateway_setup` until credentials are configured).
- **Tell Us Your Idea (`/tell-us-your-idea`):** Bespoke gift brief form with reference image uploads stored in SQLite.
- **Admin-Ready Operations Console (`/admin`):** Manage products, add new catalogue items, adjust inventory, update order statuses, and review custom gift requests.

## Credentials & External Services

Copy `.env.example` to `.env.local` when deploying or enabling external providers:

- **Razorpay (Server-side only):** Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`. Never prefix secrets with `NEXT_PUBLIC_`.
- **Cloud Image Uploads (Optional):** Defaults to local disk storage (`UPLOAD_STORAGE_PROVIDER=local`). Ready to extend for AWS S3 (`AWS_S3_BUCKET`, `AWS_S3_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`) or Cloudinary (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) inside `src/lib/storage/uploadService.ts`.
- **Admin API Protection (Optional):** Set `ADMIN_ACCESS_TOKEN` to require `x-admin-token` on admin endpoints.

## Running Locally

```powershell
cd gifting-boutique
npm install
npm run dev
```

## Verification

```powershell
npm run build
npm test
```
