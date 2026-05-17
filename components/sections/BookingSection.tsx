"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

export function BookingSection({
  dict,
  locale,
  fullPage = false,
}: {
  dict: Dictionary;
  locale: Locale;
  fullPage?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const f = dict.booking.form;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const content = (
    <>
      <SectionHeader
        eyebrow={dict.booking.eyebrow}
        title={dict.booking.title}
        titleAccent={dict.booking.titleAccent}
        description={dict.booking.description}
        align={fullPage ? "center" : "left"}
      />

      <AnimatedReveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className={`glass-panel rounded-2xl p-8 md:p-10 ${fullPage ? "mx-auto max-w-2xl" : ""}`}
        >
          {submitted ? (
            <p className="py-12 text-center text-lg text-olive-500">{f.success}</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.name}
                </label>
                <input required type="text" className="input-field" />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.email}
                </label>
                <input required type="email" className="input-field" />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.phone}
                </label>
                <input required type="tel" className="input-field" />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.service}
                </label>
                <select required className="input-field">
                  {f.services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.date}
                </label>
                <input required type="date" className="input-field" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                  {f.message}
                </label>
                <textarea rows={4} className="input-field resize-none" />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="btn-primary w-full md:w-auto">
                  {f.submit}
                </button>
              </div>
            </div>
          )}
        </form>
      </AnimatedReveal>

      {!fullPage && (
        <p className="mt-6 text-center">
          <Link
            href={`/${locale}/reservar`}
            className="text-sm uppercase tracking-widest text-olive-500 hover:text-olive-400"
          >
            → {dict.nav.booking}
          </Link>
        </p>
      )}
    </>
  );

  if (fullPage) {
    return (
      <div className="section-padding mx-auto max-w-7xl pt-32">{content}</div>
    );
  }

  return (
    <section id="reservar" className="section-padding bg-olive-950/20">
      <div className="mx-auto max-w-7xl">{content}</div>
    </section>
  );
}
