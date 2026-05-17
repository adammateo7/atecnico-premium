"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useRef } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { videos } from "@/lib/videos";

export function Hero({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={ref}
      className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={videos.heroPoster}
          className="h-full w-full object-cover"
        >
          <source src={videos.hero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 cinematic-gradient" />
        <div className="absolute inset-0 cinematic-vignette" />
        <div className="absolute inset-0 bg-olive-950/25 mix-blend-multiply" />
        <div className="light-leak absolute inset-0" />
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end"
        style={{ opacity }}
      >
        <div className="container-luxury section-padding pb-16 pt-36 md:pb-24 md:pt-40">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow mb-8"
          >
            {dict.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="heading-hero max-w-5xl text-aluminum-100"
          >
            {dict.hero.title}
            <br />
            <span className="metallic-text italic">{dict.hero.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg mt-10 max-w-xl"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link href={`/${locale}/reservar`} className="btn-primary">
              {dict.hero.ctaPrimary}
              <ArrowRight size={16} />
            </Link>
            <a href="#emergencia" className="btn-ghost emergency-pulse">
              <Phone size={16} className="text-olive-500" />
              {dict.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="label-caps">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="h-14 w-px bg-gradient-to-b from-aluminum-400/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
