import Link from "next/link";
import { Mail, Phone, Link2, MapPin } from "lucide-react";
import { personal, navLinks } from "../data/portfolio";
import { Monogram } from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-navy text-paper">
      <Monogram
        ring={false}
        className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-paper/[0.03]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Monogram className="h-10 w-10 text-brass-light" />
              <p className="font-display text-lg uppercase tracking-[0.25em]">{personal.name}</p>
            </div>
            <p className="mt-3 text-sm text-paper/70">{personal.tagline}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brass-light">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/80 hover:text-brass-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brass-light">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/80">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-brass-light" />
                {personal.location}
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-brass-light" />
                <a href={`mailto:${personal.email}`} className="hover:text-brass-light">
                  {personal.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-brass-light" />
                <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="hover:text-brass-light">
                  {personal.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Link2 size={16} className="text-brass-light" />
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-light"
                >
                  {personal.linkedin}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>Dubai, UAE</p>
        </div>
      </div>
    </footer>
  );
}
