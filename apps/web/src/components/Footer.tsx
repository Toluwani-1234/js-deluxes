import Link from "next/link";
import { normalizeWhatsAppNumber } from "@/lib/whatsapp";

type Props = {
  tiktokUrl: string;
  instagramUrl?: string | null;
  whatsappNumber: string;
};

export function Footer({ tiktokUrl, instagramUrl, whatsappNumber }: Props) {
  const wa = normalizeWhatsAppNumber(whatsappNumber);

  return (
    <>
      <footer className="bg-sand pb-5 pt-14 sm:pt-16">
        <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] grid-cols-2 gap-8 sm:w-[calc(100%-48px)] md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-2xl italic">
              J&apos;s{" "}
              <span className="font-sans text-xs font-semibold not-italic text-clay">
                DELUXE
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#8a6473]">
              Everyday luxury, chosen just for you.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-clay">
              Shop
            </h3>
            <Link href="/shop" className="mb-2 block text-sm text-[#6d4557]">
              All products
            </Link>
            <Link
              href="/new-arrivals"
              className="mb-2 block text-sm text-[#6d4557]">
              New arrivals
            </Link>
            <Link
              href="/best-sellers"
              className="mb-2 block text-sm text-[#6d4557]">
              Best sellers
            </Link>
            <Link
              href="/flash-sale"
              className="mb-2 block text-sm text-[#6d4557]">
              Flash deals
            </Link>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-clay">
              Need help?
            </h3>
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noreferrer"
              className="mb-2 block text-sm text-[#6d4557]">
              WhatsApp
            </a>
            <Link
              href="/checkout"
              className="mb-2 block text-sm text-[#6d4557]">
              Checkout
            </Link>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-clay">
              Follow along
            </h3>
            {instagramUrl && (
              <a
                href={instagramUrl}
                className="mb-2 block text-sm text-[#6d4557]">
                Instagram
              </a>
            )}
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="mb-2 block text-sm text-[#6d4557]">
              TikTok
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 flex w-[calc(100%-32px)] max-w-[1180px] flex-col gap-2 border-t border-line pt-5 text-[11px] text-[#9c7688] sm:w-[calc(100%-48px)] sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} J&apos;s Deluxe. All rights reserved.
          </span>
          <span>Made with care in Warri, Nigeria.</span>
        </div>
      </footer>

      <a
        href={`https://wa.me/${wa}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-20 rounded-full bg-[#25d366] px-4 py-3 text-xs font-bold text-white shadow-lg sm:bottom-5 sm:right-5 sm:text-sm">
        Chat with us
      </a>
    </>
  );
}
