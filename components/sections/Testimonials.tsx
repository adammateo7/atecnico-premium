"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function Testimonials({ dict }: { dict: Dictionary }) {
  return (
    <section id="testimonios" className="section-padding relative bg-black">
      <div className="light-leak-warm absolute inset-0 opacity-40" />
      <div className="container-luxury relative">
        <SectionHeader
          eyebrow={dict.testimonials.eyebrow}
          title={dict.testimonials.title}
          titleAccent={dict.testimonials.titleAccent}
          description={dict.testimonials.description}
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {dict.testimonials.items.map((item, i) => (
            <AnimatedReveal key={item.author} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="card-shine group flex h-full flex-col rounded-3xl glass-ultra p-8 md:p-10"
              >
                <Quote className="mb-6 text-olive-600/60" size={32} strokeWidth={1} />
                <p className="flex-1 font-[family-name:var(--font-cormorant)] text-xl leading-relaxed text-aluminum-200 md:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-10 border-t border-white/5 pt-8">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span
                        key={j}
                        className={`h-1 w-6 rounded-full ${
                          j < item.rating ? "bg-olive-600" : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-aluminum-100">{item.author}</p>
                  <p className="label-caps mt-1">{item.role}</p>
                </div>
              </motion.article>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
