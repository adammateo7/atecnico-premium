"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Shield, Wrench, Zap } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";
import { videos } from "@/lib/videos";

const icons = [Zap, Wrench, Shield];

export function Emergency({ dict }: { dict: Dictionary }) {
  return (
    <section id="emergencia" className="relative overflow-hidden">      <div className="absolute inset-0 bg-olive-950" />
      <div className="light-leak absolute inset-0 opacity-60" />

      <div className="container-luxury section-padding relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <AnimatedReveal>
            <span className="inline-flex items-center gap-2 rounded-full glass-ultra px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-olive-500 emergency-pulse">
              <span className="h-2 w-2 rounded-full bg-olive-500 animate-pulse" />
              {dict.emergency.badge}
            </span>
            <h2 className="heading-display mt-8 text-aluminum-100">
              {dict.emergency.title}{" "}
              <span className="italic text-olive-500">{dict.emergency.titleAccent}</span>
            </h2>
            <p className="text-body-lg mt-8">{dict.emergency.description}</p>
            <ul className="mt-10 space-y-5">
              {dict.emergency.features.map((feature, i) => {
                const Icon = icons[i] ?? Shield;
                return (
                  <li key={feature} className="flex items-center gap-4 text-aluminum-200">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl metallic-border glass-card">
                      <Icon size={20} className="text-olive-500" />
                    </span>
                    <span className="text-base">{feature}</span>
                  </li>
                );
              })}
            </ul>
            <a
              href={`tel:${dict.emergency.phone.replace(/\s/g, "")}`}
              className="btn-primary mt-12"
            >
              <Phone size={18} />
              {dict.emergency.cta}
            </a>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} direction="right">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden rounded-3xl metallic-border"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src={videos.emergency} type="video/mp4" />
              </video>
              <Image
                src={images.emergency}
                alt=""
                fill
                className="object-cover opacity-0"
                aria-hidden
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 glass-ultra m-4 rounded-2xl p-6 md:m-6 md:p-8">
                <p className="font-[family-name:var(--font-cormorant)] text-3xl text-aluminum-100 md:text-4xl">
                  {dict.emergency.phone}
                </p>
                <p className="label-caps mt-2 text-olive-500">24/7 · España</p>
              </div>
            </motion.div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
