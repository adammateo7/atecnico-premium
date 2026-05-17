import type { ReactNode } from "react";

type Tone = "dark" | "light" | "olive";

const tones: Record<Tone, string> = {
  dark: "section-dark",
  light: "section-light",
  olive: "section-olive",
};

export function Section({
  id,
  tone = "dark",
  className = "",
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="container-luxury section-inner">{children}</div>
    </section>
  );
}
