"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, Phone } from "lucide-react";
import { navLinks, personal } from "../data/portfolio";
import { Monogram } from "./Logo";

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ink text-paper/70 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5 text-xs tracking-[0.05em] lg:px-10">
          <div className="flex items-center gap-6">
            <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-brass-light">
              <Phone size={12} />
              {personal.phone}
            </a>
            <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-brass-light">
              <Mail size={12} />
              {personal.email}
            </a>
          </div>
          <p className="uppercase tracking-[0.2em] text-brass-light/80">{personal.location}</p>
        </div>
      </div>

      <div className="border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <Monogram className="h-9 w-9 text-brass" />
            <span className="font-display text-lg uppercase tracking-[0.25em] text-ink">
              {personal.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors ${
                    active ? "text-brass" : "text-slate hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-brass transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            aria-label="Toggle menu"
            className="text-ink md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-line px-6 pb-6 md:hidden">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-xs uppercase tracking-[0.2em] ${
                    active ? "text-brass" : "text-slate"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
