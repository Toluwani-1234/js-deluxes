import { prisma } from "@/lib/db";
import { TestimonialsClient } from "./TestimonialsClient";

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Testimonials</h1>
      <TestimonialsClient testimonials={testimonials} />
    </div>
  );
}
