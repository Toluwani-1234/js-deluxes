"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/store/cart";
import { formatNaira } from "@/lib/format";
import { createOrder } from "./actions";

const DELIVERY_OPTIONS = [
  {
    value: "Warri delivery",
    label: "Warri same/next-day delivery",
    note: "Same day if placed before 2pm",
    cost: 2000,
  },
  {
    value: "Nationwide delivery",
    label: "Nationwide delivery",
    note: "3–7 business days",
    cost: 6000,
  },
];

export default function CheckoutPage() {
  const { lines, subtotal } = useCart();
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0]!.value);
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const deliveryCost =
    DELIVERY_OPTIONS.find((option) => option.value === delivery)?.cost ?? 0;
  const total = subtotal() + deliveryCost;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0) {
      setStatus("Your bag is empty — add something before checking out.");
      return;
    }

    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setStatus("Placing your order — please don't close this window.");

    try {
      const { orderNumber, cancellationToken } = await createOrder({
        email: String(form.get("email")),
        phone: String(form.get("phone")),
        firstName: String(form.get("firstName")),
        lastName: String(form.get("lastName")),
        address: String(form.get("address")),
        city: String(form.get("city")),
        state: String(form.get("state")),
        delivery,
        lines,
      });
      window.location.href = `/order-confirmation/${orderNumber}?token=${cancellationToken}`;
    } catch (error) {
      setSubmitting(false);
      setStatus("Something went wrong placing your order. Please try again.");
    }
  }

  return (
    <main className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] gap-14 py-14 md:grid-cols-[1.5fr_1fr]">
      <section>
        <Link href="/" className="mb-4 inline-block text-sm text-[#a9788c]">
          ← Continue shopping
        </Link>
        <h1 className="mb-8 font-serif text-4xl font-bold italic">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <fieldset>
            <legend className="mb-4 text-xs font-bold uppercase tracking-widest text-clay">
              Contact details
            </legend>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#6d4557]">
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="input"
                />
              </label>
              <label className="text-xs font-semibold text-[#6d4557]">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="0800 000 0000"
                  className="input"
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-xs font-bold uppercase tracking-widest text-clay">
              Delivery address
            </legend>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#6d4557]">
                First name
                <input name="firstName" required className="input" />
              </label>
              <label className="text-xs font-semibold text-[#6d4557]">
                Last name
                <input name="lastName" required className="input" />
              </label>
            </div>
            <label className="mt-4 block text-xs font-semibold text-[#6d4557]">
              Address
              <input
                name="address"
                required
                placeholder="Street address"
                className="input"
              />
            </label>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#6d4557]">
                City
                <input
                  name="city"
                  required
                  placeholder="Warri"
                  className="input"
                />
              </label>
              <label className="text-xs font-semibold text-[#6d4557]">
                State
                <select name="state" required className="input">
                  <option value="">Select state</option>
                  <option>Delta</option>
                  <option>Lagos</option>
                  <option>Abuja FCT</option>
                  <option>Rivers</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-xs font-bold uppercase tracking-widest text-clay">
              Delivery
            </legend>
            {DELIVERY_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="mb-3 flex cursor-pointer items-center gap-3.5 rounded-xl border border-line p-4">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={delivery === option.value}
                  onChange={() => setDelivery(option.value)}
                  className="accent-clay"
                />
                <span className="flex-1">
                  <b className="block">{option.label}</b>
                  <small className="text-[#a9788c]">{option.note}</small>
                </span>
                <strong>{formatNaira(option.cost)}</strong>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-xs font-bold uppercase tracking-widest text-clay">
              Payment
            </legend>
            <div className="rounded-xl border border-dashed border-clay p-4 text-sm text-[#6d4557]">
              <b className="block">Bank transfer</b>
              After you place your order, we&apos;ll show you our bank details
              and open WhatsApp with your order summary ready to send — just
              make the transfer and share your receipt there to confirm.
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={submitting}
            className="btn-dark w-full">
            {submitting ? "Placing your order…" : "Place order →"}
          </button>
          {status && (
            <p className="text-center text-sm text-[#a9788c]">{status}</p>
          )}
        </form>
      </section>

      <aside className="h-fit rounded-2xl bg-sand p-7">
        <h2 className="mb-5 font-serif text-xl font-bold italic">Your order</h2>
        {lines.length === 0 ? (
          <p className="text-sm text-[#a9788c]">
            Your bag is empty.{" "}
            <Link href="/" className="font-semibold text-clay">
              Continue shopping →
            </Link>
          </p>
        ) : (
          <>
            {lines.map((line) => (
              <div
                key={line.id}
                className="mb-4 grid grid-cols-[56px_1fr_auto] items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-lg">
                  <Image
                    src={line.image}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold">{line.name}</p>
                  <p className="text-xs text-[#a9788c]">Qty {line.qty}</p>
                </div>
                <strong className="text-sm">
                  {formatNaira(line.price * line.qty)}
                </strong>
              </div>
            ))}
            <div className="flex justify-between border-t border-line py-2.5 text-sm">
              <span>Subtotal</span>
              <strong>{formatNaira(subtotal())}</strong>
            </div>
            <div className="flex justify-between border-t border-line py-2.5 text-sm">
              <span>Delivery</span>
              <strong>{formatNaira(deliveryCost)}</strong>
            </div>
            <div className="flex justify-between border-t border-ink pt-3.5 font-serif text-lg font-bold italic text-clay">
              <span>Total</span>
              <strong>{formatNaira(total)}</strong>
            </div>
          </>
        )}
      </aside>
    </main>
  );
}
