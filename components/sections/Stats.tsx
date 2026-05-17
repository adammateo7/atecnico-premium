"use client";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function Stats({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-black-soft">
      <div className="light-leak absolute inset-0 opacity-50" />
      <div className="container-luxury section-padding-tight relative">
        <SectionHeader
          eyebrow={dict.stats.eyebrow}
          title={dict.stats.title}
          titleAccent={dict.stats.titleAccent}
          align="center"
        />

        <div className="grid gap-px overflow-hidden rounded-3xl metallic-border md:grid-cols-2 lg:grid-cols-4">
          {dict.stats.items.map((item, i) => (
            <AnimatedReveal
              key={item.label}
              delay={i * 0.1}
              className="metallic-surface glass-card group p-10 md:p-12 transition-colors hover:bg-white/[0.03]"
            >
              <p className="font-[family-name:var(--font-cormorant)] text-5xl text-aluminum-100 md:text-6xl lg:text-7xl">
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  prefix={item.prefix}
                />
              </p>
              <p className="label-caps mt-4">{item.label}</p>
              {item.detail && (
                <p className="mt-2 text-sm text-aluminum-500">{item.detail}</p>
              )}
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
