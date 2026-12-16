"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";

async function requireSession() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }
}

export async function createTestimonial(input: {
  quote: string;
  author: string;
  location: string;
  isPublished: boolean;
  sortOrder: number;
}) {
  await requireSession();

  await prisma.testimonial.create({
    data: {
      quote: input.quote.trim(),
      author: input.author.trim(),
      location: input.location.trim(),
      isPublished: input.isPublished,
      sortOrder: input.sortOrder,
    },
  });

  revalidatePath("/testimonials");
  revalidatePath("/");
}

export async function updateTestimonial(
  id: string,
  input: {
    quote: string;
    author: string;
    location: string;
    isPublished: boolean;
    sortOrder: number;
  },
) {
  await requireSession();

  await prisma.testimonial.update({
    where: { id },
    data: {
      quote: input.quote.trim(),
      author: input.author.trim(),
      location: input.location.trim(),
      isPublished: input.isPublished,
      sortOrder: input.sortOrder,
    },
  });

  revalidatePath("/testimonials");
  revalidatePath("/");
}

export async function deleteTestimonial(id: string) {
  await requireSession();

  await prisma.testimonial.delete({
    where: { id },
  });

  revalidatePath("/testimonials");
  revalidatePath("/");
}
