"use client";

import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;

  return (
    <section id="contacto" className="section-padding bg-black-soft">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <AnimatedReveal>
            <SectionHeader
              eyebrow={c.eyebrow}
              title={c.title}
              titleAccent={c.titleAccent}
              description={c.description}
            />
            <ul className="space-y-6">
              <li className="flex gap-4 text-aluminum-300">
                <MapPin className="shrink-0 text-olive-500" size={20} />
                {c.address}
              </li>
              <li className="flex gap-4 text-aluminum-300">
                <Mail className="shrink-0 text-olive-500" size={20} />
                <a href={`mailto:${c.email}`} className="hover:text-aluminum-100">
                  {c.email}
                </a>
              </li>
              <li className="flex gap-4 text-aluminum-300">
                <Phone className="shrink-0 text-olive-500" size={20} />
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-aluminum-100">
                  {c.phone}
                </a>
              </li>
              <li className="flex gap-4 text-aluminum-300">
                <Clock className="shrink-0 text-olive-500" size={20} />
                {c.hours}
              </li>
            </ul>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} direction="right">
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-olive-800/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl metallic-border">
                <div className="relative aspect-video">
                  <Image
                    src={images.contact}
                    alt="Contact"
                    fill
                    className="object-cover"
                    sizes="600px"
                  />
                </div>
                <form
                  className="glass-panel space-y-4 p-8"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                      {c.form.name}
                    </label>
                    <input type="text" className="input-field" required />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                      {c.form.company}
                    </label>
                    <input type="text" className="input-field" />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-aluminum-500">
                      {c.form.message}
                    </label>
                    <textarea rows={3} className="input-field resize-none" required />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    {c.form.send}
                  </button>
                </form>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
