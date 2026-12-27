import Link from "next/link";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { BRAND_NAME } from "@/lib/catalog/constants";

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f3e0dd] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#945955]">
            <Heart className="h-3.5 w-3.5" />
            Our Story
          </span>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-[#3a2b24] sm:text-5xl">
            We don&apos;t simply sell gifts. We help you shape memories.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#6c574d]">
            {BRAND_NAME} began with a simple observation: the gifts people remember years
            later are rarely the loudest or most expensive ones—they are the ones that
            quietly say, <em>&ldquo;I noticed this about you. I remembered.&rdquo;</em>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#6c574d]">
            Every keepsake diary we bind, every frosted glass jar we hand-paint, and every
            champagne-ribboned hamper we pack is made to carry emotion—combining warm
            tactile materials, personal photographs, and handwritten stories.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/hamper-builder"
              className="inline-flex items-center gap-2 rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#faf6f0]"
            >
              Build Your Own Hamper
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tell-us-your-idea"
              className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/30 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#3a2b24]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#945955]" />
              Tell Us Your Idea
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2.25rem] border border-[#8d7568]/15 shadow-lg">
            <img
              src="/images/lifestyle-idea.jpg"
              alt="Inside the BRAND NAME gifting atelier"
              className="aspect-[4/3.4] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {[
          {
            title: "Personalised by Hand",
            text: "From foil-stamped names to full custom memory spreads designed around your uploaded photographs.",
          },
          {
            title: "Curated With Warmth",
            text: "Every partner chocolate, preserved rose, and cotton card is chosen for quiet luxury and craft.",
          },
          {
            title: "Ready to Celebrate Anyone",
            text: "Whether it's your partner, best friend, mom, dad, or a thoughtful colleague—we help make it unforgettable.",
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6"
          >
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6c574d]">
              {pillar.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
