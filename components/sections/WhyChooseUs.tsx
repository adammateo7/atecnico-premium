"use client";

import { motion } from "framer-motion";
import { Award, Clock, Ruler, Shield } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

const pillarIcons = [Ruler, Award, Clock, Shield];

export function WhyChooseUs({ dict }: { dict: Dictionary }) {
  return (
    <Section id="por-que" tone="light">
      <SectionHeader
        eyebrow={dict.why.eyebrow}
        title={dict.why.title}
        titleAccent={dict.why.titleAccent}
        light
      />

      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-olive-600/40 via-olive-600/20 to-transparent md:left-8 md:block" />

        <div className="grid gap-6 md:gap-8">
          {dict.why.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i] ?? Shield;
            return (
              <AnimatedReveal key={pillar.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.4 }}
                  className="relative flex gap-6 rounded-3xl border border-black/[0.06] bg-white p-8 shadow-[0_16px_48px_rgba(0,0,0,0.06)] md:gap-10 md:p-10"
                >
                  <span className="hidden font-[family-name:var(--font-cormorant)] text-5xl text-olive-600/30 md:block">
                    0{i + 1}
                  </span>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-olive-950 text-olive-500">
                    <Icon size={24} strokeWidth={1.25} />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-black-soft md:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-aluminum-500 md:text-base">
                      {pillar.text}
                    </p>
                  </div>
                </motion.div>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
