"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { useConfirm } from "@/components/ConfirmDialog";

const GROUPS = [
  {
    title: "Manage",
    links: [
      { href: "/dashboard", label: "Overview" },
      { href: "/products", label: "Products" },
      { href: "/new-arrivals", label: "New arrivals" },
      { href: "/categories", label: "Categories" },
    ],
  },
  {
    title: "Marketing",
    links: [
      { href: "/flash-sale", label: "Flash sale" },
      { href: "/testimonials", label: "Testimonials" },
    ],
  },
  {
    title: "Orders",
    links: [{ href: "/orders", label: "Orders" }],
  },
  {
    title: "Store",
    links: [{ href: "/settings", label: "Site settings" }],
  },
];

export function Sidebar({ userName }: { userName: string }) {
  const pathname = usePathname();
  const { confirm, ConfirmDialog } = useConfirm();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open admin navigation"
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white shadow-sm md:hidden">
        <span className="flex flex-col gap-1">
          <span className="h-px w-5 bg-ink" />
          <span className="h-px w-5 bg-ink" />
          <span className="h-px w-5 bg-ink" />
        </span>
      </button>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-deep/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-white px-5 py-6 shadow-xl transition-transform duration-300 md:sticky md:top-0 md:z-30 md:h-screen md:w-64 md:translate-x-0 md:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}>
        <div className="mb-6 flex items-center justify-between">
          <Link href="/dashboard" onClick={closeMenu}>
            <div className="relative h-12 w-32">
              <Image
                src="/brand/logo.png"
                alt="J's Deluxe"
                fill
                sizes="128px"
                className="object-contain object-left"
              />
            </div>
            <p className="mt-1 text-xs text-[#a9788c]">Store management</p>
          </Link>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
            className="text-2xl leading-none md:hidden">
            ×
          </button>
        </div>

        <div className="mb-5 rounded-xl bg-sand px-3 py-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-clay">
            Quick access
          </p>
          <Link
            href="/products/new"
            onClick={closeMenu}
            className="mt-1 block text-sm font-semibold">
            + Add a product
          </Link>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a9788c]">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.links.map((link) => {
                  const active =
                    pathname === link.href ||
                    pathname?.startsWith(`${link.href}/`);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-sand font-semibold text-clay"
                          : "text-ink hover:bg-sand/60"
                      }`}>
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-line pt-4">
          <p className="mb-2 truncate text-xs text-[#a9788c]">{userName}</p>
          <button
            onClick={async () => {
              const ok = await confirm({
                title: "Sign out?",
                description:
                  "You'll need your email and password to get back in.",
                confirmLabel: "Sign out",
              });
              if (ok) signOut({ callbackUrl: "/login" });
            }}
            className="text-xs font-semibold text-clay">
            Sign out
          </button>
          {ConfirmDialog}
        </div>
      </aside>
    </>
  );
}
