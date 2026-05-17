"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

const pairs = [
  { before: images.galleryBefore, after: images.galleryAfter },
  { before: images.galleryBefore2, after: images.galleryAfter2 },
  { before: images.galleryBefore3, after: images.galleryAfter3 },
];

function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  dragHint,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  dragHint: string;
}) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX: number, rect: DOMRect) => {
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, x)));
  }, []);

  return (
    <motion.div
      className={`relative aspect-[16/10] cursor-ew-resize overflow-hidden rounded-3xl metallic-border select-none ${
        dragging ? "ring-2 ring-olive-600/40" : ""
      }`}
      onMouseDown={() => setDragging(true)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onMouseMove={(e) => {
        if (dragging) update(e.clientX, e.currentTarget.getBoundingClientRect());
        else update(e.clientX, e.currentTarget.getBoundingClientRect());
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) update(touch.clientX, e.currentTarget.getBoundingClientRect());
      }}
    >
      <Image src={after} alt={afterLabel} fill className="object-cover" sizes="900px" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={before} alt={beforeLabel} fill className="object-cover" sizes="900px" />
      </div>
      <div
        className="absolute inset-y-0 z-10 w-px bg-gradient-to-b from-transparent via-aluminum-100 to-transparent shadow-[0_0_24px_rgba(255,255,255,0.4)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full glass-ultra text-aluminum-100">
          <span className="text-xs font-light tracking-widest">↔</span>
        </div>
      </div>
      <span className="absolute left-5 top-5 rounded-full glass-ultra px-4 py-2 text-[10px] uppercase tracking-widest text-aluminum-200">
        {beforeLabel}
      </span>
      <span className="absolute right-5 top-5 rounded-full bg-olive-800/80 px-4 py-2 text-[10px] uppercase tracking-widest text-aluminum-100 backdrop-blur">
        {afterLabel}
      </span>
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full glass-ultra px-4 py-2 text-[10px] uppercase tracking-widest text-aluminum-500">
        {dragHint}
      </span>
    </motion.div>
  );
}

export function Gallery({ dict }: { dict: Dictionary }) {
  return (
    <section id="galeria" className="section-padding bg-black">
      <div className="container-luxury">
        <SectionHeader
          eyebrow={dict.gallery.eyebrow}
          title={dict.gallery.title}
          titleAccent={dict.gallery.titleAccent}
          description={dict.gallery.description}
          align="center"
        />

        <div className="space-y-8 lg:space-y-12">
          {pairs.map((pair, i) => (
            <AnimatedReveal key={i} delay={i * 0.1}>
              <CompareSlider
                before={pair.before}
                after={pair.after}
                beforeLabel={dict.gallery.before}
                afterLabel={dict.gallery.after}
                dragHint={dict.gallery.drag}
              />
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
