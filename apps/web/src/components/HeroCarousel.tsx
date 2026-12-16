"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/hero-jewelry.webp",
    eyebrow: "The edit of the season",
    title: (
      <>
        Elevated pieces.
        <br />
        Lasting impressions.
      </>
    ),
    description:
      "Thoughtfully selected pieces for the woman who makes everyday feel exceptional.",
    href: "/shop",
    cta: "Discover the collection",
  },
  {
    image: "/images/hero-beauty.jpg",
    eyebrow: "Beauty, beautifully chosen",
    title: (
      <>
        Little luxuries.
        <br />
        Everyday rituals.
      </>
    ),
    description:
      "Refined beauty finds selected to make your everyday routine feel a little more special.",
    href: "/new-arrivals",
    cta: "Explore new arrivals",
  },
  {
    image: "/images/hero-accessories.webp",
    eyebrow: "Designed to be noticed",
    title: (
      <>
        The details
        <br />
        make the look.
      </>
    ),
    description:
      "Accessories that bring polish, personality and effortless elegance to every outfit.",
    href: "/shop",
    cta: "Shop accessories",
  },
  {
    image: "/images/hero-lifestyle.jpg",
    eyebrow: "Everyday luxury",
    title: (
      <>
        Beautiful things.
        <br />
        Chosen for you.
      </>
    ),
    description:
      "A considered collection of fashion, beauty and lifestyle pieces.",
    href: "/new-arrivals",
    cta: "Shop the edit",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-deep text-white">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide) => (
          <article key={slide.image} className="relative min-w-full">
            <div className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[720px]">
              <Image
                src={slide.image}
                alt=""
                fill
                quality={90}
                priority={slide === slides[0]}
                sizes="100vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-deep/85 via-deep/45 to-transparent" />

              <div className="relative z-10 mx-auto flex min-h-[620px] w-[calc(100%-32px)] max-w-[1180px] items-center sm:min-h-[680px] lg:min-h-[720px]">
                <div className="max-w-[560px]">
                  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f3cfdc] sm:text-[11px]">
                    {slide.eyebrow}
                  </p>

                  <h1 className="font-serif text-[clamp(42px,7vw,72px)] font-bold italic leading-[1.02]">
                    {slide.title}
                  </h1>

                  <p className="my-6 max-w-[450px] text-sm leading-7 text-white/90 sm:text-[17px]">
                    {slide.description}
                  </p>

                  <Link href={slide.href} className="btn-light">
                    {slide.cta} →
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep ${
              index === active ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
