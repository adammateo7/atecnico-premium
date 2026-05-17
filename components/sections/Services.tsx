"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

const serviceKeys = [
  "aluminum",
  "pvc",
  "glass",
  "pergolas",
  "solar",
  "smarthome",
  "repairs",
] as const;

const serviceImages: Record<(typeof serviceKeys)[number], string> = {
  aluminum: images.aluminum,
  pvc: images.pvc,
  glass: images.glass,
  pergolas: images.pergola,
  solar: images.solar,
  smarthome: images.smarthome,
  repairs: images.repairs,
};

export function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="servicios" className="section-padding relative bg-black">
      <div className="section-divider absolute top-0 left-1/2 w-2/3 max-w-3xl -translate-x-1/2" />
      <div className="container-luxury relative">
        <SectionHeader
          eyebrow={dict.services.eyebrow}
          title={dict.services.title}
          titleAccent={dict.services.titleAccent}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {serviceKeys.map((key, index) => {
            const item = dict.services.items[key];
            const featured = index === 0;
            return (
              <AnimatedReveal
                key={key}
                delay={index * 0.07}
                className={featured ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`card-shine group relative overflow-hidden rounded-3xl metallic-border metallic-surface ${
                    featured ? "lg:flex lg:min-h-[320px]" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      featured
                        ? "aspect-[16/10] lg:aspect-auto lg:w-1/2 lg:min-h-full"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={serviceImages[key]}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      sizes={
                        featured
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 768px) 100vw, 33vw"
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/80" />
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 light-leak" />
                  </div>
                  <div
                    className={`flex flex-col justify-center p-8 md:p-10 ${
                      featured ? "lg:w-1/2 lg:p-12" : ""
                    }`}
                  >
                    <span className="label-caps mb-4 text-olive-500/80">
                      0{index + 1}
                    </span>
                    <h3
                      className={`font-[family-name:var(--font-cormorant)] text-aluminum-100 ${
                        featured ? "text-3xl md:text-4xl" : "text-2xl"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-aluminum-400 md:text-base">
                      {item.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-olive-500 transition-all group-hover:gap-3">
                      {dict.services.learnMore}
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </motion.article>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
