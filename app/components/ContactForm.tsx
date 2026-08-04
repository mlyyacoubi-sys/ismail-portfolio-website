"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { personal } from "../data/portfolio";
import MagneticButton from "./MagneticButton";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "website visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n---\nFrom: ${form.name}\nEmail: ${form.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs uppercase tracking-[0.15em] text-brass">
            Name
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-2 w-full border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brass"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-xs uppercase tracking-[0.15em] text-brass">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brass"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-[0.15em] text-brass">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-2 w-full border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brass"
        />
      </div>
      <MagneticButton>
        <button type="submit" className="btn-ghost btn-ghost-dark">
          Send Message
          <Send size={16} />
        </button>
      </MagneticButton>
      <p className="text-xs text-slate">
        Opens your email client with this message pre-filled, addressed to {personal.email}.
      </p>
    </form>
  );
}
