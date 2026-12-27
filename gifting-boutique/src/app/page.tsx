import Link from "next/link";
import {
  ArrowRight,
  Gift,
  Heart,
  Instagram,
  Paintbrush,
  Sparkles,
  Wand2,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import {
  INSTAGRAM_GALLERY,
  OCCASION_CARDS,
  RELATIONSHIP_CARDS,
} from "@/lib/catalog/constants";
import { listProducts } from "@/lib/db/repositories/productRepo";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const bestsellers = listProducts({ bestsellers: true }).slice(0, 8);

  return (
    <div className="overflow-x-hidden">
      {/* SECTION 3: HERO SECTION */}
      <section className="relative bg-[#f4ece1]/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="animate-fade-up lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/25 bg-[#faf6f0] px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[#945955]">
              <Sparkles className="h-3.5 w-3.5" />
              Curated &amp; Personalised Gifting
            </span>

            <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-medium text-[#3a2b24] sm:text-5xl lg:text-6xl">
              Make Every Gift A Little More Personal.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6c574d] sm:text-lg">
              From personalised diaries to handmade hampers, flowers and thoughtful surprises,
              create something special for someone special.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#3a2b24] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
              >
                Explore Gifts
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/hamper-builder"
                className="inline-flex items-center gap-2 rounded-full border border-[#945955]/50 bg-[#f3e0dd]/60 px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#3a2b24] transition hover:bg-[#f3e0dd]"
              >
                Create Your Own Hamper
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#8d7568]/20 pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3a2b24]">100%</p>
                <p className="mt-0.5 text-xs text-[#6c574d]">Customised to your story</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3a2b24]">Hand-Packed</p>
                <p className="mt-0.5 text-xs text-[#6c574d]">Silk ribbons &amp; wax seals</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3a2b24]">Pan-India</p>
                <p className="mt-0.5 text-xs text-[#6c574d]">Insured studio dispatch</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-[#8d7568]/15 bg-[#e6d7c5]/40 shadow-xl shadow-[#3a2b24]/10">
              <img
                src="/images/hero-gifting.jpg"
                alt="Curated luxury gift box with personalised diary, flowers, and ribbon"
                className="aspect-[4/3.6] w-full object-cover"
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/50 bg-[#faf6f0]/90 p-4 backdrop-blur-md sm:left-auto sm:max-w-xs">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#945955]">
                  Our Philosophy
                </p>
                <p className="mt-1 font-serif text-base leading-snug text-[#3a2b24]">
                  We don&apos;t simply sell gifts—we help you craft memories for the people you love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SHOP BY RELATIONSHIP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              Shop by Relationship
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#3a2b24] sm:text-4xl">
              Who are we celebrating today?
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#6c574d] hover:text-[#945955]"
          >
            View all collections <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {RELATIONSHIP_CARDS.map((rel) => (
            <Link
              key={rel.slug}
              href={`/shop?relationship=${rel.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#8d7568]/15 bg-white/75 p-2.5 transition duration-300 hover:-translate-y-1 hover:border-[#b87b77]/50 hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#f4ece1]">
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-1.5 pt-3 pb-1.5 text-center">
                <h3 className="font-serif text-lg font-medium leading-tight text-[#3a2b24] group-hover:text-[#945955]">
                  {rel.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#8d7568]">
                  {rel.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: SHOP BY OCCASION */}
      <section id="occasions" className="bg-[#f4ece1]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              Shop by Occasion
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#3a2b24] sm:text-4xl">
              Every milestone deserves its own keepsake
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OCCASION_CARDS.map((occ) => (
              <Link
                key={occ.slug}
                href={`/shop?occasion=${occ.slug}`}
                className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-[#8d7568]/15 bg-[#faf6f0] p-3.5 transition duration-300 hover:border-[#b87b77]/50 hover:shadow-md"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#e6d7c5]">
                  <img
                    src={occ.image}
                    alt={occ.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-2xl font-medium text-[#3a2b24] group-hover:text-[#945955]">
                    {occ.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6c574d]">
                    {occ.tagline}
                  </p>
                </div>
                <ArrowRight className="mr-2 h-4 w-4 shrink-0 text-[#8d7568] transition group-hover:translate-x-1 group-hover:text-[#945955]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PERSONALISE YOUR GIFT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              Personalise Your Gift
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-tight font-medium text-[#3a2b24] sm:text-5xl">
              Your Memories. Your Story. Your Gift.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6c574d] sm:text-base">
              Upload your favourite photographs, share meaningful dates, and leave notes for our
              studio designers. We compose every diary, card, photo keepsake, and hand-painted jar
              around your story.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/diaries"
                className="inline-flex items-center gap-2 rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Design a Custom Diary
              </Link>
              <Link
                href="/shop?personalisable=true"
                className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/35 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#3a2b24] transition hover:bg-[#f4ece1]"
              >
                Browse All Personalised
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                title: "Customised Diaries",
                desc: "Birthday, Anniversary, Couple, Best Friend, Travel & Memory editions.",
                href: "/diaries",
                image: "/images/diary-custom.jpg",
              },
              {
                title: "Personalised Cards",
                desc: "Cotton deckle-edge cards with your words printed inside & real wax seals.",
                href: "/shop?category=greeting-cards",
                image: "/images/cards-personalised.jpg",
              },
              {
                title: "Photo-Based Gifts",
                desc: "Walnut heirloom frames & Polaroid memory reels printed from your photos.",
                href: "/shop?category=photo-gifts",
                image: "/images/photo-frame-keepsake.jpg",
              },
              {
                title: "Hand-Painted Jars",
                desc: "Botanical frosted glass jars filled with rolled wish notes & fairy glow.",
                href: "/shop?category=hand-painted-jars",
                image: "/images/jar-handpainted.jpg",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-3xl border border-[#8d7568]/15 bg-white/80 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#f4ece1]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl font-medium text-[#3a2b24] group-hover:text-[#945955]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6c574d]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: BUILD YOUR OWN HAMPER (PROMINENT SPOTLIGHT) */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-[#8d7568]/20 bg-gradient-to-br from-[#f3e0dd]/85 via-[#f4ece1] to-[#e6d7c5]/75">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-6 lg:p-16">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#faf6f0] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#945955]">
                <Gift className="h-3.5 w-3.5" />
                Interactive Hamper Studio
              </span>
              <h2 className="mt-5 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
                Your Gift, Your Way.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#6c574d]">
                Mix, match and create a hamper filled with all the little things they love.
                Pick your keepsake box, pair chocolates, flowers, custom diaries, hand-painted jars,
                and a ribbon-tied note—with live INR pricing as you curate.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-3 text-xs text-[#3a2b24]">
                <li className="rounded-2xl bg-[#faf6f0]/80 px-3.5 py-2.5">
                  1. Choose Box Size
                </li>
                <li className="rounded-2xl bg-[#faf6f0]/80 px-3.5 py-2.5">
                  2. Handpick Treasures
                </li>
                <li className="rounded-2xl bg-[#faf6f0]/80 px-3.5 py-2.5">
                  3. Select Silk Wrap
                </li>
                <li className="rounded-2xl bg-[#faf6f0]/80 px-3.5 py-2.5">
                  4. Add Personal Note
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  href="/hamper-builder"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#3a2b24] px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#faf6f0] shadow-lg shadow-[#3a2b24]/15 transition hover:bg-[#523d33]"
                >
                  Build My Hamper
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="h-full lg:col-span-6">
              <img
                src="/images/hamper-luxury.jpg"
                alt="Build your own custom luxury gift hamper"
                className="h-full min-h-[340px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              Most Loved Keepsakes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#3a2b24] sm:text-4xl">
              Bestsellers from the Atelier
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#6c574d] hover:text-[#945955]"
          >
            Shop all gifts <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 9: TELL US YOUR IDEA */}
      <section className="bg-[#3a2b24] text-[#faf6f0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="/images/lifestyle-idea.jpg"
                alt="Bespoke gifting design studio flatlay"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[#f3e0dd]">
              <Wand2 className="h-3.5 w-3.5" />
              Bespoke Concierge
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight font-medium text-[#faf6f0] sm:text-5xl">
              Have Something Special In Mind?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#e6d7c5]">
              Tell us what you&apos;re imagining. Share your inspiration, reference pictures or a
              simple idea, and we&apos;ll help bring it to life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/tell-us-your-idea"
                className="inline-flex items-center gap-2 rounded-full bg-[#f3e0dd] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#3a2b24] transition hover:bg-[#faf6f0]"
              >
                <Paintbrush className="h-4 w-4" />
                Let&apos;s Create Something
              </Link>
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#faf6f0] transition hover:bg-white/10"
              >
                How We Craft
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: CUSTOMER TESTIMONIALS */}
      <section className="bg-[#f4ece1]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              Kind Words
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#3a2b24] sm:text-4xl">
              Loved by thoughtful gifters
            </h2>
            <p className="mt-2 text-xs text-[#8d7568]">
              Illustrative demo reviews showcasing our bespoke gifting experience
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* SECTION 11: INSTAGRAM GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
              <Instagram className="h-3.5 w-3.5" />
              From Our Journal &amp; Studio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#3a2b24] sm:text-4xl">
              Moments wrapped in ivory &amp; rose
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/30 px-5 py-2.5 text-xs font-medium text-[#3a2b24] transition hover:bg-[#f4ece1]"
          >
            <Heart className="h-3.5 w-3.5 text-[#945955]" />
            Follow @brandname.gifting
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_GALLERY.map((post) => (
            <div
              key={post.id}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#f4ece1]"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#3a2b24]/80 via-[#3a2b24]/15 to-transparent p-3.5 opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="text-[10px] font-medium tracking-wider uppercase text-[#f3e0dd]">
                  {post.tag}
                </span>
                <p className="mt-1 text-xs leading-snug text-[#faf6f0]">
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
