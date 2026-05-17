"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Bot,
  Cpu,
  Home,
  Layers3,
  Maximize2,
  MessageCircle,
  PanelTop,
  Play,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Wrench,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { images } from "@/lib/images";
import { videos } from "@/lib/videos";

const serviceKeys = [
  "aluminum",
  "pvc",
  "glass",
  "pergolas",
  "solar",
  "smarthome",
  "repairs",
] as const;

const serviceImages = {
  aluminum: images.aluminum,
  pvc: images.pvc,
  glass: images.glass,
  pergolas: images.pergola,
  solar: images.solar,
  smarthome: images.smarthome,
  repairs: images.repairs,
} satisfies Record<(typeof serviceKeys)[number], string>;

const gallery = [
  images.project1,
  images.project2,
  images.project3,
  images.project4,
  images.project5,
  images.project6,
];

const comparisons = [
  [images.galleryBefore, images.galleryAfter],
  [images.galleryBefore2, images.galleryAfter2],
  [images.galleryBefore3, images.galleryAfter3],
] as const;

const icons = [
  { icon: Home, label: "Villa" },
  { icon: Maximize2, label: "Aluminio" },
  { icon: Layers3, label: "Cristal" },
  { icon: SunMedium, label: "Solar" },
  { icon: Bot, label: "Smart" },
  { icon: Wrench, label: "24/7" },
  { icon: ShieldCheck, label: "Garantía" },
  { icon: Cpu, label: "Tech" },
];

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`dashboard-panel rounded-[1.75rem] ${className}`}
    >
      {children}
    </motion.div>
  );
}

function PanelHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="relative z-10 flex items-start justify-between gap-6 p-6 md:p-8">
      <div>
        <p className="dashboard-kicker">{eyebrow}</p>
        <h2 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl font-light leading-none text-aluminum-100 md:text-5xl">
          {title}
        </h2>
      </div>
      {action && (
        <span className="hidden rounded-full border border-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-aluminum-500 md:inline-flex">
          {action}
        </span>
      )}
    </div>
  );
}

function CompareTile({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [pos, setPos] = useState(52);

  return (
    <div
      className="group relative aspect-[4/5] cursor-ew-resize overflow-hidden rounded-3xl border border-white/10 bg-black"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
      }}
      onTouchMove={(event) => {
        const touch = event.touches[0];
        if (!touch) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((touch.clientX - rect.left) / rect.width) * 100)));
      }}
    >
      <Image src={after} alt={afterLabel} fill className="object-cover" sizes="420px" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeLabel} fill className="object-cover" sizes="420px" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <div className="absolute inset-y-0 z-10 w-px bg-aluminum-100 shadow-[0_0_24px_rgba(255,255,255,0.5)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full glass-ultra text-xs text-aluminum-100">
          ⇄
        </div>
      </div>
      <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-aluminum-300 backdrop-blur">
        {beforeLabel}
      </div>
      <div className="absolute bottom-4 right-4 rounded-full bg-olive-700/80 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white backdrop-blur">
        {afterLabel}
      </div>
    </div>
  );
}

