"use client";

import Image from "next/image";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

const masonry = [
  { src: images.project1, span: "masonry-span-2 masonry-tall" },
  { src: images.project2, span: "" },
  { src: images.project3, span: "" },
  { src: images.project4, span: "masonry-span-2" },
  { src: images.project5, span: "" },
  { src: images.project6, span: "" },
] as const;

type ImageKey = keyof typeof images;

function resolveImage(key: string) {
  return images[key as ImageKey] ?? images.project1;
}

function BeforeAfterCard({
  before,
  after,
  beforeLabel,
  afterLabel,
  title,
  location,
  type,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  location: string;
  type: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div
      className="group relative aspect-[4/5] cursor-ew-resize overflow-hidden rounded-3xl bg-black-card md:aspect-[3/4]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (!t) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((t.clientX - r.left) / r.width) * 100)));
      }}
    >
      <Image src={after} alt={afterLabel} fill className="object-cover" sizes="500px" />      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image src={before} alt={beforeLabel} fill className="object-cover" sizes="500px" />
      </div>
      <div
        className="absolute inset-y-0 z-10 w-px bg-white/80"
        style={{ left: `${pos}%` }}
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-transparent p-6 opacity-100 transition-opacity md:p-8">
        <span className="label-caps text-olive-500">{type}</span>
        <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-2xl text-white">
          {title}
        </h3>
        <p className="text-sm text-aluminum-400">{location}</p>
      </div>
    </div>
  );
}

export function Projects({ dict }: { dict: Dictionary }) {
  return (
    <Section id="proyectos" tone="dark">
      <SectionHeader
        eyebrow={dict.projects.eyebrow}
        title={dict.projects.title}
        titleAccent={dict.projects.titleAccent}
      />

      <AnimatedReveal>
        <div className="masonry-grid mb-6 md:mb-10">
          {masonry.map((item, i) => (
            <div
              key={i}
              className={`group relative min-h-[200px] overflow-hidden rounded-2xl md:min-h-[240px] ${item.span}`}
            >
              <Image
                src={item.src}
                alt=""
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="400px"
              />              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/50" />
            </div>
          ))}
        </div>
      </AnimatedReveal>

      <div className="grid gap-5 md:grid-cols-3 md:gap-6">
        {dict.projects.items.map((item, i) => (
          <AnimatedReveal key={item.title} delay={i * 0.08}>
            <BeforeAfterCard
              before={resolveImage(item.before)}
              after={resolveImage(item.after)}
              beforeLabel={dict.projects.before}
              afterLabel={dict.projects.after}
              title={item.title}
              location={item.location}
              type={item.type}
            />
          </AnimatedReveal>
        ))}
      </div>
    </Section>
  );
}
