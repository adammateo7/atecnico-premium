"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Particles } from "@/components/effects/Particles";
import { LightEffects } from "@/components/effects/LightEffects";
import { LoadingScreen } from "@/components/layout/LoadingScreen";

export function ClientShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <Particles />
      <LightEffects />
      {children}
    </SmoothScroll>
  );
}
