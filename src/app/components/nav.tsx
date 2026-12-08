"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#process", label: "Process" },
  { href: "/tools", label: "Tools" },
  { href: "/#why", label: "Why Breeze" },
  { href: "/faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-air/95 backdrop-blur border-b border-rule">
      <div className="max-w-6xl mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/lockup-hw-en-light.svg"
            alt="Breeze"
            width={147}
            height={36}
            unoptimized
            priority
            className="h-8 md:h-9 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-8 text-[15px] font-medium text-ink">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:underline decoration-2 underline-offset-[6px]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="wide bg-ink text-white px-4 py-2.5 rounded-[3px] text-sm font-semibold hover:bg-ink-2 transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="w-6 h-6 text-ink"
          >
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden border-t border-rule bg-air px-6 py-4 space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-[15px] font-medium text-ink"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="wide block mt-2 bg-ink text-white px-4 py-3 rounded-[3px] text-sm font-semibold text-center hover:bg-ink-2 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </nav>
  );
}
