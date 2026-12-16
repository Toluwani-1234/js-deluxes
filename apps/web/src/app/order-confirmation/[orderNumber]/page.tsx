import { prisma } from "@/lib/db";
import { formatNaira } from "@/lib/format";
import { buildOrderWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ClearCartOnLoad } from "./ClearCartOnLoad";
import { CancelOrderButton } from "./CancelOrderButton";

export default async function OrderConfirmationPage({
  params,
  searchParams,
}: {
  params: { orderNumber: string };
  searchParams: { token?: string };
}) {
  const [order, settings] = await Promise.all([
    prisma.order.findUnique({
      where: { orderNumber: params.orderNumber },
      include: { items: true },
    }),
    prisma.siteSettings.findUnique({ where: { id: "singleton" } }),
  ]);

  if (!order) {
    return (
      <main className="mx-auto w-[calc(100%-32px)] max-w-[560px] py-16 text-center sm:w-[calc(100%-48px)] sm:py-24">
        <h1 className="mb-4 font-serif text-3xl font-bold italic">
          We couldn&apos;t find that order
        </h1>
        <p className="text-[#8a6473]">
          Double check the link, or contact us on WhatsApp for help.
        </p>
      </main>
    );
  }

  const whatsappNumber = settings?.whatsappNumber ?? "2349034175622";
  const message = buildOrderWhatsAppMessage({
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    phone: order.phone,
    address: order.address,
    city: order.city,
    state: order.state,
    deliveryMethod: order.deliveryMethod,
    deliveryCost: order.deliveryCost,
    subtotal: order.subtotal,
    total: order.total,
    items: order.items.map((item) => ({
      name: item.name,
      qty: item.qty,
      price: item.price,
    })),
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, message);
  const hasBankDetails = Boolean(
    settings?.bankName &&
    settings?.bankAccountName &&
    settings?.bankAccountNumber,
  );

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[640px] py-14 sm:w-[calc(100%-48px)] sm:py-20">
      <ClearCartOnLoad />

      <div className="text-center">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-clay">
          Order placed
        </p>
        <h1 className="mb-5 font-serif text-3xl font-bold italic">
          Thank you — order {order.orderNumber} is saved.
        </h1>
        <p className="mb-10 leading-relaxed text-[#8a6473]">
          Two quick steps to confirm it: send us the order summary on WhatsApp,
          then make your bank transfer and share the receipt in the same chat.
        </p>
      </div>

      {hasBankDetails && (
        <section className="mb-6 rounded-2xl bg-sand p-5 sm:mb-8 sm:p-7">
          <h2 className="mb-4 font-serif text-xl font-bold italic">
            1. Bank transfer details
          </h2>
          <dl className="space-y-2 text-sm">
            <div className="flex flex-col gap-1 border-b border-line/60 pb-2 sm:flex-row sm:justify-between">
              <dt className="text-[#8a6473]">Bank</dt>
              <dd className="font-semibold">{settings!.bankName}</dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-line/60 pb-2 sm:flex-row sm:justify-between">
              <dt className="text-[#8a6473]">Account name</dt>
              <dd className="font-semibold">{settings!.bankAccountName}</dd>
            </div>
            <div className="flex flex-col gap-1 pb-1 sm:flex-row sm:justify-between">
              <dt className="text-[#8a6473]">Account number</dt>
              <dd className="font-semibold">{settings!.bankAccountNumber}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm font-semibold text-clay">
            Amount to transfer: {formatNaira(order.total)}
          </p>
        </section>
      )}

      <section className="mb-6 rounded-2xl border border-line p-5 sm:mb-8 sm:p-7">
        <h2 className="mb-4 font-serif text-xl font-bold italic">
          {hasBankDetails ? "2. Confirm on WhatsApp" : "Confirm on WhatsApp"}
        </h2>
        <p className="mb-5 text-sm leading-relaxed text-[#8a6473]">
          Tap below to open WhatsApp with your order summary already typed out —
          just hit send, then make your transfer and send us a screenshot of the
          receipt in the same chat.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-dark w-full sm:w-auto">
          Send order on WhatsApp →
        </a>
      </section>

      {order.status === "PENDING" && searchParams.token && (
        <section className="mb-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="mb-2 font-semibold">Need to make a change?</h2>
          <p className="mb-4 text-sm text-[#8a6473]">
            You can cancel this order while it is still pending. If you already
            sent payment, contact us instead.
          </p>
          <CancelOrderButton
            orderNumber={order.orderNumber}
            token={searchParams.token}
          />
        </section>
      )}

      <div className="text-center">
        <a href="/" className="text-sm font-semibold text-clay">
          Continue shopping →
        </a>
      </div>
    </main>
  );
}
