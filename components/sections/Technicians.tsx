"use client";

import Image from "next/image";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

const techImages = [images.technician1, images.technician2, images.technician3];

export function Technicians({ dict }: { dict: Dictionary }) {
  return (
    <section className="section-padding bg-black-soft">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={dict.technicians.eyebrow}
          title={dict.technicians.title}
          titleAccent={dict.technicians.titleAccent}
          description={dict.technicians.description}
          align="center"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {dict.technicians.roles.map((role, i) => (
            <AnimatedReveal key={role.name} delay={i * 0.1}>
              <div className="group text-center">
                <div className="relative mx-auto mb-6 aspect-[3/4] max-w-xs overflow-hidden rounded-2xl metallic-border">
                  <Image
                    src={techImages[i]}
                    alt={role.name}
                    fill
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                </div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-aluminum-100">
                  {role.name}
                </h3>
                <p className="mt-2 text-sm uppercase tracking-widest text-olive-500">
                  {role.specialty}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
