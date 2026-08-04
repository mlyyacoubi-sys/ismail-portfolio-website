"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, Phone } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, personal } from "../data/portfolio";
import { Monogram } from "./Logo";

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [renderedPathname, setRenderedPathname] = useState(pathname);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 160);
  });

  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname);
    setOpen(false);
  }

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50"
    >
      <div className="hidden bg-ink text-paper/70 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5 text-xs tracking-[0.05em] lg:px-10">
          <div className="flex items-center gap-6">
            <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-brass-light" data-cursor-hover>
              <Phone size={12} />
              {personal.phone}
            </a>
            <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-brass-light" data-cursor-hover>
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
            data-cursor-hover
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
                  data-cursor-hover
                  className={`group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors ${
                    active ? "text-brass" : "text-slate hover:text-ink"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-brass"
                    />
                  ) : (
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-300 group-hover:w-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            aria-label="Toggle menu"
            className="text-ink md:hidden"
            onClick={() => setOpen(!open)}
            data-cursor-hover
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
    </motion.header>
  );
}
