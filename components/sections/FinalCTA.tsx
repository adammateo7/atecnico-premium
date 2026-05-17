"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { images } from "@/lib/images";

const WHATSAPP = "34900000000";

export function FinalCTA({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(dict.whatsapp.message)}`;

  return (
    <section id="contacto" className="relative min-h-[70vh] overflow-hidden">
      <Image src={images.cta} alt="" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

      <div className="container-luxury relative z-10 flex min-h-[70vh] flex-col justify-center px-5 py-24 md:px-10 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-2xl"
        >
          <h2 className="heading-hero text-aluminum-100">
            {dict.cta.title}
            <br />
            <span className="metallic-text italic">{dict.cta.titleAccent}</span>
          </h2>
          <p className="mt-6 text-base text-aluminum-400">{dict.cta.subtitle}</p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link href={`/${locale}/reservar`} className="btn-primary btn-lg">
              {dict.cta.book}
              <ArrowRight size={18} />
            </Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-outline btn-lg">
              <MessageCircle size={18} />
              {dict.cta.whatsapp}
            </a>
          </div>

          <a
            href={`tel:${dict.cta.phone.replace(/\s/g, "")}`}
            className="mt-10 inline-flex items-center gap-3 text-aluminum-300 transition-colors hover:text-aluminum-100"
          >
            <Phone size={18} className="text-olive-500" />
            <span className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl">
              {dict.cta.phone}
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