export function BrandDashboardHome({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const serviceItems = serviceKeys.map((key) => dict.services.items[key]);
  const waUrl = `https://wa.me/34900000000?text=${encodeURIComponent(dict.whatsapp.message)}`;

  return (
    <div className="dashboard-bg relative overflow-hidden text-aluminum-100">
      <div className="dashboard-grid pointer-events-none fixed inset-0 z-0 opacity-70" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.72))]" />

      <section className="relative z-10 min-h-screen px-4 pb-10 pt-28 md:px-6 md:pt-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 md:gap-5">
          <Panel className="col-span-12 min-h-[72vh] p-5 md:p-8 lg:col-span-8">
            <div className="relative z-10 flex h-full min-h-[72vh] flex-col">
              <div className="flex items-center justify-between gap-4">
                <span className="dashboard-kicker">Luxury brand pack · atecnico.net</span>
                <span className="rounded-full border border-olive-500/35 bg-olive-900/30 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-olive-500">
                  Dashboard 2026
                </span>
              </div>

              <div className="mt-auto">
                <p className="mb-6 max-w-xl text-sm leading-relaxed text-aluminum-400 md:text-base">
                  Premium architecture, aluminium systems, emergency service and smart technology presented as a cinematic brand interface.
                </p>
                <h1 className="logo-colossal metallic-text">A TÉCNICO</h1>
                <div className="thin-grid-line mt-8" />
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/${locale}/reservar`} className="btn-primary">
                    {dict.nav.cta}
                    <ArrowRight size={16} />
                  </Link>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Panel>

          <div className="col-span-12 grid gap-4 md:gap-5 lg:col-span-4">
            <Panel className="min-h-[38vh]">
              <Image src={images.hero} alt="Luxury villa" fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 34vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                <p className="dashboard-kicker">Luxury villa hero</p>
                <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light">Architecture + technology</h2>
              </div>
            </Panel>
            <Panel className="p-6">
              <p className="dashboard-kicker">Premium checklist</p>
              <div className="mt-5 grid gap-3">
                {["Metallic identity", "Olive accent system", "Cinematic media grid", "Mobile presentation deck"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3">
                    <BadgeCheck size={18} className="text-olive-500" />
                    <span className="text-sm text-aluminum-300">{item}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 py-5 md:px-6">
        <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 md:gap-5">
          <Panel className="col-span-12 lg:col-span-7">
            <PanelHeading eyebrow="Web preview" title="Premium interface dashboard" action="UI system" />
            <div className="relative z-10 px-4 pb-6 md:px-8">
              <div className="device-frame rounded-[2rem] p-3">
                <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-black">
                  <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-olive-500/80" />
                    <span className="ml-auto text-[10px] uppercase tracking-[0.24em] text-aluminum-500">atecnico.net</span>
                  </div>
                  <div className="grid gap-3 p-4 md:grid-cols-5">
                    <div className="relative min-h-72 overflow-hidden rounded-2xl md:col-span-3">
                      <Image src={images.project2} alt="Web preview villa" fill className="object-cover" sizes="800px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="dashboard-kicker">Hero module</p>
                        <h3 className="mt-2 text-3xl font-light">Villa render</h3>
                      </div>
                    </div>
                    <div className="grid gap-3 md:col-span-2">
                      {dict.stats.items.slice(0, 3).map((stat) => (
                        <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                          <p className="font-[family-name:var(--font-cormorant)] text-4xl text-aluminum-100">
                            {stat.prefix}{stat.value}{stat.suffix}
                          </p>
                          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-aluminum-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Panel>

          <Panel className="col-span-12 lg:col-span-5">
            <PanelHeading eyebrow="Services" title="Visual blocks" />
            <div className="relative z-10 grid grid-cols-2 gap-3 p-4 pt-0 md:p-8 md:pt-0">
              {serviceItems.slice(0, 6).map((service, index) => {
                const key = serviceKeys[index];
                return (
                  <div key={service.title} className="group relative min-h-40 overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <Image src={serviceImages[key]} alt={service.title} fill className="object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-100" sizes="300px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-olive-500">0{index + 1}</p>
                      <h3 className="mt-1 text-sm font-medium leading-tight text-aluminum-100">{service.title}</h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </section>

      <section className="relative z-10 px-4 py-5 md:px-6">
        <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 md:gap-5">
          <Panel className="col-span-12">
            <PanelHeading eyebrow="Image gallery" title="Premium architecture grid" action="Brand visuals" />
            <div className="relative z-10 grid auto-rows-[180px] grid-cols-2 gap-3 p-4 pt-0 md:auto-rows-[220px] md:grid-cols-6 md:p-8 md:pt-0">
              {gallery.map((src, index) => (
                <div
                  key={src}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-black ${
                    index === 0 || index === 3 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="500px" />
                  <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/40" />
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="col-span-12 lg:col-span-7">
            <PanelHeading eyebrow="Video grid" title="Motion previews" action="Cinematic" />
            <div className="relative z-10 grid gap-3 p-4 pt-0 md:grid-cols-2 md:p-8 md:pt-0">
              {[videos.hero, videos.services, videos.emergency, videos.hero].map((video, index) => (
                <div key={`${video}-${index}`} className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-80">
                    <source src={video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                      <Play size={14} fill="currentColor" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-aluminum-300">Clip 0{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="col-span-12 lg:col-span-5">
            <PanelHeading eyebrow="Antes y después" title="Comparisons" />
            <div className="relative z-10 grid gap-3 p-4 pt-0 sm:grid-cols-3 lg:grid-cols-1 md:p-8 md:pt-0">
              {comparisons.map(([before, after], index) => (
                <CompareTile key={before} before={before} after={after} beforeLabel={dict.gallery.before} afterLabel={dict.gallery.after} />
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="relative z-10 px-4 py-5 md:px-6">
        <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 md:gap-5">
          <Panel className="col-span-12 lg:col-span-8">
            <PanelHeading eyebrow="Mockups" title="Desktop · mobile · van" action="Presentation deck" />
            <div className="relative z-10 grid items-end gap-5 p-4 pt-0 md:grid-cols-12 md:p-8 md:pt-0">
              <div className="device-frame rounded-[2rem] p-3 md:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem]">
                  <Image src={images.project4} alt="Desktop mockup" fill className="object-cover" sizes="700px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 dashboard-kicker">Desktop interface</div>
                </div>
              </div>
              <div className="device-frame mx-auto w-48 rounded-[2rem] p-2 md:col-span-2">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem]">
                  <Image src={images.project5} alt="Mobile mockup" fill className="object-cover" sizes="220px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
              </div>
              <div className="relative min-h-56 overflow-hidden rounded-[2rem] border border-white/10 md:col-span-3">
                <Image src={images.van} alt="Van branding mockup" fill className="object-cover" sizes="400px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="dashboard-kicker">Luxury van</p>
                  <p className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl">ATÉCNICO</p>
                </div>
              </div>
            </div>
          </Panel>

          <Panel className="col-span-12 lg:col-span-4">
            <PanelHeading eyebrow="Iconography" title="Olive line pack" />
            <div className="relative z-10 grid grid-cols-2 gap-3 p-4 pt-0 md:p-8 md:pt-0">
              {icons.map(({ icon: Icon, label }) => (
                <div key={label} className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] text-center transition hover:border-olive-500/45 hover:bg-olive-900/20">
                  <Icon size={28} strokeWidth={1.2} className="text-olive-500" />
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-aluminum-400">{label}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="relative z-10 px-4 py-5 pb-16 md:px-6">
        <div className="mx-auto max-w-[1600px]">
          <Panel className="min-h-[58vh]">
            <Image src={images.cta} alt="" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-black/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent" />
            <div className="relative z-10 flex min-h-[58vh] flex-col justify-center p-8 md:p-14 lg:p-20">
              <p className="dashboard-kicker">Final luxury CTA</p>
              <h2 className="dashboard-title mt-6 max-w-4xl text-aluminum-100">
                {dict.cta.title} <span className="metallic-text italic">{dict.cta.titleAccent}</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-aluminum-400 md:text-lg">
                {dict.cta.subtitle}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href={`/${locale}/reservar`} className="btn-primary">
                  {dict.cta.book}
                  <ArrowRight size={16} />
                </Link>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  {dict.cta.whatsapp}
                  <Sparkles size={16} />
                </a>
              </div>
            </div>
          </Panel>
        </div>
      </section>
    </div>
  );
}
