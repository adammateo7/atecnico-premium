"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

export function Fleet({ dict }: { dict: Dictionary }) {
  return (
    <section className="section-padding bg-black">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedReveal direction="left">
            <SectionHeader
              eyebrow={dict.fleet.eyebrow}
              title={dict.fleet.title}
              titleAccent={dict.fleet.titleAccent}
              description={dict.fleet.description}
            />
            <ul className="space-y-4">
              {dict.fleet.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-aluminum-200">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-olive-800/50 text-olive-500">
                    <Check size={16} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} direction="right">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl metallic-border">
              <Image
                src={images.van}
                alt="Premium fleet"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute left-6 top-6 rounded-lg bg-black/80 px-4 py-2 backdrop-blur">
                <p className="font-[family-name:var(--font-cormorant)] text-xl tracking-[0.3em] text-aluminum-100">
                  ATÉCNICO
                </p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-olive-500">
                  Premium Fleet
                </p>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
