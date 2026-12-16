"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/new-arrivals", label: "New arrivals" },
  { href: "/best-sellers", label: "Best sellers" },
  { href: "/flash-sale", label: "Flash sale" },
];

export function Header({ announcementText }: { announcementText: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const openCart = useCart((state) => state.open);
  const count = useCart((state) => state.count());

  useEffect(() => {
    setMounted(true);
  }, []);

  const visibleCount = mounted ? count : 0;

  return (
    <>
      {announcementText.trim() && (
        <div className="bg-deep px-4 py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-white sm:text-[11px]">
          {announcementText}
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] w-[calc(100%-32px)] max-w-[1180px] items-center sm:h-[84px] sm:w-[calc(100%-48px)]">
          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition hover:border-clay hover:text-clay md:hidden">
            <span className="flex w-5 flex-col gap-[5px]">
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>

          {/* Logo */}
          <Link
            href="/"
            aria-label="J's Deluxe home"
            onClick={() => setMenuOpen(false)}
            className="relative flex h-11 w-[125px] shrink-0 items-center sm:h-12 sm:w-[150px]">
            <Image
              src="/brand/logo.png"
              alt="J's Deluxe"
              fill
              priority
              sizes="150px"
              className="object-contain object-left"
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-3.5 py-2.5 text-[12px] font-medium text-ink/80 transition hover:text-clay">
                {link.label}

                <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-clay transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-2 md:ml-5">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart with ${visibleCount} item${
                visibleCount === 1 ? "" : "s"
              }`}
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-line bg-transparent px-3.5 text-[11px] font-semibold uppercase tracking-wider transition hover:border-clay hover:bg-clay hover:text-white sm:px-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform group-hover:-translate-y-px"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8a3 3 0 0 1 6 0" />
              </svg>

              <span className="hidden sm:inline">Cart</span>

              {visibleCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1.5 text-[10px] text-white group-hover:bg-white group-hover:text-clay">
                  {visibleCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          className={`overflow-hidden border-t border-line/70 bg-paper transition-all duration-300 md:hidden ${
            menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}>
          <nav className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-3">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between py-4 text-sm font-medium ${
                  index !== NAV_LINKS.length - 1
                    ? "border-b border-line/70"
                    : ""
                }`}>
                <span>{link.label}</span>

                <span className="text-clay">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
