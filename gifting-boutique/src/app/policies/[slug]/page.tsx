import { notFound } from "next/navigation";
import Link from "next/link";

const POLICIES: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  shipping: {
    title: "Shipping Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "Crafting & Dispatch Timelines",
        body: "Ready-to-ship hampers and curated gifts dispatch within 24–48 business hours. Personalised diaries and hand-painted keepsakes require 3–5 business days for studio design and finishing.",
      },
      {
        heading: "Delivery Charges Across India",
        body: "Orders of ₹1,999 or above enjoy complimentary insured delivery pan-India. Orders below ₹1,999 carry a flat ₹120 boutique shipping fee.",
      },
    ],
  },
  returns: {
    title: "Returns and Refunds",
    updated: "December 2026",
    sections: [
      {
        heading: "Personalised & Custom Keepsakes",
        body: "Because personalised diaries, photo frames, and custom hampers are crafted specifically around your photographs and names, they cannot be returned for change of mind. However, if any item arrives damaged or with a printing error on our part, we replace it promptly at zero cost.",
      },
      {
        heading: "Damaged Transit Claims",
        body: "Please share an unboxing photo within 48 hours of delivery via our Contact page with your order reference number.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "Your Photos & Personal Memories",
        body: "Photographs, dates, and personal messages uploaded for customised diaries or bespoke gift requests are used solely by our design studio to craft your order and are never shared publicly.",
      },
      {
        heading: "Order & Contact Information",
        body: "We collect only the customer contact and shipping details needed to fulfil your gifts and send order updates.",
      },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    updated: "December 2026",
    sections: [
      {
        heading: "Bespoke Craftsmanship",
        body: "Hand-painted jars, pressed florals, and handmade cotton stationery carry subtle artisanal variations that make each gift one of a kind.",
      },
      {
        heading: "Pricing & Currency",
        body: "All prices listed on BRAND NAME are in Indian Rupees (INR / ₹). Online payment capture activates once Razorpay gateway credentials are configured in the live store environment.",
      },
    ],
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
        Atelier Policies · Updated {policy.updated}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
        {policy.title}
      </h1>

      <div className="mt-8 space-y-6 rounded-3xl border border-[#8d7568]/15 bg-white/85 p-7">
        {policy.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              {sec.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6c574d]">{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-8">
        <Link href="/shop" className="text-xs font-medium text-[#945955] hover:underline">
          ← Back to Boutique
        </Link>
      </div>
    </div>
  );
}
