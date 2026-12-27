import Link from "next/link";

const FAQS = [
  {
    q: "How does the Customised Diary design process work?",
    a: "In our Diary Studio, you choose your diary theme, personalisation level (Cover Personalisation or Full Custom Memory Diary), upload your photos, and enter your dates & notes. Our designers prepare the final page composition thoughtfully around your preferences before binding.",
  },
  {
    q: "Can I build my own hamper with a mix of diaries, chocolates, and jars?",
    a: "Yes! Visit Build Your Own Hamper to pick a box size, mix and match chocolates, flowers, customised diaries, hand-painted jars, greeting cards, and keepsakes, select your ribbon wrap, and see a live INR total.",
  },
  {
    q: "How long does personalisation and delivery take across India?",
    a: "Standard curated hampers dispatch within 24–48 hours. Customised diaries and hand-painted items take 3–5 working days to craft, followed by 2–5 days insured pan-India shipping.",
  },
  {
    q: "What if I have a completely custom gift idea not listed in the catalogue?",
    a: "Use our Tell Us Your Idea page to share your occasion, budget, inspiration notes, and reference images. Our studio responds within 24 hours with a bespoke concept.",
  },
  {
    q: "Are invoices or price tags placed inside gift parcels?",
    a: "Never! Every order is treated as a gift by default—packed in warm ivory tissue with no price tags inside the box.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
        Frequently Asked Questions
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
        Everything You Might Wonder
      </h1>

      <div className="mt-10 space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-6"
          >
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              {item.q}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6c574d]">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl bg-[#f4ece1] p-6 text-center">
        <p className="text-sm text-[#6c574d]">
          Still have a question? We&apos;re happy to help.
        </p>
        <Link
          href="/contact"
          className="mt-3 inline-block rounded-full bg-[#3a2b24] px-6 py-2.5 text-xs font-medium text-[#faf6f0]"
        >
          Contact Our Atelier
        </Link>
      </div>
    </div>
  );
}
