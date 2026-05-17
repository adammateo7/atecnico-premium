"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { images } from "@/lib/images";

const projectImages = [
  images.project1,
  images.project2,
  images.project3,
  images.project4,
  images.project5,
  images.project6,
];

export function ProjectGallery({ dict }: { dict: Dictionary }) {
  const [active, setActive] = useState(0);
  const projects = dict.projects.items;

  return (
    <section id="proyectos" className="section-padding bg-black-soft">
      <div className="container-luxury">
        <SectionHeader
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          titleAccent={dict.projects.titleAccent}
          description={dict.projects.description}
        />

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <AnimatedReveal className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl metallic-border lg:aspect-auto lg:h-[min(72vh,640px)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={projectImages[active] ?? projectImages[0]}
                    alt={projects[active]?.title ?? ""}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <p className="eyebrow mb-2">{projects[active]?.category}</p>
                    <h3 className="heading-section text-aluminum-100">
                      {projects[active]?.title}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </AnimatedReveal>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1 lg:gap-4">
            {projects.map((project, i) => (
              <AnimatedReveal key={project.title} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`card-shine group relative w-full overflow-hidden rounded-2xl text-left transition-all duration-500 ${
                    active === i
                      ? "ring-2 ring-olive-600/60"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="relative aspect-[16/10] lg:aspect-[16/9]">
                    <Image
                      src={projectImages[i] ?? projectImages[0]}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="400px"
                    />
                    <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20" />
                  </div>
                  <div className="glass-card absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-olive-500">
                        {project.category}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-aluminum-100">
                        {project.title}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-aluminum-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </button>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
