"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/devotions", label: "Devotions" },
  { href: "/apparitions", label: "Apparitions" },
  { href: "/miracles", label: "Miracles" },
  { href: "/prayers", label: "Prayers" },
  { href: "/rosary", label: "Rosary" },
  { href: "/filipino-devotion", label: "Filipino" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="absolute inset-0 glass border-b border-white/40" aria-hidden="true" />
      <nav
        aria-label="Primary"
        className="relative mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between"
      >
        <Link
          href="/"
          className="font-serif text-2xl tracking-wide text-gradient-marian hover:opacity-80 transition-opacity"
        >
          Mama Mary
        </Link>

        <ul className="hidden lg:flex items-center gap-1 text-sm tracking-wide">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="px-3 py-2 rounded-full text-charcoal/75 hover:text-marian-deep hover:bg-white/60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden text-marian-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full p-2 hover:bg-white/60"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 glass border-t border-white/40 relative",
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="px-6 py-4 space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 px-3 rounded-lg font-serif text-lg text-charcoal hover:text-marian-deep hover:bg-white/60"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
