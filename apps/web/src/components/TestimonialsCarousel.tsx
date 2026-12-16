"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  id: string;
  quote: string;
  author: string;
  location: string | null;
};

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const testimonial = testimonials[active];
  if (!testimonial) return null;

  return (
    <div className="mx-auto max-w-[900px] text-center">
      <div className="mb-8 flex items-center justify-center gap-4">
        <span className="h-px w-10 bg-[#f3cfdc]/50" />
        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#f3cfdc]">
          The J&apos;s Deluxe experience
        </p>
        <span className="h-px w-10 bg-[#f3cfdc]/50" />
      </div>

      <blockquote className="font-serif text-[clamp(30px,4vw,52px)] font-semibold italic leading-[1.12] transition-opacity duration-500">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="mt-9 flex flex-col items-center">
        <span className="mb-4 h-px w-8 bg-white/25" />
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/80">
          {testimonial.author}
        </p>
        {testimonial.location && (
          <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#f3cfdc]/70">
            {testimonial.location}
          </p>
        )}
      </div>

      {testimonials.length > 1 && (
        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-white" : "w-2 bg-white/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
