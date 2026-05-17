"use client";

import { useState } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

const zones = [
  { id: "madrid", name: "Madrid", cx: 42, cy: 48, response: "45 min", teams: 8 },
  { id: "barcelona", name: "Barcelona", cx: 72, cy: 38, response: "60 min", teams: 6 },
  { id: "valencia", name: "Valencia", cx: 55, cy: 58, response: "75 min", teams: 4 },
  { id: "sevilla", name: "Sevilla", cx: 32, cy: 78, response: "90 min", teams: 3 },
  { id: "malaga", name: "Málaga", cx: 28, cy: 88, response: "90 min", teams: 2 },
  { id: "bilbao", name: "Bilbao", cx: 38, cy: 22, response: "80 min", teams: 3 },
];

export function ServiceZones({ dict }: { dict: Dictionary }) {
  const [selected, setSelected] = useState<string | null>(null);
  const active = zones.find((z) => z.id === selected);

  return (
    <section id="zonas" className="section-padding relative bg-black">
      <div className="light-leak absolute inset-0 opacity-30" />      <div className="container-luxury relative">
        <SectionHeader
          eyebrow={dict.zones.eyebrow}
          title={dict.zones.title}
          titleAccent={dict.zones.titleAccent}
          description={dict.zones.description}
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <AnimatedReveal className="lg:col-span-3">
            <div className="relative aspect-[4/3] rounded-2xl metallic-border bg-olive-950/30 p-6">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <path
                  d="M15,35 Q20,20 35,18 Q50,12 65,20 Q80,25 85,40 Q88,55 75,70 Q60,85 40,88 Q25,90 18,75 Q12,60 15,35 Z"
                  fill="rgba(107,127,58,0.15)"
                  stroke="rgba(168,176,188,0.3)"
                  strokeWidth="0.5"
                />
                {zones.map((zone) => (
                  <g key={zone.id}>
                    <circle
                      cx={zone.cx}
                      cy={zone.cy}
                      r={selected === zone.id ? 4 : 2.5}
                      fill={selected === zone.id ? "#6b7f3a" : "#a8b0bc"}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => setSelected(zone.id)}
                    />
                    {selected === zone.id && (
                      <circle
                        cx={zone.cx}
                        cy={zone.cy}
                        r={8}
                        fill="none"
                        stroke="#6b7f3a"
                        strokeWidth="0.5"
                        opacity={0.5}
                        className="animate-ping"
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} className="lg:col-span-2">
            <div className="glass-panel h-full rounded-2xl p-8">
              {active ? (
                <>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-3xl text-aluminum-100">
                    {active.name}
                  </h3>
                  <dl className="mt-8 space-y-6">
                    <div>
                      <dt className="eyebrow">{dict.zones.response}</dt>
                      <dd className="mt-2 text-2xl text-olive-500">{active.response}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">{dict.zones.teams}</dt>
                      <dd className="mt-2 text-2xl text-aluminum-100">{active.teams}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-aluminum-400">{dict.zones.select}</p>
              )}
              <div className="mt-8 flex flex-wrap gap-2">
                {zones.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelected(z.id)}
                    className={`rounded-full px-3 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                      selected === z.id
                        ? "bg-olive-700 text-white"
                        : "border border-aluminum-400/20 text-aluminum-400 hover:text-aluminum-100"
                    }`}
                  >
                    {z.name}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
