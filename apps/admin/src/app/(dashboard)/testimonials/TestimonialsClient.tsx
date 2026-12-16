"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createTestimonial,
  deleteTestimonial,
  updateTestimonial,
} from "@/actions/testimonials";
import { useConfirm } from "@/components/ConfirmDialog";

type Testimonial = {
  id: string;
  quote: string;
  author: string;
  location: string;
  isPublished: boolean;
  sortOrder: number;
};

export function TestimonialsClient({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const router = useRouter();
  const { confirm, ConfirmDialog } = useConfirm();

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!quote.trim() || !author.trim() || !location.trim()) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await createTestimonial({
        quote,
        author,
        location,
        isPublished: true,
        sortOrder,
      });

      setQuote("");
      setAuthor("");
      setLocation("");
      setSortOrder(0);

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Couldn't create testimonial.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(testimonial: Testimonial) {
    try {
      await updateTestimonial(testimonial.id, {
        quote: testimonial.quote,
        author: testimonial.author,
        location: testimonial.location,
        isPublished: !testimonial.isPublished,
        sortOrder: testimonial.sortOrder,
      });

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Couldn't update testimonial.",
      );
    }
  }

  async function handleDelete(id: string) {
    const ok = await confirm({
      title: "Delete this testimonial?",
      description: "This action cannot be undone.",
      confirmLabel: "Delete",
    });

    if (!ok) return;

    try {
      await deleteTestimonial(id);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Couldn't delete testimonial.",
      );
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-8">
        <div className="space-y-4">
          {testimonials.length === 0 ? (
            <div className="rounded-2xl border border-line bg-white p-8 text-center">
              <p className="font-medium">No testimonials yet.</p>

              <p className="mt-2 text-sm text-[#8a6473]">
                Add your first customer testimonial using the form.
              </p>
            </div>
          ) : (
            testimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="rounded-2xl border border-line bg-white p-6">
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <blockquote className="font-serif text-xl font-semibold italic leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-widest">
                        {testimonial.author}
                      </p>

                      <p className="mt-1 text-xs uppercase tracking-wider text-[#a9788c]">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                      testimonial.isPublished
                        ? "bg-green-50 text-green-700"
                        : "bg-sand text-[#8a6473]"
                    }`}>
                    {testimonial.isPublished ? "Published" : "Hidden"}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a9788c]">
                    Order: {testimonial.sortOrder}
                  </span>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => handleToggle(testimonial)}
                      className="text-xs font-semibold text-clay">
                      {testimonial.isPublished ? "Hide" : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(testimonial.id)}
                      className="text-xs font-semibold text-red-600">
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <form
          onSubmit={handleAdd}
          className="h-fit rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-5 font-semibold">Add testimonial</h2>

          <label className="field mb-4 block">
            Quote
            <textarea
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              required
              rows={6}
              className="input resize-none"
              placeholder="What did the customer say?"
            />
          </label>

          <label className="field mb-4 block">
            Author
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="input"
              placeholder="Customer name"
            />
          </label>

          <label className="field mb-4 block">
            Location
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="input"
              placeholder="Lagos, Nigeria"
            />
          </label>

          <label className="field mb-2 block">
            Sort order
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="input"
            />
          </label>

          <p className="mb-4 text-xs leading-5 text-[#8a6473]">
            Lower numbers appear first. The homepage currently displays the
            first published testimonial.
          </p>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary w-full">
            {saving ? "Adding…" : "Add testimonial"}
          </button>
        </form>
      </div>

      {ConfirmDialog}
    </>
  );
}
