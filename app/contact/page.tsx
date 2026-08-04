import type { Metadata } from "next";
import { Mail, Phone, Link2, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import { personal } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Contact | Ismail Yacoubi",
  description: "Get in touch with Ismail Yacoubi.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Let's discuss your next transformation initiative."
        description="Open to senior business analysis, product ownership, and transformation leadership roles across Dubai and the UAE."
      />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl text-ink">Direct Contact</h2>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-brass" size={20} />
                <span className="text-slate">{personal.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0 text-brass" size={20} />
                <a href={`mailto:${personal.email}`} className="text-slate hover:text-navy">
                  {personal.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0 text-brass" size={20} />
                <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="text-slate hover:text-navy">
                  {personal.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Link2 className="mt-1 shrink-0 text-brass" size={20} />
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate hover:text-navy"
                >
                  {personal.linkedin}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink">Send a Message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
