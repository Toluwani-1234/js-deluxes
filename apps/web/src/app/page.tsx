import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { HeroCarousel } from "@/components/HeroCarousel";
import { getFeaturedProducts } from "@/lib/products";
import { prisma } from "@/lib/db";
import { getActiveFlashSale } from "@/lib/flash-sale";
import { FlashSaleCountdown } from "@/components/FlashSaleCountdown";
import { CategoryEditorialGrid } from "@/components/CategoryEditorialGrid";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import Image from "next/image";

export default async function HomePage() {
  const [featured, categories, activeFlashSale, testimonials] =
    await Promise.all([
      getFeaturedProducts(4),
      prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
      getActiveFlashSale(),
      prisma.testimonial.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);
  return (
    <main>
      {/* <section className="grid min-h-[650px] items-center bg-[linear-gradient(100deg,rgba(74,36,54,0.62),rgba(74,36,54,0.08)),url('/images/hero-banner.jpg')] bg-cover bg-[center_37%] text-white">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f3cfdc]">
            The edit of the season
          </p>
          <h1 className="font-serif text-[clamp(40px,5.4vw,70px)] font-bold italic leading-[1.08]">
            Elevated pieces.
            <br />
            Lasting impressions.
          </h1>
          <p className="my-6 max-w-[440px] text-[17px] leading-relaxed">
            Thoughtfully selected pieces for the woman who makes everyday feel exceptional.
          </p>
          <Link href="/category/jewelry" className="btn-light">
            Discover the collection →
          </Link>
        </div>
      </section> */}

      <HeroCarousel />

      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[900px] text-center sm:w-[calc(100%-48px)]">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-clay">
            Welcome to J&apos;s Deluxe
          </p>

          <h2 className="font-serif text-[34px] font-bold italic leading-[1.08] sm:text-[52px]">
            Beautiful things,
            <br />
            thoughtfully chosen.
          </h2>

          <p className="mx-auto mt-6 max-w-[650px] text-sm leading-7 text-[#8a6473] sm:text-base">
            J&apos;s Deluxe is a considered collection of fashion, beauty and
            lifestyle pieces for the woman who believes the little details make
            everyday life extraordinary.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-clay transition hover:gap-5">
            Discover the collection
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-clay">
              The J&apos;s Deluxe edit
            </p>

            <h2 className="font-serif text-[34px] font-bold italic leading-[1.05] sm:text-[50px]">
              Something beautiful for every kind of day.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#8a6473] sm:text-base">
              From everyday essentials to little luxuries, explore a considered
              collection of pieces chosen to make the ordinary feel exceptional.
            </p>
          </div>

          <CategoryEditorialGrid categories={categories} />
        </div>
      </section>

      {featured.length > 0 && (
        <section className="relative overflow-hidden bg-sand py-16 sm:py-24">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
            {/* Section intro */}
            <div className="mb-8 flex flex-col justify-between gap-7 sm:mb-12 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-clay">
                  The pieces we&apos;re loving
                </p>

                <h2 className="font-serif text-[36px] font-bold italic leading-[1.02] sm:text-[54px]">
                  Considered.
                  <br className="sm:hidden" /> Curated. Yours.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#8a6473] sm:text-base">
                  A selection of pieces we think deserve a place in your
                  everyday rotation â€” from effortless essentials to little
                  luxuries worth keeping.
                </p>
              </div>

              <Link
                href="/shop"
                className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-clay/40 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-clay transition hover:border-clay">
                View all pieces
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

            {/* Product composition */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 sm:gap-y-16 md:grid-cols-4 md:items-start">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Bottom editorial cue */}
            <div className="mt-10 flex items-center gap-4 sm:mt-14">
              <span className="h-px flex-1 bg-line" />
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#a9788c]">
                Selected with intention
              </p>
              <span className="h-px flex-1 bg-line" />
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-24">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
          <div className="relative overflow-hidden rounded-[28px] bg-deep">
            <div className="grid md:min-h-[620px] md:grid-cols-[1.08fr_.92fr]">
              {/* Image */}
              <div className="relative min-h-[440px] overflow-hidden md:min-h-[620px]">
                <Image
                  src="/images/hero-lifestyle.jpg"
                  alt="J's Deluxe lifestyle collection"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-500 md:hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-deep/30 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-deep/20" />

                <div className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-deep/20 px-4 py-2 backdrop-blur-sm">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white">
                    J&apos;s Deluxe
                  </p>
                </div>
              </div>

              {/* Copy */}
              <div className="relative flex flex-col justify-center overflow-hidden px-8 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
                {/* <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" /> */}
                <div className="absolute inset-0 bg-embroidery opacity-40 mix-blend-overlay" />

                <p className="relative mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f3cfdc]">
                  The finishing touch
                </p>

                <h2 className="relative max-w-lg font-serif text-[36px] font-bold italic leading-[1.02] sm:text-[52px]">
                  More than an accessory.
                  <br />
                  It&apos;s the detail.
                </h2>

                <p className="relative mt-6 max-w-md text-sm leading-7 text-white/75 sm:text-base">
                  The right detail can transform the everyday. Discover pieces
                  selected to add a little more personality, polish and pleasure
                  to your world.
                </p>

                <div className="relative mt-8">
                  <Link
                    href="/category/accessories"
                    className="btn-light group w-fit">
                    <span>Explore accessories</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>

                <div className="relative mt-12 flex items-center gap-4">
                  <span className="h-px w-12 bg-white/30" />
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                    Curated for everyday
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeFlashSale && (
        <section className="relative overflow-hidden bg-paper py-16 sm:py-24">
          <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
            <div className="relative overflow-hidden rounded-[28px] bg-deep text-white">
              {/* Decorative elements */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[#c65d80]/20" />
              <div className="absolute inset-0 bg-embroidery opacity-40 mix-blend-overlay" />

              <div className="relative grid md:grid-cols-[1fr_auto] md:items-center">
                {/* Main copy */}
                <div className="px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-[#f3cfdc]" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f3cfdc]">
                      Limited time only
                    </p>
                  </div>

                  <h2 className="mt-5 max-w-2xl font-serif text-[36px] font-bold italic leading-[1.02] sm:text-[54px]">
                    {activeFlashSale.name}
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                    Special prices on selected treasures. Once they&apos;re
                    gone, they&apos;re gone.
                  </p>

                  {activeFlashSale.endsAt && (
                    <div className="mt-8">
                      <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/45">
                        Sale ends in
                      </p>

                      <FlashSaleCountdown
                        endsAt={activeFlashSale.endsAt.toISOString()}
                      />
                    </div>
                  )}

                  <Link
                    href="/flash-sale"
                    className="btn-light mt-9 w-fit group">
                    <span>Shop the sale</span>

                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>

                {/* Side visual */}
                <div className="relative hidden min-h-[360px] w-[250px] overflow-hidden border-l border-white/10 md:block lg:w-[310px]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,93,128,0.3),transparent_65%)]" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-44 w-44 items-center justify-center rounded-full border border-white/15">
                      <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/10 text-center">
                        <div>
                          <p className="font-serif text-3xl font-bold italic">
                            J&apos;s
                          </p>
                          <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.25em] text-[#f3cfdc]">
                            Deluxe
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.3em] text-white/30"></p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="relative overflow-hidden bg-deep py-28 text-white sm:py-36">
          {/* Decorative typography / circles */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />

          <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 font-serif text-[180px] font-bold leading-none text-white/[0.035] sm:text-[240px]">
            &ldquo;
          </div>
          <div className="absolute inset-0 bg-embroidery opacity-40 mix-blend-overlay" />

          <div className="relative mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)]">
            <TestimonialsCarousel testimonials={testimonials} />
          </div>
        </section>
      )}
    </main>
  );
}
